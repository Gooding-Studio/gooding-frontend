import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const SegmentedGroup = styled.div`
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: ${layout.radius.md};
  background-color: ${(props) => props.theme.surface};
`;

export const Segment = styled.button<{ $active?: boolean }>`
  height: 30px;
  padding: 0 14px;
  border: 0;
  border-radius: ${layout.radius.sm};
  background-color: ${(props) =>
    props.$active ? props.theme.borderStrong : "transparent"};
  color: ${(props) =>
    props.$active ? props.theme.textColor : props.theme.textTertiary};
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    color: ${(props) => props.theme.textColor};
  }
`;
