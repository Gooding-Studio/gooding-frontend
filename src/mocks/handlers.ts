import { BASE_URL } from "@/api/const";
import { IFeed } from "@/types/feed";
import { IRecord } from "@/types/record";
import { rest } from "msw";

/**
 * 개발용 목 데이터. `npm run dev` 에서만 동작하며(main.tsx 참고), 백엔드 없이
 * 새 웹 UI 를 돌려보기 위한 것이다. 이미지는 public/images 의 샘플을 쓴다.
 */
const PHOTOS = [
  "/images/ocean.jpg",
  "/images/desert.jpg",
  "/images/puppy.jpg",
  "/images/bird.jpg",
  "/images/cow.jpg",
];

const image = (id: string, path: string) => ({
  id,
  path,
  type: path.endsWith(".mp4") ? "video/mp4" : "image/jpeg",
});

const feeds: IFeed[] = [
  {
    recordNumber: "1",
    title: "굳이 새벽 4시에 일어나 일출 보러 가기",
    description:
      "알람을 세 개나 맞추고 첫차를 탔다. 바다 위로 해가 올라오는 10분을 위해 왕복 6시간. 굳이 그 시간에 가야 했냐고 묻는다면, 그래서 기억에 남는다고 답하고 싶다.",
    placeTitle: "정동진",
    placeLatitude: 37.69,
    placeLongitude: 129.03,
    recordDate: "2026-12-02T05:10:00",
    recordScore: 5,
    recorderId: "u1",
    recorderName: "굳잉러",
    name: "굳잉러",
    imageUrl: "",
    images: [image("1-1", PHOTOS[0]), image("1-2", PHOTOS[1])],
    interests: [{ interestCode: "2", interestName: "여행" }],
  },
  {
    recordNumber: "2",
    title: "굳이 줄 서서 먹는 노포 국밥",
    description: "웨이팅 1시간 40분. 그래도 첫 숟가락에 다 잊었다.",
    placeTitle: "을지로",
    placeLatitude: 37.56,
    placeLongitude: 126.99,
    recordDate: "2026-11-28T12:30:00",
    recordScore: 3,
    recorderId: "u2",
    recorderName: "오늘도낭만",
    name: "오늘도낭만",
    imageUrl: "",
    images: [image("2-1", PHOTOS[2])],
    interests: [{ interestCode: "3", interestName: "미식" }],
  },
  {
    recordNumber: "3",
    title: "굳이 종이책 한 권을 하루 만에 완독",
    description:
      "휴대폰은 가방에 넣어두고, 해 질 때까지 마지막 페이지를 넘겼다.",
    placeTitle: "파주 출판도시",
    placeLatitude: 37.71,
    placeLongitude: 126.72,
    recordDate: "2026-11-21T15:00:00",
    recordScore: 4,
    recorderId: "u3",
    recorderName: "책벌레",
    name: "책벌레",
    imageUrl: "",
    images: [image("3-1", PHOTOS[3]), image("3-2", PHOTOS[4])],
    interests: [{ interestCode: "4", interestName: "독서" }],
  },
  {
    recordNumber: "4",
    title: "굳이 비 오는 날 10km 달리기",
    description:
      "우산 쓴 사람들 사이를 혼자 뛰었다. 신발은 젖었지만 기분은 말라 있었다.",
    placeTitle: "한강 반포",
    placeLatitude: 37.51,
    placeLongitude: 126.99,
    recordDate: "2026-12-06T19:20:00",
    recordScore: 4,
    recorderId: "u4",
    recorderName: "달리는사람",
    name: "달리는사람",
    imageUrl: "",
    images: [image("4-1", PHOTOS[1])],
    interests: [{ interestCode: "7", interestName: "스포츠" }],
  },
  {
    recordNumber: "5",
    title: "굳이 평일 반차 내고 전시 보기",
    description:
      "사람 없는 전시장에서 그림 하나를 20분 동안 봤다. 반차 값은 충분히 했다.",
    placeTitle: "국립현대미술관",
    placeLatitude: 37.57,
    placeLongitude: 126.98,
    recordDate: "2026-12-10T14:00:00",
    recordScore: 4,
    recorderId: "u5",
    recorderName: "전시러버",
    name: "전시러버",
    imageUrl: "",
    images: [image("5-1", PHOTOS[4])],
    interests: [{ interestCode: "6", interestName: "문화" }],
  },
  {
    recordNumber: "6",
    title: "굳이 필름 카메라로 한 롤 찍기",
    description: "36장을 다 쓰는 데 하루가 걸렸다. 결과는 2주 뒤에 안다.",
    placeTitle: "성수동",
    placeLatitude: 37.54,
    placeLongitude: 127.05,
    recordDate: "2026-12-19T11:00:00",
    recordScore: 3,
    recorderId: "u6",
    recorderName: "찰칵",
    name: "찰칵",
    imageUrl: "",
    images: [
      image("6-1", PHOTOS[0]),
      image("6-2", PHOTOS[2]),
      image("6-3", PHOTOS[3]),
    ],
    interests: [{ interestCode: "8", interestName: "취미" }],
  },
  {
    recordNumber: "7",
    title: "굳이 나무 아래에서 영상 한 편 찍기",
    description: "바람 소리만 15초. 굳이 남겨두고 싶었다.",
    placeTitle: "서울숲",
    placeLatitude: 37.54,
    placeLongitude: 127.04,
    recordDate: "2026-10-18T16:40:00",
    recordScore: 2,
    recorderId: "u7",
    recorderName: "숲사람",
    name: "숲사람",
    imageUrl: "",
    images: [image("7-1", "/images/nature.mp4")],
    interests: [{ interestCode: "2", interestName: "여행" }],
  },
];

/** 내 기록 — 피드 중 "굳잉러" 것에 몇 건을 더한 형태 */
const myRecords: IRecord[] = [
  "2026-12-02T05:10:00",
  "2026-12-06T19:20:00",
  "2026-12-10T14:00:00",
  "2026-12-19T11:00:00",
  "2026-11-28T12:30:00",
  "2026-11-21T15:00:00",
  "2026-10-18T16:40:00",
  "2026-10-05T10:00:00",
  "2026-09-14T18:00:00",
  "2026-07-20T09:30:00",
  "2026-05-11T13:00:00",
  "2026-03-08T17:10:00",
].map((recordDate, index) => {
  const source = feeds[index % feeds.length];
  return {
    recordNumber: `my-${index + 1}`,
    recordDate,
    placeTitle: source.placeTitle,
    placeLatitude: source.placeLatitude,
    placeLongitude: source.placeLongitude,
    recorderId: "u1",
    recorderName: "굳잉러",
    title: source.title,
    description: source.description,
    images: source.images,
    recordScore: source.recordScore,
    interests: source.interests,
  };
});

const places = [
  {
    placeName: "정동진해변",
    addressName: "강원 강릉시 강동면 정동진리",
    placeLatitude: 37.6908,
    placeLongitude: 129.0334,
  },
  {
    placeName: "정동진역",
    addressName: "강원 강릉시 강동면 헌화로 17",
    placeLatitude: 37.6912,
    placeLongitude: 129.0328,
  },
  {
    placeName: "을지로 노포거리",
    addressName: "서울 중구 을지로3가",
    placeLatitude: 37.5663,
    placeLongitude: 126.9915,
  },
  {
    placeName: "서울숲",
    addressName: "서울 성동구 뚝섬로 273",
    placeLatitude: 37.5444,
    placeLongitude: 127.0374,
  },
];

export const handlers = [
  rest.get(`${BASE_URL}/api/v1/my/member`, (req, res, ctx) => {
    const authHeader = req.headers.get("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res(ctx.status(401), ctx.json({ error: "Unauthorized" }));
    }

    const user = {
      id: "yong80211@gmail.com",
      name: "굳잉러",
      interests: [{ interestCode: "2", interestName: "여행" }],
    };

    return res(ctx.status(200), ctx.json(user));
  }),

  rest.get(`${BASE_URL}/api/v1/feed`, (_req, res, ctx) =>
    res(ctx.status(200), ctx.json(feeds))
  ),

  rest.get(`${BASE_URL}/api/v1/my/record`, (_req, res, ctx) =>
    res(ctx.status(200), ctx.json(myRecords))
  ),

  rest.get(`${BASE_URL}/api/v1/record/place`, (req, res, ctx) => {
    const keyword = req.url.searchParams.get("keyword") ?? "";
    const matched = keyword
      ? places.filter(
          (place) =>
            place.placeName.includes(keyword) ||
            place.addressName.includes(keyword)
        )
      : [];
    return res(
      ctx.status(200),
      ctx.json({ data: matched, totalCount: matched.length, end: true })
    );
  }),

  rest.post(`${BASE_URL}/api/v1/record`, (_req, res, ctx) =>
    res(ctx.status(200), ctx.json({ ok: true }))
  ),

  rest.delete(`${BASE_URL}/api/v1/record`, (_req, res, ctx) =>
    res(ctx.status(200), ctx.json({ ok: true }))
  ),
];
