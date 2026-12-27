import { t, english, locale } from "./locale";
import { Negotiation } from "./Negotiation";
import { ProductView, products } from "./Products";
import { Comparison } from "./Comparison";
import React, { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ChartNoAxesColumn,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ShieldCheck,
  Mail,
  Menu,
  Plus,
  X,
  Plane,
} from "lucide-react";
import "@fontsource-variable/geist";
import "./style.css";
import "./industrial.css";
import "./landing.css";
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
          {t("Pyydä arvio", "Get started")} <ArrowUpRight />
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
type Brief = { part: string; quantity: string };
function Request({ sample }: { sample: Brief | null }) {
  const [itemText, setItem] = useState("");
  const [quantity, setQuantity] = useState("");
  const [body, setBody] = useState(""),
    [status, setStatus] = useState("");
  const draft = useRef<HTMLTextAreaElement>(null);
  function prepare(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!itemText.trim()) {
      const field = e.currentTarget.querySelector("textarea")!;
      field.setCustomValidity(
        t("Kuvaile tuotetta.", "Please describe the product."),
      );
      field.reportValidity();
      field.setCustomValidity("");
      return;
    }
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
      values.has("freight")
        ? t(
            "Tarvitsemme apua yhteydenpidossa huolitsijamme kanssa.",
            "Please include coordination with our freight forwarder in the proposal.",
          )
        : "",
    ]
      .join("\n")
      .trim();
    setBody(text);
  }
  function useSample() {
    if (!sample) return;
    if (itemText || quantity) {
      if (
        !window.confirm(
          t(
            "Korvataanko tuote ja määrä esimerkin tiedoilla?",
            "Replace the product and quantity with the example values?",
          ),
        )
      )
        return;
    }
    setItem(sample.part);
    setQuantity(sample.quantity);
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
              "Kerro tuote ja arvioitu määrä. Saat sähköpostitse maksuttoman alkuarvion.",
              "Share your product and approximate quantity. We’ll email you a free assessment covering these points.",
            )}
          </p>
          <ul className="promise">
            {[
              t(
                "Mitä tietoja valmistajat tarvitsevat?",
                "What manufacturers need to quote",
              ),
              t(
                "Mistä kiinalainen tiimimme aloittaisi haun?",
                "Where our Chinese team would start the supplier search",
              ),
              t("Mitä työmme maksaisi?", "A written price for our work"),
            ].map((x) => (
              <li key={x}>
                <Check />
                {x}
              </li>
            ))}
          </ul>
          <p className="assure">
            <ShieldCheck />
            {t(
              "Maksullinen työ alkaa vasta hyväksynnälläsi.",
              "Paid work starts only with your approval.",
            )}
          </p>
          <a className="contact" href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
        </div>
        <form onSubmit={prepare}>
          {sample && !body && (
            <button type="button" className="template" onClick={useSample}>
              {t("Käytä pohjana", "Start with")} · {sample.part.split(",")[0]} ·{" "}
              {sample.quantity} <ArrowRight />
            </button>
          )}
          <div hidden={!!body}>
            <label>
              {t("Tuote ja vaatimukset", "Product and specifications")}
              <textarea
                name="product"
                value={itemText}
                required
                onChange={(e) => setItem(e.target.value)}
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
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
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
            <label className="freight">
              <input type="checkbox" name="freight" />
              {t(
                "Haluan apua yhteydenpitoon huolitsijamme kanssa",
                "Include coordination with our freight forwarder",
              )}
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
  const [count, setCount] = useState(10000);
  const [sample, setSample] = useState<Brief | null>(null);
  const selected = products[index];
  const totals = selected.offers.map((o) => Math.round(o.unit * count) + o.fee);
  const spread = Math.max(...totals) - Math.min(...totals);
  function prepareSample() {
    setSample({
      part:
        selected.name + ", " + selected.material + " (" + selected.grade + ")",
      quantity: count.toLocaleString(locale) + t(" kpl", " units"),
    });
  }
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
                  "Kiinalainen tiimi, palvelu suomeksi",
                  "Chinese sourcing team for Finnish buyers",
                )}
              </div>
              <h1>
                {t("Mitä osasi", "What should")}
                <br />
                <span>{t("pitäisi maksaa?", "your part cost?")}</span>
              </h1>
              <p>
                {t(
                  "Kiinalainen tiimimme etsii verkostostaan osallesi sopivat valmistajat ja neuvottelee suoraan tehtaiden kanssa. Saat hinnat ja ehdot rinnakkain suomeksi.",
                  "Our Chinese team draws on its supplier network to find factories that can make your part. We negotiate in Chinese and compare prices and terms in English.",
                )}
              </p>
              <div className="actions">
                <AssessmentLink />
                <a className="button outline" href="#vertailu">
                  <ChartNoAxesColumn /> {t("Katso vertailu", "See an example")}
                </a>
              </div>
              <div className="hint">
                <Check />
                {t("Ei sitoumuksia", "No commitment")}
                <Check />
                {t("Palvelu suomeksi", "Support in English")}
              </div>
            </div>
            <ProductView
              index={index}
              onSelect={onSelect}
              count={count}
              spread={spread}
            />
          </div>
        </div>
        <Comparison
          index={index}
          onSelect={onSelect}
          count={count}
          setCount={setCount}
          totals={totals}
          prepareSample={prepareSample}
        />
        <Negotiation />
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
            <small>{t("Kiinalainen tiimimme", "Our Chinese team")}</small>
            <h2>
              {t("Toimittajaverkostomme Kiinassa", "How we use our supplier network")}
            </h2>
            <p>
              {t(
                "Kiinalaisella tiimillämme on laaja kokemus yhteistyöstä paikallisten valmistajien kanssa. Kun etsit esimerkiksi CNC-koneistajaa, kysymme verkostomme tehtailta, mitä materiaaleja ne työstävät ja mihin toleransseihin ne yltävät.",
                "Our Chinese team has extensive experience working with local manufacturers. For a CNC part, we ask factories in our network which materials they machine, what tolerances they can hold and how they measure a sample.",
              )}
            </p>
            <p>
              {t(
                "Neuvottelemme kiinaksi näytteistä, vähimmäiseristä ja maksuehdoista. Saat sovitut ehdot suomeksi. Voimme myös välittää pakkaustiedot ja noutoajat huolitsijallesi.",
                "We negotiate sample costs, minimum orders and payment terms in Chinese. You get the agreed terms in English. We can also confirm packing details and pickup dates with your freight forwarder.",
              )}
            </p>
            <a className="contact" href="#arvio">
              {t("Kerro hankintatarpeestasi", "Tell us what you need")}{" "}
              <ArrowRight />
            </a>
          </div>
          <Globe />
        </section>
        <Request sample={sample} />
        <section className="wrap split" id="ukk">
          <h2>{t("Usein kysyttyä", "FAQ")}</h2>
          <div className="faq">
            <details>
              <summary>
                {t(
                  "Voitteko auttaa huolitsijan kanssa?",
                  "Can you coordinate with our freight forwarder?",
                )}
                <Plus />
              </summary>
              <p>
                {t(
                  "Kyllä, sovittaessa selvitämme tehtaalta noutoajat ja pakkaustiedot huolitsijaasi varten. Huolitsija hinnoittelee kuljetuksen erikseen. Sovit kuljetuksesta suoraan huolitsijan kanssa.",
                  "Yes. We can confirm pickup dates and packing details with the factory and share them with your freight forwarder. The forwarder quotes separately and you book transport directly with them.",
                )}
              </p>
            </details>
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
      <div className="final">
        <div className="wrap">
          <h2>{t("Onko sinulla jo tarjous?", "Already have a quote?")}</h2>
          <p>
            {t(
              "Kerro, mikä ehdoissa mietityttää. Voit jättää hinnat ja toimittajan nimen pois.",
              "Tell us which terms you’d like to clarify. You can leave out prices and supplier names.",
            )}
          </p>
          <AssessmentLink />
        </div>
      </div>
      <footer className="wrap bar ruled">
        <Brand />
        <a href={"mailto:" + email}>{email}</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
