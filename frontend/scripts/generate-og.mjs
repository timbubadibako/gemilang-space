import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputPath = path.join(__dirname, "../public/og-image.png");

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Dark Deep Background -->
  <rect width="1200" height="630" fill="#04060A"/>

  <!-- Radial Glow Accents -->
  <circle cx="200" cy="100" r="300" fill="#00E1BA" opacity="0.08" filter="blur(80px)"/>
  <circle cx="1050" cy="500" r="350" fill="#00E1BA" opacity="0.06" filter="blur(90px)"/>

  <!-- Outer Frame Border -->
  <rect x="24" y="24" width="1152" height="582" rx="20" stroke="rgba(255, 255, 255, 0.12)" stroke-width="1.5" fill="none"/>

  <!-- Subtle Grid Pattern in background -->
  <g opacity="0.06" stroke="#FFFFFF" stroke-width="1">
    <line x1="80" y1="24" x2="80" y2="606" />
    <line x1="180" y1="24" x2="180" y2="606" />
    <line x1="280" y1="24" x2="280" y2="606" />
    <line x1="380" y1="24" x2="380" y2="606" />
    <line x1="480" y1="24" x2="480" y2="606" />
    <line x1="580" y1="24" x2="580" y2="606" />
    <line x1="680" y1="24" x2="680" y2="606" />
    <line x1="780" y1="24" x2="780" y2="606" />
    <line x1="880" y1="24" x2="880" y2="606" />
    <line x1="980" y1="24" x2="980" y2="606" />
    <line x1="1080" y1="24" x2="1080" y2="606" />
    <line x1="24" y1="120" x2="1176" y2="120" />
    <line x1="24" y1="220" x2="1176" y2="220" />
    <line x1="24" y1="320" x2="1176" y2="320" />
    <line x1="24" y1="420" x2="1176" y2="420" />
    <line x1="24" y1="520" x2="1176" y2="520" />
  </g>

  <!-- Top Pill: Eyebrow Badge -->
  <g transform="translate(80, 80)">
    <rect width="410" height="36" rx="8" fill="rgba(0, 225, 186, 0.1)" stroke="rgba(0, 225, 186, 0.35)" stroke-width="1"/>
    <circle cx="20" cy="18" r="4" fill="#00E1BA"/>
    <text x="34" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800" letter-spacing="1.5" fill="#00E1BA">DIGITAL ENGINEERING &amp; PRODUCT STUDIO</text>
  </g>

  <!-- Live Status Tag (Top Right) -->
  <g transform="translate(940, 80)">
    <rect width="180" height="36" rx="8" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.1)" stroke-width="1"/>
    <circle cx="20" cy="18" r="4.5" fill="#00E1BA"/>
    <text x="34" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">gemilang.space</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="200" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="52" font-weight="900" letter-spacing="-1.5" fill="#FFFFFF">
    Rekayasa Sistem Digital,
  </text>
  <text x="80" y="265" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="52" font-weight="900" letter-spacing="-1.5" fill="#00E1BA">
    POS Kasir &amp; Otomasi Bisnis.
  </text>

  <!-- Value Proposition Description -->
  <text x="80" y="340" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="500" fill="#9CA3AF">
    Partner teknologi founder-led untuk pemilik bisnis, retail, dan UMKM berkembang.
  </text>
  <text x="80" y="375" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="500" fill="#9CA3AF">
    Website cepat mulai <tspan font-weight="800" fill="#FFFFFF">Rp 1.5 Jt</tspan> • Tim remote bulanan <tspan font-weight="800" fill="#00E1BA">Rp 4 Jt/bln</tspan>.
  </text>

  <!-- Large Right Graphic Glass Card with Gemilang Mark -->
  <g transform="translate(860, 210)">
    <rect width="260" height="260" rx="24" fill="rgba(9, 13, 23, 0.85)" stroke="rgba(0, 225, 186, 0.3)" stroke-width="1.5"/>
    <g transform="translate(45, 45) scale(0.21)">
      <g fill="#00E1BA">
        <path d="M936.6076,534.5239c0,42.01-6.69,75.84-12.09,97.07-14.96,58.77-41.01,103.38-62.01,132.75-14.27,19.94-47.83,62.74-104.69,100.45-50.36,33.4-98.08,48.9-129.66,56.53,52.4-113.61,104.79-227.22,157.19-340.82H485.9976c30.11-49.34,60.23-98.67,90.34-148h309.85c12.34-.03,24.67-.05,37.01-.08,6.76,25.29,13.41,60.24,13.41,102.1Z" />
        <path d="M833.1776,267.4339c-74.22,35.07-148.45,70.14-222.67,105.21,37.35-63.5,74.7-127,112.05-190.5,18.72,9.83,40.53,23.13,63.2,41.09,19.15,15.16,34.83,30.41,47.42,44.2Z" />
        <path d="M690.9876,168.1039L225.2376,776.3239s-15.3-19.49-28.75-43.36c-4.81-8.53-36.73-65.17-46.46-125.64-2.5-15.48-5.46-43.14-6.66-72.52,0-.04-.01-.22-.01-.26,.3-21.91,1.21-65.31,18.09-118.75,37.35-118.24,120.31-182.48,143.06-199.6,50.69-38.13,98.46-54.77,112.29-59.33,25.14-8.28,46.53-12.34,59.56-14.38,39.87-6.26,73.88-5.03,98.1-2.49l-.03,.09c13.2,.85,27.74,2.53,43.3,5.51,28.95,5.53,53.55,14.02,73.26,22.51Z" />
        <path d="M518.5576,648.1539h170.88v1.11c-.23,.81-.5,1.61-.77,2.42l-7.43,21.89c-29.07,84.48-58.14,168.95-87.21,253.42-16.82,2.49-38.31,4.54-63.26,4.12-22.42-.37-40.17-2.61-50.12-4.09-12.18-1.82-44.65-7.27-84.49-22.75-23.75-9.23-41.02-18.47-47.49-22.03-9.98-5.48-36.04-20.39-65.59-45.51-16.87-14.36-37.42-34.19-57.84-60.41,65.84-3.64,106.65-24.06,131.89-42.3,34.04-24.61,52.97-54.83,101.81-73.38,24.03-9.13,45.5-11.71,59.62-12.49Z" />
      </g>
    </g>
  </g>

  <!-- Bottom Badges / Trust Anchors -->
  <g transform="translate(80, 480)">
    <!-- Pill 1 -->
    <g transform="translate(0, 0)">
      <rect width="210" height="42" rx="10" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(255, 255, 255, 0.12)" stroke-width="1"/>
      <circle cx="20" cy="21" r="3.5" fill="#00E1BA"/>
      <text x="34" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#E5E7EB">30-Day Bug Free</text>
    </g>

    <!-- Pill 2 -->
    <g transform="translate(225, 0)">
      <rect width="240" height="42" rx="10" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(255, 255, 255, 0.12)" stroke-width="1"/>
      <circle cx="20" cy="21" r="3.5" fill="#00E1BA"/>
      <text x="34" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#E5E7EB">100% Hak Milik Source Code</text>
    </g>

    <!-- Pill 3 -->
    <g transform="translate(480, 0)">
      <rect width="260" height="42" rx="10" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(255, 255, 255, 0.12)" stroke-width="1"/>
      <circle cx="20" cy="21" r="3.5" fill="#00E1BA"/>
      <text x="34" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#E5E7EB">Founder-Led Engineering</text>
    </g>
  </g>
</svg>
`;

async function generate() {
  await sharp(Buffer.from(svg))
    .png({ quality: 95 })
    .toFile(outputPath);
  console.log("Successfully generated:", outputPath);
}

generate();
