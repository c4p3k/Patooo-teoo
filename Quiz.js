"use client";

import { useEffect, useState } from "react";

const KEY = "patologi-fkg-quiz-scores";

function saveScore(slug, score, total) {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) || "{}");
    all[slug] = { score, total, at: new Date().toISOString() };
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* penyimpanan tidak tersedia; abaikan */
  }
}

export default function Quiz({ topicSlug, questions }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[i];

  const choose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (i + 1 >= questions.length) {
      const finalScore = score;
      setDone(true);
      saveScore(topicSlug, finalScore, questions.length);
      return;
    }
    setI((n) => n + 1);
    setPicked(null);
  };

  const restart = () => {
    setI(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="panel green">
        <h2>Skor kamu: {score} / {questions.length}</h2>
        <p>{score === questions.length ? "Sempurna! Lanjut ke topik berikutnya." : "Ulangi bagian yang salah di ringkasan, lalu coba lagi."}</p>
        <button className="btn" onClick={restart}>Ulangi kuis</button>
      </div>
    );
  }

  return (
    <div>
      <div className="muted">Soal {i + 1} dari {questions.length}</div>
      <div className="progress-bar"><span style={{ width: `${(i / questions.length) * 100}%` }} /></div>
      <div className="panel">
        <h3 style={{ marginTop: 0 }}>{q.q}</h3>
        {q.options.map((opt, idx) => {
          let cls = "option";
          if (picked !== null) {
            if (idx === q.answer) cls += " correct";
            else if (idx === picked) cls += " wrong";
          }
          return (
            <button key={opt} className={cls} onClick={() => choose(idx)} disabled={picked !== null}>
              {String.fromCharCode(65 + idx)}. {opt}
            </button>
          );
        })}
        {picked !== null && <div className="explain"><strong>{picked === q.answer ? "Benar." : "Kurang tepat."}</strong> {q.explanation}</div>}
      </div>
      <div className="row">
        <span className="muted">Skor sementara: {score}</span>
        <button className="btn" onClick={next} disabled={picked === null}>
          {i + 1 >= questions.length ? "Lihat skor" : "Soal berikutnya →"}
        </button>
      </div>
    </div>
  );
}
