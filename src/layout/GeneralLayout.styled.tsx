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

/** 사이드바 없이 가운데 정렬로 쓰는 화면 (온보딩 · 환영 · 세팅) */
export const Centered = styled.div`
  min-height: 100vh;
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  padding: 40px 20px;
`;

export const Loading = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
