import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const Frame = styled.div`
  width: 100%;
  max-width: 720px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

export const Steps = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: ${(props) => props.theme.textMuted};
`;

export const StepBars = styled.div`
  display: flex;
  gap: 4px;
  flex: 1;
  max-width: 120px;
`;

export const StepBar = styled.span<{ $done: boolean }>`
  flex: 1;
  height: 3px;
  border-radius: 2px;
  background-color: ${(props) =>
    props.$done ? props.theme.accent : props.theme.borderStrong};
`;

export const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h1 {
    margin: 0;
    font-size: clamp(22px, 3vw, 28px);
    font-weight: 700;
    line-height: 1.4;
  }

  p {
    margin: 0;
    font-size: 14px;
    line-height: 1.7;
    color: ${(props) => props.theme.textTertiary};
  }
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FieldHead = styled.div`
  display: flex;
  align-items: baseline;
  gap: 8px;

  strong {
    font-size: 14px;
    font-weight: 700;
  }

  span {
    font-size: 12px;
    color: ${(props) => props.theme.textMuted};
  }
`;

export const NameInput = styled.input<{ $error: boolean }>`
  width: 100%;
  max-width: 360px;
  height: 48px;
  padding: 0 16px;
  border-radius: ${layout.radius.md};
  border: 1px solid
    ${(props) => (props.$error ? props.theme.danger : props.theme.borderStrong)};
  background-color: ${(props) => props.theme.surface};
  color: ${(props) => props.theme.textColor};
  font-size: 16px;

  &::placeholder {
    color: ${(props) => props.theme.placeholder};
  }

  &:focus {
    outline: none;
    border-color: ${(props) =>
      props.$error ? props.theme.danger : props.theme.accent};
  }
`;

export const Hint = styled.p<{ $error?: boolean }>`
  margin: 0;
  font-size: 12px;
  color: ${(props) =>
    props.$error ? props.theme.danger : props.theme.textMuted};
`;

export const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 12px;
`;

export const CategoryTile = styled.button<{ $selected: boolean }>`
  height: 96px;
  border-radius: ${layout.radius.lg};
  border: 1px solid
    ${(props) =>
      props.$selected ? props.theme.accent : props.theme.borderStrong};
  background-color: ${(props) =>
    props.$selected ? props.theme.accentSoft : props.theme.surface};
  color: ${(props) =>
    props.$selected ? props.theme.accent : props.theme.textSecondary};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: border-color 0.15s ease, background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    border-color: ${(props) =>
      props.$selected ? props.theme.accent : props.theme.borderHover};
  }
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 4px;
  flex-wrap: wrap;
`;
