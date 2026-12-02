import { DefaultTheme } from "styled-components";
import { colors } from "./_shared/colors";

/**
 * 웹 리디자인 기준 테마. 다크가 기본이고 라이트는 타입을 맞추기 위한 자리만 채워둔 상태다.
 * (라이트 모드는 아직 검수 대상이 아님 — 다크 전용으로 먼저 출시)
 */
export const darkTheme: DefaultTheme = {
  bgColor: colors.bg,
  textColor: colors.textPrimary,
  hoverColor: colors.surfaceHover,

  surface: colors.surface,
  surfaceHover: colors.surfaceHover,
  border: colors.border,
  borderStrong: colors.borderStrong,
  borderHover: colors.borderHover,

  textSecondary: colors.textSecondary,
  textTertiary: colors.textTertiary,
  textMuted: colors.textMuted,
  placeholder: colors.placeholder,

  accent: colors.green50,
  accentHover: colors.green100,
  accentSoft: "rgba(60, 239, 163, 0.1)",
  onAccent: colors.bg,
  danger: colors.error,
};

export const lightTheme: DefaultTheme = {
  bgColor: colors.white,
  textColor: colors.black,
  hoverColor: colors.gray100,

  surface: colors.gray25,
  surfaceHover: colors.gray50,
  border: colors.gray100,
  borderStrong: colors.gray200,
  borderHover: colors.gray300,

  textSecondary: colors.gray700,
  textTertiary: colors.gray500,
  textMuted: colors.gray500,
  placeholder: colors.gray400,

  accent: colors.green50,
  accentHover: colors.green100,
  accentSoft: "rgba(60, 239, 163, 0.12)",
  onAccent: colors.black,
  danger: colors.error,
};
