import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const Split = styled.div`
  min-height: 100vh;
  display: flex;
  flex-wrap: wrap;
  background-color: ${(props) => props.theme.bgColor};
`;

/** 왼쪽 브랜드 패널. 좁은 화면에서는 헤더처럼 줄어든다. */
export const Brand = styled.section`
  flex: 1 1 480px;
  min-width: 0;
  padding: 64px clamp(24px, 5vw, 72px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 28px;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(
      900px 500px at 15% 20%,
      rgba(60, 239, 163, 0.14),
      transparent 60%
    ),
    radial-gradient(
      700px 500px at 85% 90%,
      rgba(255, 89, 208, 0.1),
      transparent 60%
    );

  @media (max-width: ${layout.breakpoint.tablet}px) {
    flex: 1 1 100%;
    padding: 48px 24px 32px;
    justify-content: flex-start;
    gap: 20px;
  }
`;

export const Logo = styled.h1`
  margin: 0;
  font-family: Poppins, Pretendard, sans-serif;
  font-weight: 600;
  font-size: clamp(36px, 5vw, 52px);
  letter-spacing: -1px;

  span {
    color: ${(props) => props.theme.accent};
  }
`;

export const Tagline = styled.p`
  margin: 0;
  font-size: clamp(20px, 2.4vw, 28px);
  font-weight: 700;
  line-height: 1.45;
  max-width: 18em;
`;

export const Lead = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.75;
  color: ${(props) => props.theme.textTertiary};
  max-width: 34em;
`;

export const Points = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 8px 0 0;
`;

export const Point = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  line-height: 1.6;
  color: ${(props) => props.theme.textSecondary};

  span.mark {
    width: 20px;
    height: 20px;
    flex: none;
    margin-top: 1px;
    border-radius: 50%;
    background-color: ${(props) => props.theme.accentSoft};
    color: ${(props) => props.theme.accent};
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

/** 오른쪽 로그인 패널 */
export const Panel = styled.section`
  flex: 1 1 420px;
  min-width: 0;
  padding: 64px clamp(24px, 4vw, 56px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-left: 1px solid ${(props) => props.theme.border};

  @media (max-width: ${layout.breakpoint.tablet}px) {
    flex: 1 1 100%;
    border-left: 0;
    border-top: 1px solid ${(props) => props.theme.border};
    padding: 32px 24px 56px;
  }
`;

export const Card = styled.div`
  width: 100%;
  max-width: 360px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const CardHead = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  h2 {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
  }

  p {
    margin: 0;
    font-size: 13px;
    color: ${(props) => props.theme.textTertiary};
  }
`;

export const Buttons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const socialButton = `
  height: 52px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: 0;
  transition: filter 0.15s ease;

  &:hover {
    filter: brightness(0.94);
  }
`;

export const KakaoButton = styled.a`
  ${socialButton}
  background-color: #fee500;
  color: #191600;
`;

export const GoogleButton = styled.button`
  ${socialButton}
  background-color: #ffffff;
  color: #1f1f1f;

  &:disabled {
    background-color: transparent;
    color: ${(props) => props.theme.textMuted};
    border: 1px solid ${(props) => props.theme.borderStrong};
    cursor: not-allowed;
    filter: none;
  }

  &:disabled svg {
    opacity: 0.5;
  }
`;

export const Soon = styled.span`
  font-size: 11px;
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid ${(props) => props.theme.borderStrong};
  color: ${(props) => props.theme.textMuted};
`;

export const Notice = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 1.7;
  color: ${(props) => props.theme.textMuted};
  text-align: center;
`;

export const Loading = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
