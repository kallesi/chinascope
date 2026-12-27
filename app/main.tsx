import { Comparison } from "./Comparison";
import React, { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Factory,
  FileChartColumn,
  Languages,
  Mail,
  Menu,
  Plus,
  X,
  Plane,
} from "lucide-react";
import "@fontsource-variable/geist";
import "./style.css";
const email = "kalle.t.sipila@outlook.com";
function Brand() {
  return (
    <a className="brand" href="#">
      <img alt="" src="./logo.svg" />
      ChinaScope
    </a>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div
        className="wrap bar"
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      >
        <Brand />
        <nav className={open ? "show" : ""} onClick={() => setOpen(false)}>
          <a href="#palvelut">Palvelut</a>
          <a href="#prosessi">Näin se toimii</a>
          <a href="#tiimi">Tiimi</a>
          <a href="#ukk">Usein kysyttyä</a>
        </nav>
        <a className="button dark" href="#arvio" onClick={() => setOpen(false)}>
          Ota yhteyttä <ArrowUpRight />
        </a>
        <button
          className="toggle"
          aria-expanded={open}
          aria-label="Valikko"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Globe() {
  return (
    <div className="globe" aria-hidden="true">
      <img src="./globe.webp" alt="" />
      <svg viewBox="0 0 600 600">
        <path
          d="M176 138Q363 -12 466 289"
          fill="none"
          stroke="white"
          strokeWidth="5"
        />
        <path
          d="M176 138Q363 -12 466 289"
          fill="none"
          stroke="#175aff"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        {[
          [176, 138],
          [466, 289],
        ].map(([x, y]) => (
          <g
            key={x}
            transform={"translate(" + x + " " + y + ")"}
            fill="#175aff"
          >
            <circle r="19" opacity=".16" />
            <circle r="12" opacity=".27" />
            <circle r="7" stroke="white" strokeWidth="2" />
          </g>
        ))}
        <g transform="translate(324 96) rotate(63)">
          <Plane
            x="-16"
            y="-16"
            width="32"
            height="32"
            fill="#175aff"
            stroke="#175aff"
            strokeWidth="1.2"
          />
        </g>
      </svg>
      <span className="city fi">
        <i />
        Helsinki
      </span>
      <span className="city cn">
        <i />
        Shanghai
      </span>
    </div>
  );
}
function AssessmentLink() {
  return (
    <a className="button" href="#arvio">
      Pyydä maksuton arvio <ArrowRight />
    </a>
  );
}
const services = [
  [
    Factory,
    "Valmistajahaku",
    "Kartoitamme valmistajat kiinankielisistä lähteistä ja selvitämme tuotantokyvyn, vähimmäiserät ja näytekäytännöt.",
  ],
  [
    Languages,
    "Neuvottelut kiinaksi",
    "Kiinalainen tiimimme keskustelee tehtaiden kanssa ja neuvottelee hinnoista, maksuehdoista ja toimitusajoista.",
  ],
  [
    FileChartColumn,
    "Tarjousten analyysi",
    "Erittelemme yksikköhinnat, aloitusmaksut ja toimitusehdot. Näet, miten eräkoko vaikuttaa kokonaiskustannuksiin.",
  ],
] as const;
function Request() {
  const [body, setBody] = useState(""),
    [status, setStatus] = useState("");
  const draft = useRef<HTMLTextAreaElement>(null);
  function prepare(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = new FormData(e.currentTarget);
    const [item, qty, place] = ["product", "amount", "delivery"].map((k) =>
      (values.get(k)?.toString() ?? "").trim(),
    );
    const text = [
      "Hei ChinaScope,",
      "",
      "Pyytäisin maksutonta alkuarviota.",
      "",
      "Tuote: " + item,
      "Määrä: " + qty,
      place && "Toimitus: " + place,
    ]
      .join("\n")
      .trim();
    setBody(text);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setStatus(
        "Kopioitu. Liitä teksti sähköpostiin ja lähetä se tiimillemme.",
      );
    } catch {
      draft.current?.select();
      setStatus("Kopioi valittu teksti sähköpostiisi.");
    }
  }
  return (
    <section className="light" id="arvio">
      <div className="wrap split">
        <div>
          <small>Maksuton alkuarvio</small>
          <h2>Mitä haluat hankkia?</h2>
          <p>
            Kuvaile tuotetta lyhyesti. Saat tiimiltämme sähköpostitse
            etenemisehdotuksen ja hinnan.
          </p>
          <a className="contact" href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
        </div>
        <form onSubmit={prepare}>
          <div hidden={!!body}>
            <label>
              Tuote ja vaatimukset
              <textarea
                name="product"
                required
                onChange={(e) =>
                  e.target.setCustomValidity(
                    e.target.value.trim() ? "" : "Kuvaile tuotetta.",
                  )
                }
                maxLength={380}
                placeholder="Esim. ruskea postituslaatikko omalla logolla, 30 × 20 × 10 cm"
              />
            </label>
            <label>
              Arvioitu tilausmäärä
              <input
                name="amount"
                required
                pattern=".*\S.*"
                maxLength={60}
                placeholder="Esim. 2 000 kpl tai vielä avoin"
              />
            </label>
            <label>
              Toimituspaikka ja aikataulu <span>(valinnainen)</span>
              <input
                name="delivery"
                maxLength={90}
                placeholder="Esim. Tampereelle syyskuussa"
              />
            </label>
            <button className="button">
              Esikatsele pyyntöä <ArrowRight />
            </button>
            <p className="note">
              Lähetät pyynnön itse sähköpostilla. Älä lisää luottamuksellisia
              tietoja.
            </p>
          </div>
          {body && (
            <div>
              <label>
                Viestisi tiimillemme
                <textarea ref={draft} className="draft" readOnly value={body} />
              </label>
              <p className="note">
                Pyyntöä ei ole vielä lähetetty. Avaa luonnos tai kopioi teksti
                omaan sähköpostiisi. Voit liittää kuvan mukaan.
              </p>
              <div className="actions">
                <a
                  className="button"
                  href={
                    "mailto:" +
                    email +
                    "?subject=ChinaScope%20%E2%80%93%20arviopyynt%C3%B6&body=" +
                    encodeURIComponent(body)
                  }
                >
                  Avaa sähköposti <ArrowUpRight />
                </a>
                <button type="button" className="button outline" onClick={copy}>
                  <Copy />
                  Kopioi
                </button>
              </div>
              <p className="note" role="status">
                {status}
              </p>
              <button
                className="link"
                type="button"
                onClick={() => {
                  setBody("");
                  setStatus("");
                }}
              >
                Muokkaa pyyntöä
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
function App() {
  return (
    <>
      <Header />
      <main>
        <div className="hero">
          <div className="wrap stage">
            <div className="intro">
              <div className="badge">
                <i />
                Hankinnat Kiinasta suomalaisille yrityksille
              </div>
              <h1>
                Hanki Kiinasta
                <br />
                <span>paremmin ehdoin.</span>
              </h1>
              <p>
                Löydä valmistajat Kiinasta ja vertaile tarjouksia samoilla
                ehdoilla. Kiinalainen tiimimme hoitaa keskustelut ja
                hintaneuvottelut puolestasi.
              </p>
              <div className="actions">
                <AssessmentLink />
                <a className="button outline" href="#prosessi">
                  Näin se toimii <ArrowRight />
                </a>
              </div>
              <div className="hint">
                <Check />
                Ei sitoumuksia <b /> Palvelu suomeksi
              </div>
            </div>
            <Comparison />
          </div>
        </div>
        <section className="wrap" id="palvelut">
          <small>Palvelut</small>
          <h2>Valmistajahausta tarjousvertailuun</h2>
          <div className="cards">
            {services.map(([Icon, title, desc]) => (
              <article key={title}>
                <div className="icon">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap split ruled" id="prosessi">
          <div>
            <small>Näin se toimii</small>
            <h2>Tarpeesta tarjoukseen</h2>
            <AssessmentLink />
          </div>
          <div>
            {[
              [
                "Kerro hankintatarpeesi",
                "Tuotteen kuvaus ja arvio määrästä riittävät alkuun. Myös nykyisen toimittajan viestiin saa apua.",
              ],
              [
                "Hyväksy työn laajuus ja hinta",
                "Saat maksuttoman alkuarvion ja kirjallisen tarjouksen työstä. Aloitamme vasta hyväksyntäsi jälkeen.",
              ],
              [
                "Valitse, miten jatkat",
                "Saat sovitun selvityksen suomeksi. Päätät itse, keneltä pyydät näytteen ja kenen kanssa teet kaupat.",
              ],
            ].map(([title, text], i) => (
              <div className="step" key={title}>
                <strong>0{i + 1}</strong>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="wrap split ruled team" id="tiimi">
          <div>
            <small>Tiimimme</small>
            <h2>Yhteys suoraan tehtaille</h2>
            <p>
              Tiimillämme on laaja kokemus yhteistyöstä kiinalaisten
              toimittajien kanssa. Käymme tekniset vaatimukset ja kaupalliset
              ehdot läpi valmistajien kanssa kiinaksi.
            </p>
            <p>
              Saat suomeksi yhteenvedon siitä, mitä sovittiin ja mitkä
              kysymykset ovat vielä auki.
            </p>
            <a className="contact" href="#arvio">
              Kerro hankintatarpeestasi <ArrowRight />
            </a>
          </div>
          <Globe />
        </section>
        <Request />
        <section className="wrap split" id="ukk">
          <h2>Usein kysyttyä</h2>
          <div className="faq">
            <details>
              <summary>
                Mitä palvelu maksaa?
                <Plus />
              </summary>
              <p>
                Alkuarvio on ilmainen. Hinnoittelemme haun erikseen tuotteen,
                teknisten vaatimusten ja tarvittavan yhteydenpidon perusteella.
                Maksullinen työ alkaa vasta, kun hyväksyt kirjallisen
                tarjouksen.
              </p>
            </details>
            <details>
              <summary>
                Millaisia tuotteita voin etsiä?
                <Plus />
              </summary>
              <p>
                Autamme suomalaisia yrityksiä esimerkiksi pakkausten,
                metalliosien ja muovikomponenttien hankinnassa. Voit pyytää
                arviota myös nykyisen toimittajasi vaihtoehdoista.
              </p>
            </details>
            <details>
              <summary>
                Voimmeko saada apua vain viestintään?
                <Plus />
              </summary>
              <p>
                Kyllä. Kerro, mistä asiasta tarvitset apua. Voimme esimerkiksi
                tarkentaa kiinankielisen tarjouksen ehtoja valmistajan kanssa.
              </p>
            </details>
            <details>
              <summary>
                Kuka vastaa tilauksesta ja maahantuonnista?
                <Plus />
              </summary>
              <p>
                Teet kaupan suoraan toimittajan kanssa. Ostajana vastaat
                toimittajan valinnasta, laadun varmistamisesta, maahantuonnista
                ja tuotteeseen soveltuvista vaatimuksista. Valmistajahaku ei
                sisällä tehdastarkastusta eikä takaa tarjousten määrää.
              </p>
            </details>
          </div>
        </section>
      </main>
      <footer className="wrap bar ruled">
        <Brand />
        <a href={"mailto:" + email}>{email}</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
