"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });
    
    if (res?.error) {
      setError("Invalid credentials");
    } else {
      router.push("/admin/dashboard");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md p-8 bg-white shadow-xl rounded-2xl border border-neutral-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-charcoal">Admin Portal</h1>
          <p className="text-neutral-500 mt-2 font-sans">Sign in to manage your editorial platform</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="text-red-500 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100">{error}</div>}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Username</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-terracotta focus:border-transparent outline-none transition-all text-neutral-900"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-terracotta focus:border-transparent outline-none transition-all text-neutral-900"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-charcoal text-white font-medium py-2.5 rounded-lg hover:bg-black transition-colors"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
