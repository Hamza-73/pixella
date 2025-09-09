"use client";
import React, { useState } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import useUserStore from "@/store/user.store";
import { Button } from "@/components/ui/button";
import { toast, Toaster } from "sonner";

export default function CreatePage() {
  const { uploadPost } = useUserStore();

  const [images, setImages] = useState([]);
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file, idx) => ({
      id: `${file.name}-${Date.now()}-${idx}`, // unique id
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages((prev) => [...prev, ...newImages]);
  };

  const handleRemoveImage = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      setImages((prev) => {
        const oldIndex = prev.findIndex((img) => img.id === active.id);
        const newIndex = prev.findIndex((img) => img.id === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    const postImages = images.map((img) => img.file);
    const result = await uploadPost(postImages, caption);
    console.log("result", result);
    setLoading(false);
    if (result.success) {
      toast.success("Post Uploaded!!");
      setImages([]);
      setCaption("");
    } else {
      toast.error(result.message || "Try Again");
    }
  };

  return (
    <section className="container mx-auto px-4 py-20 w-full h-full flex items-center justify-center">
      <div className="flex flex-col w-full max-w-6xl rounded-2xl p-8 shadow">
        {/* Caption Input */}
        <input
          type="text"
          id="caption"
          name="caption"
          placeholder="Write a caption..."
          className="border w-full mb-6 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />

        {/* Upload Box */}
        <label
          htmlFor="image"
          className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-400 rounded-xl cursor-pointer transition"
        >
          <svg
            className="w-12 h-12 text-gray-400 mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 16V4m0 0L3 8m4-4l4 4m6 4v12m0 0l4-4m-4 4l-4-4"
            />
          </svg>
          <p className="text-gray-600">Click to upload</p>
          <p className="text-sm text-gray-400">PNG, JPG (max 2MB each)</p>
          <input
            id="image"
            type="file"
            name="image"
            className="hidden"
            multiple
            accept=".png, .jpg, .jpeg"
            onChange={handleImageChange}
          />
        </label>

        {/* Preview Images */}
        {images.length > 0 && (
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <DndContext
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={images.map((img) => img.id)}
                strategy={verticalListSortingStrategy}
              >
                {images.map((img) => (
                  <SortableImage
                    key={img.id}
                    id={img.id}
                    img={img}
                    handleRemoveImage={handleRemoveImage}
                  />
                ))}
              </SortableContext>
            </DndContext>
          </div>
        )}

        <Button
          type="button"
          onClick={handleSubmit}
          disabled={images.length === 0 || loading}
          className={`mt-8 w-full py-3 rounded-xl font-semibold shadow-md transition  cursor-pointer
      ${
        images.length === 0
          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : "bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90"
      }
    `}
        >
          {loading ? "Posting...." : "Post"}
        </Button>
      </div>
      <Toaster position="top-right" />
    </section>
  );
}

/* Sortable Image Component */
function SortableImage({ id, img, handleRemoveImage }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="relative w-full h-40 border rounded-lg overflow-hidden group"
    >
      {/* Make only the image draggable */}
      <div {...attributes} {...listeners} className="w-full h-full cursor-move">
        <img
          src={img.preview}
          alt="preview"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Delete button (NOT draggable) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleRemoveImage(id);
        }}
        className="absolute top-2 right-2 cursor-pointer bg-black bg-opacity-50 text-white rounded-full p-1 hover:bg-opacity-75 transition opacity-0 group-hover:opacity-100"
      >
        ✕
      </button>
    </div>
  );
}
