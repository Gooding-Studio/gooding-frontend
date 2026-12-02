import { useCallback, useState } from "react";

/**
 * localStorage 에 저장되는 상태. 저장함·최근 검색어처럼 아직 서버 API 가 없는 기능을
 * 브라우저 단위로 동작시키는 데 쓴다. (API 가 생기면 이 훅을 쓰는 쪽만 교체하면 된다)
 */
export const useLocalStorageState = <T,>(key: string, initialValue: T) => {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const update = useCallback(
    (next: T) => {
      setValue(next);
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // 사생활 보호 모드 등에서 쓰기가 막히면 메모리 상태만 유지한다
      }
    },
    [key]
  );

  return [value, update] as const;
};
