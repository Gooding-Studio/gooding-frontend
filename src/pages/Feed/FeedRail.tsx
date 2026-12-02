import { levelOf } from "@/_shared/level";
import { userAtom } from "@/atoms/user";
import { Card, CardTitle, Rail } from "@/components/ui";
import { useFetchRecord } from "@/hooks/api/useFetchRecord";
import { IFeed } from "@/types/feed";
import { useRecoilValue } from "recoil";
import {
  AvatarCircle,
  LevelName,
  ProfileRow,
  Rank,
  RankRow,
  RecommendMeta,
  RecommendRow,
  StatBox,
  StatGrid,
  Thumb,
} from "./Feed.styled";

/** 인기 검색어는 집계 API 가 없어 고정 목록을 쓴다. */
const POPULAR_KEYWORDS = [
  "일출",
  "혼자 여행",
  "노포 맛집",
  "필름 카메라",
  "전시",
];

interface FeedRailProps {
  feeds: IFeed[];
  onOpen: (feed: IFeed) => void;
}

const FeedRail: React.FC<FeedRailProps> = ({ feeds, onOpen }) => {
  const userProfile = useRecoilValue(userAtom);
  const { data: myRecords } = useFetchRecord();

  const records = myRecords ?? [];
  const level = levelOf(records.length);

  const now = new Date();
  const thisMonthCount = records.filter((record) => {
    const date = new Date(record.recordDate);
    return (
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth()
    );
  }).length;

  const recommendations = [...feeds]
    .sort((a, b) => b.recordScore - a.recordScore)
    .slice(0, 3);

  return (
    <Rail>
      <Card>
        <ProfileRow>
          <AvatarCircle
            style={
              userProfile?.imageUrl
                ? { backgroundImage: `url(${userProfile.imageUrl})` }
                : undefined
            }
          >
            {!userProfile?.imageUrl && (userProfile?.name?.slice(0, 1) || "굳")}
          </AvatarCircle>
          <div>
            <strong style={{ fontSize: 14 }}>
              {userProfile?.name || "굳잉러"}
            </strong>
            <div>
              <LevelName>{level.label}</LevelName>
            </div>
          </div>
        </ProfileRow>
        <StatGrid>
          <StatBox>
            <span>{now.getMonth() + 1}월 기록</span>
            <strong>{thisMonthCount}개</strong>
          </StatBox>
          <StatBox>
            <span>다음 레벨까지</span>
            <strong>{level.next ? `${level.next.remain}개` : "최고 레벨"}</strong>
          </StatBox>
        </StatGrid>
      </Card>

      <Card>
        <CardTitle>인기 굳이데이 검색어</CardTitle>
        {POPULAR_KEYWORDS.map((keyword, index) => (
          <RankRow key={keyword}>
            <Rank $top={index < 3}>{index + 1}</Rank>
            {keyword}
          </RankRow>
        ))}
      </Card>

      {recommendations.length > 0 && (
        <Card>
          <CardTitle>낭만 지수가 높은 굳이데이</CardTitle>
          {recommendations.map((feed) => (
            <RecommendRow
              key={feed.recordNumber}
              type="button"
              onClick={() => onOpen(feed)}
            >
              <Thumb
                style={
                  feed.images?.[0]
                    ? { backgroundImage: `url(${feed.images[0].path})` }
                    : undefined
                }
              />
              <RecommendMeta>
                <strong>{feed.title}</strong>
                <span>{feed.placeTitle}</span>
              </RecommendMeta>
            </RecommendRow>
          ))}
        </Card>
      )}
    </Rail>
  );
};

export default FeedRail;
