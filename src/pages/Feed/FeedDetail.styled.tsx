import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const Layout = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

export const MediaPane = styled.div`
  flex: 999 1 420px;
  min-width: 0;
  min-height: 420px;
  position: relative;
  background-color: ${(props) => props.theme.bgColor};
  display: flex;
  align-items: center;
  justify-content: center;

  img,
  video {
    display: block;
    max-width: 100%;
    max-height: 70vh;
    object-fit: contain;
  }
`;

export const MediaNav = styled.button<{ $side: "left" | "right" }>`
  position: absolute;
  ${(props) => props.$side}: 12px;
  top: calc(50% - 18px);
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: ${layout.radius.md};
  background-color: rgba(22, 23, 31, 0.6);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background-color: rgba(22, 23, 31, 0.85);
  }
`;

export const MediaCount = styled.span`
  position: absolute;
  left: 12px;
  bottom: 12px;
  padding: 3px 8px;
  border-radius: ${layout.radius.sm};
  background-color: rgba(22, 23, 31, 0.72);
  color: #ffffff;
  font-size: 12px;
`;

export const Body = styled.div`
  flex: 1 1 340px;
  min-width: 0;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Head = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const Avatar = styled.span`
  width: 32px;
  height: 32px;
  flex: none;
  border-radius: 50%;
  background-color: ${(props) => props.theme.borderHover};
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
`;

export const Who = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;

  strong {
    font-size: 14px;
  }

  span {
    font-size: 12px;
    color: ${(props) => props.theme.textTertiary};
  }
`;

export const Title = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.4;
`;

export const Description = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: ${(props) => props.theme.textSecondary};
  white-space: pre-line;
`;

export const RatingBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 16px;
  border-top: 1px solid ${(props) => props.theme.borderStrong};
`;

export const AuthorScore = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${(props) => props.theme.textMuted};
`;

export const ScoreDot = styled.span<{ $color: string }>`
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 50%;
  background-color: ${(props) => props.$color};
`;

export const SaveButton = styled.button<{ $saved: boolean }>`
  width: 36px;
  height: 36px;
  flex: none;
  border: 0;
  border-radius: ${layout.radius.md};
  background-color: transparent;
  color: ${(props) =>
    props.$saved ? props.theme.accent : props.theme.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => props.theme.surfaceHover};
  }
`;
