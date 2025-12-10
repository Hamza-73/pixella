import { create } from "zustand";

const useUserStore = create((set) => ({
  uploadProfilePicture: async (file) => {
    try {
      const formData = new FormData();
      formData.append("profilePicture", file);

      const res = await fetch("/api/user/upload-profile-picture", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        set((state) => ({
          user: { ...state.user, image: data.profilePicture },
        }));
        return data.profilePicture;
      } else {
        throw new Error(data.message || "Upload failed");
      }
    } catch (error) {
      throw error;
    }
  },

  uploadPost: async (files, caption) => {
    const formData = new FormData();
    files.forEach((img) => {
      formData.append("pictures", img);
    });
    formData.append("caption", caption);
    const res = await fetch("/api/user/post", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    return data;
  },

  fetchMyPosts: async () => {
    const res = await fetch("/api/user/post/get-my-posts", {
      method: "GET",
    });
    const data = await res.json();
    return data?.posts;
  },

  comment: async (comment, postId) => {
    const res = await fetch("/api/user/post/comment", {
      method: "POST",
      body: JSON.stringify({ comment, postId }),
    });
    const data = await res.json();
    return data;
  },
}));

export default useUserStore;
