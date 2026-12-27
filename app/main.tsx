import { t, english } from "./locale";
import { ProductView } from "./Products";
import { Comparison } from "./Comparison";
import React, { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ChartNoAxesColumn,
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
import "./industrial.css";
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
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <nav className={open ? "show" : ""}>
          <a href="#vertailu">{t("Vertailu", "Compare")}</a>
          <a href="#palvelut">{t("Palvelut", "Services")}</a>
          <a href="#prosessi">{t("Näin se toimii", "How it works")}</a>
          <a href="#tiimi">{t("Tiimi", "Team")}</a>
          <a href="#ukk">{t("Usein kysyttyä", "FAQ")}</a>
        </nav>
        <div
          className="switch"
          role="group"
          aria-label={t("Kieli", "Language")}
        >
          <a
            href="./"
            lang="fi"
            hrefLang="fi"
            aria-label="Suomi"
            aria-current={!english ? "page" : undefined}
          >
            FI
          </a>
          <a
            href="./en.html"
            lang="en"
            hrefLang="en"
            aria-label="English"
            aria-current={english ? "page" : undefined}
          >
            EN
          </a>
        </div>
        <a className="button dark" href="#arvio">
          {t("Ota yhteyttä", "Contact us")} <ArrowUpRight />
        </a>
        <button
          className="toggle"
          aria-expanded={open}
          aria-label={t("Valikko", "Menu")}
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
      {t("Pyydä maksuton arvio", "Get a free assessment")} <ArrowRight />
    </a>
  );
}
const services = [
  [
    Factory,
    t("Valmistajahaku", "Supplier search"),
    t(
      "Kartoitamme valmistajat kiinankielisistä lähteistä ja selvitämme tuotantokyvyn, vähimmäiserät ja näytekäytännöt.",
      "We search Chinese-language sources for manufacturers and check production capacity, minimum orders and sample terms.",
    ),
  ],
  [
    Languages,
    t("Neuvottelut kiinaksi", "Negotiation in Chinese"),
    t(
      "Kiinalainen tiimimme keskustelee tehtaiden kanssa ja neuvottelee hinnoista, maksuehdoista ja toimitusajoista.",
      "Our Chinese team speaks directly with factories to negotiate prices, payment terms and lead times.",
    ),
  ],
  [
    FileChartColumn,
    t("Tarjousten analyysi", "Quote analysis"),
    t(
      "Erittelemme yksikköhinnat, aloitusmaksut ja toimitusehdot. Näet, miten eräkoko vaikuttaa kokonaiskustannuksiin.",
      "We break down unit prices, setup fees and delivery terms so you can see how order size affects your total cost.",
    ),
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
      t("Hei ChinaScope,", "Hello ChinaScope,"),
      "",
      t(
        "Pyytäisin maksutonta alkuarviota.",
        "I'd like a free initial assessment.",
      ),
      "",
      t("Tuote: ", "Product: ") + item,
      t("Määrä: ", "Quantity: ") + qty,
      place && t("Toimitus: ", "Delivery: ") + place,
    ]
      .join("\n")
      .trim();
    setBody(text);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setStatus(
        t(
          "Kopioitu. Liitä teksti sähköpostiin ja lähetä se tiimillemme.",
          "Copied. Paste the text into an email and send it to our team.",
        ),
      );
    } catch {
      draft.current?.select();
      setStatus(
        t(
          "Kopioi valittu teksti sähköpostiisi.",
          "Copy the selected text into your email.",
        ),
      );
    }
  }
  return (
    <section className="light" id="arvio">
      <div className="wrap split">
        <div>
          <small>{t("Maksuton alkuarvio", "Free assessment")}</small>
          <h2>{t("Mitä haluat hankkia?", "What do you need to source?")}</h2>
          <p>
            {t(
              "Kuvaile tuotetta lyhyesti. Saat tiimiltämme sähköpostitse etenemisehdotuksen ja hinnan.",
              "Briefly describe your product. Our team will email you a proposed approach and a quote for our work.",
            )}
          </p>
          <a className="contact" href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
        </div>
        <form onSubmit={prepare}>
          <div hidden={!!body}>
            <label>
              {t("Tuote ja vaatimukset", "Product and specifications")}
              <textarea
                name="product"
                required
                onChange={(e) =>
                  e.target.setCustomValidity(
                    e.target.value.trim()
                      ? ""
                      : t("Kuvaile tuotetta.", "Please describe the product."),
                  )
                }
                maxLength={380}
                placeholder={t(
                  "Esim. anodisoitu CNC-koneistettu alumiiniosa, 6061-T6",
                  "e.g. CNC-machined part in anodised 6061-T6 aluminium",
                )}
              />
            </label>
            <label>
              {t("Arvioitu tilausmäärä", "Estimated order quantity")}
              <input
                name="amount"
                required
                pattern=".*\S.*"
                maxLength={60}
                placeholder={t(
                  "Esim. 2 000 kpl tai vielä avoin",
                  "e.g. 2,000 units or undecided",
                )}
              />
            </label>
            <label>
              {t(
                "Toimituspaikka ja aikataulu",
                "Delivery destination and timing",
              )}{" "}
              <span>{t("(valinnainen)", "(optional)")}</span>
              <input
                name="delivery"
                maxLength={90}
                placeholder={t(
                  "Esim. Tampereelle syyskuussa",
                  "e.g. Tampere in September",
                )}
              />
            </label>
            <button className="button">
              {t("Esikatsele pyyntöä", "Preview request")} <ArrowRight />
            </button>
            <p className="note">
              {t(
                "Lähetät pyynnön itse sähköpostilla. Älä lisää luottamuksellisia tietoja.",
                "You’ll send the request yourself by email. Please leave out confidential information.",
              )}
            </p>
          </div>
          {body && (
            <div>
              <label>
                {t("Viestisi tiimillemme", "Your message to our team")}
                <textarea ref={draft} className="draft" readOnly value={body} />
              </label>
              <p className="note">
                {t(
                  "Pyyntöä ei ole vielä lähetetty. Avaa luonnos tai kopioi teksti omaan sähköpostiisi. Voit liittää kuvan mukaan.",
                  "Your request hasn’t been sent yet. Open the draft or copy it into your email. You can attach a photo before sending.",
                )}
              </p>
              <div className="actions">
                <a
                  className="button"
                  href={
                    "mailto:" +
                    email +
                    "?subject=" +
                    encodeURIComponent(
                      t(
                        "ChinaScope – arviopyyntö",
                        "ChinaScope – assessment request",
                      ),
                    ) +
                    "&body=" +
                    encodeURIComponent(body)
                  }
                >
                  {t("Avaa sähköposti", "Open email")} <ArrowUpRight />
                </a>
                <button type="button" className="button outline" onClick={copy}>
                  <Copy />
                  {t("Kopioi", "Copy")}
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
                {t("Muokkaa pyyntöä", "Edit request")}
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
function App() {
  const [index, onSelect] = useState(0);
  return (
    <>
      <Header />
      <main>
        <div className="hero">
          <div className="wrap stage">
            <div className="intro">
              <div className="badge">
                <i />
                {t(
                  "Hankinnat Kiinasta suomalaisille yrityksille",
                  "China sourcing for Finnish businesses",
                )}
              </div>
              <h1>
                {t("Hanki Kiinasta", "Source from China")}
                <br />
                <span>{t("paremmin ehdoin.", "on better terms.")}</span>
              </h1>
              <p>
                {t(
                  "Kiinalainen tiimimme etsii valmistajat ja neuvottelee hinnat puolestasi. Saat tarjoukset suomeksi ja näet, mistä hintaerot syntyvät.",
                  "Our Chinese team finds manufacturers and negotiates directly with factories. Compare quotes in English and see exactly what drives the price difference.",
                )}
              </p>
              <div className="actions">
                <AssessmentLink />
                <a className="button outline" href="#vertailu">
                  <ChartNoAxesColumn /> {t("Vertaa hintoja", "Compare quotes")}
                </a>
              </div>
              <div className="hint">
                <Check />
                {t("Ei sitoumuksia", "No commitment")}
                <Check />
                {t("Palvelu suomeksi", "Support in English")}
              </div>
            </div>
            <ProductView index={index} onSelect={onSelect} />
          </div>
        </div>
        <Comparison index={index} onSelect={onSelect} />
        <section className="wrap ruled" id="palvelut">
          <small>{t("Palvelut", "Services")}</small>
          <h2>
            {t(
              "Valmistajahausta tarjousvertailuun",
              "From supplier search to quote comparison",
            )}
          </h2>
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
        <section className="wrap split" id="prosessi">
          <div>
            <small>{t("Näin se toimii", "How it works")}</small>
            <h2>{t("Tarpeesta tarjoukseen", "From enquiry to quote")}</h2>
            <AssessmentLink />
          </div>
          <div>
            {[
              [
                t("Kerro hankintatarpeesi", "Tell us what you need"),
                t(
                  "Tuotteen kuvaus ja arvio määrästä riittävät alkuun. Myös nykyisen toimittajan viestiin saa apua.",
                  "Start with a product description and an estimated quantity. We can also help you respond to an existing supplier.",
                ),
              ],
              [
                t("Hyväksy työn laajuus ja hinta", "Approve the scope and fee"),
                t(
                  "Saat maksuttoman alkuarvion ja kirjallisen tarjouksen työstä. Aloitamme vasta hyväksyntäsi jälkeen.",
                  "You’ll receive a free assessment and a written quote for our work. We start once you approve it.",
                ),
              ],
              [
                t("Valitse, miten jatkat", "Choose your next step"),
                t(
                  "Saat sovitun selvityksen suomeksi. Päätät itse, keneltä pyydät näytteen ja kenen kanssa teet kaupat.",
                  "You’ll receive our findings in English. You decide which suppliers to ask for samples and where to place your order.",
                ),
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
            <small>{t("Tiimimme", "Our team")}</small>
            <h2>
              {t("Yhteys suoraan tehtaille", "Direct contact with factories")}
            </h2>
            <p>
              {t(
                "Tiimillämme on laaja kokemus yhteistyöstä kiinalaisten toimittajien kanssa. Käymme tekniset vaatimukset ja kaupalliset ehdot läpi valmistajien kanssa kiinaksi.",
                "Our team has extensive experience working with Chinese suppliers. We discuss technical requirements and commercial terms directly with manufacturers in Chinese.",
              )}
            </p>
            <p>
              {t(
                "Saat suomeksi yhteenvedon siitä, mitä sovittiin ja mitkä kysymykset ovat vielä auki.",
                "You get a summary in English of what was agreed and what still needs clarification.",
              )}
            </p>
            <a className="contact" href="#arvio">
              {t("Kerro hankintatarpeestasi", "Tell us what you need")}{" "}
              <ArrowRight />
            </a>
          </div>
          <Globe />
        </section>
        <Request />
        <section className="wrap split" id="ukk">
          <h2>{t("Usein kysyttyä", "FAQ")}</h2>
          <div className="faq">
            <details>
              <summary>
                {t("Mitä palvelu maksaa?", "How much does the service cost?")}
                <Plus />
              </summary>
              <p>
                {t(
                  "Alkuarvio on ilmainen. Hinnoittelemme haun erikseen tuotteen, teknisten vaatimusten ja tarvittavan yhteydenpidon perusteella. Maksullinen työ alkaa vasta, kun hyväksyt kirjallisen tarjouksen.",
                  "The initial assessment is free. We quote each project based on the product, technical requirements and supplier discussions involved. Paid work starts only after you approve our written quote.",
                )}
              </p>
            </details>
            <details>
              <summary>
                {t(
                  "Millaisia tuotteita voin etsiä?",
                  "What products can you source?",
                )}
                <Plus />
              </summary>
              <p>
                {t(
                  "Autamme suomalaisia yrityksiä esimerkiksi pakkausten, metalliosien ja muovikomponenttien hankinnassa. Voit pyytää arviota myös nykyisen toimittajasi vaihtoehdoista.",
                  "We help Finnish businesses source products such as packaging, metal parts and plastic components. We can also look for alternatives to your current supplier.",
                )}
              </p>
            </details>
            <details>
              <summary>
                {t(
                  "Voimmeko saada apua vain viestintään?",
                  "Can you help with communication alone?",
                )}
                <Plus />
              </summary>
              <p>
                {t(
                  "Kyllä. Kerro, mistä asiasta tarvitset apua. Voimme esimerkiksi tarkentaa kiinankielisen tarjouksen ehtoja valmistajan kanssa.",
                  "Yes. Tell us where you need help. For example, we can clarify the terms of a Chinese-language quote directly with the manufacturer.",
                )}
              </p>
            </details>
            <details>
              <summary>
                {t(
                  "Kuka vastaa tilauksesta ja maahantuonnista?",
                  "Who handles ordering and importing?",
                )}
                <Plus />
              </summary>
              <p>
                {t(
                  "Teet kaupan suoraan toimittajan kanssa. Ostajana vastaat toimittajan valinnasta, laadun varmistamisesta, maahantuonnista ja tuotteeseen soveltuvista vaatimuksista. Valmistajahaku ei sisällä tehdastarkastusta eikä takaa tarjousten määrää.",
                  "You buy directly from the supplier. As the buyer, you’re responsible for supplier selection, quality checks, importing and product compliance. Our search excludes factory inspections and we can’t guarantee a specific number of quotes.",
                )}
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
