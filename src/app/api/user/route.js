import { registerUser, loginUser } from "@/app/controllers/user.controller";

export async function POST(req) {
  try {
    const { action, ...data } = await req.json();

    if (action === "register") {
      const result = await registerUser(data);
      return new Response(JSON.stringify(result), { status: 201 });
    }

    if (action === "login") {
      const result = await loginUser(data);
      return new Response(JSON.stringify(result), { status: 200 });
    }

    return new Response(JSON.stringify({ error: "Invalid action" }), {
      status: 400,
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message || "Internal server error" }),
      { status: err.status || 500 }
    );
  }
}
