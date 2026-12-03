import { useState } from "react";
import {
  DangerButton,
  GhostButton,
  PrimaryButton,
  Subtle,
} from "@/components/ui";
import Modal from "./Modal";

export default {
  title: "Components/Modal",
  component: Modal,
};

/** ESC · 배경 클릭으로 닫히고, 열려 있는 동안 본문 스크롤이 잠긴다. */
export const Confirm = () => {
  const [open, setOpen] = useState(true);
  return (
    <>
      <PrimaryButton type="button" onClick={() => setOpen(true)}>
        모달 열기
      </PrimaryButton>
      {open && (
        <Modal label="기록 삭제" maxWidth={380} onClose={() => setOpen(false)}>
          <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: 17 }}>기록을 삭제할까요?</h2>
            <Subtle>
              삭제한 기록은 되돌릴 수 없고, 받은 낭만 평가도 함께 사라져요.
            </Subtle>
            <div style={{ display: "flex", gap: 8, paddingTop: 12 }}>
              <GhostButton
                type="button"
                style={{ flex: 1, height: 42 }}
                onClick={() => setOpen(false)}
              >
                취소
              </GhostButton>
              <DangerButton
                type="button"
                style={{ flex: 1, height: 42 }}
                onClick={() => setOpen(false)}
              >
                삭제
              </DangerButton>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};
