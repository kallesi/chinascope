import { useState } from "react";
import {
  ArrowRight,
  MessagesSquare,
  Factory,
  Truck,
  Check,
} from "lucide-react";
import { t } from "./locale";

const scenarios = [
  {
    icon: Factory,
    tab: t("Valmistajan valinta", "Supplier fit"),
    title: t(
      "Pystyykö tehdas tekemään osan?",
      "Can the factory make the part?",
    ),
    question: "这款零件能做到 ±0.02 mm 的公差吗？能先做样品吗？",
    meaning: t(
      "Onnistuuko ±0,02 mm:n toleranssi? Voitteko tehdä ensin näytteen?",
      "Can you hold a tolerance of ±0.02 mm and make a sample first?",
    ),
    answer: t(
      "Valmistaja voi toimittaa kolme näytettä ja mittausraportin ennen sarjatuotantoa.",
      "The factory can supply three samples and a dimensional inspection report before production.",
    ),
    result: t(
      "Voit tarkistaa mitat ennen koko erän tilaamista.",
      "Check the dimensions before committing to the full batch.",
    ),
  },
  {
    icon: MessagesSquare,
    tab: t("Hintaneuvottelu", "Price negotiation"),
    title: t(
      "Voiko aloitusmaksun saada takaisin?",
      "Can the setup fee be credited back?",
    ),
    question: "如果累计采购量达到一万件，能否抵扣首单的开机费？",
    meaning: t(
      "Voidaanko ensimmäisen erän aloitusmaksu hyvittää, kun tilauksia on kertynyt 10 000 kappaletta?",
      "Can you credit the first setup fee once our orders reach 10,000 units?",
    ),
    answer: t(
      "Tehdas hyvittää maksun seuraavalla laskulla, jos 10 000 kappaleen raja ylittyy 12 kuukaudessa.",
      "The factory will credit the next invoice if orders reach 10,000 units within 12 months.",
    ),
    result: t(
      "Kirjaa määrä, määräaika ja hyvitystapa sopimukseen ennen tilausta.",
      "Get the volume, deadline and credit terms in writing before ordering.",
    ),
  },
  {
    icon: Truck,
    tab: t("Huolinta", "Freight forwarding"),
    title: t(
      "Mitä toimitus Suomeen maksaa?",
      "What will shipping to Finland cost?",
    ),
    question: "请提供提货地址、包装尺寸、总毛重和最早提货日期。",
    meaning: t(
      "Voitteko vahvistaa nouto-osoitteen, pakkausmitat, bruttopainon ja aikaisimman noutopäivän?",
      "Please confirm the pickup address, packed dimensions, gross weight and earliest collection date.",
    ),
    answer: t(
      "Tehdas vahvistaa noutopaikan Ningbossa ja noutopäivän. Erässä on neljä lavaa, yhteensä 1 800 kg.",
      "The factory confirms a pickup date in Ningbo and provides packing details for four pallets weighing 1,800 kg in total.",
    ),
    result: t(
      "Välitämme sovittaessa tiedot huolitsijallesi, jotta saat erillisen rahtitarjouksen.",
      "We can coordinate with your freight forwarder so you can get a separate shipping quote.",
    ),
  },
];
export function Negotiation() {
  const [active, setActive] = useState(1);
  const current = scenarios[active];
  return (
    <section className="wrap split ruled negotiation" id="palvelut">
      <div>
        <small>{t("Palvelut", "Services")}</small>
        <h2>
          {t("Mitä kysyisit tehtaalta?", "What would you ask the factory?")}
        </h2>
        <p>
          {t(
            "Kiinalainen tiimimme tietää, mitä tehtaalta kannattaa kysyä ennen tilausta. Katso, miten selvitämme näytteiden ehdot, aloitusmaksut ja noutotiedot kiinaksi.",
            "See how our Chinese team follows up with factories about sample quality, setup fees and shipping details before you place an order.",
          )}
        </p>
        <div
          className="topics"
          role="group"
          aria-label={t("Esimerkit", "Examples")}
        >
          {scenarios.map(({ icon: Icon, tab }, i) => (
            <button
              key={tab}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <Icon />
              {tab}
              <ArrowRight />
            </button>
          ))}
        </div>
      </div>
      <div className="example" aria-live="polite">
        <small>{t("Esimerkkikeskustelu", "Illustrative exchange")}</small>
        <h3>{current.title}</h3>
        <blockquote lang="zh-Hans">{current.question}</blockquote>
        <p>{current.meaning}</p>
        <b>{t("Tehtaan vastaus", "Factory response")}</b>
        <p>{current.answer}</p>
        <div className="takeaway">
          <Check />
          {current.result}
        </div>
      </div>
    </section>
  );
}
