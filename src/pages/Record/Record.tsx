import { formatKoreanDate } from "@/_shared/date/month";
import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  PinIcon,
  PlusIcon,
} from "@/_shared/icons/line";
import { CATEGORIES } from "@/api/const";
import { Chip, ChipWrap } from "@/components/Chip/Chip";
import Modal from "@/components/Modal/Modal";
import MonthCalendar from "@/components/MonthCalendar/MonthCalendar";
import RomanceRating from "@/components/RomanceRating/RomanceRating";
import { Segment, SegmentedGroup } from "@/components/Segmented/Segmented";
import {
  Card,
  CardTitle,
  FieldLabel,
  GhostButton,
  PageBody,
  PageTitle,
  PrimaryButton,
  Rail,
  Spacer,
  SplitRow,
  Subtle,
  TextAreaField,
  TextField,
  VisuallyHidden,
} from "@/components/ui";
import { useCreateRecord, useFetchRecordPlaces } from "@/hooks/api/useFetchRecord";
import { useDebounce } from "@/hooks/useDebounce";
import { IInterest } from "@/types/user";
import { IRecordPlace } from "@/types/record";
import { format } from "date-fns";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AddTile,
  Block,
  BlockHead,
  Composer,
  Counter,
  CoverBadge,
  DoneActions,
  DoneBody,
  DoneMark,
  ErrorText,
  HeaderRow,
  InputWithIcon,
  MediaLabel,
  MediaRow,
  MediaThumb,
  PlaceOption,
  Popover,
  PopoverHost,
  RemoveButton,
  SelectField,
  TitleInput,
} from "./Record.styled";

const MAX_MEDIA = 5;
const MAX_VIDEO_SECONDS = 15;
const MAX_DESCRIPTION = 1000;

const categories = CATEGORIES.filter(
  (category) => category.interestCode !== "10"
);

interface MediaItem {
  id: string;
  file: File;
  url: string;
  isVideo: boolean;
}

/** 영상 길이 제한(15초)을 브라우저에서 먼저 확인한다. */
const videoDuration = (file: File) =>
  new Promise<number>((resolve) => {
    const element = document.createElement("video");
    element.preload = "metadata";
    element.onloadedmetadata = () => {
      resolve(element.duration);
      URL.revokeObjectURL(element.src);
    };
    element.onerror = () => resolve(0);
    element.src = URL.createObjectURL(file);
  });

const Record = () => {
  const navigate = useNavigate();
  const { mutate: createRecord, isPending } = useCreateRecord();

  const [media, setMedia] = useState<MediaItem[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date());
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date());
  const [picked, setPicked] = useState<IInterest[]>([]);
  const [placeKeyword, setPlaceKeyword] = useState("");
  const [place, setPlace] = useState<IRecordPlace | null>(null);
  const [placeOpen, setPlaceOpen] = useState(false);
  const [isPublic, setIsPublic] = useState(true);
  const [score, setScore] = useState(0);
  const [mediaError, setMediaError] = useState("");
  const [done, setDone] = useState(false);

  const debouncedKeyword = useDebounce(placeKeyword, 300);
  const { data: placePages } = useFetchRecordPlaces({
    keyword: placeOpen ? debouncedKeyword : "",
  });

  const placeResults = useMemo(
    () => placePages?.pages.flatMap((page) => page.data) ?? [],
    [placePages]
  );

  /** 미리보기 URL 정리 */
  useEffect(() => {
    return () => {
      media.forEach((item) => URL.revokeObjectURL(item.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addFiles = async (fileList: FileList | null) => {
    if (!fileList?.length) return;
    setMediaError("");

    const room = MAX_MEDIA - media.length;
    const incoming = Array.from(fileList).slice(0, room);
    if (Array.from(fileList).length > room) {
      setMediaError(`사진·영상은 최대 ${MAX_MEDIA}개까지 올릴 수 있어요.`);
    }

    const accepted: MediaItem[] = [];
    for (const file of incoming) {
      const isVideo = file.type.startsWith("video");
      if (isVideo) {
        const duration = await videoDuration(file);
        if (duration > MAX_VIDEO_SECONDS) {
          setMediaError(`영상은 ${MAX_VIDEO_SECONDS}초까지만 올릴 수 있어요.`);
          continue;
        }
      }
      accepted.push({
        id: `${file.name}-${file.lastModified}-${Math.random()}`,
        file,
        url: URL.createObjectURL(file),
        isVideo,
      });
    }

    if (accepted.length) setMedia((prev) => [...prev, ...accepted]);
  };

  const removeMedia = (id: string) => {
    setMedia((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((item) => item.id !== id);
    });
  };

  const toggleCategory = (category: IInterest) => {
    setPicked((prev) =>
      prev.some((item) => item.interestCode === category.interestCode)
        ? prev.filter((item) => item.interestCode !== category.interestCode)
        : [...prev, category]
    );
  };

  const canSubmit =
    title.trim().length > 0 && score > 0 && media.length > 0 && !isPending;

  const submit = () => {
    if (!canSubmit) return;
    createRecord(
      {
        files: media.map((item) => item.file),
        title: title.trim(),
        description: description.trim(),
        recordDate: format(date, "yyyy-MM-dd'T'HH:mm:ss"),
        placeTitle: place?.placeName ?? "",
        placeLatitude: place?.placeLatitude ?? 0,
        placeLongitude: place?.placeLongitude ?? 0,
        state: isPublic ? "PUBLIC" : "PRIVATE",
        score,
        interests: picked,
      },
      { onSuccess: () => setDone(true) }
    );
  };

  return (
    <PageBody style={{ gap: 20 }}>
      <HeaderRow>
        <div>
          <PageTitle>굳이데이 기록</PageTitle>
          <Subtle style={{ marginTop: 4 }}>
            굳이 해본 하루를 남겨주세요. 사진과 낭만 평가까지 한 화면에서
            끝납니다.
          </Subtle>
        </div>
        <Spacer />
        <PrimaryButton
          type="button"
          onClick={submit}
          disabled={!canSubmit}
          style={{ height: 44, padding: "0 20px", fontSize: 14 }}
        >
          {isPending ? "저장 중…" : "기록 완료"}
        </PrimaryButton>
      </HeaderRow>

      <SplitRow>
        <Composer>
          <Block>
            <BlockHead>
              <h2>사진 · 영상</h2>
              <span>
                {media.length} / {MAX_MEDIA} · 영상은 {MAX_VIDEO_SECONDS}초까지
              </span>
            </BlockHead>
            <MediaRow>
              {media.map((item, index) => (
                <MediaThumb key={item.id} $cover={index === 0}>
                  {item.isVideo ? (
                    <video src={item.url} muted playsInline />
                  ) : (
                    <img src={item.url} alt="" />
                  )}
                  {index === 0 && <CoverBadge>대표</CoverBadge>}
                  <RemoveButton
                    type="button"
                    aria-label={`${index + 1}번째 미디어 삭제`}
                    onClick={() => removeMedia(item.id)}
                  >
                    <CloseIcon size={14} strokeWidth={2.4} />
                  </RemoveButton>
                  <MediaLabel>
                    {item.isVideo ? "영상" : `사진 ${index + 1}`}
                  </MediaLabel>
                </MediaThumb>
              ))}
              {media.length < MAX_MEDIA && (
                <AddTile>
                  <PlusIcon size={22} strokeWidth={1.8} />
                  끌어다 놓거나 클릭
                  <input
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    onChange={(event) => {
                      addFiles(event.target.files);
                      event.target.value = "";
                    }}
                  />
                </AddTile>
              )}
            </MediaRow>
            {mediaError && <ErrorText>{mediaError}</ErrorText>}
          </Block>

          <FieldLabel>
            제목
            <TitleInput
              value={title}
              placeholder="굳이 무엇을 해보셨나요?"
              maxLength={60}
              onChange={(event) => setTitle(event.target.value)}
            />
          </FieldLabel>

          <FieldLabel>
            <span>
              내용{" "}
              <Counter>
                {description.length} / {MAX_DESCRIPTION}
              </Counter>
            </span>
            <TextAreaField
              rows={8}
              value={description}
              maxLength={MAX_DESCRIPTION}
              placeholder="굳이 그렇게까지 한 이유, 그날의 기분을 적어주세요."
              style={{ height: 200 }}
              onChange={(event) => setDescription(event.target.value)}
            />
          </FieldLabel>
        </Composer>

        <Rail>
          <Card>
            <CardTitle>날짜</CardTitle>
            <PopoverHost>
              <SelectField
                type="button"
                onClick={() => {
                  setCalendarOpen((prev) => !prev);
                  setCalendarMonth(date);
                }}
                style={{ width: "100%" }}
              >
                <span
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <CalendarIcon size={16} />
                  {formatKoreanDate(date)}
                </span>
                <ChevronDownIcon size={14} />
              </SelectField>
              {calendarOpen && (
                <Popover>
                  <MonthCalendar
                    year={calendarMonth.getFullYear()}
                    month={calendarMonth.getMonth()}
                    selectedDay={
                      calendarMonth.getFullYear() === date.getFullYear() &&
                      calendarMonth.getMonth() === date.getMonth()
                        ? date.getDate()
                        : null
                    }
                    onPick={(day) => {
                      setDate(
                        new Date(
                          calendarMonth.getFullYear(),
                          calendarMonth.getMonth(),
                          day
                        )
                      );
                      setCalendarOpen(false);
                    }}
                    onPrevMonth={() =>
                      setCalendarMonth(
                        new Date(
                          calendarMonth.getFullYear(),
                          calendarMonth.getMonth() - 1,
                          1
                        )
                      )
                    }
                    onNextMonth={() =>
                      setCalendarMonth(
                        new Date(
                          calendarMonth.getFullYear(),
                          calendarMonth.getMonth() + 1,
                          1
                        )
                      )
                    }
                  />
                </Popover>
              )}
            </PopoverHost>
          </Card>

          <Card>
            <BlockHead>
              <h2>카테고리</h2>
              <span>{picked.length}개 선택</span>
            </BlockHead>
            <ChipWrap>
              {categories.map((category) => {
                const active = picked.some(
                  (item) => item.interestCode === category.interestCode
                );
                return (
                  <Chip
                    key={category.interestCode}
                    type="button"
                    $active={active}
                    aria-pressed={active}
                    onClick={() =>
                      toggleCategory({
                        interestCode: category.interestCode,
                        interestName: category.interestName,
                      })
                    }
                  >
                    {category.interestName}
                  </Chip>
                );
              })}
            </ChipWrap>
          </Card>

          <Card>
            <CardTitle>장소</CardTitle>
            <PopoverHost>
              <InputWithIcon>
                <VisuallyHidden>장소 검색</VisuallyHidden>
                <span className="icon">
                  <PinIcon size={16} />
                </span>
                <TextField
                  value={placeKeyword}
                  placeholder="지역, 장소 검색"
                  onChange={(event) => {
                    setPlaceKeyword(event.target.value);
                    setPlaceOpen(true);
                  }}
                  onFocus={() => setPlaceOpen(true)}
                />
              </InputWithIcon>
              {placeOpen && placeResults.length > 0 && (
                <Popover>
                  {placeResults.map((result) => (
                    <PlaceOption
                      key={`${result.placeName}-${result.placeLatitude}-${result.placeLongitude}`}
                      type="button"
                      onClick={() => {
                        setPlace(result);
                        setPlaceKeyword(result.placeName);
                        setPlaceOpen(false);
                      }}
                    >
                      <strong>{result.placeName}</strong>
                      <span>{result.addressName}</span>
                    </PlaceOption>
                  ))}
                </Popover>
              )}
            </PopoverHost>
            {place && (
              <Subtle style={{ fontSize: 12 }}>{place.addressName}</Subtle>
            )}
          </Card>

          <Card>
            <CardTitle>낭만 평가</CardTitle>
            <RomanceRating
              value={score}
              onChange={setScore}
              question="이 굳이데이는 얼마나 낭만적이었나요?"
            />
          </Card>

          <Card>
            <CardTitle>공개 범위</CardTitle>
            <SegmentedGroup role="tablist">
              <Segment
                role="tab"
                type="button"
                aria-selected={isPublic}
                $active={isPublic}
                style={{ flex: 1 }}
                onClick={() => setIsPublic(true)}
              >
                전체 공개
              </Segment>
              <Segment
                role="tab"
                type="button"
                aria-selected={!isPublic}
                $active={!isPublic}
                style={{ flex: 1 }}
                onClick={() => setIsPublic(false)}
              >
                나만 보기
              </Segment>
            </SegmentedGroup>
            <Subtle style={{ fontSize: 12 }}>
              {isPublic
                ? "피드와 검색에 노출되고, 다른 사람이 낭만 평가를 남길 수 있어요."
                : "마이 굳잉에만 남고 피드에는 올라가지 않아요."}
            </Subtle>
          </Card>
        </Rail>
      </SplitRow>

      {done && (
        <Modal label="기록 완료" onClose={() => navigate("/my/record")}>
          <DoneBody>
            <DoneMark>
              <CheckIcon size={26} strokeWidth={2.6} />
            </DoneMark>
            <h2>기록이 저장됐어요</h2>
            <Subtle>
              {title.trim()} · 낭만 평가 {score}점
            </Subtle>
            <DoneActions>
              <GhostButton
                type="button"
                onClick={() => {
                  media.forEach((item) => URL.revokeObjectURL(item.url));
                  setMedia([]);
                  setTitle("");
                  setDescription("");
                  setPicked([]);
                  setPlace(null);
                  setPlaceKeyword("");
                  setScore(0);
                  setDate(new Date());
                  setDone(false);
                }}
              >
                하나 더 기록
              </GhostButton>
              <PrimaryButton type="button" onClick={() => navigate("/feed")}>
                피드에서 보기
              </PrimaryButton>
            </DoneActions>
          </DoneBody>
        </Modal>
      )}
    </PageBody>
  );
};

export default Record;
