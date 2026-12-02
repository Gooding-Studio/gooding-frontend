import { layout } from "@/_shared/layout";
import styled from "styled-components";
import { Link, NavLink } from "react-router-dom";

export const Aside = styled.aside`
  width: ${layout.sidebarWidth}px;
  flex: none;
  padding: 20px 12px;
  border-right: 1px solid ${(props) => props.theme.border};
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow-y: auto;

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    display: none;
  }
`;

export const Logo = styled(Link)`
  font-family: Poppins, Pretendard, sans-serif;
  font-weight: 600;
  font-size: 20px;
  letter-spacing: -0.2px;
  padding: 0 10px;
  color: ${(props) => props.theme.textColor};

  span {
    color: ${(props) => props.theme.accent};
  }
`;

export const Group = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const GroupLabel = styled.span`
  padding: 0 10px 6px;
  font-size: 12px;
  color: ${(props) => props.theme.textMuted};
`;

const menuStyle = `
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 10px;
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.15s ease, color 0.15s ease;
`;

export const Menu = styled(NavLink)`
  ${menuStyle}
  border-radius: ${layout.radius.md};
  color: ${(props) => props.theme.textTertiary};

  &:hover,
  &.active {
    background-color: ${(props) => props.theme.surfaceHover};
    color: ${(props) => props.theme.textColor};
  }
`;

/**
 * 카테고리 메뉴. NavLink 는 쿼리스트링을 보지 않아 /feed?category=.. 를 모두 활성으로
 * 처리하므로, 활성 여부를 직접 넘긴다.
 */
export const CategoryMenu = styled(Link)<{ $active: boolean }>`
  ${menuStyle}
  border-radius: ${layout.radius.md};
  color: ${(props) =>
    props.$active ? props.theme.textColor : props.theme.textTertiary};
  background-color: ${(props) =>
    props.$active ? props.theme.surfaceHover : "transparent"};

  &:hover {
    background-color: ${(props) => props.theme.surfaceHover};
    color: ${(props) => props.theme.textColor};
  }
`;
