import { Grid, GridItem, HStack } from "@chakra-ui/react"
import Genre from "../component/Genre"
import PlatformSelector from "../component/PlatformSelecter"
import GameGrid from "../component/GameGrid"
import SortSelector from "../component/SortSelector"

const HomePage = () => {
  return (
    <>
      <Grid 
        templateAreas={`"nav nav" "aside main"`}
        gridTemplateColumns={"250px 1fr"} // 🔥 固定侧边栏宽度，main 区域自适应
        gridTemplateRows={"auto 1fr"}     // 🔥 固定行高，防止垂直塌陷
        minH="100vh"                      // 🔥 整个页面最小高度，保证布局稳定
      >
        {/* 侧边栏：固定宽度，不受 main 区域影响 */}
        <GridItem area={"aside"} width="250px" flexShrink={0}>
          <Genre />
        </GridItem>
        
        {/* 主内容区：固定最小高度和宽度，永远不收缩 */}
        <GridItem area={"main"} minH="80vh" minW="calc(100vw - 250px)">
          {/* 🔥 选择器容器：固定间距、左对齐，位置永远不变 */}
          <HStack mb={5} justifyContent="flex-start" width="100%" mt={3}>
            <PlatformSelector />
            <SortSelector />
          </HStack>
          
          {/* 游戏列表/错误信息：在固定容器内渲染，不影响上方选择器 */}
          <GameGrid />
        </GridItem>
      </Grid>
    </>
  )
}

export default HomePage