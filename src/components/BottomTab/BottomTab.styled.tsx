import { layout } from "@/_shared/layout";
import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const Bar = styled.nav`
  display: none;

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 20;
    display: flex;
    background-color: ${(props) => props.theme.surface};
    border-top: 1px solid ${(props) => props.theme.border};
    padding-bottom: env(safe-area-inset-bottom);
  }
`;

export const Tab = styled(NavLink)`
  flex: 1;
  min-height: 56px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 500;
  color: ${(props) => props.theme.textMuted};

  &.active {
    color: ${(props) => props.theme.accent};
  }
`;
