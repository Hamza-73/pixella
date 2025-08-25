"use client";
import Image from "next/image";
import React, { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import useAuthStore from "@/store/auth.store";

export default function ProfilePage() {
  const fetchMe = useAuthStore((state) => state.fetchMe);
  const user = useAuthStore((state) => state.user);
  useEffect(() => {
    fetchMe();
  }, []);
  if (!user) return <>Hi</>;

  return (
    <section className="container mx-auto max-w-5xl p-4">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 pb-8 border-b p-8">
        {/* Profile Picture */}
        <div className="relative w-28 h-28 md:w-36 md:h-36">
          <Image
            src="https://mjzxipdpniqclwvhxfxr.supabase.co/storage/v1/object/public/Pixella/avatar.png"
            alt="Profile Picture"
            className="rounded-full object-cover"
            fill
          />
        </div>

        {/* Profile Info */}
        <div className="flex flex-col gap-4 flex-1">
          {/* Username + Actions */}
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <h2 className="text-2xl font-semibold">
              {user?.username || "your_username"}
            </h2>
            <div className="flex gap-3">
              <button className="text-sm px-4 py-1 rounded">
                Edit Profile
              </button>
              <button className="text-sm px-4 py-1 rounded">
                Settings
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6">
            <span>
              <strong>54</strong> posts
            </span>
            <span>
              <strong>12.4k</strong> followers
            </span>
            <span>
              <strong>300</strong> following
            </span>
          </div>

          {/* Bio */}
          <div>
            <p className="font-semibold">{user?.name || "Your Name"}</p>
            <p className="text-sm">{user?.bio || ""}</p>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      {/* <div className="grid grid-cols-3 gap-1 mt-6">
        {[...Array(9)].map((_, i) => (
          <Card key={i} className="aspect-square overflow-hidden">
            <CardContent className="p-0 h-full">
              <Image
                src={`https://mjzxipdpniqclwvhxfxr.supabase.co/storage/v1/object/public/Pixella/avatar.png`}
                alt={`Post ${i + 1}`}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            </CardContent>
          </Card>
        ))}
      </div> */}
    </section>
  );
}
