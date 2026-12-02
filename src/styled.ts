import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    textColor: string;
    bgColor: string;
    hoverColor: string;

    surface: string;
    surfaceHover: string;
    border: string;
    borderStrong: string;
    borderHover: string;

    textSecondary: string;
    textTertiary: string;
    textMuted: string;
    placeholder: string;

    accent: string;
    accentHover: string;
    accentSoft: string;
    onAccent: string;
    danger: string;
  }
}
