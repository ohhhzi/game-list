import useGames from "../hooks/useGames"
import { Flex, HStack, Text } from "@chakra-ui/react"
import './genre.css'

const Genre = () => {
  const { games, selectedGenre, setSelectedGenre } = useGames();
  const genres = Array.from(new Set(games?.map(game => game.genre)));
  const isLoading = !games; // 假设 games 加载完成后才有值
  console.log(genres)
  return (
    <Flex minHeight="400px" maxHeight="600px"   >

    <ul >
      {/* 全部 */}
      <li>
        <HStack
          paddingLeft="20px"
          paddingY="10px"
          maxWidth="70%" // 和其他行保持一致宽度
          cursor="pointer"
          onClick={() => setSelectedGenre(null)}
        >
            <Text
              minWidth="200px"
            fontSize="xl"
            color={!selectedGenre ? "blue.500" : "inherit"}
            fontWeight={!selectedGenre ? "bold" : "normal"}
          >
            All Genres
          </Text>
        </HStack>
      </li>

      {isLoading ? (
        // loading 时显示占位符，避免高度突变
        <li>
          <HStack paddingLeft="40px" paddingY="10px"  >
            <Text fontSize="xl" color="gray.400">Loading...</Text>
          </HStack>
        </li>
      ) : (
        genres.map(genre => (
          <li key={genre}>
            <HStack
              paddingLeft="40px"
              paddingY="10px"
              
              backgroundColor={selectedGenre === genre ? "blue.300" : ""}
              borderRadius={selectedGenre === genre ? "0 15px 15px 0" : ""}
              cursor="pointer"
              onClick={() => setSelectedGenre(genre)}
            >
              <Text
                fontSize="xl"
                color={selectedGenre === genre ? "blue.500" : "inherit"}
                fontWeight={selectedGenre === genre ? "bold" : "normal"}
              >
                {genre}
              </Text>
            </HStack>
          </li>
        ))
      )}
    </ul>
    </Flex>
  );
};
export default Genre