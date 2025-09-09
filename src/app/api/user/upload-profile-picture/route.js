import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { uploadProfilePic } from "@/lib/uploadPicture";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    // 1. Get JWT from cookie
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    console.log("token", token);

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
    const file = formData.get("profilePicture");

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // 4. Upload using utility
    const profilePicUrl = await uploadProfilePic(file, userId);

    if (!profilePicUrl) {
      return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }

    // 5. Update user in Postgres
    await prisma.user.update({
      where: { id: userId },
      data: { image: profilePicUrl },
    });

    revalidatePath("/profile");

    return NextResponse.json({ success: true, image: profilePicUrl });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
