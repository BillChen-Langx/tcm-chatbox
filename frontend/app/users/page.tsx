"use client";

import { FormEvent, useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";

type User = {
  id: string;
  email: string;
  full_name: string;
  role: string;
};

export default function UsersPage() {
  const [me, setMe] = useState<User | null>(null);
  const [newName, setNewName] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    apiFetch<User>("/users/me")
      .then((u) => {
        setMe(u);
        setNewName(u.full_name);
      })
      .catch(() => setStatus("Please login first."));
  }, []);

  async function updateProfile(e: FormEvent) {
    e.preventDefault();
    const updated = await apiFetch<User>("/users/me", {
      method: "PATCH",
      body: JSON.stringify({ full_name: newName })
    });
    setMe(updated);
    setStatus("Profile updated.");
  }

  return (
    <section className="card" style={{ maxWidth: 720 }}>
      <h2>User Management</h2>
      {me ? (
        <>
          <p>Email: {me.email}</p>
          <p>Role: {me.role}</p>
          <form onSubmit={updateProfile}>
            <div className="row">
              <input value={newName} onChange={(e) => setNewName(e.target.value)} />
              <button type="submit">Update Profile</button>
            </div>
          </form>
        </>
      ) : (
        <p>No user loaded.</p>
      )}
      <p>{status}</p>
    </section>
  );
}