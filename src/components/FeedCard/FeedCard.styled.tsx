import { layout } from "@/_shared/layout";
import { MasonryItem } from "@/components/MasonryGrid/MasonryGrid";
import styled from "styled-components";

export const Item = styled(MasonryItem)`
  &:hover .feed-card__overlay,
  &:focus-visible .feed-card__overlay {
    opacity: 1;
  }

  &:hover .feed-card__title {
    color: ${(props) => props.theme.accent};
  }
`;

export const Media = styled.span`
  position: relative;
  display: block;
  border-radius: ${layout.radius.lg};
  overflow: hidden;
  background-color: ${(props) => props.theme.surface};
  min-height: 120px;

  img,
  video {
    display: block;
    width: 100%;
    height: auto;
  }
`;

export const Overlay = styled.span`
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.15s ease;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0) 40%,
    rgba(0, 0, 0, 0.7)
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 12px;
  color: #ffffff;
`;

export const Place = styled.span`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 600;
`;

export const Badge = styled.span`
  position: absolute;
  left: 10px;
  top: 10px;
  padding: 3px 8px;
  border-radius: ${layout.radius.sm};
  background-color: rgba(22, 23, 31, 0.7);
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
`;

export const SavedBadge = styled.span`
  position: absolute;
  right: 10px;
  top: 10px;
  width: 28px;
  height: 28px;
  border-radius: ${layout.radius.md};
  background-color: rgba(22, 23, 31, 0.72);
  color: ${(props) => props.theme.accent};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Meta = styled.span`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 2px 0;
`;

export const Title = styled.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 1.45;
  transition: color 0.15s ease;
`;

export const Caption = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${(props) => props.theme.textTertiary};
`;

export const ScoreDot = styled.span<{ $color: string }>`
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 50%;
  background-color: ${(props) => props.$color};
`;
