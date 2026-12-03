import { romanceStepColors, romanceStepLabels } from "@/_shared/colors";
import { BookmarkIcon, PinIcon } from "@/_shared/icons/line";
import { IFeed } from "@/types/feed";
import {
  Badge,
  Caption,
  Item,
  Media,
  Meta,
  Overlay,
  Place,
  PlayBadge,
  SavedBadge,
  ScoreDot,
  Title,
} from "./FeedCard.styled";

interface FeedCardProps {
  feed: IFeed;
  onOpen: (feed: IFeed) => void;
  saved?: boolean;
}

/** 낭만 점수는 1~5. 범위를 벗어난 값은 양 끝으로 자른다. */
const stepOf = (score: number) => Math.min(5, Math.max(1, Math.round(score)));

const FeedCard: React.FC<FeedCardProps> = ({ feed, onOpen, saved }) => {
  const cover = feed.images?.[0];
  const isVideo = !!cover?.type?.startsWith("video");
  const step = stepOf(feed.recordScore);
  const mediaCount = feed.images?.length ?? 0;

  return (
    <Item type="button" onClick={() => onOpen(feed)} aria-label={feed.title}>
      <Media>
        {cover ? (
          isVideo ? (
            // #t=0.1 을 붙여야 첫 프레임을 썸네일로 그린다 (없으면 빈 칸으로 보인다)
            <video
              src={`${cover.path}#t=0.1`}
              muted
              playsInline
              preload="metadata"
            />
          ) : (
            <img src={cover.path} alt="" loading="lazy" />
          )
        ) : null}
        <Overlay className="feed-card__overlay">
          {feed.placeTitle && (
            <Place>
              <PinIcon size={12} strokeWidth={2.4} />
              {feed.placeTitle}
            </Place>
          )}
        </Overlay>
        {isVideo && (
          <PlayBadge>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M8 5.5v13l11-6.5z" />
            </svg>
          </PlayBadge>
        )}
        {(mediaCount > 1 || isVideo) && (
          <Badge>{isVideo ? "영상" : `사진 ${mediaCount}`}</Badge>
        )}
        {saved && (
          <SavedBadge>
            <BookmarkIcon size={14} />
          </SavedBadge>
        )}
      </Media>
      <Meta>
        <Title className="feed-card__title">{feed.title}</Title>
        <Caption>
          <ScoreDot $color={romanceStepColors[step - 1]} />
          {romanceStepLabels[step - 1]} · {feed.recorderName || feed.name}
        </Caption>
      </Meta>
    </Item>
  );
};

export default FeedCard;
