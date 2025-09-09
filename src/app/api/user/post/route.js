import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { uploadPost } from "@/lib/uploadPicture";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    // 1. Get JWT from cookie
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Verify JWT
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const userId = decoded.id;

    // 3. Parse form-data
    const formData = await req.formData();
    const caption = formData.get("caption");

    const pictures = formData.getAll("pictures");
    if (!pictures || pictures.length === 0) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // 4. Upload all images → array of URLs
    const uploadedUrls = await uploadPost(pictures, userId);

    if (!uploadedUrls || uploadedUrls.length === 0) {
      return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }

    // 5. Save post in DB
    const newPost = await prisma.post.create({
      data: {
        caption: caption || "",
        image: uploadedUrls,
        authorId: userId,
      },
    });

    return NextResponse.json({ success: true, post: newPost });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
