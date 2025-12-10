"use client";

import Image from "next/image";
import {
  Home,
  Search,
  Compass,
  Clapperboard,
  MessageCircle,
  Heart,
  PlusSquare,
  Menu,
  Grid,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import useAuthStore from "@/store/auth.store";
import Link from "next/link";

export default function AppSidebar() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/register") return null;

  const { user } = useAuthStore();

  return (
    <Sidebar className="w-64 bg-black text-white">
      <SidebarContent className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-6 text-2xl font-bold font-serif">Pixella</div>

        {/* Top navigation */}
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#">
                  <Home className="w-6 h-6" />
                  <span className="ml-4">Home</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#">
                  <Search className="w-6 h-6" />
                  <span className="ml-4">Search</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#">
                  <Compass className="w-6 h-6" />
                  <span className="ml-4">Explore</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#">
                  <Clapperboard className="w-6 h-6" />
                  <span className="ml-4">Reels</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem> */}

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#">
                  <MessageCircle className="w-6 h-6" />
                  <span className="ml-4">Messages</span>
                  {/* Notification badge */}
                  <span className="ml-2 text-xs bg-red-600 rounded-full px-2 py-0.5">
                    9+
                  </span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#">
                  <Heart className="w-6 h-6" />
                  <span className="ml-4">Notifications</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/create">
                  <PlusSquare className="w-6 h-6" />
                  <span className="ml-4">Create</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/profile">
                  <img
                    src={
                      user?.image
                        ? `${user?.image}?t=${Date.now()}`
                        : "https://mjzxipdpniqclwvhxfxr.supabase.co/storage/v1/object/public/Pixella/avatar.png" // put a default avatar in your /public folder
                    }
                    alt="Profile Picture"
                    className="w-10 h-10 rounded-full object-cover cursor-pointer p-1 py-1.5"
                  />

                  <span className="ml-4">Profile</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {/* Push bottom menu down */}
        <div className="flex-1" />

        {/* Bottom navigation */}
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#">
                  <Menu className="w-6 h-6" />
                  <span className="ml-4">More</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#">
                  <Grid className="w-6 h-6" />
                  <span className="ml-4">Also from Meta</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
