import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Amr Hussien - Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0f",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Aurora gradient blobs */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            left: "-100px",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0, 229, 255, 0.25), transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-150px",
            right: "-80px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(192, 132, 252, 0.18), transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "200px",
            right: "200px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(45, 212, 191, 0.12), transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        {/* Terminal-style label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "#00e5ff",
              boxShadow: "0 0 12px rgba(0, 229, 255, 0.5)",
            }}
          />
          <span
            style={{
              fontSize: "18px",
              color: "#6b7280",
              fontFamily: "monospace",
              letterSpacing: "-0.03em",
            }}
          >
            ~/portfolio
          </span>
        </div>

        {/* Name */}
        <h1
          style={{
            fontSize: "72px",
            fontWeight: 700,
            margin: "0 0 16px 0",
            lineHeight: 1.1,
            background: "linear-gradient(90deg, #00e5ff, #c084fc, #2dd4bf)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Amr Hussien
        </h1>

        {/* Title */}
        <p
          style={{
            fontSize: "32px",
            color: "#e0e0e8",
            margin: "0 0 32px 0",
            fontWeight: 400,
          }}
        >
          Software Engineer
        </p>

        {/* Tech stack pills */}
        <div style={{ display: "flex", gap: "12px" }}>
          {["Node.js", "TypeScript", "Microservices", "Cloud"].map((tech) => (
            <div
              key={tech}
              style={{
                padding: "8px 20px",
                borderRadius: "9999px",
                fontSize: "16px",
                color: "#00e5ff",
                border: "1px solid rgba(0, 229, 255, 0.25)",
                background: "rgba(0, 229, 255, 0.08)",
              }}
            >
              {tech}
            </div>
          ))}
        </div>

        {/* Domain */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            right: "80px",
            fontSize: "18px",
            color: "#6b7280",
            fontFamily: "monospace",
          }}
        >
          amrhussien.dev
        </div>
      </div>
    ),
    { ...size },
  );
}
