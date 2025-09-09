"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import useAuthStore from "@/store/auth.store";
import useUserStore from "@/store/user.store";
import Link from "next/link";

export default function ProfilePage() {
  const fetchMe = useAuthStore((state) => state.fetchMe);
  const user = useAuthStore((state) => state.user);
  const { uploadProfilePicture } = useUserStore();

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false); // control dialog
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchMe();
  }, []);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setPreview(URL.createObjectURL(file));
    setOpen(false);

    await uploadProfilePicture(file);
    await fetchMe();

    setLoading(false);
    setPreview(null);
  };

  if (!user) return <>Hi</>;

  return (
    <section className="container mx-auto max-w-5xl p-4">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 pb-8 border-b p-8">
        {/* Profile Picture */}
        <div className="relative w-28 h-28 md:w-36 md:h-36">
          <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
              <div className="relative w-full h-full">
                <img
                  src={`${user.image}?t=${Date.now()}`}
                  alt="Profile Picture"
                  className="w-30 h-30 rounded-full object-cover hover:cursor-pointer"
                />
                {/* Loading Spinner Overlay */}
                {loading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full">
                    <div className="h-6 w-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
            </AlertDialogTrigger>

            <AlertDialogContent>
              <AlertDialogHeader className="flex flex-col gap-4">
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleFileChange}
                />
                <Button
                  variant="default"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Upload Photo
                </Button>
                <Button variant="destructive">Remove Photo</Button>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
              </AlertDialogHeader>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        {/* Profile Info */}
        <div className="flex flex-col gap-4 flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <h2 className="text-md font-semibold">
              {user?.username || "your_username"}
            </h2>
            <div className="flex gap-3">
              <Link
                href="/profile/edit"
                className="text-sm px-4 py-1 rounded bg-transparent border hover:bg-gray-700 hover:cursor-pointer"
              >
                Edit Profile
              </Link>
              <button className="text-sm px-4 py-1 rounded bg-transparent border hover:bg-gray-700 hover:cursor-pointer">
                Settings
              </button>
            </div>
          </div>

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
