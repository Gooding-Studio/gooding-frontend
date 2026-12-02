import { useCallback } from "react";
import { useLocalStorageState } from "./useLocalStorageState";

const STORAGE_KEY = "gooding.search.recent";
const MAX = 8;

/** 최근 검색어. 서버에 저장하지 않고 브라우저에만 남긴다. */
export const useRecentSearches = () => {
  const [recent, setRecent] = useLocalStorageState<string[]>(STORAGE_KEY, []);

  const push = useCallback(
    (keyword: string) => {
      const trimmed = keyword.trim();
      if (!trimmed) return;
      setRecent(
        [trimmed, ...recent.filter((word) => word !== trimmed)].slice(0, MAX)
      );
    },
    [recent, setRecent]
  );

  const remove = useCallback(
    (keyword: string) => {
      setRecent(recent.filter((word) => word !== keyword));
    },
    [recent, setRecent]
  );

  const clear = useCallback(() => setRecent([]), [setRecent]);

  return { recent, push, remove, clear };
};
