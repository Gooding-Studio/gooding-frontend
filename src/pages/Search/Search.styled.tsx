import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const SearchLabel = styled.label`
  position: relative;
  display: block;
  max-width: 720px;
`;

export const BigIcon = styled.span`
  position: absolute;
  left: 18px;
  top: 18px;
  color: ${(props) => props.theme.textTertiary};
  pointer-events: none;
`;

export const BigInput = styled.input`
  width: 100%;
  height: 56px;
  padding: 0 112px 0 52px;
  border-radius: ${layout.radius.lg};
  border: 1px solid ${(props) => props.theme.borderStrong};
  background-color: ${(props) => props.theme.surface};
  color: ${(props) => props.theme.textColor};
  font-size: 18px;
  font-weight: 500;

  &::placeholder {
    color: ${(props) => props.theme.placeholder};
    font-weight: 400;
  }

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.accent};
  }
`;

export const ClearButton = styled.button`
  position: absolute;
  right: 62px;
  top: 10px;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: ${layout.radius.md};
  background-color: transparent;
  color: ${(props) => props.theme.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => props.theme.surfaceHover};
    color: ${(props) => props.theme.textColor};
  }
`;

export const Shortcut = styled.kbd`
  position: absolute;
  right: 18px;
  top: 19px;
  font-size: 11px;
  font-weight: 500;
  color: ${(props) => props.theme.textTertiary};
  border: 1px solid ${(props) => props.theme.borderHover};
  border-radius: 4px;
  padding: 1px 5px;
`;

export const ResultHead = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;

  p {
    margin: 0;
    font-size: 14px;
    color: ${(props) => props.theme.textTertiary};
  }

  strong {
    color: ${(props) => props.theme.textColor};
  }
`;

export const RecentChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 6px 0 12px;
  border-radius: ${layout.radius.pill};
  border: 1px solid ${(props) => props.theme.borderStrong};
  color: ${(props) => props.theme.textSecondary};
  font-size: 13px;

  &:hover {
    border-color: ${(props) => props.theme.borderHover};
  }
`;

export const RecentWord = styled.button`
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  padding: 0;
  cursor: pointer;
`;

export const RecentRemove = styled.button`
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 50%;
  background-color: transparent;
  color: ${(props) => props.theme.placeholder};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => props.theme.borderStrong};
    color: ${(props) => props.theme.textColor};
  }
`;

export const KeywordButton = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 34px;
  padding: 0;
  border: 0;
  background: none;
  color: ${(props) => props.theme.textSecondary};
  font-size: 14px;
  text-align: left;
  cursor: pointer;

  &:hover {
    color: ${(props) => props.theme.accent};
  }
`;

export const Rank = styled.span<{ $top: boolean }>`
  width: 14px;
  flex: none;
  font-weight: 700;
  color: ${(props) =>
    props.$top ? props.theme.accent : props.theme.textTertiary};
`;

export const BrowseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 12px;
`;

export const BrowseTile = styled.button`
  height: 92px;
  border-radius: ${layout.radius.lg};
  border: 1px solid ${(props) => props.theme.border};
  background-color: ${(props) => props.theme.surface};
  color: ${(props) => props.theme.textColor};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  padding: 12px;
  gap: 2px;
  cursor: pointer;

  strong {
    font-size: 14px;
    font-weight: 700;
  }

  span {
    font-size: 12px;
    color: ${(props) => props.theme.textTertiary};
  }

  &:hover {
    border-color: ${(props) => props.theme.borderHover};
  }
`;

export const Flow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const WrapRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;
