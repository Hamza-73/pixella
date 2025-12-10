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
import { Card, CardContent } from "@/components/ui/card";
import PostDialog from "@/components/post/PostDialog";
import { Heart, MessageCircle } from "lucide-react";

export default function ProfilePage() {
  const fetchMe = useAuthStore((state) => state.fetchMe);
  const user = useAuthStore((state) => state.user);
  const { uploadProfilePicture, fetchMyPosts } = useUserStore();

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [myPosts, setMyPosts] = useState(false);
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

  useEffect(() => {
    const fetchPosts = async () => {
      const posts = await fetchMyPosts();
      setMyPosts(posts);
    };
    fetchPosts();
  }, []);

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
              <strong>{user._count?.posts}</strong> posts
            </span>
            <span>
              <strong>{user._count?.followers}</strong> followers
            </span>
            <span>
              <strong>{user._count?.following}</strong> following
            </span>
          </div>

          <div>
            <p className="font-semibold">{user?.name || "Your Name"}</p>
            <p className="text-sm">{user?.bio || ""}</p>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-3 mt-6 gap-2">
        {myPosts &&
          myPosts.map((post, i) => (
            <PostDialog post={post} key={i}>
              <Card
                key={i}
                className="aspect-square overflow-hidden p-0 rounded-xs group cursor-pointer"
              >
                <CardContent className="p-0 h-full relative">
                  <div
                    className="absolute inset-0 flex items-center justify-center gap-3 
                          bg-black/70 opacity-0 group-hover:opacity-100 
                          transition-opacity duration-300"
                  >
                    <Button size="sm" variant="secondary">
                      <Heart />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <MessageCircle /> {post.comments.length}
                    </Button>
                  </div>

                  <Image
                    src={post.image[0]}
                    alt={`post`}
                    width={400}
                    height={400}
                    className="object-cover w-full h-full"
                    loading="lazy"
                  />
                </CardContent>
              </Card>
            </PostDialog>
          ))}
      </div>
    </section>
  );
}
