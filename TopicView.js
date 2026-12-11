"use client";

import { useState } from "react";
import Link from "next/link";
import Flashcards from "@/components/Flashcards";
import Quiz from "@/components/Quiz";

const TABS = [
  { id: "ringkasan", label: "Ringkasan" },
  { id: "flashcard", label: "Flashcard" },
  { id: "kuis", label: "Kuis" },
];

export default function TopicView({ topic, prev, next }) {
  const [tab, setTab] = useState("ringkasan");

  return (
    <>
      <p className="muted">
        <Link href="/">← Semua topik</Link> · Topik {topic.no} · {topic.group}
      </p>
      <h1>{topic.title}</h1>

      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={tab === t.id ? "active" : ""}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "ringkasan" && (
        <div>
          {topic.summary.map((s) => (
            <div key={s.heading} className="summary-box">
              <h3>{s.heading}</h3>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="panel yellow">
            <strong>Tips:</strong> Setelah membaca ringkasan, lanjut ke flashcard untuk mengingat, lalu kuis untuk menguji.
          </div>
        </div>
      )}

      {tab === "flashcard" && <Flashcards topicSlug={topic.slug} cards={topic.flashcards} />}
      {tab === "kuis" && <Quiz topicSlug={topic.slug} questions={topic.quiz} />}

      <div className="row" style={{ marginTop: 28 }}>
        {prev ? <Link href={`/topik/${prev.slug}`}>← {prev.title}</Link> : <span />}
        {next ? <Link href={`/topik/${next.slug}`}>{next.title} →</Link> : <span />}
      </div>
    </>
  );
}
