"use client";

import { useState } from "react";

export default function Flashcards({ cards }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = cards[i];

  const go = (delta) => {
    setI((n) => (n + delta + cards.length) % cards.length);
    setFlipped(false);
  };

  return (
    <div>
      <div
        className={`flashcard ${flipped ? "back" : ""}`}
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && setFlipped((f) => !f)}
        aria-label="Balik kartu"
      >
        <div className="label">{flipped ? "Jawaban" : "Pertanyaan"}</div>
        <div className="text">{flipped ? card.a : card.q}</div>
      </div>
      <div className="row">
        <button className="btn ghost" onClick={() => go(-1)}>← Sebelumnya</button>
        <span className="muted">
          {i + 1} / {cards.length} · klik kartu untuk membalik
        </span>
        <button className="btn" onClick={() => go(1)}>Berikutnya →</button>
      </div>
    </div>
  );
}
