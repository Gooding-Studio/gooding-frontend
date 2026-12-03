import { useState } from "react";
import { Segment, SegmentedGroup } from "./Segmented";

export default {
  title: "Components/Segmented",
};

export const SortTabs = () => {
  const [active, setActive] = useState(0);
  return (
    <SegmentedGroup role="tablist">
      {["최신", "추천", "인기"].map((label, index) => (
        <Segment
          key={label}
          role="tab"
          type="button"
          aria-selected={active === index}
          $active={active === index}
          onClick={() => setActive(index)}
        >
          {label}
        </Segment>
      ))}
    </SegmentedGroup>
  );
};

export const TwoUp = () => {
  const [isPublic, setIsPublic] = useState(true);
  return (
    <SegmentedGroup role="tablist" style={{ maxWidth: 320 }}>
      <Segment
        role="tab"
        type="button"
        style={{ flex: 1 }}
        aria-selected={isPublic}
        $active={isPublic}
        onClick={() => setIsPublic(true)}
      >
        전체 공개
      </Segment>
      <Segment
        role="tab"
        type="button"
        style={{ flex: 1 }}
        aria-selected={!isPublic}
        $active={!isPublic}
        onClick={() => setIsPublic(false)}
      >
        나만 보기
      </Segment>
    </SegmentedGroup>
  );
};
