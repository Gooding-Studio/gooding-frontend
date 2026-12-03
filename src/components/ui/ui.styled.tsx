import { layout } from "@/_shared/layout";
import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

/** 페이지 본문 패딩 — 모든 화면이 같은 값을 쓴다. */
export const PageBody = styled.div`
  padding: 24px clamp(16px, 3vw, 32px) 48px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const PageTitle = styled.h1`
  margin: 0;
  font-size: 22px;
  font-weight: 700;
`;

export const Subtle = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: ${(props) => props.theme.textTertiary};
`;

export const Spacer = styled.div`
  flex: 1 1 auto;
`;

/** 본문 + 우측 레일 2단. 좁은 화면에서는 레일이 아래로 내려간다. */
export const SplitRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: flex-start;
`;

export const SplitMain = styled.div`
  flex: 999 1 520px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Rail = styled.aside`
  flex: 1 1 ${layout.railMinWidth}px;
  min-width: 0;
  max-width: ${layout.railMaxWidth}px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Card = styled.section`
  border: 1px solid ${(props) => props.theme.border};
  border-radius: ${layout.radius.lg};
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
`;

export const CardTitle = styled.h2`
  margin: 0;
  font-size: 14px;
  font-weight: 700;
`;

const buttonBase = css`
  height: 36px;
  padding: 0 14px;
  border-radius: ${layout.radius.md};
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease,
    color 0.15s ease;

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

export const GhostButton = styled.button`
  ${buttonBase}
  border: 1px solid ${(props) => props.theme.borderStrong};
  background-color: transparent;
  color: ${(props) => props.theme.textSecondary};

  &:hover:not(:disabled) {
    border-color: ${(props) => props.theme.borderHover};
    color: ${(props) => props.theme.textColor};
  }
`;

export const PrimaryButton = styled.button`
  ${buttonBase}
  border: 0;
  background-color: ${(props) => props.theme.accent};
  color: ${(props) => props.theme.onAccent};
  font-weight: 700;

  &:hover:not(:disabled) {
    background-color: ${(props) => props.theme.accentHover};
  }

  /* 밝은 초록은 투명도만 낮추면 여전히 눌러보이므로 색 자체를 바꾼다 */
  &:disabled {
    opacity: 1;
    background-color: ${(props) => props.theme.borderStrong};
    color: ${(props) => props.theme.textMuted};
  }
`;

export const PrimaryLink = styled(Link)`
  ${buttonBase}
  border: 0;
  background-color: ${(props) => props.theme.accent};
  color: ${(props) => props.theme.onAccent};
  font-weight: 700;

  &:hover {
    background-color: ${(props) => props.theme.accentHover};
  }
`;

export const DangerButton = styled.button`
  ${buttonBase}
  border: 0;
  background-color: ${(props) => props.theme.danger};
  color: ${(props) => props.theme.onAccent};
  font-weight: 700;

  &:hover:not(:disabled) {
    filter: brightness(1.08);
  }
`;

export const IconButton = styled.button`
  width: 36px;
  height: 36px;
  flex: none;
  border: 0;
  border-radius: ${layout.radius.md};
  background-color: transparent;
  color: ${(props) => props.theme.textSecondary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => props.theme.surfaceHover};
    color: ${(props) => props.theme.textColor};
  }
`;

export const TextField = styled.input`
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border-radius: ${layout.radius.md};
  border: 1px solid ${(props) => props.theme.borderStrong};
  background-color: ${(props) => props.theme.surface};
  color: ${(props) => props.theme.textColor};
  font-size: 14px;

  &::placeholder {
    color: ${(props) => props.theme.placeholder};
  }

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.accent};
  }
`;

export const TextAreaField = styled.textarea`
  width: 100%;
  padding: 14px 16px;
  border-radius: ${layout.radius.md};
  border: 1px solid ${(props) => props.theme.borderStrong};
  background-color: ${(props) => props.theme.surface};
  color: ${(props) => props.theme.textColor};
  font-size: 14px;
  line-height: 1.7;
  resize: vertical;

  &::placeholder {
    color: ${(props) => props.theme.placeholder};
  }

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.accent};
  }
`;

export const FieldLabel = styled.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
`;

export const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;

export const EmptyState = styled.div`
  border: 1px dashed ${(props) => props.theme.borderStrong};
  border-radius: ${layout.radius.lg};
  padding: 64px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
  color: ${(props) => props.theme.textTertiary};
`;
