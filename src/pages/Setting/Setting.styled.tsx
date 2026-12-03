import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const Frame = styled.div`
  width: 100%;
  max-width: 720px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Group = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const GroupLabel = styled.h2`
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: ${(props) => props.theme.textMuted};
`;

export const Panel = styled.div`
  border: 1px solid ${(props) => props.theme.border};
  border-radius: ${layout.radius.lg};
  background-color: ${(props) => props.theme.surface};
  overflow: hidden;
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 18px;

  & + & {
    border-top: 1px solid ${(props) => props.theme.border};
  }
`;

export const RowButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 18px;
  border: 0;
  background: none;
  color: ${(props) => props.theme.textColor};
  text-align: left;
  font-size: 14px;
  cursor: pointer;

  & + & {
    border-top: 1px solid ${(props) => props.theme.border};
  }

  &:hover:not(:disabled) {
    background-color: ${(props) => props.theme.surfaceHover};
  }

  &:disabled {
    color: ${(props) => props.theme.textMuted};
    cursor: not-allowed;
  }
`;

export const RowText = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;

  strong {
    font-size: 14px;
    font-weight: 600;
  }

  span {
    font-size: 12px;
    line-height: 1.6;
    color: ${(props) => props.theme.textTertiary};
  }
`;

export const Badge = styled.span`
  font-size: 11px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid ${(props) => props.theme.borderStrong};
  color: ${(props) => props.theme.textMuted};
`;

export const ProfileRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px;
  border-bottom: 1px solid ${(props) => props.theme.border};
`;

export const Avatar = styled.span`
  width: 56px;
  height: 56px;
  flex: none;
  border-radius: 50%;
  background-color: ${(props) => props.theme.borderHover};
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
`;

export const Level = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${(props) => props.theme.accent};
`;

export const EditBody = styled.div`
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 18px;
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
    font-size: 13px;
    font-weight: 700;
  }

  span {
    font-size: 12px;
    color: ${(props) => props.theme.textMuted};
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

export const SavedNote = styled.span`
  font-size: 12px;
  color: ${(props) => props.theme.accent};
`;

export const Version = styled.p`
  margin: 0;
  font-size: 12px;
  color: ${(props) => props.theme.textMuted};
  text-align: center;
  padding-top: 4px;
`;
