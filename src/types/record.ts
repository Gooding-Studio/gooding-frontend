import { IImage } from "./image";
import { IInterest } from "./user";

export interface IRecord {
  recordNumber: string;
  recordDate: string;
  placeTitle: string;
  placeLatitude: number;
  placeLongitude: number;
  recorderId: string;
  recorderName: string;
  title: string;
  description: string;
  images: IImage[];
  /**
   * 아래 두 필드는 `GET /api/v1/my/record` 응답에 아직 없다.
   * 들어오면 마이 굳잉의 "평균 낭만 지수" · "카테고리 분포" 타일이 자동으로 나타난다.
   */
  recordScore?: number;
  interests?: IInterest[];
}

export interface IFile {
  id: number;
  file: File | null;
}

export interface IRecordPlace {
  placeName: string;
  addressName: string;
  placeLatitude: number;
  placeLongitude: number;
}

export interface PaginatedRecordPlace {
  data: IRecordPlace[]; // 실제 데이터 배열
  totalPages: number; // 전체 페이지 수
  currentPage: number; // 현재 페이지 번호
  end: boolean; // 마지막 페이지 여부
}
