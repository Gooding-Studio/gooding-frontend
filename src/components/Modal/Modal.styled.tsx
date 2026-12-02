import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  background-color: rgba(0, 0, 0, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

export const Panel = styled.div<{ $maxWidth: number }>`
  width: 100%;
  max-width: ${(props) => props.$maxWidth}px;
  max-height: 100%;
  overflow: auto;
  background-color: ${(props) => props.theme.surface};
  border: 1px solid ${(props) => props.theme.borderStrong};
  border-radius: ${layout.radius.xl};
`;
