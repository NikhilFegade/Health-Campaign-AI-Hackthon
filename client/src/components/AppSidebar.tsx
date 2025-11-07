import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: "dashboard",
  },
  {
    title: "AI Suggestions",
    url: "/suggestions",
    icon: "auto_awesome",
  },
  {
    title: "Data Integration",
    url: "/data-integration",
    icon: "upload",
  },
  {
    title: "Campaigns",
    url: "/campaigns",
    icon: "campaign",
  },
  {
    title: "CCE Console",
    url: "/cce-console",
    icon: "phone_in_talk",
  },
  {
    title: "CCE Analytics",
    url: "/cce-analytics",
    icon: "bar_chart",
  },
  {
    title: "Analytics",
    url: "/analytics",
    icon: "insights",
  },
  {
    title: "Reports",
    url: "/reports",
    icon: "description",
  },
  {
    title: "Master Module",
    url: "/master",
    icon: "settings",
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar data-testid="sidebar-main">
      <SidebarHeader className="p-4 border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="material-icons text-primary-foreground text-lg">local_hospital</span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-semibold text-sidebar-foreground truncate">HOPE</h2>
            <p className="text-xs text-muted-foreground">Health Operations Portal</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span className="material-icons text-base">{item.icon}</span>
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
              DA
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">Data Analyst</p>
            <p className="text-xs text-muted-foreground">Pradeep Kumar</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
