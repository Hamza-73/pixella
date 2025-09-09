import { supabase } from "@/lib/supabase";

// Generic uploader
export const uploadImage = async (file, path) => {
  const { data, error } = await supabase.storage
    .from("Pixella")
    .upload(path, file, {
      cacheControl: "3600",
      upsert: true,
    });

  if (error) {
    console.error("Upload failed:", error.message);
    return null;
  }

  const { data: publicUrl } = supabase.storage
    .from("Pixella")
    .getPublicUrl(path);

  return publicUrl.publicUrl;
};

// Profile picture upload
export const uploadProfilePic = async (file, userId) => {
  const path = `profile_pics/${userId}.jpg`;
  return await uploadImage(file, path);
};

// Post upload (single)
export const uploadPostImage = async (file, userId, index) => {
  const uniqueName = `${Date.now()}-${index}-${file.name}`;
  const path = `posts/${userId}/${uniqueName}`;
  return await uploadImage(file, path);
};

// Post upload (multiple, ordered)
export const uploadPost = async (files, userId) => {
  const uploadedUrls = [];

  for (let i = 0; i < files.length; i++) {
    const url = await uploadPostImage(files[i], userId, i);
    if (url) uploadedUrls.push(url);
  }

  return uploadedUrls; // array of URLs in same order as selected
};
