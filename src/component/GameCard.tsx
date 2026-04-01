import { Card, Image,Text } from "@chakra-ui/react";
import type { Game } from "../hooks/useGames";
import { useNavigate } from "react-router-dom";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  const navigate = useNavigate();
  return (
    <Card.Root
      
      width="300px"
          borderRadius={ 10}
          overflow="hidden"
          spaceX={1}
      border={"1px solid gray"}
      marginBottom={30}
        onClick={() => navigate(`/game/${game.id}`)}
      _hover={{
        transform: "scale(1.05)",
        transition: "transform 0.3s ease-in-out",
      }}
      cursor={"pointer"}

    >
      {/* 必须给 Image 固定高度，否则会拉伸 */}
      <Image
        src={game.thumbnail}
        alt={game.title}
        height="180px"  // 固定高度
        objectFit="cover" // 保持比例填充
              width="100%"
              
      />

      <Card.Body gap="1" paddingLeft={7}>
              <Card.Title fontSize="2xl">{game.title}</Card.Title>
           
              <Text fontSize="xl">{game.platform}</Text>
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;