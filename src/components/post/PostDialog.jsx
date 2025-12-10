"use client";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import Image from "next/image";
import { Input } from "../ui/input";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Button } from "../ui/button";
import useUserStore from "@/store/user.store";
import { useState } from "react";
import { Send } from "lucide-react";
import Link from "next/link";

export default function PostDialog({ post, children }) {
  const { comment } = useUserStore();

  const [content, setContent] = useState("");
  const [comments, setComments] = useState(post.comments);

  const handleComment = async () => {
    const result = await comment(content, post.id);
    if (result.newComment) {
      setContent("");
      setComments((prev) => [...prev, result.newComment]);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="!max-w-none w-[900px] h-[600px] flex p-0 rounded-none">
        <div className="flex-1 bg-black flex items-center justify-center">
          <Carousel className="w-full h-full">
            <CarouselContent>
              {post.image &&
                post.image.map((img, index) => (
                  <CarouselItem
                    key={index}
                    className="flex items-center justify-center"
                  >
                    <Image
                      src={img}
                      alt={`Post image ${index + 1}`}
                      width={600}
                      height={600}
                      className="object-contain h-[600px] max-h-[600px] w-ful"
                    />
                  </CarouselItem>
                ))}
            </CarouselContent>
            {post.image.length > 1 && (
              <>
                <CarouselPrevious />
                <CarouselNext />
              </>
            )}
          </Carousel>
        </div>

        <div className="w-[350px] h-full flex flex-col">
          <div className="p-4 text-sm font-semibold border-b hover:text-gray-500 cursor-pointer">
            <Link href={`/${post.user.username}`} className="flex gap-4">
              <Image
                src={post.user.image}
                width={25}
                height={25}
                className="w-7 h-7 rounded-full"
              />
              <p>{post.user.username}</p>
            </Link>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {comments &&
              [...comments].reverse().map((cmnt, index) => {
                return (
                  <div className="flex gap-4" key={index}>
                    <Link href={`/${cmnt.user.username}`}>
                      <Image
                        src={cmnt.user.image}
                        width={25}
                        height={25}
                        className="w-7 h-7 rounded-full"
                      />
                    </Link>
                    <div className="flex gap-1.5 text-sm">
                      <Link href={`/${cmnt.user.username}`}>
                        <p className="hover:underline font-semibold">{cmnt.user.username}</p>
                      </Link>
                      <p >{cmnt.content}</p>
                    </div>
                  </div>
                );
              })}
          </div>
          <div className="p-4 border-t flex gap-2">
            <Input
              type="text"
              placeholder="Add a comment..."
              className="w-full border rounded-md px-3 py-2 text-sm"
              required={true}
              onChange={(e) => setContent(e.target.value)}
            />
            <Button
              disabled={!content.length}
              onClick={() => {
                if (content.length > 0) {
                  handleComment();
                }
              }}
              className="cursor-pointer"
            >
              <Send />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
