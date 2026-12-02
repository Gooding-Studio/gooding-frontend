import { layout } from "@/_shared/layout";
import styled from "styled-components";

export const Bento = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: ${layout.breakpoint.tablet}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Tile = styled.section<{ $wide?: boolean }>`
  grid-column: span ${(props) => (props.$wide ? 2 : 1)};
  border: 1px solid ${(props) => props.theme.border};
  border-radius: ${layout.radius.lg};
  background-color: ${(props) => props.theme.surface};
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    grid-column: span 1;
  }
`;

export const TileLabel = styled.h2`
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: ${(props) => props.theme.textTertiary};
`;

export const TileHead = styled.div`
  display: flex;
  align-items: baseline;
  gap: 8px;

  span.note {
    font-size: 12px;
    color: ${(props) => props.theme.textMuted};
  }
`;

export const Hero = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;

  strong {
    font-size: 38px;
    line-height: 1;
    font-weight: 700;
  }

  span {
    font-size: 14px;
    color: ${(props) => props.theme.textTertiary};
  }
`;

export const Delta = styled.span<{ $up: boolean }>`
  font-size: 12px;
  font-weight: 600;
  color: ${(props) =>
    props.$up ? props.theme.accent : props.theme.textTertiary};
`;

export const ProfileRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const BigAvatar = styled.span`
  width: 56px;
  height: 56px;
  flex: none;
  border-radius: 50%
  ;
  background-color: ${(props) => props.theme.borderHover};
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
`;

export const LevelName = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${(props) => props.theme.accent};
  margin-top: 3px;
`;

export const Progress = styled.span`
  display: block;
  height: 8px;
  border-radius: 4px;
  background-color: ${(props) => props.theme.border};
  overflow: hidden;
`;

export const ProgressFill = styled.span<{ $ratio: number }>`
  display: block;
  height: 100%;
  width: ${(props) => Math.round(props.$ratio * 100)}%;
  background-color: ${(props) => props.theme.accent};
  border-radius: 0 4px 4px 0;
`;

export const MetaLine = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 12px;

  span {
    color: ${(props) => props.theme.textTertiary};
  }
`;

export const BarRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  span.name {
    width: 48px;
    flex: none;
    font-size: 12px;
    color: ${(props) => props.theme.textSecondary};
  }

  span.value {
    width: 22px;
    flex: none;
    text-align: right;
    font-size: 12px;
    font-weight: 600;
  }
`;

export const BarTrack = styled.span`
  flex: 1;
  min-width: 0;
  height: 10px;
  border-radius: 5px;
  background-color: ${(props) => props.theme.border};
  overflow: hidden;
`;

export const BarFill = styled.span<{ $ratio: number }>`
  display: block;
  height: 100%;
  width: ${(props) => Math.max(2, Math.round(props.$ratio * 100))}%;
  background-color: ${(props) => props.theme.accent};
  border-radius: 0 4px 4px 0;
`;

export const Ramp = styled.span`
  display: block;
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(90deg, #fe5fd3, #c4c6f2, #3cefa3);
`;

export const TabRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  position: relative;
`;

export const MonthPopover = styled.div`
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  z-index: 15;
  width: 232px;
  background-color: ${(props) => props.theme.surface};
  border: 1px solid ${(props) => props.theme.borderStrong};
  border-radius: ${layout.radius.lg};
  padding: 12px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.4);
`;

export const MonthOption = styled.button<{ $active: boolean }>`
  height: 34px;
  border: 0;
  border-radius: ${layout.radius.md};
  background-color: ${(props) =>
    props.$active ? props.theme.accent : props.theme.border};
  color: ${(props) =>
    props.$active ? props.theme.onAccent : props.theme.textColor};
  font-size: 13px;
  font-weight: ${(props) => (props.$active ? 700 : 500)};
  cursor: pointer;

  &:hover {
    filter: brightness(1.2);
  }
`;

export const RecordRow = styled.article`
  display: flex;
  gap: 16px;
  padding: 14px;
  border: 1px solid ${(props) => props.theme.border};
  border-radius: ${layout.radius.lg};
  background-color: ${(props) => props.theme.surface};

  &:hover {
    border-color: ${(props) => props.theme.borderStrong};
  }
`;

export const RowThumb = styled.span`
  width: 148px;
  height: 112px;
  flex: none;
  border-radius: ${layout.radius.md};
  background-color: ${(props) => props.theme.bgColor};
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: flex-end;
  padding: 8px;

  span {
    font-size: 11px;
    font-weight: 600;
    color: #ffffff;
    background-color: rgba(22, 23, 31, 0.72);
    padding: 2px 7px;
    border-radius: 5px;
  }

  @media (max-width: ${layout.breakpoint.mobile - 1}px) {
    width: 96px;
    height: 96px;
  }
`;

export const RowBody = styled.div`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;

  h3 {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    line-height: 1.45;
  }

  p {
    margin: 0;
    font-size: 13px;
    line-height: 1.6;
    color: ${(props) => props.theme.textTertiary};
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
`;

export const RowTop = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  strong {
    font-size: 13px;
    color: ${(props) => props.theme.accent};
  }
`;

export const CategoryTag = styled.span`
  padding: 2px 8px;
  border-radius: ${layout.radius.sm};
  background-color: ${(props) => props.theme.border};
  font-size: 11px;
  color: ${(props) => props.theme.textSecondary};
`;

export const RowFoot = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: ${(props) => props.theme.textMuted};

  span.place {
    display: flex;
    align-items: center;
    gap: 4px;
  }
`;

export const DialogBody = styled.div`
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  h2 {
    margin: 0;
    font-size: 17px;
    font-weight: 700;
  }
`;

export const DialogActions = styled.div`
  display: flex;
  gap: 8px;
  padding-top: 12px;

  > * {
    flex: 1;
    height: 42px;
  }
`;

export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: ${(props) => props.theme.textMuted};

  span.dot {
    width: 10px;
    height: 10px;
    border-radius: 3px;
    background-color: ${(props) => props.theme.accent};
  }
`;
