import { useCallback } from "react";
import { useLocalStorageState } from "./useLocalStorageState";

const STORAGE_KEY = "gooding.saved.recordNumbers";

/**
 * 저장함. 서버 API 가 아직 없어 브라우저에 기록 번호만 보관한다.
 * (`POST/DELETE /api/v1/record/bookmark` 류가 생기면 여기만 바꾸면 된다)
 */
export const useSavedRecords = () => {
  const [saved, setSaved] = useLocalStorageState<string[]>(STORAGE_KEY, []);

  const isSaved = useCallback(
    (recordNumber: string) => saved.includes(recordNumber),
    [saved]
  );

  const toggleSaved = useCallback(
    (recordNumber: string) => {
      setSaved(
        saved.includes(recordNumber)
          ? saved.filter((number) => number !== recordNumber)
          : [recordNumber, ...saved]
      );
    },
    [saved, setSaved]
  );

  return { saved, isSaved, toggleSaved };
};
