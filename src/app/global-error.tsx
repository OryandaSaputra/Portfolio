"use client";

import * as Sentry from "@sentry/nextjs";
import Link from "next/link";
import { useEffect } from "react";

type GlobalErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    Sentry.captureException(error);
    console.error("Global error boundary triggered.", error);
  }, [error]);

  return (
    <html lang="id">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          backgroundColor: "#0f1419",
          color: "#f6f3ee",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
        <main
          role="alert"
          style={{
            width: "100%",
            maxWidth: "480px",
            borderRadius: "16px",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            padding: "32px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#d9a66c",
            }}
          >
            Gangguan Sistem
          </p>
          <h1 style={{ margin: "12px 0 0", fontSize: "24px", lineHeight: 1.3 }}>
            Terjadi kesalahan tak terduga
          </h1>
          <p style={{ margin: "12px 0 0", fontSize: "14px", lineHeight: 1.6, color: "#b4bec8" }}>
            Halaman tidak dapat ditampilkan saat ini. Tim telah mencatat insiden ini untuk
            ditindaklanjuti.
          </p>
          {error.digest ? (
            <p
              style={{
                margin: "16px 0 0",
                fontSize: "12px",
                fontFamily: "monospace",
                color: "#9aa5b1",
              }}
            >
              Kode referensi: {error.digest}
            </p>
          ) : null}
          <div
            style={{
              marginTop: "24px",
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={reset}
              style={{
                cursor: "pointer",
                borderRadius: "999px",
                border: "none",
                backgroundColor: "#f6f3ee",
                color: "#0f1419",
                padding: "10px 20px",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Coba Lagi
            </button>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                borderRadius: "999px",
                border: "1px solid rgba(255, 255, 255, 0.22)",
                backgroundColor: "transparent",
                color: "#f6f3ee",
                padding: "10px 20px",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Kembali ke Beranda
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
