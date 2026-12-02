import { CATEGORIES } from "@/api/const";
import { CloseIcon, SearchIcon } from "@/_shared/icons/line";
import { Chip, ChipRow } from "@/components/Chip/Chip";
import FeedCard from "@/components/FeedCard/FeedCard";
import { MasonryGrid } from "@/components/MasonryGrid/MasonryGrid";
import Modal from "@/components/Modal/Modal";
import { Segment, SegmentedGroup } from "@/components/Segmented/Segmented";
import {
  Card,
  CardTitle,
  EmptyState,
  GhostButton,
  PageBody,
  PrimaryLink,
  Rail,
  SplitMain,
  SplitRow,
  Spacer,
  Subtle,
  VisuallyHidden,
} from "@/components/ui";
import { useFetchFeeds } from "@/hooks/api/useFetchFeed";
import { useRecentSearches } from "@/hooks/useRecentSearches";
import { useSavedRecords } from "@/hooks/useSavedRecords";
import { IFeed } from "@/types/feed";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FeedDetail from "../Feed/FeedDetail";
import {
  BigIcon,
  BigInput,
  BrowseGrid,
  BrowseTile,
  ClearButton,
  Flow,
  KeywordButton,
  Rank,
  RecentChip,
  RecentRemove,
  RecentWord,
  ResultHead,
  SearchLabel,
  Shortcut,
  WrapRow,
} from "./Search.styled";

/** 인기 검색어는 집계 API 가 없어 고정 목록을 쓴다. */
const POPULAR_KEYWORDS = [
  "일출",
  "혼자 여행",
  "노포 맛집",
  "필름 카메라",
  "전시",
  "캠핑",
  "베이킹",
  "등산",
  "플리마켓",
  "독립서점",
];

const SORTS = [
  { key: "relevant", label: "관련도" },
  { key: "latest", label: "최신" },
  { key: "popular", label: "인기" },
] as const;

type SortKey = (typeof SORTS)[number]["key"];

const categories = CATEGORIES.filter(
  (category) => category.interestCode !== "10"
);

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("q") ?? "";

  const [draft, setDraft] = useState(keyword);
  const [sort, setSort] = useState<SortKey>("relevant");
  const [category, setCategory] = useState<string | null>(null);
  const [selected, setSelected] = useState<IFeed | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data } = useFetchFeeds();
  const { recent, push, remove, clear } = useRecentSearches();
  const { isSaved } = useSavedRecords();

  const feeds = data ?? [];
  const query = keyword.trim();

  useEffect(() => {
    setDraft(keyword);
  }, [keyword]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  /** 검색어가 확정될 때만 최근 검색어에 남긴다. */
  useEffect(() => {
    if (query) push(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const hasCategoryData = feeds.some((feed) => !!feed.interests?.length);

  const results = useMemo(() => {
    if (!query) return [];
    const lowered = query.toLowerCase();
    let hits = feeds.filter((feed) =>
      [feed.title, feed.description, feed.placeTitle, feed.recorderName, feed.name]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(lowered)
    );

    if (category && hasCategoryData) {
      hits = hits.filter((feed) =>
        feed.interests?.some((interest) => interest.interestCode === category)
      );
    }

    const sorted = [...hits];
    if (sort === "latest") {
      sorted.sort(
        (a, b) =>
          new Date(b.recordDate).getTime() - new Date(a.recordDate).getTime()
      );
    } else if (sort === "popular") {
      sorted.sort((a, b) => b.recordScore - a.recordScore);
    }
    return sorted;
  }, [feeds, query, category, hasCategoryData, sort]);

  const search = (word: string) => {
    const trimmed = word.trim();
    setCategory(null);
    setSearchParams(trimmed ? { q: trimmed } : {});
  };

  const categoryCount = (code: string) =>
    hasCategoryData
      ? feeds.filter((feed) =>
          feed.interests?.some((interest) => interest.interestCode === code)
        ).length
      : null;

  return (
    <PageBody style={{ paddingTop: 28 }}>
      <SplitRow style={{ gap: 32 }}>
        <SplitMain style={{ gap: 20 }}>
          <SearchLabel>
            <VisuallyHidden>굳이데이 검색</VisuallyHidden>
            <BigIcon>
              <SearchIcon size={20} />
            </BigIcon>
            <BigInput
              ref={inputRef}
              value={draft}
              placeholder="굳이데이, 장소, 키워드로 검색"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") search(draft);
              }}
            />
            {draft && (
              <ClearButton
                type="button"
                aria-label="검색어 지우기"
                onClick={() => {
                  setDraft("");
                  search("");
                  inputRef.current?.focus();
                }}
              >
                <CloseIcon size={16} strokeWidth={2.2} />
              </ClearButton>
            )}
            <Shortcut>⌘K</Shortcut>
          </SearchLabel>

          {query ? (
            <Flow>
              <ResultHead>
                <p>
                  <strong>{query}</strong> 검색 결과 {results.length}건
                </p>
                <Spacer />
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
              </ResultHead>

              {hasCategoryData && (
                <ChipRow>
                  <Chip
                    type="button"
                    $active={!category}
                    onClick={() => setCategory(null)}
                  >
                    전체
                  </Chip>
                  {categories.map((item) => (
                    <Chip
                      key={item.interestCode}
                      type="button"
                      $active={category === item.interestCode}
                      onClick={() => setCategory(item.interestCode)}
                    >
                      {item.interestName}
                    </Chip>
                  ))}
                </ChipRow>
              )}

              {results.length > 0 ? (
                <MasonryGrid>
                  {results.map((feed) => (
                    <FeedCard
                      key={feed.recordNumber}
                      feed={feed}
                      saved={isSaved(feed.recordNumber)}
                      onOpen={setSelected}
                    />
                  ))}
                </MasonryGrid>
              ) : (
                <EmptyState style={{ padding: "72px 24px" }}>
                  <SearchIcon size={40} strokeWidth={1.6} />
                  <strong style={{ fontSize: 16 }}>
                    ‘{query}’에 대한 결과가 없어요
                  </strong>
                  <Subtle>
                    다른 키워드로 찾아보거나, 이 굳이데이를 직접 기록해보세요.
                  </Subtle>
                  <WrapRow>
                    <GhostButton type="button" onClick={() => search("")}>
                      검색어 지우기
                    </GhostButton>
                    <PrimaryLink to="/record">기록하기</PrimaryLink>
                  </WrapRow>
                </EmptyState>
              )}
            </Flow>
          ) : (
            <Flow>
              <CardTitle>카테고리로 둘러보기</CardTitle>
              <BrowseGrid>
                {categories.map((item) => {
                  const count = categoryCount(item.interestCode);
                  return (
                    <BrowseTile
                      key={item.interestCode}
                      type="button"
                      onClick={() => search(item.interestName)}
                    >
                      <strong>{item.interestName}</strong>
                      <span>
                        {count === null
                          ? "둘러보기"
                          : `${count}개의 굳이데이`}
                      </span>
                    </BrowseTile>
                  );
                })}
              </BrowseGrid>
            </Flow>
          )}
        </SplitMain>

        <Rail>
          <Card>
            <ResultHead>
              <CardTitle>최근 검색어</CardTitle>
              <Spacer />
              {recent.length > 0 && (
                <RecentWord type="button" onClick={clear}>
                  전체 삭제
                </RecentWord>
              )}
            </ResultHead>
            {recent.length > 0 ? (
              <WrapRow>
                {recent.map((word) => (
                  <RecentChip key={word}>
                    <RecentWord type="button" onClick={() => search(word)}>
                      {word}
                    </RecentWord>
                    <RecentRemove
                      type="button"
                      aria-label={`${word} 삭제`}
                      onClick={() => remove(word)}
                    >
                      <CloseIcon size={12} strokeWidth={2.6} />
                    </RecentRemove>
                  </RecentChip>
                ))}
              </WrapRow>
            ) : (
              <Subtle>최근 검색한 기록이 없어요.</Subtle>
            )}
          </Card>

          <Card style={{ gap: 4 }}>
            <CardTitle>인기 검색어</CardTitle>
            {POPULAR_KEYWORDS.map((word, index) => (
              <KeywordButton
                key={word}
                type="button"
                onClick={() => search(word)}
              >
                <Rank $top={index < 3}>{index + 1}</Rank>
                {word}
              </KeywordButton>
            ))}
          </Card>
        </Rail>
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

export default Search;
