import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const Chip = styled.button<{ $active?: boolean }>`
  height: 32px;
  padding: 0 12px;
  border-radius: ${layout.radius.pill};
  border: 1px solid
    ${(props) => (props.$active ? props.theme.accent : props.theme.borderStrong)};
  background-color: ${(props) =>
    props.$active ? props.theme.accentSoft : "transparent"};
  color: ${(props) =>
    props.$active ? props.theme.accent : props.theme.textSecondary};
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: ${(props) =>
      props.$active ? props.theme.accent : props.theme.borderHover};
  }
`;

export const ChipRow = styled.div`
  display: flex;
  gap: 6px;
  min-width: 0;
  overflow-x: auto;
  padding-bottom: 2px;

  /* 칩 가로 스크롤에서는 스크롤바를 숨긴다 */
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const ChipWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;
