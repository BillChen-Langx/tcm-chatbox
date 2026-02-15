"use client";

import { FormEvent, useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";

type Item = {
  id: string;
  item_type: string;
  title: string;
  content: string;
  status: string;
};

export default function LearningPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [itemType, setItemType] = useState("question_flow");
  const [title, setTitle] = useState("Initial symptom intake flow");
  const [content, setContent] = useState("Ask tongue, pulse, sleep, bowel and appetite before any formula recommendation.");

  async function loadItems() {
    const data = await apiFetch<Item[]>("/learning/items");
    setItems(data);
  }

  useEffect(() => {
    loadItems().catch(() => undefined);
  }, []);

  async function create(e: FormEvent) {
    e.preventDefault();
    await apiFetch("/learning/items", {
      method: "POST",
      body: JSON.stringify({ item_type: itemType, title, content })
    });
    await loadItems();
  }

  return (
    <section className="card">
      <h2>Learning Mode Knowledge</h2>
      <form onSubmit={create} style={{ marginBottom: 14 }}>
        <div className="row" style={{ marginBottom: 8 }}>
          <select value={itemType} onChange={(e) => setItemType(e.target.value)}>
            <option value="question_flow">Question Flow</option>
            <option value="prescription_rule">Prescription Rule</option>
            <option value="advice_template">Advice Template</option>
          </select>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        </div>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={4} />
        <div style={{ marginTop: 8 }}>
          <button type="submit">Create Draft</button>
        </div>
      </form>
      {items.map((item) => (
        <article key={item.id} className="msg assistant" style={{ marginBottom: 8 }}>
          <strong>{item.title}</strong> [{item.item_type}] - {item.status}
          <p>{item.content}</p>
        </article>
      ))}
    </section>
  );
}