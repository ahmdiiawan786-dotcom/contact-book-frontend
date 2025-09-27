/* eslint-disable */

import React, { useState, useEffect } from "react";
import { API } from "../config";

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [q, setQ] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    Authorization: "Bearer " + token,
  };

  const load = async (searchQuery) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        API + "/contacts" + (searchQuery ? "?q=" + encodeURIComponent(searchQuery) : ""),
        { headers }
      );
      if (!res.ok) throw new Error("Failed to load contacts");
      const data = await res.json();
      setContacts(data);
    } catch (err) {
      console.error(err);
      setError("Could not load contacts. Try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const add = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setAdding(true);
    setError("");
    try {
      const res = await fetch(API + "/contacts", {
        method: "POST",
        headers,
        body: JSON.stringify({ name, email, phone }),
      });
      if (!res.ok) throw new Error("Add failed");
      setName("");
      setEmail("");
      setPhone("");
      await load(q);
    } catch (err) {
      console.error(err);
      setError("Failed to add contact.");
    } finally {
      setAdding(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete contact?")) return;
    setError("");
    try {
      const res = await fetch(API + "/contacts/" + id, { method: "DELETE", headers });
      if (!res.ok) throw new Error("Delete failed");
      await load(q);
    } catch (err) {
      console.error(err);
      setError("Failed to delete contact.");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-slate-50 to-sky-50">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-slate-800">Contacts</h2>
            <p className="text-sm text-slate-500">Manage your personal phonebook</p>
          </div>

          <div className="flex items-center gap-3">
            <input
              className="px-3 py-2 rounded-lg border border-slate-200 shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
              placeholder="Search by name"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button
              onClick={() => load(q)}
              className="px-4 py-2 rounded-lg bg-sky-600 text-white font-medium hover:bg-sky-700"
            >
              Search
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Contacts list */}
          <div className="lg:col-span-2">
            <div className="bg-white/95 rounded-2xl shadow p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-slate-800">Your contacts</h3>
                <span className="text-sm text-slate-500">{contacts.length} total</span>
              </div>

              {loading ? (
                <div className="py-10 flex items-center justify-center">
                  <svg className="w-6 h-6 animate-spin text-slate-600" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                    <path d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" fill="currentColor" className="opacity-75" />
                  </svg>
                </div>
              ) : contacts.length === 0 ? (
                <div className="py-8 text-center text-slate-500">No contacts yet — add one!</div>
              ) : (
                <ul className="space-y-3">
                  {contacts.map((c) => (
                    <li key={c._id} className="flex items-center justify-between gap-4 p-3 rounded-lg border border-slate-100 hover:shadow-sm transition bg-white">
                      <div>
                        <div className="font-medium text-slate-800">{c.name}</div>
                        <div className="text-sm text-slate-500">{c.email || "—"}</div>
                        <div className="text-sm text-slate-500">{c.phone || "—"}</div>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* You can replace with an edit button later */}
                        <button
                          onClick={() => remove(c._id)}
                          className="px-3 py-1 text-sm rounded-md bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100"
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Right: Add Contact */}
          <div>
            <div className="bg-white/95 rounded-2xl shadow p-4">
              <h4 className="text-lg font-medium text-slate-800 mb-2">Add Contact</h4>
              <form onSubmit={add} className="space-y-3">
                <input
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-300"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  placeholder="Email (optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  placeholder="Phone (optional)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />

                <button
                  type="submit"
                  disabled={adding}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-rose-600 to-pink-600 text-white font-medium hover:opacity-95 disabled:opacity-70"
                >
                  {adding ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                        <path d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" fill="currentColor" className="opacity-75" />
                      </svg>
                      Adding...
                    </>
                  ) : (
                    "Add Contact"
                  )}
                </button>
              </form>
            </div>

            <div className="mt-4 text-sm text-slate-500">
              Tip: Use the search box to filter contacts by name.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
