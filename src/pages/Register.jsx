import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../config";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(API + "/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      setLoading(false);
      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate("/contacts");
      } else {
        setError(data.msg || "Register failed");
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
      setError("Network error — please try again");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 via-white to-rose-50 p-6">
      <div className="w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg ring-1 ring-slate-200 overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white text-lg font-bold shadow-sm">
                R
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-slate-800">Create an account</h1>
                <p className="text-sm text-slate-500">Join and manage your contacts securely</p>
              </div>
            </div>

            {error && (
              <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2">
                {error}
              </div>
            )}

            <form onSubmit={submit} className="space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your full name"
                  className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2 shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2 shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition"
                />
              </label>

              <label className="block relative">
                <span className="text-sm font-medium text-slate-700">Password</span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Choose a strong password"
                  className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2 shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-[38px] text-slate-500 text-sm hover:text-slate-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-rose-600 to-pink-600 text-white font-medium px-4 py-2 shadow hover:scale-[1.01] active:scale-99 transition disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <svg
                      className="w-4 h-4 animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                    </svg>
                    Creating account...
                  </>
                ) : (
                  "Create account"
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-rose-600 font-medium hover:underline"
              >
                Sign in
              </button>
            </div>
          </div>

          <div className="h-12 bg-gradient-to-r from-rose-50 to-pink-50 flex items-center justify-center text-xs text-slate-400">
            Private · Encrypted · Simple
          </div>
        </div>
      </div>
    </div>
  );
}
