import { forwardRef, useImperativeHandle } from 'react';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  beforeEach, describe, expect, it, vi,
} from 'vitest';

const send = vi.fn();
const recaptcha = { executeAsync: vi.fn(), reset: vi.fn() };

vi.mock('@emailjs/browser', () => ({ default: { send } }));

// The invisible reCAPTCHA widget loads Google's script, so it is swapped for a stub with the same ref methods.
vi.mock('react-google-recaptcha', () => ({
  default: forwardRef(function ReCAPTCHAStub(_props, ref) {
    useImperativeHandle(ref, () => recaptcha);
    return null;
  }),
}));

const CONFIG = {
  NEXT_PUBLIC_EMAIL_JS_SERVICE_ID: 'service-id',
  NEXT_PUBLIC_EMAIL_JS_TEMPLATE_ID: 'template-id',
  NEXT_PUBLIC_EMAIL_JS_USER_ID: 'user-id',
  NEXT_PUBLIC_G_RECAPTCHA_V2_KEY: 'site-key',
};

/** ContactForm reads its keys when the module loads, so each test imports a fresh copy. */
async function renderForm(env: Partial<typeof CONFIG> = CONFIG) {
  vi.resetModules();
  Object.entries(env).forEach(([key, value]) => vi.stubEnv(key, value));
  const { default: ContactForm } = await import('components/site/ContactForm');
  render(<ContactForm />);
  return userEvent.setup();
}

async function fillRequired(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Name'), 'Sam Lee');
  await user.type(screen.getByLabelText('Email'), 'sam@example.com');
  await user.type(screen.getByLabelText('Message'), 'Hello there');
}

const submit = () => screen.getByRole('button', { name: 'Send message' });

beforeEach(() => {
  send.mockReset().mockResolvedValue({ status: 200, text: 'OK' });
  recaptcha.executeAsync.mockReset().mockResolvedValue('captcha-token');
  recaptcha.reset.mockReset();
});

/** The Timeline dropdown (a GlassSelect), or null when the topic has none. */
const timeline = () => screen.queryByRole('combobox', { name: 'Timeline' });

describe('ContactForm', () => {
  it('starts on "A role" with company and role link fields', async () => {
    await renderForm();
    expect(screen.getByRole('button', { name: 'A role' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByLabelText('Company')).toBeInTheDocument();
    expect(screen.getByLabelText('Role link (optional)')).toBeInTheDocument();
    expect(timeline()).not.toBeInTheDocument();
  });

  it('swaps the extra fields and the message hint for each topic', async () => {
    const user = await renderForm();

    await user.click(screen.getByRole('button', { name: 'A project' }));
    expect(screen.getByRole('button', { name: 'A project' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'A role' })).toHaveAttribute('aria-pressed', 'false');
    expect(timeline()).toHaveTextContent('In the next month');
    expect(screen.queryByLabelText('Company')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toHaveAttribute('placeholder', 'What are you building, and where could I help?');

    await user.click(screen.getByRole('button', { name: 'Just saying hi' }));
    expect(timeline()).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Company')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toHaveAttribute('placeholder', 'Say hello.');
  });

  it('requires a name, an email and a message', async () => {
    await renderForm();
    expect(screen.getByLabelText('Name')).toBeRequired();
    expect(screen.getByLabelText('Email')).toBeRequired();
    expect(screen.getByLabelText('Message')).toBeRequired();
    expect(screen.getByLabelText('Company')).not.toBeRequired();
  });

  it('sends a role enquiry with the company and link folded into the message', async () => {
    const user = await renderForm();
    await fillRequired(user);
    await user.type(screen.getByLabelText('Company'), 'Acme');
    await user.type(screen.getByLabelText('Role link (optional)'), 'https://acme.example/jobs/1');
    await user.click(submit());

    expect(await screen.findByRole('status')).toHaveTextContent('Thank you.');
    expect(send).toHaveBeenCalledWith('service-id', 'template-id', {
      sender_name: 'Sam Lee',
      sender_email: 'sam@example.com',
      message: 'Topic: A role\nCompany: Acme\nRole link: https://acme.example/jobs/1\n\nHello there',
      'g-recaptcha-response': 'captcha-token',
    }, 'user-id');
  });

  it('leaves out empty role fields', async () => {
    const user = await renderForm();
    await fillRequired(user);
    await user.click(submit());
    await screen.findByRole('status');
    expect(send.mock.calls[0][2].message).toBe('Topic: A role\n\nHello there');
  });

  it('sends the chosen timeline for a project and drops role fields typed earlier', async () => {
    const user = await renderForm();
    await user.type(screen.getByLabelText('Company'), 'Acme');
    await user.click(screen.getByRole('button', { name: 'A project' }));
    await fillRequired(user);
    await user.click(timeline() as HTMLElement);
    await user.click(screen.getByRole('option', { name: 'Just exploring' }));
    await user.click(submit());

    await screen.findByRole('status');
    expect(send.mock.calls[0][2].message).toBe('Topic: A project\nTimeline: Just exploring\n\nHello there');
  });

  it('shows "Sending…" and blocks a second send while one is in flight', async () => {
    let finish: (value: { status: number }) => void = () => {};
    send.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
    const user = await renderForm();
    await fillRequired(user);
    await user.click(submit());

    const sending = await screen.findByRole('button', { name: 'Sending…' });
    expect(sending).toBeDisabled();
    await user.click(sending);
    expect(send).toHaveBeenCalledTimes(1);

    finish({ status: 200 });
    expect(await screen.findByRole('status')).toBeInTheDocument();
  });

  it('shows an error and resets reCAPTCHA when EmailJS fails', async () => {
    send.mockRejectedValue(new Error('network'));
    const user = await renderForm();
    await fillRequired(user);
    await user.click(submit());

    expect(await screen.findByRole('alert')).toHaveTextContent("That didn't send.");
    expect(recaptcha.reset).toHaveBeenCalled();
    expect(submit()).toBeEnabled();
    expect(screen.getByLabelText('Message')).toHaveValue('Hello there');
  });

  it('treats a non-200 reply from EmailJS as a failure', async () => {
    send.mockResolvedValue({ status: 400, text: 'Bad request' });
    const user = await renderForm();
    await fillRequired(user);
    await user.click(submit());
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });

  it('shows an error without calling EmailJS when the keys are missing', async () => {
    const user = await renderForm({});
    await fillRequired(user);
    await user.click(submit());

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(send).not.toHaveBeenCalled();
  });

  it('lists other ways to get in touch', async () => {
    await renderForm();
    const list = screen.getByRole('list', { name: 'Other ways to reach me' });
    ['LinkedIn', 'GitHub', 'Stack Overflow', 'Résumé (PDF)'].forEach((name) => {
      expect(list).toContainElement(screen.getByRole('link', { name }));
    });
  });
});
