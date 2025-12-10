import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

export async function GET(req) {
  try {
    const cookie = req.cookies.get("token")?.value;
    if (!cookie) {
      return NextResponse.json({ user: null });
    }

    // Decode logged-in user
    const decoded = jwt.verify(cookie, process.env.JWT_SECRET);
    const loggedInUserId = decoded.id;

    // Get target username from query (instead of req.json for GET)
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");

    if (!username) {
      return NextResponse.json({ error: "Username required" }, { status: 400 });
    }

    // Find target user
    const targetUser = await prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        name: true,
        username: true,
        isPublic: true,
        posts: {
          select: {
            id: true,
            caption: true,
            image: true,
            createdAt: true,
          },
        },
        _count: {
          select: {
            followers: true,
            following: true,
            posts: true,
          },
        },
      },
    });

    if (!targetUser) {
      return NextResponse.json({ user: null });
    }

    // If public profile → return
    if (targetUser.isPublic) {
      return NextResponse.json({ user: targetUser });
    }

    // If private → check if loggedInUser is following
    const isFollowing = await prisma.follower.findUnique({
      where: {
        followerId_followingId: {
          followerId: loggedInUserId,
          followingId: targetUser.id,
        },
      },
    });

    if (isFollowing) {
      return NextResponse.json({ user: targetUser });
    }

    // Not public + not following → limited info
    return NextResponse.json({
      user: {
        id: targetUser.id,
        username: targetUser.username,
        name: targetUser.name,
        isPublic: targetUser.isPublic,
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ user: null });
  }
}
