// Layout.tsx
import { Outlet } from "react-router-dom";
import Nav from "../component/Nav";


export default function Layout() {
  return (
    <div>
      <Nav /> {/* 导航栏 */}
      {/* 子路由页面（HomePage/GameDetailPage）会渲染在这里 */}
      <Outlet /> 
    </div>
  );
}