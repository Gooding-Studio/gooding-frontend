import { useState } from "react";
import { Chip, ChipRow, ChipWrap } from "./Chip";

export default {
  title: "Components/Chip",
  component: Chip,
};

const CATEGORIES = [
  "여행",
  "미식",
  "문화",
  "독서",
  "요리",
  "스포츠",
  "취미",
  "쇼핑",
  "학업",
];

/** 피드 상단처럼 한 줄에 두고 넘치면 가로 스크롤 */
export const SingleSelect = () => {
  const [picked, setPicked] = useState("전체");
  return (
    <ChipRow>
      {["전체", ...CATEGORIES].map((name) => (
        <Chip
          key={name}
          type="button"
          $active={picked === name}
          onClick={() => setPicked(name)}
        >
          {name}
        </Chip>
      ))}
    </ChipRow>
  );
};

/** 기록하기 · 설정처럼 여러 개를 고를 때는 줄바꿈 */
export const MultiSelect = () => {
  const [picked, setPicked] = useState<string[]>(["여행"]);
  return (
    <ChipWrap>
      {CATEGORIES.map((name) => {
        const on = picked.includes(name);
        return (
          <Chip
            key={name}
            type="button"
            $active={on}
            aria-pressed={on}
            onClick={() =>
              setPicked((prev) =>
                on ? prev.filter((x) => x !== name) : [...prev, name]
              )
            }
          >
            {name}
          </Chip>
        );
      })}
    </ChipWrap>
  );
};
