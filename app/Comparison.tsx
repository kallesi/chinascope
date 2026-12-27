import { english, t, locale } from "./locale";
import { useState } from "react";
import {
  Check,
  ArrowRight,
  ChevronDown,
  ChartNoAxesColumn,
  Table2,
  TrendingDown,
} from "lucide-react";
import { products, type Selection } from "./Products";
const euros = (n: number) =>
  n.toLocaleString(locale, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
export function Comparison({
  index,
  onSelect,
  count,
  setCount,
  totals,
  prepareSample,
}: Selection & {
  count: number;
  setCount: (n: number) => void;
  totals: number[];
  prepareSample: () => void;
}) {
  const { offers, name, material } = products[index];

  const [table, setTable] = useState(false);

  const high = Math.max(...totals),
    low = Math.min(...totals);
  const lowest = offers[totals.indexOf(low)];
  const fastest = offers.reduce((a, b) => (a.days < b.days ? a : b));
  const premium = totals[offers.indexOf(fastest)] - low;
  return (
    <section className="wrap compare" id="vertailu">
      <div className="compare-title">
        <div>
          <small>{t("Interaktiivinen esimerkki", "Interactive example")}</small>
          <h2>{t("Sama osa, kolme hintaa", "One part, three prices")}</h2>
          <p>
            {t(
              "Vaihda osaa tai eräkokoa ja katso, milloin edullisin valmistaja vaihtuu.",
              "Change the part or order size to see when the lowest quote changes.",
            )}
          </p>
        </div>
        <div
          className="choices"
          role="group"
          aria-label={t("Valitse osa", "Select part")}
        >
          {products.map((p, i) => (
            <button
              key={p.id}
              aria-pressed={i === index}
              onClick={() => onSelect(i)}
            >
              <img alt="" src={"./" + p.id + ".webp"} />
              {p.name}
            </button>
          ))}
        </div>
      </div>
      <div className="quotes">
        <div className="panel">
          <div className="panelhead">
            <ChartNoAxesColumn />
            {t("Tarjousvertailu", "Quote comparison")}
            <span>{t("Esimerkkidata", "Sample data")}</span>
          </div>
          <div className="panelbody">
            <div className="item">
              <div className="box">
                <img alt="" src={"./" + products[index].id + ".webp"} />
              </div>
              <div>
                {name}
                <sub>{material}</sub>
              </div>
              <div className="choose">
                <select
                  aria-label={t("Eräkoko", "Order quantity")}
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                >
                  {[1000, 3000, 5000, 10000].map((n) => (
                    <option key={n} value={n}>
                      {n.toLocaleString(locale)}
                      {t(" kpl", " units")}
                    </option>
                  ))}
                </select>
                <ChevronDown />
              </div>
            </div>
            <div className="tools">
              {t("3 valmistajaa", "3 manufacturers")}
              <div>
                <button
                  aria-pressed={!table}
                  aria-label={t("Kaavio", "Chart")}
                  onClick={() => setTable(false)}
                >
                  <ChartNoAxesColumn />
                </button>
                <button
                  aria-pressed={table}
                  aria-label={t("Hintatiedot", "Price details")}
                  onClick={() => setTable(true)}
                >
                  <Table2 />
                </button>
              </div>
            </div>
            {table ? (
              <table>
                <thead>
                  <tr>
                    {(english
                      ? ["City", "€/unit", "Setup", "Lead time", "Total"]
                      : ["Kaupunki", "€/kpl", "Aloitus", "Tuotanto", "Yhteensä"]
                    ).map((s) => (
                      <th key={s}>{s}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {offers.map((o, i) => (
                    <tr key={o.city}>
                      <td>{o.city}</td>
                      <td>{o.unit.toFixed(2).replace(".", t(",", "."))}</td>
                      <td>{euros(o.fee)}</td>
                      <td>
                        {o.days}
                        {t(" pv", " days")}
                      </td>
                      <td>{euros(totals[i])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="bars">
                {offers.map((o, i) => (
                  <div key={o.city} className={totals[i] === low ? "best" : ""}>
                    <div className="line">
                      {o.city}
                      <span>
                        {o.days}
                        {t(" pv", " days")}
                      </span>
                      <strong>{euros(totals[i])}</strong>
                    </div>
                    <div className="track">
                      <div style={{ width: (totals[i] / high) * 100 + "%" }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <aside aria-live="polite">
          <div className="delta">
            <span>
              <TrendingDown /> {t("Hintaero", "Price gap")}
            </span>
            <strong>
              {euros(high - low)}{" "}
              <em>
                {((1 - low / high) * 100).toLocaleString(locale, {
                  maximumFractionDigits: 1,
                })}
                {t(" %", "%")}
              </em>
            </strong>
          </div>
          <div className="decision">
            <h3>
              <Check />
              {t("Edullisin tarjous", "Lowest quote")}
            </h3>
            <p>
              {lowest.city} · {euros(low)} · {lowest.days}
              {t(" pv", " days")}
            </p>
          </div>
          <div className="decision">
            <h3>{t("Toimitusajan vaikutus", "Lead time trade-off")}</h3>
            <p>
              {premium === 0
                ? t(
                    "Edullisimman tarjouksen tuotantoaika on myös lyhin.",
                    "The lowest quote also has the shortest production time.",
                  )
                : t(
                    fastest.city +
                      " valmistaa erän " +
                      (lowest.days - fastest.days) +
                      " päivää nopeammin. Lisähinta on " +
                      euros(premium) +
                      ".",
                    fastest.city +
                      " can finish production " +
                      (lowest.days - fastest.days) +
                      " days sooner for an extra " +
                      euros(premium) +
                      ".",
                  )}
            </p>
          </div>
          <div className="footnote">
            {t(
              "Erähinta sisältää aloitusmaksun. Ei rahtia, tulleja tai veroja.",
              "Includes setup fees. Excludes freight, duties and taxes.",
            )}
          </div>
          <a
            href="#arvio"
            className="button sample-cta"
            onClick={prepareSample}
          >
            {t("Pyydä arvio omasta osasta", "Get my part assessed")}
            <ArrowRight />
          </a>
        </aside>
      </div>
    </section>
  );
}
