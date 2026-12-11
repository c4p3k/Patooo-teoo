"use client";

import { useState } from "react";
import Link from "next/link";

export default function SearchList({ topics, groups }) {
  const [q, setQ] = useState("");
  const keyword = q.trim().toLowerCase();

  const matches = (t) => {
    if (!keyword) return true;
    const text = [
      t.title,
      t.group,
      ...t.summary.flatMap((s) => [s.heading, ...s.points]),
      ...t.flashcards.flatMap((f) => [f.q, f.a]),
    ]
      .join(" ")
      .toLowerCase();
    return text.includes(keyword);
  };

  const shown = topics.filter(matches);

  return (
    <>
      <input
        className="search"
        type="search"
        placeholder="Cari materi (contoh: pemfigus, karies, OSF)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Cari materi"
      />

      {shown.length === 0 && <p className="muted">Tidak ada topik yang cocok dengan pencarian.</p>}

      {groups.map((g) => {
        const items = shown.filter((t) => t.group === g);
        if (items.length === 0) return null;
        return (
          <div key={g}>
            <div className="group-title">{g}</div>
            <div className="topic-list">
              {items.map((t) => (
                <Link key={t.slug} href={`/topik/${t.slug}`} className="topic-card">
                  <span className="topic-no">{t.no}</span>
                  <span>
                    <strong>{t.title}</strong>
                    <div className="meta">
                      {t.flashcards.length} flashcard · {t.quiz.length} soal
                    </div>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}
