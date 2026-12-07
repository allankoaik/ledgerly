import { ImageResponse } from "next/og";

// The picture shown when the site's link is shared (Upwork, LinkedIn, WhatsApp, Slack...).
// Next.js turns this into a 1200x630 PNG at build time and adds the og:image tags for us.
export const alt = "Ledgerly: your AI-powered accounting firm";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GREEN = "#62BD34";
const LIGHT = "#A3DA7E";
const DEEP = "#3D7D1F";
const INK = "#171717";
const GREY = "#74716c";

// The Ledgerly mark: three stacked ledger pages (same shapes as src/app/icon.svg).
function Mark({ px }: { px: number }) {
  return (
    <svg width={px} height={px} viewBox="-27 -27 54 54">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={LIGHT} />
          <stop offset="1" stopColor={GREEN} />
        </linearGradient>
      </defs>
      <rect x="-10" y="-25" width="32" height="38" rx="6" fill="url(#g)" opacity="0.4" />
      <rect x="-16" y="-19" width="32" height="38" rx="6" fill="url(#g)" opacity="0.68" />
      <rect x="-22" y="-13" width="32" height="38" rx="6" fill="url(#g)" />
      <rect x="-15" y="-2" width="18" height="4" rx="2" fill="#fff" />
      <rect x="-15" y="7" width="12" height="4" rx="2" fill="#fff" opacity="0.85" />
    </svg>
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #f8f7f3 0%, #f8f7f3 55%, #E4F4D8 100%)",
          color: INK,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Mark px={64} />
            <div style={{ fontSize: 48, letterSpacing: -2 }}>Ledgerly</div>
          </div>
          <div style={{ marginTop: 48, fontSize: 66, lineHeight: 1.08, letterSpacing: -2.5, display: "flex", flexWrap: "wrap" }}>
            <span>Your AI-powered accounting firm.&nbsp;</span>
            <span style={{ color: DEEP }}>Books done daily.</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 28, color: GREY, lineHeight: 1.4 }}>
            Bookkeeping, reconciliation and forecasting for finance teams.
          </div>
        </div>
        <div style={{ display: "flex", marginRight: 10 }}>
          <Mark px={300} />
        </div>
      </div>
    ),
    { ...size },
  );
}
