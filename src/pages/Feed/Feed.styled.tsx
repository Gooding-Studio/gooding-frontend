import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`;

export const Notice = styled.p`
  margin: 0;
  padding: 10px 14px;
  border-radius: ${layout.radius.md};
  background-color: ${(props) => props.theme.surface};
  border: 1px solid ${(props) => props.theme.border};
  font-size: 12px;
  color: ${(props) => props.theme.textTertiary};
`;

export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
`;

export const StatBox = styled.div`
  background-color: ${(props) => props.theme.surface};
  border-radius: ${layout.radius.md};
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;

  span {
    font-size: 12px;
    color: ${(props) => props.theme.textTertiary};
  }

  strong {
    font-size: 18px;
  }
`;

export const ProfileRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const AvatarCircle = styled.span`
  width: 36px;
  height: 36px;
  flex: none;
  border-radius: 50%;
  background-color: ${(props) => props.theme.borderHover};
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
`;

export const LevelName = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: ${(props) => props.theme.accent};
`;

export const RankRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 34px;
  font-size: 14px;
  color: ${(props) => props.theme.textSecondary};
`;

export const Rank = styled.span<{ $top: boolean }>`
  width: 14px;
  flex: none;
  font-weight: 700;
  color: ${(props) => (props.$top ? props.theme.accent : props.theme.textTertiary)};
`;

export const RecommendRow = styled.button`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 0;
  border: 0;
  background: none;
  color: ${(props) => props.theme.textColor};
  text-align: left;
  cursor: pointer;

  &:hover strong {
    color: ${(props) => props.theme.accent};
  }
`;

export const Thumb = styled.span`
  width: 48px;
  height: 48px;
  flex: none;
  border-radius: ${layout.radius.md};
  background-color: ${(props) => props.theme.surface};
  background-size: cover;
  background-position: center;
`;

export const RecommendMeta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;

  strong {
    font-size: 13px;
    font-weight: 600;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    transition: color 0.15s ease;
  }

  span {
    font-size: 12px;
    color: ${(props) => props.theme.textTertiary};
  }
`;
