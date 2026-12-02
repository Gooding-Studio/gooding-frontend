import { romanceStepColors, romanceStepLabels } from "@/_shared/colors";
import {
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from "@/_shared/icons/line";
import RomanceRating from "@/components/RomanceRating/RomanceRating";
import { IconButton } from "@/components/ui";
import { useRomanceVotes } from "@/hooks/useRomanceVotes";
import { useSavedRecords } from "@/hooks/useSavedRecords";
import { IFeed } from "@/types/feed";
import { format } from "date-fns";
import { useState } from "react";
import {
  AuthorScore,
  Avatar,
  Body,
  Head,
  Layout,
  MediaCount,
  MediaNav,
  MediaPane,
  SaveButton,
  ScoreDot,
  Title,
  Who,
  Description,
  RatingBlock,
} from "./FeedDetail.styled";

interface FeedDetailProps {
  feed: IFeed;
  onClose: () => void;
}

const formatDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : format(date, "yyyy.MM.dd");
};

const stepOf = (score: number) => Math.min(5, Math.max(1, Math.round(score)));

const FeedDetail: React.FC<FeedDetailProps> = ({ feed, onClose }) => {
  const [index, setIndex] = useState(0);
  const { isSaved, toggleSaved } = useSavedRecords();
  const { voteOf, vote } = useRomanceVotes();

  const images = feed.images ?? [];
  const current = images[index];
  const saved = isSaved(feed.recordNumber);
  const authorStep = stepOf(feed.recordScore);

  return (
    <Layout>
      <MediaPane>
        {current &&
          (current.type?.startsWith("video") ? (
            <video src={current.path} controls playsInline />
          ) : (
            <img src={current.path} alt="" />
          ))}
        {images.length > 1 && (
          <>
            <MediaNav
              type="button"
              $side="left"
              aria-label="이전 사진"
              onClick={() =>
                setIndex((prev) => (prev - 1 + images.length) % images.length)
              }
            >
              <ChevronLeftIcon size={16} />
            </MediaNav>
            <MediaNav
              type="button"
              $side="right"
              aria-label="다음 사진"
              onClick={() => setIndex((prev) => (prev + 1) % images.length)}
            >
              <ChevronRightIcon size={16} />
            </MediaNav>
            <MediaCount>
              {index + 1} / {images.length}
            </MediaCount>
          </>
        )}
      </MediaPane>

      <Body>
        <Head>
          <Avatar
            style={
              feed.imageUrl ? { backgroundImage: `url(${feed.imageUrl})` } : undefined
            }
          >
            {!feed.imageUrl &&
              (feed.recorderName || feed.name || "굳").slice(0, 1)}
          </Avatar>
          <Who>
            <strong>{feed.recorderName || feed.name}</strong>
            <span>
              {[feed.placeTitle, formatDate(feed.recordDate)]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </Who>
          <SaveButton
            type="button"
            $saved={saved}
            aria-label={saved ? "저장 취소" : "저장"}
            aria-pressed={saved}
            onClick={() => toggleSaved(feed.recordNumber)}
          >
            <BookmarkIcon size={18} />
          </SaveButton>
          <IconButton type="button" aria-label="닫기" onClick={onClose}>
            <CloseIcon size={18} />
          </IconButton>
        </Head>

        <Title>{feed.title}</Title>
        {feed.description && <Description>{feed.description}</Description>}

        <RatingBlock>
          <RomanceRating
            value={voteOf(feed.recordNumber)}
            onChange={(score) => vote(feed.recordNumber, score)}
            showRamp={false}
          />
          <AuthorScore>
            <ScoreDot $color={romanceStepColors[authorStep - 1]} />
            작성자의 낭만 평가 · {romanceStepLabels[authorStep - 1]}
          </AuthorScore>
        </RatingBlock>
      </Body>
    </Layout>
  );
};

export default FeedDetail;
