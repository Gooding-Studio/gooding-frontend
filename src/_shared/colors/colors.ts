const colors = {
  pupple50: "#6455FF",
  pupple100: "#8774FF",
  pupple150: "#AD9DFE",
  pupple200: "#CFC4FD",
  pupple250: "#EDE7FF",

  pink50: "#FF59D0",
  pink100: "#FF91DD",
  pink150: "#FFBFEA",
  pink200: "#FFE6F7",

  yellow50: "#FFE669",
  yellow100: "#FFED94",
  yellow150: "#FFF4BF",
  yellow200: "#FFFBE5",

  green50: "#3CEFA3",
  green100: "#8AF4C0",
  green150: "#BCF8D9",
  green200: "#E3FDF0",

  gray25: "#F8F9FA",
  gray50: "#F1F3F5",
  gray100: "#E9ECEF",
  gray200: "#DEE2E6",
  gray300: "#CED4DA",
  gray400: "#ADB5BD",
  gray500: "#868E96",
  gray600: "#4A5056",
  gray650: "#575860",
  gray700: "#3D4248",
  gray800: "#31363B",
  gray850: "#282932",
  gray900: "#292D32",

  white: "#FFFFFF",
  black: "#1C1D27",

  error: "#FF5A6E",
  errorOpacity100: "#F8736A33",
  errorOpacity200: "#F04438CF",

  inputTextClor: "#75777b",

  // 웹 리디자인 다크 톤 (2026-12)
  bg: "#16171F",
  surface: "#1E1F28",
  surfaceHover: "#22232C",
  border: "#22232C",
  borderStrong: "#2C2D37",
  borderHover: "#575860",
  textPrimary: "#FFFFFF",
  textSecondary: "#C9CBCF",
  textTertiary: "#A4A6AA",
  textMuted: "#8E9096",
  placeholder: "#75777B",
};

/**
 * 낭만 단계 색 20개. 안드로이드 `core/data/.../colors.xml` state1~20 과 같은 값.
 * 명도가 거의 같고 색상만 바뀌므로(L ≈ 0.835) 이 색 단독으로 단계를 나타내면 안 되고,
 * 항상 점수나 문구와 함께 쓴다.
 */
export const romanceScale = [
  "#FE5FD3",
  "#FC71DA",
  "#F984E2",
  "#F697EA",
  "#F3A9F2",
  "#EDAEF4",
  "#E6B3F6",
  "#E0B7F8",
  "#D8BCF8",
  "#CEC1F5",
  "#C4C6F2",
  "#B9CAEF",
  "#AAD0E6",
  "#97D5DB",
  "#84DBCF",
  "#72E0C4",
  "#63E4BB",
  "#56E8B3",
  "#4AEBAC",
  "#3CEFA3",
];

/** 낭만 5단계 대표 색 — 1~5 점수를 그대로 인덱스(0부터)로 쓴다. */
export const romanceStepColors = [
  "#E6B3F6",
  "#C4C6F2",
  "#97D5DB",
  "#63E4BB",
  "#3CEFA3",
];

/** 낭만 5단계 문구 — 점수 1~5 순서. */
export const romanceStepLabels = [
  "낭만이긴 했어요",
  "소소한 낭만이었어요",
  "나름 낭만있었어요",
  "낭만 그 자체였어요",
  "잊지못할 낭만이었어요",
];

export default colors;
