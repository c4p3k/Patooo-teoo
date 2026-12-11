import "./globals.css";

export const metadata = {
  title: "Patologi Mulut FKG",
  description: "Ringkasan, flashcard, dan kuis Patologi Mulut & Maksilofasial untuk mahasiswa FKG Universitas Airlangga.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <header className="site-header">
          <a href="/" className="brand">Patologi Mulut FKG</a>
          <nav>
            <a href="/">Beranda</a>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          Catatan belajar, bukan pengganti buku teks atau materi dosen. Cocokkan dengan materi kuliah Anda.
        </footer>
      </body>
    </html>
  );
}
