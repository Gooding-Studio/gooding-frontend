import { PlusIcon, TrashIcon } from "@/_shared/icons/line";
import {
  Card,
  CardTitle,
  DangerButton,
  EmptyState,
  FieldLabel,
  GhostButton,
  IconButton,
  PrimaryButton,
  Subtle,
  TextAreaField,
  TextField,
} from "./index";

export default {
  title: "Components/UI",
};

const Row = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      display: "flex",
      gap: 10,
      alignItems: "center",
      flexWrap: "wrap",
      marginBottom: 20,
    }}
  >
    {children}
  </div>
);

export const Buttons = () => (
  <>
    <Row>
      <PrimaryButton type="button">
        <PlusIcon size={14} strokeWidth={2.6} />
        기록하기
      </PrimaryButton>
      <GhostButton type="button">임시저장</GhostButton>
      <DangerButton type="button">삭제</DangerButton>
      <IconButton type="button" aria-label="삭제">
        <TrashIcon size={16} />
      </IconButton>
    </Row>
    <Row>
      <PrimaryButton type="button" disabled>
        기록 완료
      </PrimaryButton>
      <GhostButton type="button" disabled>
        임시저장
      </GhostButton>
      <Subtle>비활성 주요 버튼은 투명도가 아니라 색으로 구분한다</Subtle>
    </Row>
  </>
);

export const Fields = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 420 }}>
    <FieldLabel>
      제목
      <TextField placeholder="굳이 무엇을 해보셨나요?" />
    </FieldLabel>
    <FieldLabel>
      내용
      <TextAreaField rows={4} placeholder="그날의 기분을 적어주세요." />
    </FieldLabel>
  </div>
);

export const Surfaces = () => (
  <div style={{ display: "flex", gap: 16, flexWrap: "wrap", maxWidth: 760 }}>
    <Card style={{ flex: "1 1 280px" }}>
      <CardTitle>이 달 요약</CardTitle>
      <Subtle>카드는 배경 없이 테두리만으로 영역을 나눈다.</Subtle>
    </Card>
    <EmptyState style={{ flex: "1 1 320px" }}>
      <strong>아직 굳이데이가 없어요</strong>
      <Subtle>첫 번째 굳이데이를 남겨보세요.</Subtle>
    </EmptyState>
  </div>
);
