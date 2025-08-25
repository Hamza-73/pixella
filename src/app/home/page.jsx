"use client";
import useAuthStore from "@/store/auth.store";
import React from "react";

export default function HomePage() {
  const { user } = useAuthStore();
  return <div>page</div>;
}
