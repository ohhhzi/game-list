import { Box } from "@chakra-ui/react";
import useGames from "../hooks/useGames";
import "./platformselecter.css"; // 引入外部样式

const PlatformSelector = () => {
  const { games, selectedPlatform, setSelectedPlatform } = useGames();
  const platforms = Array.from(new Set(games.map(game => game.platform)));

  return (
    <Box>

    <select
      title="选择游戏平台"
      className="platform-select" // 应用 CSS 类名
      value={selectedPlatform || ""}
      onChange={(pl) => setSelectedPlatform(pl.target.value || null)}
    >
      {platforms.map((platform) => (
        <option key={platform} value={platform}>
          {platform}
        </option>
      ))}
    </select>
    </Box>
  );
};

export default PlatformSelector;