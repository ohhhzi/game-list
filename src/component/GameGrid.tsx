import { SimpleGrid, Spinner, Text, Box } from '@chakra-ui/react';
import InfiniteScroll from 'react-infinite-scroll-component';
import useGames from '../hooks/useGames';
import GameCard from './GameCard';

const GameGrid = () => {
  const { games, error, loading, hasMore, fetchNextPage } = useGames();

  return (
    // 🔥 永远存在的容器，保证高度稳定
    <Box minH="60vh" width="100%">
      {error ? (
        <Box textAlign="center" py={10} width="80%">
          <Text color="red.500" fontSize="3xl">
            Error: {error}
          </Text>
        </Box>
      ) : loading && games.length === 0 ? (
        <Box textAlign="center" py={10} width="100%">
          <Spinner size="xl" />
        </Box>
      ) : (
        <InfiniteScroll
          dataLength={games.length}
          next={fetchNextPage}
          hasMore={hasMore}
          loader={
            <Box py={6} textAlign="center">
              <Spinner size="xl" />
            </Box>
          }
          endMessage={
            <Box py={6} textAlign="center">
              <Text color="gray.500">没有更多游戏了</Text>
            </Box>
          }
        >
          <SimpleGrid columns={{ sm: 1, md: 2, lg: 3, xl: 5 }} gap={6} width="100%">
            {games.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </SimpleGrid>
        </InfiniteScroll>
      )}
    </Box>
  );
};

export default GameGrid;