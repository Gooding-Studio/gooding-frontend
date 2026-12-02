import { CATEGORIES } from "@/api/const";
import { Chip, ChipRow } from "@/components/Chip/Chip";
import FeedCard from "@/components/FeedCard/FeedCard";
import { MasonryGrid } from "@/components/MasonryGrid/MasonryGrid";
import Modal from "@/components/Modal/Modal";
import { Segment, SegmentedGroup } from "@/components/Segmented/Segmented";
import Spinner from "@/components/Spinner";
import {
  EmptyState,
  PageBody,
  PrimaryLink,
  SplitMain,
  SplitRow,
  Subtle,
} from "@/components/ui";
import { useFetchFeeds } from "@/hooks/api/useFetchFeed";
import { useSavedRecords } from "@/hooks/useSavedRecords";
import { IFeed } from "@/types/feed";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FeedDetail from "./FeedDetail";
import FeedRail from "./FeedRail";
import { Notice, Toolbar } from "./Feed.styled";

const SORTS = [
  { key: "latest", label: "최신" },
  { key: "recommend", label: "추천" },
  { key: "popular", label: "인기" },
] as const;

type SortKey = (typeof SORTS)[number]["key"];

const categories = CATEGORIES.filter(
  (category) => category.interestCode !== "10"
);

const Feed = () => {
  const { data, isLoading, isError } = useFetchFeeds();
  const [sort, setSort] = useState<SortKey>("latest");
  const [selected, setSelected] = useState<IFeed | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { isSaved } = useSavedRecords();

  const category = searchParams.get("category");
  const feeds = data ?? [];

  /**
   * 피드 API 응답에 카테고리(interests)가 아직 없다. 한 건이라도 들어오면 필터를 적용하고,
   * 전혀 없으면 필터를 건너뛰고 안내만 띄운다.
   */
  const hasCategoryData = feeds.some((feed) => !!feed.interests?.length);

  const visible = useMemo(() => {
    const filtered =
      category && hasCategoryData
        ? feeds.filter((feed) =>
            feed.interests?.some(
              (interest) => interest.interestCode === category
            )
          )
        : feeds;

    const sorted = [...filtered];
    if (sort === "latest") {
      sorted.sort(
        (a, b) =>
          new Date(b.recordDate).getTime() - new Date(a.recordDate).getTime()
      );
    } else if (sort === "popular") {
      sorted.sort((a, b) => b.recordScore - a.recordScore);
    }
    // "추천" 은 서버가 준 순서를 그대로 쓴다
    return sorted;
  }, [feeds, category, hasCategoryData, sort]);

  const pickCategory = (code: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (code) next.set("category", code);
    else next.delete("category");
    setSearchParams(next);
  };

  if (isLoading) {
    return (
      <PageBody>
        <Spinner />
      </PageBody>
    );
  }

  if (isError) {
    return (
      <PageBody>
        <EmptyState>
          <strong>피드를 불러오지 못했어요</strong>
          <Subtle>잠시 뒤에 다시 시도해주세요.</Subtle>
        </EmptyState>
      </PageBody>
    );
  }

  return (
    <PageBody>
      <Toolbar>
        <SegmentedGroup role="tablist">
          {SORTS.map((option) => (
            <Segment
              key={option.key}
              role="tab"
              type="button"
              aria-selected={sort === option.key}
              $active={sort === option.key}
              onClick={() => setSort(option.key)}
            >
              {option.label}
            </Segment>
          ))}
        </SegmentedGroup>
        <ChipRow>
          <Chip
            type="button"
            $active={!category}
            onClick={() => pickCategory(null)}
          >
            전체
          </Chip>
          {categories.map((item) => (
            <Chip
              key={item.interestCode}
              type="button"
              $active={category === item.interestCode}
              onClick={() => pickCategory(item.interestCode)}
            >
              {item.interestName}
            </Chip>
          ))}
        </ChipRow>
      </Toolbar>

      {category && !hasCategoryData && (
        <Notice>
          피드 API 응답에 카테고리 정보가 아직 없어 전체 굳이데이를 보여주고
          있어요.
        </Notice>
      )}

      <SplitRow>
        <SplitMain>
          {visible.length > 0 ? (
            <MasonryGrid>
              {visible.map((feed) => (
                <FeedCard
                  key={feed.recordNumber}
                  feed={feed}
                  saved={isSaved(feed.recordNumber)}
                  onOpen={setSelected}
                />
              ))}
            </MasonryGrid>
          ) : (
            <EmptyState>
              <strong>아직 굳이데이가 없어요</strong>
              <Subtle>첫 번째 굳이데이를 남겨보세요.</Subtle>
              <PrimaryLink to="/record">기록하기</PrimaryLink>
            </EmptyState>
          )}
        </SplitMain>
        <FeedRail feeds={feeds} onOpen={setSelected} />
      </SplitRow>

      {selected && (
        <Modal
          label={selected.title}
          maxWidth={1040}
          onClose={() => setSelected(null)}
        >
          <FeedDetail feed={selected} onClose={() => setSelected(null)} />
        </Modal>
      )}
    </PageBody>
  );
};

export default Feed;
