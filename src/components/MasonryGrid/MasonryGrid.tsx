import { layout } from "@/_shared/layout";
import styled from "styled-components";

/**
 * CSS columns 기반 메이슨리. 1440px 폭에서 본문 영역이 3열이 되도록
 * column-width 를 220px 로 잡았다. JS 계산이 없으므로 리사이즈에 공짜로 반응한다.
 */
export const MasonryGrid = styled.div`
  column-width: ${layout.masonryColumnWidth}px;
  column-gap: ${layout.masonryGap}px;
`;

export const MasonryItem = styled.button`
  display: block;
  width: 100%;
  margin: 0 0 ${layout.masonryGap}px;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  color: ${(props) => props.theme.textColor};
  cursor: pointer;
  break-inside: avoid;
`;
