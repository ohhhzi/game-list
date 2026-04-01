import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import { useSearchParams } from "react-router-dom";

export interface Game {
  id: number;
  title: string;
  thumbnail: string;
  genre: string;
  platform: string;
  release_date?: string;
}

const useGames = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allGames, setAllGames] = useState<Game[]>([]);
  const [displayedGames, setDisplayedGames] = useState<Game[]>([]); // 显示的游戏
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 20;

  const selectedGenre = searchParams.get("category");
  const selectedPlatform = searchParams.get("platform");
  const sortBy = searchParams.get("sort-by");
  const searchText = searchParams.get("search") || "";

  const setSelectedGenre = (genre: string | null) => {
    if (genre) searchParams.set("category", genre);
    else searchParams.delete("category");
    setSearchParams(searchParams);
  };

  const setSelectedPlatform = (platform: string | null) => {
    if (platform) searchParams.set("platform", platform);
    else searchParams.delete("platform");
    setSearchParams(searchParams);
  };

  const setSortBy = (sort: string | null) => {
    if (sort) searchParams.set("sort-by", sort);
    else searchParams.delete("sort-by");
    setSearchParams(searchParams);
  };

  const setSearchText = (text: string) => {
    if (text) searchParams.set("search", text);
    else searchParams.delete("search");
    setSearchParams(searchParams);
  };

  // 第一次加载所有游戏
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    const controller = new AbortController();

    const apiParams = new URLSearchParams();
    if (selectedGenre) apiParams.set("category", selectedGenre);
    if (selectedPlatform) apiParams.set("platform", selectedPlatform);
    if (sortBy) apiParams.set("sort-by", sortBy);

    apiClient.get<Game[]>(`/games?${apiParams.toString()}`, { signal: controller.signal })
      .then(res => {
        setAllGames(res.data);
        setError('');
      })
      .catch(err => {
        if (err.name !== "AbortError") setError(err.message || 'Failed');
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [selectedGenre, selectedPlatform, sortBy]);

  // 搜索过滤
  useEffect(() => {
    let filtered = allGames;
    if (searchText) {
      filtered = allGames.filter(g =>
        g.title.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // 每次只加载前 page * PAGE_SIZE 条
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDisplayedGames(filtered.slice(0, page * PAGE_SIZE));
  }, [allGames, searchText, page]);

  // 加载更多
  const fetchNextPage = () => {
    const total = searchText
      ? allGames.filter(g => g.title.toLowerCase().includes(searchText.toLowerCase())).length
      : allGames.length;

    if (displayedGames.length >= total) return;
    setPage(prev => prev + 1);
  };

  // 是否还有更多
  const hasMore = (() => {
    const total = searchText
      ? allGames.filter(g => g.title.toLowerCase().includes(searchText.toLowerCase())).length
      : allGames.length;
    return displayedGames.length < total;
  })();

  return {
    games: displayedGames,
    error,
    loading,
    hasMore,
    fetchNextPage,
    selectedGenre, setSelectedGenre,
    selectedPlatform, setSelectedPlatform,
    sortBy, setSortBy,
    searchText, setSearchText,
  };
};

export default useGames;