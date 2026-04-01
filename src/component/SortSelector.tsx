import { Box } from "@chakra-ui/react";
import useGames from "../hooks/useGames";
import "./sortselector.css"; // 引入外部样式

const SortSelector = () => {
  const { sortBy, setSortBy } = useGames();

  const sortOptions = [
    { value: "release-date", label: "Release Date (Newest)" },
    { value: "alphabetical", label: "Alphabetical" },
    { value: "relevance", label: "Relevance" },
  ];

  return (
    <Box>

    <select
      title="sort"
      className="sort-select" // 应用 CSS 类名
      value={sortBy || ""}
      onChange={(e) => setSortBy(e.target.value || null)}
    >
      <option value="">Default Sorting</option>
      {sortOptions.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    </Box>
  );
};

export default SortSelector;