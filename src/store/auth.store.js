import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null,
  loading: false,
  error: null,

  register: async (name, email, username, password) => {
    try {
      set({ loading: true, error: null });
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, username, password }),
      });
      const data = await res.json();
      console.log("Register response:", data);
      if (data.success) {
        set({ user: data.user, loading: false, error: null });
        return data.user;
      } else {
        set({ loading: false, error: data.message });
        throw new Error(data.message || "Registration failed");
      }
    } catch (error) {
      set({ loading: false, error: error.message });
      throw error;
    }
  },

  login: async (username, password) => {
    try {
      set({ loading: true, error: null });
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (data.success) {
        set({ user: data.user, loading: false, error: null });
        return data.user;
      } else {
        set({ loading: false, error: data.message });
        throw new Error(data.message || "Login failed");
      }
    } catch (error) {
      set({ loading: false, error: error.message });
      throw error;
    }
  },

  logout: async () => {
    // await fetch("/api/logout", { method: "POST" });
    set({ user: null });
  },

  fetchMe: async () => {
    set({ loading: true });
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      console.log("Fetch user response:", data);
      set({ user: data.user, loading: false });
    } catch {
      set({ user: null, loading: false });
    }
  },

  setUser: (user) => set({ user }),
}));

export default useAuthStore;
