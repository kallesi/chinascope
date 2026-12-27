import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { t, locale } from "./locale";

export const products = [
  {
    id: "flange",
    name: t("CNC-laippa", "CNC flange"),
    material: t("Anodisoitu alumiini", "Anodised aluminium"),
    grade: "Al 6061-T6",
    offers: [
      { city: "Shenzhen", unit: 9.2, fee: 3200, days: 20 },
      { city: "Ningbo", unit: 10.8, fee: 0, days: 16 },
      { city: "Dongguan", unit: 7.8, fee: 10600, days: 24 },
    ],
  },
  {
    id: "sink",
    name: t("Jäähdytin", "Heat sink"),
    material: t("Suulakepuristettu alumiini", "Extruded aluminium"),
    grade: "Al 6063-T5",
    offers: [
      { city: "Suzhou", unit: 5.7, fee: 2800, days: 18 },
      { city: "Foshan", unit: 4.6, fee: 7800, days: 26 },
      { city: "Shenzhen", unit: 6.4, fee: 500, days: 14 },
    ],
  },
  {
    id: "gear",
    name: t("Hammaspyörä", "Spur gear"),
    material: t("Koneistettu messinki", "Machined brass"),
    grade: "CuZn39Pb3",
    offers: [
      { city: "Ningbo", unit: 12.4, fee: 8400, days: 24 },
      { city: "Wuxi", unit: 14.2, fee: 1400, days: 18 },
      { city: "Dongguan", unit: 15.3, fee: 0, days: 15 },
    ],
  },
];
export type Selection = { index: number; onSelect: (i: number) => void };
export function ProductView({
  index,
  onSelect,
  spread,
  count,
}: Selection & { spread: number; count: number }) {
  const part = products[index];
  const touchStart = useRef<number | null>(null);
  const move = (delta: number) =>
    onSelect((index + products.length + delta) % products.length);
  return (
    <div
      className="viewer"
      role="group"
      aria-label={t("Tuote-esimerkit", "Sample products")}
    >
      <div
        className="drawing"
        onPointerDown={(e) => {
          if (e.pointerType !== "touch") return;
          e.currentTarget.setPointerCapture(e.pointerId);
          touchStart.current = e.clientX;
        }}
        onPointerCancel={() => (touchStart.current = null)}
        onPointerUp={(e) => {
          if (touchStart.current === null) return;
          const dx = e.clientX - touchStart.current;
          touchStart.current = null;
          if (Math.abs(dx) > 48) move(dx < 0 ? 1 : -1);
        }}
      >
        <svg
          viewBox="0 0 600 500"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="300" cy="250" r="217" strokeDasharray="3 5" />
          <circle cx="300" cy="250" r="235" opacity=".45" />
          <path d="M25 250h550M300 4v492" strokeDasharray="12 6 2 6" />
          {Array.from({ length: 72 }, (_, i) => (
            <path
              key={i}
              d={i % 9 ? "M300 15v4" : "M300 10v15"}
              transform={"rotate(" + i * 5 + " 300 250)"}
            />
          ))}
        </svg>
        <img
          key={part.id}
          className="product-render"
          src={"./" + part.id + ".webp"}
          alt={part.name}
        />
        <svg
          viewBox="0 0 600 500"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
          className="leader"
        >
          <path d="M211 141 144 74H38M386 339l40 40h45" />
          {[
            [211, 141],
            [386, 339],
          ].map(([x, y]) => (
            <g key={x}>
              <circle cx={x} cy={y} r={10} fill="white" opacity=".8" />
              <circle cx={x} cy={y} r={5} fill="currentColor" />
            </g>
          ))}
        </svg>
        <span className="spec a">CS – 00{index + 1}</span>
        <a className="float" href="#vertailu">
          <span>{t("Esimerkin hintaero", "Sample price gap")}</span>
          <strong>
            {spread.toLocaleString(locale, {
              style: "currency",
              currency: "EUR",
              maximumFractionDigits: 0,
            })}
            <ArrowRight />
          </strong>
          <span>
            {count.toLocaleString(locale)}
            {t(" kpl", " units")} · {part.grade}
          </span>
        </a>
      </div>
      <div className="carousel">
        <button
          aria-label={t("Edellinen tuote", "Previous product")}
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </button>
        <div aria-live="polite">
          <strong>{part.name}</strong>
          <span>
            {index + 1} / {products.length}
          </span>
        </div>
        <button
          aria-label={t("Seuraava tuote", "Next product")}
          onClick={() => move(1)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
