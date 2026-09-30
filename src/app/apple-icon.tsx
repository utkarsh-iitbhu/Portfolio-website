import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#000",
      }}
    >
      <svg width="132" height="132" viewBox="0 0 32 32">
        <path
          d="M8.5 9.5 15 16l-6.5 6.5"
          fill="none"
          stroke="#ffb347"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="17"
          y="20.2"
          width="7.5"
          height="2.8"
          rx="1.1"
          fill="#f2efe9"
        />
      </svg>
    </div>,
    size,
  );
}
