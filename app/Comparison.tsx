import { useState } from "react";
import {
  Cog,
  ChevronDown,
  ChartNoAxesColumn,
  Table2,
  TrendingDown,
} from "lucide-react";
const offers = [
  { city: "Shenzhen", unit: 9.2, fee: 3200, days: 20 },
  { city: "Ningbo", unit: 10.8, fee: 0, days: 16 },
  { city: "Dongguan", unit: 7.8, fee: 10600, days: 24 },
];
const euros = (n: number) =>
  n.toLocaleString("fi-FI", { maximumFractionDigits: 2 }) + " €";
export function Comparison() {
  const [count, setCount] = useState(10000);
  const [table, setTable] = useState(false);
  const totals = offers.map((o) => o.unit * count + o.fee);
  const high = Math.max(...totals),
    low = Math.min(...totals);
  return (
    <div className="panel" id="vertailu">
      <div className="panelhead">
        <ChartNoAxesColumn />
        Tarjousvertailu<span>Esimerkkidata</span>
      </div>
      <div className="panelbody">
        <div className="item">
          <div className="box">
            <Cog />
          </div>
          <div>
            CNC-koneistettu osa<sub>Alumiini 6061-T6 · Anodisoitu</sub>
          </div>
          <div className="choose">
            <select
              aria-label="Eräkoko"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            >
              {[1000, 3000, 5000, 10000].map((n) => (
                <option key={n} value={n}>
                  {n.toLocaleString("fi-FI")} kpl
                </option>
              ))}
            </select>
            <ChevronDown />
          </div>
        </div>
        <div className="tools">
          3 valmistajaa
          <div>
            <button
              aria-pressed={!table}
              aria-label="Kaavio"
              onClick={() => setTable(false)}
            >
              <ChartNoAxesColumn />
            </button>
            <button
              aria-pressed={table}
              aria-label="Hintatiedot"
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
                {["Kaupunki", "€/kpl", "Aloitus", "Tuotanto", "Yhteensä"].map(
                  (s) => (
                    <th key={s}>{s}</th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {offers.map((o, i) => (
                <tr key={o.city}>
                  <td>{o.city}</td>
                  <td>{o.unit.toFixed(2).replace(".", ",")}</td>
                  <td>{euros(o.fee)}</td>
                  <td>{o.days} pv</td>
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
                  <span>{o.days} pv</span>
                  <strong>{euros(totals[i])}</strong>
                </div>
                <div className="track">
                  <div style={{ width: (totals[i] / high) * 100 + "%" }} />
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="delta" aria-live="polite">
          <TrendingDown /> Hintaero{" "}
          <strong>
            {euros(high - low)} ·{" "}
            {((1 - low / high) * 100).toLocaleString("fi-FI", {
              maximumFractionDigits: 1,
            })}{" "}
            %
          </strong>
        </div>
        <div className="footnote">
          Erähinta sisältää aloitusmaksun. Ei rahtia, tulleja tai veroja.
        </div>
      </div>
    </div>
  );
}
