import { MasonryGrid } from "@/components/MasonryGrid/MasonryGrid";
import { IFeed } from "@/types/feed";
import FeedCard from "./FeedCard";

export default {
  title: "Components/FeedCard",
  component: FeedCard,
};

const make = (
  recordNumber: string,
  title: string,
  place: string,
  nick: string,
  score: number,
  images: string[]
): IFeed => ({
  recordNumber,
  title,
  description: "",
  placeTitle: place,
  placeLatitude: 0,
  placeLongitude: 0,
  recordDate: "2026-12-02T05:10:00",
  recordScore: score,
  recorderId: recordNumber,
  recorderName: nick,
  name: nick,
  imageUrl: "",
  images: images.map((path, index) => ({
    id: `${recordNumber}-${index}`,
    path,
    type: "image/jpeg",
  })),
});

const feeds = [
  make("1", "굳이 새벽 4시에 일어나 일출 보러 가기", "정동진", "굳잉러", 5, [
    "/images/ocean.jpg",
    "/images/desert.jpg",
  ]),
  make("2", "굳이 줄 서서 먹는 노포 국밥", "을지로", "오늘도낭만", 3, [
    "/images/puppy.jpg",
  ]),
  make("3", "굳이 종이책 한 권을 하루 만에 완독", "파주 출판도시", "책벌레", 4, [
    "/images/bird.jpg",
    "/images/cow.jpg",
  ]),
];

const noop = () => {};

/** 이미지 높이를 그대로 써서 CSS columns 가 메이슨리를 만든다. */
export const Grid = () => (
  <MasonryGrid style={{ maxWidth: 760 }}>
    {feeds.map((feed) => (
      <FeedCard key={feed.recordNumber} feed={feed} onOpen={noop} />
    ))}
  </MasonryGrid>
);

export const Saved = () => (
  <div style={{ maxWidth: 240 }}>
    <FeedCard feed={feeds[0]} onOpen={noop} saved />
  </div>
);
