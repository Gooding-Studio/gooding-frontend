import { IImage } from "./image";
import { IInterest } from "./user";

export interface IFeed {
  recordNumber: string;
  placeLatitude: number;
  placeLongitude: number;
  placeTitle: string;
  description: string;
  recordDate: string;
  recordScore: number;
  recorderId: string;
  recorderName: string;
  title: string;
  name: string;
  imageUrl: string;
  images: IImage[];
  /**
   * 카테고리. 현재 피드 API 응답에는 없고, 추가되면 카테고리 필터가 그대로 동작한다.
   * (없는 동안에는 필터를 건너뛴다 — Feed 페이지 참고)
   */
  interests?: IInterest[];
}
