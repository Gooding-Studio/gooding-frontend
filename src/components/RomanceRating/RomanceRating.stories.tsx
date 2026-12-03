import { useState } from "react";
import RomanceRating from "./RomanceRating";

export default {
  title: "Components/RomanceRating",
  component: RomanceRating,
};

/**
 * 낭만 단계 색은 명도가 거의 같아 색만으로는 구분되지 않는다.
 * 그래서 숫자 버튼과 문구를 항상 함께 보여준다.
 */
export const Interactive = () => {
  const [value, setValue] = useState(0);
  return (
    <div style={{ maxWidth: 360 }}>
      <RomanceRating value={value} onChange={setValue} />
    </div>
  );
};

export const WithoutRamp = () => {
  const [value, setValue] = useState(4);
  return (
    <div style={{ maxWidth: 360 }}>
      <RomanceRating value={value} onChange={setValue} showRamp={false} />
    </div>
  );
};
