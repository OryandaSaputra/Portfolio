import { ImageResponse } from "next/og";

export const alt = "Oryanda Saputra — Full-Stack Web Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const STACK_PILLS = ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Full-Stack"];

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 72px",
        backgroundColor: "#0f1419",
        backgroundImage:
          "radial-gradient(circle at 88% 18%, rgba(196, 138, 74, 0.24), transparent 44%), radial-gradient(circle at 12% 88%, rgba(92, 130, 165, 0.16), transparent 46%)",
        color: "#f6f3ee",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "20px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#d9a66c",
          }}
        >
          <span>PORTOFOLIO PROFESIONAL</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "20px",
            color: "#9aa5b1",
          }}
        >
          oryanda.my.id
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          maxWidth: "960px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: "74px",
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          Oryanda Saputra.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "34px",
            fontWeight: 500,
            color: "#e2d7c8",
          }}
        >
          Full-Stack Web Developer
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "24px",
            lineHeight: 1.45,
            color: "#b4bec8",
            maxWidth: "880px",
          }}
        >
          Pengembangan aplikasi web modern, sistem informasi, dan dashboard operasional dengan
          standar rekayasa perangkat lunak.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(255, 255, 255, 0.14)",
          paddingTop: "28px",
        }}
      >
        <div style={{ display: "flex", gap: "12px" }}>
          {STACK_PILLS.map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: "999px",
                border: "1px solid rgba(217, 166, 108, 0.35)",
                backgroundColor: "rgba(217, 166, 108, 0.1)",
                fontSize: "18px",
                color: "#f1dfc8",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>,
    size,
  );
}
