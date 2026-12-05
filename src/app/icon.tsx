import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#8d3a48",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
        }}
      >
        <div style={{ width: 3, height: 20, background: "#f8e4e7", marginRight: 4, display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{ width: 12, height: 2, background: "#f3efe9", display: "flex" }} />
          <div style={{ width: 10, height: 2, background: "#f3efe9", display: "flex" }} />
          <div style={{ width: 8, height: 2, background: "#f3efe9", display: "flex" }} />
        </div>
      </div>
    ),
    size,
  );
}
