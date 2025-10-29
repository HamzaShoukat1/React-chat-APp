import { Outlet } from "react-router-dom"
import FullscreenCard from "../components/FullscreenCard"
export default function AuthLayout() {
  return (
    <FullscreenCard>
      <FullscreenCard.Body>

      <Outlet />
      </FullscreenCard.Body>
      <FullscreenCard.BelowCard>HIi</FullscreenCard.BelowCard>
      
    </FullscreenCard>
  )
}
