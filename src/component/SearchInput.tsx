import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import useGames from "../hooks/useGames";

const SearchInput = () => {
  const { searchText, setSearchText } = useGames();

  return (
    <Input
      // 搜索图标放在输入框左侧（AntD 官方属性）
      prefix={<SearchOutlined style={{ color: "#aaa" }} />}
      
      placeholder="Search games..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      
      // 样式调整
      style={{ 
        marginTop: 14, 
        height:35,
        borderRadius: 6,
        width: "100%"
      }}
    />
  );
};

export default SearchInput;