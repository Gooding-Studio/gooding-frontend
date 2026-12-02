import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const HeaderRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
`;

export const Composer = styled.section`
  flex: 999 1 520px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Block = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const BlockHead = styled.div`
  display: flex;
  align-items: baseline;
  gap: 8px;

  h2 {
    margin: 0;
    font-size: 14px;
    font-weight: 700;
  }

  span {
    font-size: 12px;
    color: ${(props) => props.theme.textMuted};
  }
`;

export const MediaRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: flex-start;
`;

export const MediaThumb = styled.div<{ $cover: boolean }>`
  position: relative;
  width: ${(props) => (props.$cover ? 248 : 132)}px;
  height: 168px;
  border-radius: ${layout.radius.lg};
  background-color: ${(props) => props.theme.surface};
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  padding: 10px;

  img,
  video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const CoverBadge = styled.span`
  position: absolute;
  left: 10px;
  top: 10px;
  padding: 3px 8px;
  border-radius: ${layout.radius.sm};
  background-color: ${(props) => props.theme.accent};
  color: ${(props) => props.theme.onAccent};
  font-size: 11px;
  font-weight: 700;
`;

export const MediaLabel = styled.span`
  position: relative;
  font-size: 11px;
  font-weight: 600;
  color: #ffffff;
  background-color: rgba(22, 23, 31, 0.72);
  padding: 3px 8px;
  border-radius: ${layout.radius.sm};
`;

export const RemoveButton = styled.button`
  position: absolute;
  right: 8px;
  top: 8px;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: ${layout.radius.md};
  background-color: rgba(22, 23, 31, 0.72);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background-color: rgba(22, 23, 31, 0.95);
  }
`;

export const AddTile = styled.label`
  width: 132px;
  height: 168px;
  border-radius: ${layout.radius.lg};
  border: 1px dashed ${(props) => props.theme.borderHover};
  background-color: transparent;
  color: ${(props) => props.theme.textTertiary};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
  padding: 0 10px;

  &:hover {
    border-color: ${(props) => props.theme.accent};
    color: ${(props) => props.theme.accent};
  }

  input {
    display: none;
  }
`;

export const TitleInput = styled.input`
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border-radius: ${layout.radius.md};
  border: 1px solid ${(props) => props.theme.borderStrong};
  background-color: ${(props) => props.theme.surface};
  color: ${(props) => props.theme.textColor};
  font-size: 17px;
  font-weight: 600;

  &::placeholder {
    color: ${(props) => props.theme.placeholder};
    font-weight: 400;
  }

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.accent};
  }
`;

export const Counter = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: ${(props) => props.theme.textMuted};
`;

export const PopoverHost = styled.div`
  position: relative;
`;

export const Popover = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% + 8px);
  z-index: 15;
  background-color: ${(props) => props.theme.surface};
  border: 1px solid ${(props) => props.theme.borderStrong};
  border-radius: ${layout.radius.lg};
  padding: 14px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.4);
  max-height: 320px;
  overflow-y: auto;
`;

export const PlaceOption = styled.button`
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 8px 10px;
  border: 0;
  border-radius: ${layout.radius.md};
  background-color: transparent;
  color: ${(props) => props.theme.textColor};
  text-align: left;
  cursor: pointer;

  strong {
    font-size: 13px;
    font-weight: 600;
  }

  span {
    font-size: 12px;
    color: ${(props) => props.theme.textTertiary};
  }

  &:hover {
    background-color: ${(props) => props.theme.surfaceHover};
  }
`;

export const SelectField = styled.button`
  height: 40px;
  padding: 0 12px;
  border-radius: ${layout.radius.md};
  border: 1px solid ${(props) => props.theme.borderStrong};
  background-color: transparent;
  color: ${(props) => props.theme.textSecondary};
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;

  &:hover {
    border-color: ${(props) => props.theme.borderHover};
    color: ${(props) => props.theme.textColor};
  }
`;

export const InputWithIcon = styled.label`
  position: relative;
  display: block;

  span.icon {
    position: absolute;
    left: 12px;
    top: 12px;
    color: ${(props) => props.theme.textTertiary};
    pointer-events: none;
  }

  input {
    padding-left: 36px;
  }
`;

export const DoneBody = styled.div`
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  text-align: center;

  h2 {
    margin: 0;
    font-size: 19px;
    font-weight: 700;
  }
`;

export const DoneMark = styled.span`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: ${(props) => props.theme.accentSoft};
  color: ${(props) => props.theme.accent};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const DoneActions = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
  padding-top: 6px;

  > * {
    flex: 1;
    height: 42px;
  }
`;

export const ErrorText = styled.p`
  margin: 0;
  font-size: 12px;
  color: ${(props) => props.theme.danger};
`;
