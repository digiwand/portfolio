/** Names are based off of generated names by https://coolors.co */
const RGB = {
  // White
  cultured: '239, 240, 241',                    // #EFF0F1
  floralWhite: '255, 250, 240',                   // #FFFAF0

  // Grey
  davysGrey: '83, 83, 89',                      // #585862
  gainsboro: '219, 220, 217',                   // #DBDCD9
  platinum: '232, 232, 232',                    // #E8E8E8

  // Black
  xiketic: '15, 14, 34',                        // #0F0E18

  // Red
  upsdellRed: '176, 0, 32',                     // #B00020

  // Orange
  brightYellowCrayola: '255, 178, 55',
  chromeYellow: '255, 170, 11',                // #FFAA0B
  orangeSunset: '252, 184, 131',               // #FCB883
  orangeYellowCrayola: '255, 217, 114',        // #FFD972
  // saffron: '249, 198, 32',                  // #F9C620

  // Yellow
  bananaMania: '251, 233, 177',                // #FBE9B1
  // corn: '255, 237, 80',                     // #FFED50
  yellowCrayola: '255, 237, 131',              // #FFED83
  selectiveYellow: '255, 185, 11',             // #FFB90B

  // Green
  // magicMint: '170, 237, 212',               // #AAEDD4
  // mountainMeadow: '0, 184, 131',            // #00B883

  // BlueGreen
  maximumBlueGreen: '0, 185, 196',            // #00B9C4
  metallicSeaweed: '50, 126, 133',            // #327E85

  // Blue
  celeste: '155, 243, 251',                   // #9BF3FB
  // cornflowerBlue '120, 157, 247',          // #789DF7
  paleCerulean: '162, 196, 226',              // #a2c4e2
  middleBlue: '117, 192 , 202',               // #75C0CA
  picoteeBlue: '31, 38, 135',                 // #1F2687

  // Purple
  byzantine: '171, 75, 162',                  // #AB4BA2 - dark and almost pink
  darkSlateBlue: '71, 60, 139',               // #473C8B
  mediumPurple: '143, 112, 211',              // #8F70D3
  royalPurple: '103, 82, 170',                // #6752AA - darker one = #65559A
  purpleMountainMajesty: '143, 121, 183',     // #8F79B7
  royalPurple_pinkish: '120, 75, 155',        // #784B9B - darker one = #65559A - deprecate?
  spaceCadet: '58, 54, 90',                   // #3A365A - dark purple / grey
  darkPurple: '19, 18, 42',                   // #13122A
  orchid: '224, 140, 255',                    // #E08CFF
  paleOrchid: '255, 220, 255',                // #FFDCFF

  // Pink
  // lightPink: '255, 178, 180',              // #FFB2B4
  fandango: '171, 60, 139',                   // #AB3C8B - close to byzantine. deprecate byzantine?
  mauve: '249, 198, 250',                     // #F9C6FA
};

const SVG = {
  DEFAULT: {
    // - Tech
    svgGitLogo: '#2F2707',
    svgGitText: '#DE4C36',
    svgNextJs: '#000',
    svgNodeJs: '#333',
  },

  LIGHT: {
    // - Tech
    svgGitLogo: '#ddd',
    svgGitText: '#ddd',
    svgNextJs: '#ddd',
    svgNodeJs: '#ddd',
  },
};

const light = {

  // -- Defaults -----------------------------------------------------------------------------------

  background: `rgb(${RGB.bananaMania})`,
  /** Shown for a moment while the page loads and during theme switches. Try others with ?load= (theme-init.js). */
  loadBackground: '#8E9ECC',
  text: 'floralwhite',

  // -- Layered glass redesign --------------------------------------------------------------------

  muted: `rgba(${RGB.floralWhite}, 0.86)`,
  glass: 'linear-gradient(70deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.32))',
  glassLine: 'rgba(255, 255, 255, 0.32)',
  glassShadow: `0 8px 32px rgba(${RGB.picoteeBlue}, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.35)`,
  orb1: `rgba(${RGB.mauve}, 0.55)`,
  orb2: `rgba(${RGB.orangeYellowCrayola}, 0.45)`,
  solid: `rgb(${RGB.floralWhite})`,
  onSolid: `rgb(${RGB.darkSlateBlue})`,
  iris: `linear-gradient(100deg, rgb(${RGB.floralWhite}) 10%, rgb(${RGB.paleOrchid}) 40%,`
    + ` rgb(${RGB.bananaMania}) 65%, rgb(${RGB.celeste}) 90%)`,
  fieldBg: 'rgba(255, 255, 255, 0.14)',
  glassHover: 'linear-gradient(70deg, rgba(255, 255, 255, 0.24), rgba(255, 255, 255, 0.4))',
  headerBg: `rgba(${RGB.darkSlateBlue}, 0.72)`,
  headerInk: `rgb(${RGB.floralWhite})`,
  navInk: `rgb(${RGB.floralWhite})`,
  navOnInk: `rgb(${RGB.darkSlateBlue})`,
  cardInk: '#5B4BA6',
  lightboxVeil: 'linear-gradient(160deg, rgba(71, 60, 139, 0.62), rgba(140, 90, 150, 0.5) 55%, rgba(230, 150, 110, 0.45))',

  // -- General -----------------------------------------------------------------------------------

  backgroundMain: `linear-gradient(127deg, rgba(${RGB.royalPurple}, 0.9), rgba(${RGB.royalPurple}, 0.2) 70.71%),`
    + `linear-gradient(217deg, rgba(${RGB.brightYellowCrayola}, 0.8), rgba(${RGB.brightYellowCrayola}, 0) 70.71%),`
    + `linear-gradient(336deg, rgba(${RGB.celeste}, 0.9), rgba(${RGB.celeste}, 1) 70.71%)`,
  backgroundMainMobile: `linear-gradient(127deg, rgba(${RGB.royalPurple}, 0.9), rgba(${RGB.royalPurple}, 0.2) 70.71%),`
    + `linear-gradient(217deg, rgba(${RGB.brightYellowCrayola}, 0.8), rgba(${RGB.brightYellowCrayola}, 0) 70.71%),`
    + `linear-gradient(336deg, rgba(${RGB.celeste}, 0.9), rgba(${RGB.celeste}, 1) 70.71%)`,

  glassBg: 'linear-gradient(70deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.30))',
  glassThickBg: `linear-gradient(70deg, rgba(${RGB.floralWhite}, 0.65), `
    + `rgba(${RGB.floralWhite}, 0.6), rgba(${RGB.floralWhite}, 0.65))`,
  glassBorder: '1rem solid rgba(255, 255, 255, 0.18)',

  error: `rgb(${RGB.upsdellRed})`,
  link: `rgb(${RGB.purpleMountainMajesty})`,
  linkHover: `rgb(${RGB.darkSlateBlue})`,

  scrollTrack: 'rgba(255, 255, 255, 0.1)',
  scrollThumb: 'rgba(255, 255, 255, 0.6)',
  scrollThumbHover: `rgba(${RGB.mauve}, 0.6)`,

  /** @todo: delete or add back in */
  textGradient: `linear-gradient(45deg, rgba(${RGB.mauve}, 0.8),`
    + ` rgba(${RGB.bananaMania}, 0.8), rgba(${RGB.middleBlue}, 0.9))`,
  textGradientBackup: `rgb(${RGB.royalPurple})`,
  textShadow: `0.07em 0.08em 0.05em rgba(${RGB.royalPurple}, 0.55)`,

  ...SVG.DEFAULT,

  // -- Components --------------------------------------------------------------------------------

  buttonBoxShadow: `0 4rem 8rem 0 rgba(${RGB.picoteeBlue}, 0.17)`,
  buttonBoxShadowActive: `inset 0 3px 5px rgb(18 21 26 / 9%), 0 4rem 8rem 0 rgba(${RGB.picoteeBlue}, 0.17)`,
  buttonBg: `linear-gradient(70deg, rgba(${RGB.royalPurple}, 0.50), rgba(${RGB.royalPurple}, 0.70))`,
  buttonBorder: `1rem solid rgba(${RGB.royalPurple}, 0.18)`,
  buttonHoverText: `rgb(${RGB.cultured})`,
  buttonSecondaryBg: 'linear-gradient(40deg,'
    + ` rgba(${RGB.orangeSunset}, 0.95), rgba(${RGB.yellowCrayola}, 0.4), rgba(${RGB.orangeSunset}, 0.95))`,
  buttonSecondaryBorder: `1rem solid rgba(${RGB.selectiveYellow}, 0.18)`,
  buttonTagTextHover: 'rgb(133, 90, 155)',
  buttonText: '#fff',

  frameBorder: 'rgba(0, 0, 0, 0.1)',
  frameHoverText: `rgba(${RGB.royalPurple}, 0.8)`,
  frameText: '#fff',

  footerBg: `rgba(${RGB.royalPurple_pinkish}, 0.65)`,
  footerText: '#fff',

  navDrawerActiveColor: `rgba(${RGB.yellowCrayola}, 0.9)`,
  navDrawerBg: `linear-gradient(70deg, rgba(${RGB.royalPurple}, 0.55), rgba(${RGB.royalPurple}, 0.73))`,
  // navDrawerSocialIconsHoverColor: `rgba(${RGB.royalPurple}, 0.85)`,
  navHeaderBg: `rgba(${RGB.byzantine}, 0.35)`,
  navHeaderLogoBgImage: 'linear-gradient(45deg, floralwhite, pink)',
  navHeaderLogoBgImageScrolled: `linear-gradient(45deg, rgb(${RGB.mauve}), lavender, orange)`,
  // navTabHoverColor: `rgb(${RGB.royalPurple})`,

  svgAriellaVu: `rgb(${RGB.purpleMountainMajesty})`,
  svgAriellaVuActive: `rgb(${RGB.floralWhite})`,

  // -- Sections ----------------------------------------------------------------------------------

  homeHello: 'rgba(255,255,255, 0.9)',

  aboutImgFilter: 'brightness(1.12) contrast(1.03) saturate(1.08)',

  techBg: `rgb(${RGB.paleCerulean})`,
  carouselItemBg: `rgba(${RGB.paleCerulean}, 0.9)`,

  workHeader: 'floralwhite',
  workSubHeader: `rgba(${RGB.purpleMountainMajesty}, 0.75)`,
  workImgBorder: `3rem solid rgba(${RGB.floralWhite}, 0.4)`,

  contactSubHeader: 'floralwhite',
  contactText: 'floralwhite',
  contactIcon: `rgba(${RGB.platinum}, 0.8)`,
  contactDivider: `rgba(${RGB.platinum}, 0.5)`,
  contactPlant: `rgba(${RGB.platinum}, 0.8)`,
  contactReCaptcha: `rgba(${RGB.purpleMountainMajesty}, 0.9)`,

  inputBg: 'rgba(255, 255, 255, 0.25)',
  inputAutofill: `rgba(${RGB.gainsboro}, 0.9)`,
};

export type ColorMode = typeof light;

const dark: Partial<ColorMode> = {

  // -- Defaults -----------------------------------------------------------------------------------

  background: '#141B28',
  loadBackground: '#141B28',
  text: '#EEF2FA',

  // -- Layered glass redesign --------------------------------------------------------------------

  muted: 'rgba(238, 242, 250, 0.72)',
  glass: 'linear-gradient(70deg, rgba(180, 192, 215, 0.08), rgba(190, 202, 225, 0.17))',
  glassLine: 'rgba(196, 206, 226, 0.24)',
  orb1: 'rgba(150, 170, 200, 0.14)',
  orb2: 'rgba(155, 243, 251, 0.1)',
  solid: '#EEF2FA',
  onSolid: '#1C2534',
  glassHover: 'linear-gradient(70deg, rgba(180, 192, 215, 0.16), rgba(190, 202, 225, 0.28))',
  headerBg: 'rgba(28, 37, 52, 0.66)',
  headerInk: '#EEF2FA',
  navInk: '#EEF2FA',
  navOnInk: '#1C2534',
  cardInk: 'rgba(238, 242, 250, 0.92)',
  lightboxVeil: 'linear-gradient(170deg, rgba(28, 37, 52, 0.74), rgba(14, 19, 28, 0.82))',
  iris: `linear-gradient(100deg, rgb(${RGB.cultured}) 10%, rgb(${RGB.orchid}) 40%,`
    + ` rgb(${RGB.orangeSunset}) 65%, rgb(${RGB.celeste}) 90%)`,

  // -- General -------------------------------------------------------------------------------

  backgroundMain:
    // Moonlit glass: slate blue-gray with a pale moon glow at the top right and a faint aqua glow low on the left.
    'radial-gradient(circle at 75% -5%, rgba(205, 218, 240, 0.26), transparent 35%),'
    + 'radial-gradient(circle at 5% 90%, rgba(155, 243, 251, 0.1), transparent 40%),'
    + 'radial-gradient(circle at 45% 65%, rgba(112, 132, 168, 0.16), transparent 50%),'
    + 'linear-gradient(170deg, #1C2534, #141B28 55%, #0E131C)',

  backgroundMainMobile:
    'radial-gradient(circle at 80% -5%, rgba(205, 218, 240, 0.22), transparent 40%),'
    + 'linear-gradient(170deg, #1C2534, #141B28 55%, #0E131C)',

  glassBg: `linear-gradient(70deg, rgba(${RGB.davysGrey}, 0.18), rgba(${RGB.davysGrey}, 0.35))`,
  glassBorder: '1rem solid rgba(120, 120, 120, 0.18)',

  link: `rgb(${RGB.orchid})`,
  linkHover: `rgb(${RGB.celeste})`,

  scrollTrack: 'rgba(120, 120, 120, 0.1)',
  scrollThumb: 'rgba(250, 250, 250, 0.6)',
  scrollThumbHover: `rgba(${RGB.celeste}, 0.6)`,

  // textGradient: 'linear-gradient(45deg, #efefef 30%, #fff)',
  // textGradientBackup: `rgb(${RGB.royalPurple})`,
  textShadow: '0.07em 0.08em 0.05em rgba(5, 10, 25, 0.8)',

  ...SVG.LIGHT,

  // -- Components -----------------------xf-----------------------------------------------------

  buttonBoxShadow: `0 4rem 8rem 0 rgba(${RGB.picoteeBlue}, 0.17)`,
  buttonBg: `linear-gradient(70deg, rgba(${RGB.middleBlue}, 0.50), rgba(${RGB.middleBlue}, 0.70))`,
  buttonBorder: `1rem solid rgba(${RGB.middleBlue}, 0.18)`,
  buttonHoverText: `rgb(${RGB.cultured})`,
  buttonSecondaryBg: `linear-gradient(40deg, rgba(${RGB.metallicSeaweed}, 0.85), `
    + `rgba(${RGB.celeste}, 0.70), rgba(${RGB.metallicSeaweed}, 0.85))`,
  buttonSecondaryBorder: `1rem solid rgba(${RGB.selectiveYellow}, 0.18)`,
  buttonTagTextHover: `rgba(${RGB.floralWhite}, 0.65)`,
  buttonText: 'white',

  frameBorder: `rgba(${RGB.davysGrey}, 0.1)`,
  frameHoverText: `rgba(${RGB.royalPurple}, 0.8)`,
  frameText: 'white',

  footerBg: `rgba(${RGB.darkPurple}, 0.95)`,
  footerText: 'white',

  navDrawerActiveColor: `rgba(${RGB.middleBlue}, 0.9)`,
  navDrawerBg: `linear-gradient(70deg, rgba(${RGB.darkPurple}, 0.55), rgba(33, 33, 33, 0.73))`,
  // navDrawerSocialIconsHoverColor: `rgba(${RGB.middleBlue}, 0.9)`,
  navHeaderBg: `rgba(${RGB.darkPurple}, 0.95)`,
  navHeaderLogoBgImage: 'floralwhite',
  navHeaderLogoBgImageScrolled: `linear-gradient(45deg, rgb(${RGB.mauve}), rgb(${RGB.middleBlue}), orange)`,
  // navTabHoverColor: `rgb(${RGB.metallicSeaweed})`,

  svgAriellaVu: `rgb(${RGB.floralWhite})`,
  svgAriellaVuActive: `rgb(${RGB.middleBlue})`,

  // -- Sections ------------------------------------------------------------------------------

  aboutImgFilter: 'brightness(.9) contrast(1.03) saturate(1.08)',

  techBg: `rgb(${RGB.darkPurple})`,
  carouselItemBg: `rgba(${RGB.darkPurple}, 0.9)`,

  contactDivider: `rgba(${RGB.davysGrey}, 0.5)`,
  contactPlant: 'rgba(190, 190, 190, 0.8)',
  contactReCaptcha: `rgba(${RGB.platinum}, 0.52)`,

  inputBg: `rgba(${RGB.spaceCadet}, 0.6)`,
  inputAutofill: `rgba(${RGB.darkSlateBlue}, 0.8)`,
};

export type ThemeTokens = typeof light;

export const DEFAULT_THEME = 'light' as const;

export const themes = {
  light,
  dark: { ...light, ...dark },
} satisfies Record<string, ThemeTokens>;

export type ThemeName = keyof typeof themes;

export const THEME_NAMES = Object.keys(themes) as ThemeName[];
