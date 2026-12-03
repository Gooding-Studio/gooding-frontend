import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const Shell = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${(props) => props.theme.bgColor};
`;

export const Column = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

export const Main = styled.main`
  flex: 1;
  min-width: 0;

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    padding-bottom: 72px;
  }
`;

/**
 * 사이드바 없이 쓰는 화면 (온보딩 · 환영 · 세팅).
 * 폭은 각 페이지가 직접 정한다 — 온보딩의 카테고리 그리드처럼 넓게 써야 하는 화면이 있다.
 */
export const Centered = styled.div`
  min-height: 100vh;
  width: 100%;
  padding: 48px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    padding: 32px 20px;
  }
`;

export const Loading = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
