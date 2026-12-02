import { romanceStepColors, romanceStepLabels } from "@/_shared/colors";
import { WEEKDAYS } from "@/_shared/date/month";
import { CalendarIcon, ChevronDownIcon, PinIcon, TrashIcon } from "@/_shared/icons/line";
import { levelOf } from "@/_shared/level";
import { userAtom } from "@/atoms/user";
import FeedCard from "@/components/FeedCard/FeedCard";
import { MasonryGrid } from "@/components/MasonryGrid/MasonryGrid";
import Modal from "@/components/Modal/Modal";
import MonthCalendar from "@/components/MonthCalendar/MonthCalendar";
import { Segment, SegmentedGroup } from "@/components/Segmented/Segmented";
import Spinner from "@/components/Spinner";
import {
  Card,
  CardTitle,
  DangerButton,
  EmptyState,
  GhostButton,
  IconButton,
  PageBody,
  PageTitle,
  PrimaryLink,
  Rail,
  Spacer,
  SplitMain,
  SplitRow,
  Subtle,
} from "@/components/ui";
import { useFetchFeeds } from "@/hooks/api/useFetchFeed";
import { useDeleteRecord, useFetchRecord } from "@/hooks/api/useFetchRecord";
import { useSavedRecords } from "@/hooks/useSavedRecords";
import { IFeed } from "@/types/feed";
import { IRecord } from "@/types/record";
import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useRecoilValue } from "recoil";
import FeedDetail from "../Feed/FeedDetail";
import CumulativeChart from "./CumulativeChart";
import {
  BarFill,
  BarRow,
  BarTrack,
  Bento,
  BigAvatar,
  CategoryTag,
  Delta,
  DialogActions,
  DialogBody,
  Hero,
  Legend,
  LevelName,
  MetaLine,
  MonthOption,
  MonthPopover,
  Progress,
  ProgressFill,
  ProfileRow,
  Ramp,
  RecordRow,
  RowBody,
  RowFoot,
  RowThumb,
  RowTop,
  TabRow,
  Tile,
  TileHead,
  TileLabel,
} from "./MyRecord.styled";

const stepOf = (score: number) => Math.min(5, Math.max(1, Math.round(score)));

const MyRecord = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isSavedTab = location.pathname.startsWith("/my/saved");

  const userProfile = useRecoilValue(userAtom);
  const { data, isLoading } = useFetchRecord();
  const { data: feedData } = useFetchFeeds();
  const { mutate: deleteRecord, isPending: isDeleting } = useDeleteRecord();
  const { saved, isSaved } = useSavedRecords();

  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [monthOpen, setMonthOpen] = useState(false);
  const [confirmTarget, setConfirmTarget] = useState<IRecord | null>(null);
  const [selectedFeed, setSelectedFeed] = useState<IFeed | null>(null);

  const records = data ?? [];
  const year = now.getFullYear();
  const level = levelOf(records.length);

  const thisYear = useMemo(
    () =>
      records.filter(
        (record) => new Date(record.recordDate).getFullYear() === year
      ),
    [records, year]
  );

  /** 1월 ~ 12월 누적 기록 수 */
  const cumulative = useMemo(() => {
    const perMonth = Array.from({ length: 12 }, () => 0);
    thisYear.forEach((record) => {
      perMonth[new Date(record.recordDate).getMonth()] += 1;
    });
    let running = 0;
    return perMonth.map((count) => (running += count));
  }, [thisYear]);

  const monthlyCount = (target: number) =>
    thisYear.filter((record) => new Date(record.recordDate).getMonth() === target)
      .length;

  const thisMonthCount = monthlyCount(now.getMonth());
  const lastMonthCount = now.getMonth() > 0 ? monthlyCount(now.getMonth() - 1) : 0;
  const delta = thisMonthCount - lastMonthCount;

  /** 아래 두 지표는 API 응답에 필드가 들어오면 자동으로 나타난다. */
  const scored = records.filter((record) => typeof record.recordScore === "number");
  const averageScore = scored.length
    ? scored.reduce((sum, record) => sum + (record.recordScore ?? 0), 0) /
      scored.length
    : null;

  const categoryBars = useMemo(() => {
    const tally = new Map<string, number>();
    records.forEach((record) => {
      record.interests?.forEach((interest) => {
        tally.set(
          interest.interestName,
          (tally.get(interest.interestName) ?? 0) + 1
        );
      });
    });
    return [...tally.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count }));
  }, [records]);

  const monthRecords = useMemo(
    () =>
      thisYear
        .filter((record) => new Date(record.recordDate).getMonth() === month)
        .sort(
          (a, b) =>
            new Date(b.recordDate).getTime() - new Date(a.recordDate).getTime()
        ),
    [thisYear, month]
  );

  const markedDays = monthRecords.map((record) =>
    new Date(record.recordDate).getDate()
  );

  const savedFeeds = useMemo(
    () => (feedData ?? []).filter((feed) => saved.includes(feed.recordNumber)),
    [feedData, saved]
  );

  const monthAverage = (() => {
    const withScore = monthRecords.filter(
      (record) => typeof record.recordScore === "number"
    );
    if (!withScore.length) return null;
    return (
      withScore.reduce((sum, record) => sum + (record.recordScore ?? 0), 0) /
      withScore.length
    );
  })();

  if (isLoading) {
    return (
      <PageBody>
        <Spinner />
      </PageBody>
    );
  }

  return (
    <PageBody>
      <PageTitle>마이 굳잉</PageTitle>

      <Bento>
        <Tile $wide style={{ gap: 16 }}>
          <ProfileRow>
            <BigAvatar
              style={
                userProfile?.imageUrl
                  ? { backgroundImage: `url(${userProfile.imageUrl})` }
                  : undefined
              }
            >
              {!userProfile?.imageUrl &&
                (userProfile?.name?.slice(0, 1) || "굳")}
            </BigAvatar>
            <div style={{ minWidth: 0 }}>
              <strong style={{ fontSize: 17 }}>
                {userProfile?.name || "굳잉러"}
              </strong>
              <LevelName>{level.label}</LevelName>
            </div>
            <Spacer />
            <GhostButton type="button" onClick={() => navigate("/setting")}>
              프로필 편집
            </GhostButton>
          </ProfileRow>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <MetaLine>
              <span>{level.next ? `${level.next.label}까지` : "최고 레벨"}</span>
              <strong>
                {level.next ? `${level.next.remain}개 남음` : "달성"}
              </strong>
            </MetaLine>
            <Progress>
              <ProgressFill $ratio={level.progress} />
            </Progress>
            <span style={{ fontSize: 11, color: "#8E9096" }}>
              기록 {records.length}개
            </span>
          </div>
        </Tile>

        <Tile>
          <TileLabel>이번 달 기록</TileLabel>
          <Hero>
            <strong>{thisMonthCount}</strong>
            <span>개</span>
          </Hero>
          <Delta $up={delta > 0}>
            {delta === 0
              ? "지난달과 같아요"
              : delta > 0
              ? `지난달보다 ${delta}개 많아요`
              : `지난달보다 ${Math.abs(delta)}개 적어요`}
          </Delta>
        </Tile>

        {averageScore !== null && (
          <Tile>
            <TileLabel>평균 낭만 지수</TileLabel>
            <Hero>
              <strong>{averageScore.toFixed(1)}</strong>
              <span>/ 5</span>
            </Hero>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <Ramp />
              <span style={{ fontSize: 12, color: "#C9CBCF" }}>
                {romanceStepLabels[stepOf(averageScore) - 1]}
              </span>
            </div>
          </Tile>
        )}

        <Tile $wide>
          <TileHead>
            <TileLabel>누적 기록</TileLabel>
            <span className="note">{year}년 1월 → 12월</span>
          </TileHead>
          <CumulativeChart cumulative={cumulative} year={year} />
        </Tile>

        {categoryBars.length > 0 && (
          <Tile $wide>
            <TileHead>
              <TileLabel>카테고리</TileLabel>
              <span className="note">기록 {records.length}개 기준</span>
            </TileHead>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {categoryBars.map((bar) => (
                <BarRow
                  key={bar.name}
                  title={`${bar.name} ${bar.count}개 · 전체의 ${Math.round(
                    (bar.count / Math.max(1, records.length)) * 100
                  )}%`}
                >
                  <span className="name">{bar.name}</span>
                  <BarTrack>
                    <BarFill $ratio={bar.count / categoryBars[0].count} />
                  </BarTrack>
                  <span className="value">{bar.count}</span>
                </BarRow>
              ))}
            </div>
          </Tile>
        )}
      </Bento>

      <TabRow>
        <SegmentedGroup role="tablist">
          <Segment
            role="tab"
            type="button"
            aria-selected={!isSavedTab}
            $active={!isSavedTab}
            onClick={() => navigate("/my/record")}
          >
            타임라인
          </Segment>
          <Segment
            role="tab"
            type="button"
            aria-selected={isSavedTab}
            $active={isSavedTab}
            onClick={() => navigate("/my/saved")}
          >
            저장함
          </Segment>
        </SegmentedGroup>
        <Spacer />
        {!isSavedTab && (
          <GhostButton
            type="button"
            onClick={() => setMonthOpen((prev) => !prev)}
          >
            <CalendarIcon size={16} />
            {year}년 {month + 1}월
            <ChevronDownIcon size={14} />
          </GhostButton>
        )}
        {monthOpen && (
          <MonthPopover>
            {Array.from({ length: 12 }, (_, index) => (
              <MonthOption
                key={index}
                type="button"
                $active={month === index}
                onClick={() => {
                  setMonth(index);
                  setMonthOpen(false);
                }}
              >
                {index + 1}월
              </MonthOption>
            ))}
          </MonthPopover>
        )}
      </TabRow>

      {isSavedTab ? (
        savedFeeds.length > 0 ? (
          <MasonryGrid>
            {savedFeeds.map((feed) => (
              <FeedCard
                key={feed.recordNumber}
                feed={feed}
                saved={isSaved(feed.recordNumber)}
                onOpen={setSelectedFeed}
              />
            ))}
          </MasonryGrid>
        ) : (
          <EmptyState>
            <strong style={{ fontSize: 15 }}>저장한 굳이데이가 없어요</strong>
            <Subtle>피드에서 마음에 드는 기록을 저장해보세요.</Subtle>
            <PrimaryLink to="/feed">피드 보기</PrimaryLink>
          </EmptyState>
        )
      ) : (
        <SplitRow>
          <SplitMain style={{ gap: 12 }}>
            {monthRecords.length > 0 ? (
              monthRecords.map((record) => {
                const date = new Date(record.recordDate);
                const cover = record.images?.[0];
                return (
                  <RecordRow key={record.recordNumber}>
                    <RowThumb
                      style={
                        cover
                          ? { backgroundImage: `url(${cover.path})` }
                          : undefined
                      }
                    >
                      {record.images?.length > 0 && (
                        <span>
                          {cover?.type?.startsWith("video")
                            ? "영상"
                            : `사진 ${record.images.length}`}
                        </span>
                      )}
                    </RowThumb>
                    <RowBody>
                      <RowTop>
                        <strong>
                          {date.getDate()}일 ({WEEKDAYS[date.getDay()]})
                        </strong>
                        {record.interests?.map((interest) => (
                          <CategoryTag key={interest.interestCode}>
                            {interest.interestName}
                          </CategoryTag>
                        ))}
                        <Spacer />
                        <IconButton
                          type="button"
                          aria-label={`${record.title} 삭제`}
                          onClick={() => setConfirmTarget(record)}
                        >
                          <TrashIcon size={16} />
                        </IconButton>
                      </RowTop>
                      <h3>{record.title}</h3>
                      {record.description && <p>{record.description}</p>}
                      <RowFoot>
                        {record.placeTitle && (
                          <span className="place">
                            <PinIcon size={12} strokeWidth={2.4} />
                            {record.placeTitle}
                          </span>
                        )}
                        {typeof record.recordScore === "number" && (
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 5,
                              color: "#C9CBCF",
                            }}
                          >
                            <span
                              style={{
                                width: 8,
                                height: 8,
                                borderRadius: 4,
                                backgroundColor:
                                  romanceStepColors[
                                    stepOf(record.recordScore) - 1
                                  ],
                              }}
                            />
                            {romanceStepLabels[stepOf(record.recordScore) - 1]}
                          </span>
                        )}
                      </RowFoot>
                    </RowBody>
                  </RecordRow>
                );
              })
            ) : (
              <EmptyState>
                <CalendarIcon size={40} strokeWidth={1.6} />
                <strong style={{ fontSize: 15 }}>
                  {year}년 {month + 1}월에는 기록이 없어요
                </strong>
                <Subtle>굳이 해본 하루가 있다면 지금 남겨주세요.</Subtle>
                <PrimaryLink to="/record">기록하기</PrimaryLink>
              </EmptyState>
            )}
          </SplitMain>

          <Rail>
            <Card>
              {/* 달 제목은 MonthCalendar 가 직접 그린다 */}
              <MonthCalendar year={year} month={month} markedDays={markedDays} />
              <Legend>
                <span className="dot" />
                기록한 날
              </Legend>
            </Card>
            <Card>
              <CardTitle>이 달 요약</CardTitle>
              <MetaLine>
                <span>기록</span>
                <strong>{monthRecords.length}개</strong>
              </MetaLine>
              {monthAverage !== null && (
                <MetaLine>
                  <span>평균 낭만</span>
                  <strong>{monthAverage.toFixed(1)} / 5</strong>
                </MetaLine>
              )}
            </Card>
          </Rail>
        </SplitRow>
      )}

      {confirmTarget && (
        <Modal label="기록 삭제" onClose={() => setConfirmTarget(null)} maxWidth={380}>
          <DialogBody>
            <h2>기록을 삭제할까요?</h2>
            <Subtle>
              삭제한 기록은 되돌릴 수 없고, 받은 낭만 평가도 함께 사라져요.
            </Subtle>
            <DialogActions>
              <GhostButton type="button" onClick={() => setConfirmTarget(null)}>
                취소
              </GhostButton>
              <DangerButton
                type="button"
                disabled={isDeleting}
                onClick={() =>
                  deleteRecord(confirmTarget.recordNumber, {
                    onSuccess: () => setConfirmTarget(null),
                  })
                }
              >
                {isDeleting ? "삭제 중…" : "삭제"}
              </DangerButton>
            </DialogActions>
          </DialogBody>
        </Modal>
      )}

      {selectedFeed && (
        <Modal
          label={selectedFeed.title}
          maxWidth={1040}
          onClose={() => setSelectedFeed(null)}
        >
          <FeedDetail feed={selectedFeed} onClose={() => setSelectedFeed(null)} />
        </Modal>
      )}
    </PageBody>
  );
};

export default MyRecord;
