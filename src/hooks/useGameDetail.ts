import { useEffect, useState } from "react";
import apiClient from "../services/api-client";

// 扩展 Game 接口，包含更多详情字段
export interface GameDetail {
  id: number;
  title: string;
  thumbnail: string;
  status: string;
  short_description: string;
  description: string;
  game_url: string;
  genre: string;
  platform: string;
  publisher: string;
  developer: string;
  release_date: string;
  freetogame_profile_url: string;
  minimum_system_requirements?: {
    os: string;
    processor: string;
    memory: string;
    graphics: string;
    storage: string;
  };
  screenshots?: { id: number; image: string }[];
}

const useGameDetail = (gameId: string | number) => {
  const [game, setGame] = useState<GameDetail | null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!gameId) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    const controller = new AbortController();

    apiClient
      .get<GameDetail>(`/game?id=${gameId}`, { signal: controller.signal })
      .then((res) => {
        setGame(res.data);
          setError("");
          console.log(res.data)
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to fetch game details");
          setGame(null);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, [gameId]);

  return { game, error, loading };
};

export default useGameDetail;