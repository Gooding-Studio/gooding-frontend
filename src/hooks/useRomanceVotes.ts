import { useCallback } from "react";
import { useLocalStorageState } from "./useLocalStorageState";

const STORAGE_KEY = "gooding.romance.votes";

/**
 * 다른 사람의 굳이데이에 남기는 낭만 평가.
 * 서버 API 가 없어 브라우저에만 저장한다 — 다른 사용자에게는 보이지 않는다.
 * (`POST /api/v1/record/{no}/score` 류가 생기면 이 훅만 교체)
 */
export const useRomanceVotes = () => {
  const [votes, setVotes] = useLocalStorageState<Record<string, number>>(
    STORAGE_KEY,
    {}
  );

  const voteOf = useCallback(
    (recordNumber: string) => votes[recordNumber] ?? 0,
    [votes]
  );

  const vote = useCallback(
    (recordNumber: string, score: number) => {
      setVotes({ ...votes, [recordNumber]: score });
    },
    [votes, setVotes]
  );

  return { voteOf, vote };
};
