# Patologi Mulut FKG

Situs belajar Patologi Mulut & Maksilofasial: ringkasan, flashcard, dan kuis untuk 13 topik.
Dibuat dengan Next.js (App Router) dan siap di-deploy ke Vercel.

## Struktur

```
app/                    halaman (beranda, topik dinamis, layout, CSS)
components/             SearchList, TopicView, Flashcards, Quiz
data/topics.js          SEMUA konten: ringkasan, flashcard, kuis
```

Untuk mengubah isi, edit `data/topics.js` saja. Tiap topik punya `summary`, `flashcards`, dan `quiz`.

## Menjalankan di komputer

Butuh Node.js 18.18 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Deploy ke Vercel (cara tanpa kode)

1. Buat akun di GitHub, lalu buat repositori baru (misalnya `patologi-fkg`).
2. Upload semua isi folder ini ke repositori itu (tombol "Add file > Upload files" di GitHub). Jangan upload folder `node_modules` dan `.next`.
3. Buka https://vercel.com, login dengan akun GitHub.
4. Klik **Add New > Project**, pilih repositori `patologi-fkg`, lalu klik **Deploy**. Pengaturan default sudah benar.
5. Setelah selesai, Vercel memberi link seperti `https://patologi-fkg.vercel.app`.

Setiap kali Anda mengubah file dan meng-upload ulang ke GitHub, Vercel otomatis mendeploy ulang.

## Catatan

- Progres kuis disimpan di browser masing-masing pengguna (localStorage). Tidak ada akun atau server database.
- Isi flashcard dan kuis dibuat dari catatan kuliah. Cocokkan dengan materi dosen sebelum dipakai untuk ujian.
