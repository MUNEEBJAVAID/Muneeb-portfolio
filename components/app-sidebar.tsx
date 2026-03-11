import { Suspense } from "react"
import GeminiSidebar from "@/components/GeminiSidebar"
import {
  Sidebar,
  SidebarContent,
  SidebarRail,
} from "@/components/ui/sidebar"
import ChatWrapper from "./chat/ChatWrapper"


export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarContent>
        <Suspense fallback={<div className="p-4">Loading...</div>}>
          <GeminiSidebar />
        </Suspense>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
