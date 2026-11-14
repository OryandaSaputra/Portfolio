import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="site-shell flex min-h-screen items-center justify-center px-6 text-foreground">
      <div className="max-w-lg text-center">
        <p className="eyebrow text-primary">404</p>

        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
          Halaman tidak ditemukan
        </h1>

        <p className="mt-4 leading-7 text-muted-foreground">
          Halaman yang Anda cari tidak tersedia atau mungkin telah dipindahkan.
        </p>

        <Link
          href="/"
          className="portfolio-primary-button mt-8 inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
        >
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
