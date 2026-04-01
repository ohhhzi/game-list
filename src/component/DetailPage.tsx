import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Heading,
  Text,
  Image,
  VStack,
  HStack,
  Badge,
  Spinner,
  SimpleGrid,
  Button,
  Link,
  Card,
} from "@chakra-ui/react";

import useGameDetail from "../hooks/useGameDetail";

const GameDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { game, error, loading } = useGameDetail(id || "");

  if (loading) return <Spinner size="xl" mx="auto" my={20} />;
  if (error) return <Text maxW="600px" mx="auto" mt={10} fontSize="lg">{error}</Text>;
  if (!game) return <Text maxW="600px" mx="auto" mt={10} fontSize="lg">未找到该游戏</Text>;

  return (
    <Box maxW="1200px" mx="auto" p={{ base: 4, md: 6, lg: 8 }} minH="100vh">
      
      <Button
        variant="outline"
        colorScheme="blue"
        borderRadius="full"
        px={6}
        mb={6}
        onClick={() => navigate(-1)}
        _hover={{ bg: "blue.50" }}
      >
        返回
      </Button>

      <VStack align="start" w="100%" gap={8}>
        <Box w="100%">
          <Heading as="h1" size="2xl" mb={4} >
            {game.title}
          </Heading>
          <HStack flexWrap="wrap" gap={3}>
            <Badge colorScheme="blue" fontSize="sm" px={3} py={1} borderRadius="full">
              {game.genre}
            </Badge>
            <Badge colorScheme="green" fontSize="sm" px={3} py={1} borderRadius="full">
              {game.platform}
            </Badge>
            <Badge colorScheme="purple" fontSize="sm" px={3} py={1} borderRadius="full">
              {game.status}
            </Badge>
          </HStack>
        </Box>

        <Image
          src={game.thumbnail}
          alt={game.title}
          borderRadius="xl"
          w="100%"
          maxH="600px"
          objectFit="cover"
          boxShadow="lg"
          transition="transform 0.3s"
          _hover={{ transform: "scale(1.01)" }}
        />

        <Text fontSize="lg" color="gray.600" lineHeight="relaxed">
          {game.short_description}
        </Text>

        <Box w="100%">
          <Heading as="h3" size="lg" mb={4} color="gray.700">
            游戏介绍
          </Heading>
          <Card.Root boxShadow="sm" borderRadius="lg">
            <Card.Body p={6}>
              <Text whiteSpace="pre-line" lineHeight="relaxed">
                {game.description}
              </Text>
            </Card.Body>
          </Card.Root>
        </Box>

        <Card.Root w="100%" boxShadow="sm" borderRadius="lg">
          <Card.Body p={6}>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }}>
              <Box>
                <Text fontWeight="bold" color="gray.500" fontSize="sm" mb={1}>开发商</Text>
                <Text>{game.developer}</Text>
              </Box>
              <Box>
                <Text fontWeight="bold" color="gray.500" fontSize="sm" mb={1}>发行商</Text>
                <Text>{game.publisher}</Text>
              </Box>
              <Box>
                <Text fontWeight="bold" color="gray.500" fontSize="sm" mb={1}>发布日期</Text>
                <Text>{game.release_date}</Text>
              </Box>
              <Box>
                <Text fontWeight="bold" color="gray.500" fontSize="sm" mb={1}>游戏官网</Text>
                <Link href={game.game_url} color="blue.600" >
                  访问官网 
                </Link>
              </Box>
            </SimpleGrid>
          </Card.Body>
        </Card.Root>

        {game.minimum_system_requirements && (
          <Box w="100%">
            <Heading as="h3" size="lg" mb={4} color="gray.700">最低配置</Heading>
            <Card.Root boxShadow="sm" borderRadius="lg">
              <Card.Body p={6}>
                <SimpleGrid columns={{ base: 1, md: 2 }}>
                  <Text><strong>系统：</strong>{game.minimum_system_requirements.os}</Text>
                  <Text><strong>处理器：</strong>{game.minimum_system_requirements.processor}</Text>
                  <Text><strong>内存：</strong>{game.minimum_system_requirements.memory}</Text>
                  <Text><strong>显卡：</strong>{game.minimum_system_requirements.graphics}</Text>
                  <Text><strong>存储：</strong>{game.minimum_system_requirements.storage}</Text>
                </SimpleGrid>
              </Card.Body>
            </Card.Root>
          </Box>
        )}

        {game.screenshots && game.screenshots.length > 0 && (
          <Box w="100%">
            <Heading as="h3" size="lg" mb={4} color="gray.700">游戏截图</Heading>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }}>
              {game.screenshots.map((shot) => (
                <Image
                  key={shot.id}
                  src={shot.image}
                  borderRadius="lg"
                  boxShadow="md"
                  transition="0.2s"
                  _hover={{ transform: "scale(1.03)", boxShadow: "lg" }}
                />
              ))}
            </SimpleGrid>
          </Box>
        )}
      </VStack>
    </Box>
  );
};

export default GameDetailPage;