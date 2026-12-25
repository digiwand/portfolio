import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  beforeAll, describe, expect, it,
} from 'vitest';

import WorkDetail from 'components/site/WorkDetail';
import { getProject, type WorkProject } from 'constants/work';

const copper = getProject('copper-crm') as WorkProject;
const [first, second, third] = copper.images;

// jsdom has <dialog> but not its modal methods, so they get the minimum the viewer relies on.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    if (!this.hasAttribute('open')) return;
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
});

function renderWorkDetail(project: WorkProject = copper) {
  render(<WorkDetail project={project} />);
  return userEvent.setup();
}

/** The dialog stays in the page while closed, so it is found by class; queries inside it include hidden elements. */
const viewer = () => document.querySelector('dialog.work-lightbox') as HTMLDialogElement;
const shownImage = () => within(viewer()).getByRole('img', { hidden: true });
const thumb = (alt: string) => screen.getByRole('button', { name: `${alt}, view larger` });
const count = () => viewer().querySelector('.work-lightbox-count');

describe('screenshot viewer', () => {
  it('opens on the screenshot whose thumbnail was clicked', async () => {
    const user = renderWorkDetail();
    expect(viewer()).not.toHaveAttribute('open');

    await user.click(thumb(second.alt));
    expect(screen.getByRole('dialog', { name: `${copper.name} screenshots` })).toBe(viewer());
    expect(viewer()).toHaveAttribute('open');
    expect(shownImage()).toHaveAttribute('src', second.src);
    expect(shownImage()).toHaveAttribute('alt', second.alt);
    expect(within(viewer()).getByText(second.alt, { selector: '.work-lightbox-caption' })).toBeInTheDocument();
  });

  it('shows the project name and its role and focus as the heading', async () => {
    const user = renderWorkDetail();
    await user.click(thumb(first.alt));
    expect(within(viewer()).getByText(copper.name, { selector: '.work-lightbox-title' })).toBeInTheDocument();
    expect(within(viewer()).getByText('Senior Software Engineer · Front-end')).toBeInTheDocument();
  });

  it('shows a dot per screenshot and a zero-padded count', async () => {
    const user = renderWorkDetail();
    await user.click(thumb(first.alt));

    const dots = copper.images.map((image) => within(viewer()).getByRole('button', { hidden: true, name: `Show ${image.alt}` }));
    expect(dots).toHaveLength(3);
    expect(dots[0]).toHaveAttribute('aria-current', 'true');
    expect(dots[1]).not.toHaveAttribute('aria-current');
    expect(count()).toHaveTextContent('01 / 03');

    await user.click(dots[2]);
    expect(shownImage()).toHaveAttribute('src', third.src);
    expect(dots[2]).toHaveAttribute('aria-current', 'true');
    expect(dots[0]).not.toHaveAttribute('aria-current');
    expect(count()).toHaveTextContent('03 / 03');
  });

  it('steps with the arrows and wraps at both ends', async () => {
    const user = renderWorkDetail();
    await user.click(thumb(first.alt));
    const next = within(viewer()).getByRole('button', { hidden: true, name: 'Next screenshot' });
    const previous = within(viewer()).getByRole('button', { hidden: true, name: 'Previous screenshot' });

    await user.click(next);
    expect(shownImage()).toHaveAttribute('src', second.src);
    await user.click(next);
    await user.click(next);
    expect(shownImage()).toHaveAttribute('src', first.src);
    await user.click(previous);
    expect(shownImage()).toHaveAttribute('src', third.src);
    expect(count()).toHaveTextContent('03 / 03');
  });

  it('steps with the arrow keys only while open', async () => {
    const user = renderWorkDetail();
    await user.keyboard('{ArrowRight}');
    expect(viewer()).not.toHaveAttribute('open');

    await user.click(thumb(first.alt));
    await user.keyboard('{ArrowRight}');
    expect(shownImage()).toHaveAttribute('src', second.src);
    await user.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(shownImage()).toHaveAttribute('src', third.src);
  });

  it('closes with the close button and opens fresh next time', async () => {
    const user = renderWorkDetail();
    await user.click(thumb(first.alt));
    await user.click(within(viewer()).getByRole('button', { hidden: true, name: 'Close' }));
    expect(viewer()).not.toHaveAttribute('open');
    expect(within(viewer()).queryByRole('img', { hidden: true })).not.toBeInTheDocument();

    await user.click(thumb(third.alt));
    expect(shownImage()).toHaveAttribute('src', third.src);
  });

  it('closes on a click on the blurred background, but not on the screenshot', async () => {
    const user = renderWorkDetail();
    await user.click(thumb(first.alt));

    await user.click(shownImage());
    expect(viewer()).toHaveAttribute('open');

    fireEvent.click(viewer().querySelector('.work-lightbox-stage') as HTMLElement);
    expect(viewer()).not.toHaveAttribute('open');

    await user.click(thumb(first.alt));
    fireEvent.click(viewer());
    expect(viewer()).not.toHaveAttribute('open');
  });

  it('leaves out dots, count and arrows when there is one screenshot', async () => {
    const user = renderWorkDetail({ ...copper, images: [first] });
    await user.click(thumb(first.alt));
    expect(within(viewer()).queryByRole('button', { hidden: true, name: 'Next screenshot' })).not.toBeInTheDocument();
    expect(within(viewer()).queryByRole('button', { hidden: true, name: `Show ${first.alt}` })).not.toBeInTheDocument();
    expect(count()).toBeNull();
  });
});
