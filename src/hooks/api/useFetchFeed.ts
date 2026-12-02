import { getFeeds } from "@/api/record";
import { IFeed } from "@/types/feed";
import { useQuery } from "@tanstack/react-query";

export const useFetchFeeds = () => {
  return useQuery<IFeed[] | null>({
    queryKey: ["feeds"],
    queryFn: getFeeds,
    staleTime: 30_000,
  });
};
