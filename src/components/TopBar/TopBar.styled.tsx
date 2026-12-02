import { layout } from "@/_shared/layout";
import styled from "styled-components";
import { Link } from "react-router-dom";

export const Header = styled.header`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px clamp(16px, 3vw, 32px);
  border-bottom: 1px solid ${(props) => props.theme.border};
  flex-wrap: wrap;
`;

export const SearchForm = styled.form`
  flex: 1 1 280px;
  max-width: 520px;
  position: relative;
  display: block;

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    display: none;
  }
`;

export const SearchIconSlot = styled.span`
  position: absolute;
  left: 12px;
  top: 12px;
  color: ${(props) => props.theme.textTertiary};
  pointer-events: none;
`;

export const SearchInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 0 56px 0 36px;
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

export const Shortcut = styled.kbd`
  position: absolute;
  right: 10px;
  top: 11px;
  font-size: 11px;
  font-weight: 500;
  color: ${(props) => props.theme.textTertiary};
  border: 1px solid ${(props) => props.theme.borderHover};
  border-radius: 4px;
  padding: 1px 5px;
`;

export const Spacer = styled.div`
  flex: 1 1 auto;
`;

export const IconLink = styled(Link)`
  width: 36px;
  height: 36px;
  border-radius: ${layout.radius.md};
  display: none;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.theme.textSecondary};

  &:hover {
    background-color: ${(props) => props.theme.surfaceHover};
    color: ${(props) => props.theme.textColor};
  }

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    display: flex;
  }
`;

export const RecordLink = styled(Link)`
  height: 36px;
  padding: 0 14px;
  border-radius: ${layout.radius.md};
  background-color: ${(props) => props.theme.accent};
  color: ${(props) => props.theme.onAccent};
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;

  &:hover {
    background-color: ${(props) => props.theme.accentHover};
  }

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    display: none;
  }
`;

export const MobileLogo = styled(Link)`
  font-family: Poppins, Pretendard, sans-serif;
  font-weight: 600;
  font-size: 18px;
  color: ${(props) => props.theme.textColor};
  display: none;

  span {
    color: ${(props) => props.theme.accent};
  }

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    display: block;
  }
`;

export const Profile = styled(Link)`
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
  color: ${(props) => props.theme.textColor};
  overflow: hidden;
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
