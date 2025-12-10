import { NextResponse } from "next/server";

export async function middleware(req) {
  const publicRoutes = ["/", "/register"];
  let user = null;

  try {
    const res = await fetch(new URL("/api/auth/me", req.url), {
      headers: {
        cookie: req.headers.get("cookie") || "",
      },
    });

    const data = await res.json();
    if (data.user) {
      user = data.user;
    }
  } catch (error) {
    console.error("Error fetching user:", error);
  }

  const pathname = req.nextUrl.pathname;

  if (user && publicRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/home", req.url));
  }

  if (!user && !publicRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/register", "/home/:path*", "/dashboard/:path*", "/profile/:path*"],
};
