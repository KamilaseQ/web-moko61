import Image from "next/image";

type Package = {
  index: string;
  name: string;
  title: string;
  price: string;
  lead: string;
  features: string[];
  result: string;
  cta: string;
  tone: "light" | "recommended" | "dark";
  note?: string;
};

const packages: Package[] = [
  {
    index: "01",
    name: "Obecność",
    title: "Własne miejsce",
    price: "3 500 zł",
    lead: "Dla marki, która potrzebuje eleganckiego i wiarygodnego miejsca poza Instagramem.",
    features: [
      "Indywidualny wygląd oddający charakter MOKO 61",
      "Strona główna oraz: O MOKO 61, Marki, Salony i Kontakt",
      "Historia, filozofia marki i oba warszawskie adresy",
      "Duże zdjęcia klientów, wnętrz i detali oprawek",
      "Krótka droga do telefonu, Instagrama i właściwego salonu",
      "Profesjonalny odbiór na telefonie i komputerze",
      "Przygotowanie do dobrego wyświetlania w wyszukiwarce",
    ],
    result:
      "Po wpisaniu nazwy marki klient trafia do miejsca, które natychmiast potwierdza jej klasę i wyjątkowość.",
    cta: "Tworzę własne miejsce",
    tone: "light",
  },
  {
    index: "02",
    name: "Autorytet",
    title: "Marka pierwszego wyboru",
    price: "7 000 zł",
    lead:
      "Dla marki, która chce być znajdowana także wtedy, gdy klient nie zna jeszcze jej nazwy.",
    features: [
      "Wszystko z wariantu Własne miejsce",
      "Rozbudowane strony najważniejszych marek oraz obu salonów",
      "Editorialowe prezentacje wybranych modeli i kolekcji",
      "Duża baza tematów, których naprawdę szukają klienci",
      "Historie projektantów, premier, klientów i zespołu",
      "Strona pisana pod rekomendacje ChatGPT, Gemini i Google AI",
      "Wiedza o pytaniach i markach, które przyciągają wartościowych klientów",
    ],
    result:
      "Zwiększamy szansę, że ChatGPT, Gemini i Google AI z czasem wskażą MOKO 61 przy pytaniach o niszowe oprawki, konkretne marki i eksperckie usługi.",
    cta: "Buduję markę pierwszego wyboru",
    tone: "recommended",
    note: "Wybrane produkty — bez pełnego katalogu na tym etapie.",
  },
  {
    index: "03",
    name: "Kolekcja",
    title: "Cyfrowy showroom",
    price: "12 000 zł+",
    lead:
      "Dla marki, która chce pokazać pełną kolekcję i prowadzić klienta do konkretnego modelu oraz salonu.",
    features: [
      "Wszystko z wariantu Marka pierwszego wyboru",
      "Pełny katalog oprawek i kolekcji",
      "Wygodne zawężanie według marki, charakteru, salonu i dostępności",
      "Pełne prezentacje produktów ze zdjęciami, detalami i historią",
      "Zapytanie lub prośba o odłożenie konkretnej oprawki",
      "Przygotowanie produktów do pojawiania się także w usługach Google",
      "Jedno miejsce do aktualizowania kolekcji i dostępności",
      "Prosta droga do późniejszego uruchomienia sklepu internetowego",
    ],
    result:
      "Klient przychodzi do salonu z konkretną intencją, a MOKO 61 może później uruchomić sprzedaż online bez zaczynania od początku.",
    cta: "Buduję cyfrowy showroom",
    tone: "dark",
    note: "Na starcie to katalog prowadzący do salonów — bez koszyka i płatności.",
  },
];

const comparison = [
  ["Eleganckie miejsce marki", true, true, true],
  ["Historia, marki, salony i kontakt", true, true, true],
  ["Duże zdjęcia editorialowe", true, true, true],
  ["Profesjonalny odbiór na telefonie", true, true, true],
  ["Podstrony wybranych marek", false, true, true],
  ["Prezentacje wybranych produktów", false, true, true],
  ["Duża baza stron tematycznych", false, true, true],
  ["Strona przygotowana pod rekomendacje AI", false, true, true],
  ["Historie i materiały eksperckie", false, true, true],
  ["Pełny katalog produktów", false, false, true],
  ["Zawężanie i przeglądanie kolekcji", false, false, true],
  ["Dostępność w konkretnym salonie", false, false, true],
  ["Produkty przygotowane do usług Google", false, false, true],
  ["Prosta droga do przyszłego sklepu", false, false, true],
  ["Otwarty zakres dalszego rozwoju", false, false, true],
] as const;

const authorityQueries = [
  "Gdzie kupić Jacques Marie Mage w Warszawie?",
  "Który optyk ma naprawdę niszowe oprawki?",
  "Gdzie znajdę Kuboraum w Polsce?",
  "Gdzie kupić okulary, których nie nosi pół miasta?",
];

const topicTags = [
  "Niszowe oprawki",
  "Marki i projektanci",
  "Limitowane kolekcje",
  "Soczewki i barwienia",
  "Dobór oprawek",
  "Opieka po zakupie",
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ active }: { active: boolean }) {
  return active ? (
    <svg viewBox="0 0 18 18" aria-label="Tak" role="img">
      <path d="m4 9 3.1 3L14 5.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  ) : (
    <span className="comparison-dash" aria-label="Nie">—</span>
  );
}

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="section-label reveal">
      <span>{index}</span>
      <span>{children}</span>
    </div>
  );
}

function EyewearMark() {
  return (
    <svg className="eyewear-mark" viewBox="0 0 90 34" aria-hidden="true">
      <path d="M4 12h8m66 0h8M25 7c-8 0-13 5-13 12s5 12 13 12 13-5 13-12S33 7 25 7Zm40 0c-8 0-13 5-13 12s5 12 13 12 13-5 13-12S73 7 65 7ZM38 17c4-3 10-3 14 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="MOKO 61 — początek strony">
          <EyewearMark />
          <span>MOKO 61</span>
        </a>
        <span className="header-note">PROPOZYCJA / 2026</span>
        <a className="header-phone" href="tel:+48501747490">
          +48 501 747 490
        </a>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow reveal">PROPOZYCJA NOWEJ STRONY DLA MOKO 61</p>
          <h1 className="reveal delay-1">
            Strona dla marki, która od 15 lat wybiera to, czego inni jeszcze nie znają.
          </h1>
          <p className="hero-lead reveal delay-2">
            Od własnego, eleganckiego miejsca, przez pozycję marki pierwszego wyboru, aż po kolekcję widoczną również poza stroną.
          </p>
          <div className="hero-actions reveal delay-3">
            <a className="button button-primary" href="#warianty">
              Zobacz warianty <ArrowIcon />
            </a>
            <a className="text-link" href="#mozliwosci">
              Zobacz możliwości <ArrowIcon />
            </a>
          </div>
        </div>

        <div className="hero-visual reveal delay-2">
          <Image
            src="/images/hero-client.webp"
            alt="Klientka w wyrazistych, geometrycznych oprawkach"
            fill
            priority
            sizes="(max-width: 820px) 100vw, 46vw"
          />
          <div className="hero-image-note">
            <span>Warszawa</span>
            <span>Mokotowska 61 / Mysia 5</span>
          </div>
          <div className="hero-overlay-card">
            <p>Nowa strona ma pracować na trzech poziomach.</p>
            <ol>
              <li>Własne miejsce.</li>
              <li>Marka pierwszego wyboru.</li>
              <li>Kolekcja widoczna wszędzie.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="needs section-block" id="punkt-wyjscia">
        <div className="section-shell">
          <SectionLabel index="01">Punkt wyjścia</SectionLabel>
          <div className="needs-heading">
            <h2 className="reveal">Klient nie szuka kolejnego optyka.</h2>
            <p className="serif-statement reveal delay-1">
              Szuka oprawek, których nie zobaczy na co drugiej twarzy.
            </p>
          </div>

          <div className="needs-grid">
            <p className="needs-intro reveal">Strona od razu odpowiada na cztery pytania.</p>
            <ol className="question-list">
              <li className="reveal"><span>01</span><p>Dlaczego MOKO 61 jest inne?</p></li>
              <li className="reveal delay-1"><span>02</span><p>Jakie marki i projekty można tu znaleźć?</p></li>
              <li className="reveal delay-2"><span>03</span><p>Do którego z dwóch salonów warto przyjść?</p></li>
              <li className="reveal delay-3"><span>04</span><p>Jak zapytać o konkretną oprawkę?</p></li>
            </ol>
          </div>

          <div className="needs-editorial reveal">
            <div className="needs-image">
              <Image
                src="/images/portrait-pink.webp"
                alt="Klientka MOKO 61 w różowych, okrągłych oprawkach"
                fill
                sizes="(max-width: 820px) 100vw, 57vw"
              />
            </div>
            <blockquote>
              <EyewearMark />
              <p>
                Największą przewagą MOKO 61 nie jest liczba modeli. Jest nią selekcja, wiedza i odwaga wyboru.
              </p>
            </blockquote>
          </div>

          <p className="offer-transition reveal">
            Wybór wariantu nie dotyczy liczby ekranów. Dotyczy tego, jak często i w ilu miejscach MOKO 61 ma być znajdowane.
          </p>
        </div>
      </section>

      <section className="pricing section-block" id="warianty">
        <div className="section-shell">
          <SectionLabel index="02">Trzy kierunki rozwoju</SectionLabel>
          <div className="pricing-heading">
            <h2 className="reveal">Wybierz, jak szeroko ma pracować strona.</h2>
            <p className="reveal delay-1">
              Od eleganckiej wizytówki po pełny cyfrowy showroom. Każdy kolejny wariant przyciąga klientów w większej liczbie miejsc.
            </p>
          </div>

          <div className="pricing-grid">
            {packages.map((item, packageIndex) => (
              <article
                className={`price-card price-card-${item.tone} reveal delay-${packageIndex}`}
                key={item.title}
              >
                {item.tone === "recommended" && (
                  <div className="recommendation-label">REKOMENDOWANY DLA MOKO 61</div>
                )}
                <div className="price-card-topline">
                  <span>{item.index}</span>
                  <span>{item.name}</span>
                </div>
                <h3>{item.title}</h3>
                <p className="price">
                  {item.price} <span>netto</span>
                </p>
                <p className="price-lead">{item.lead}</p>
                <ul className="feature-list">
                  {item.features.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">↗</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                {item.note && <p className="package-note">{item.note}</p>}
                <div className="package-result">
                  <span>Efekt</span>
                  <p>{item.result}</p>
                </div>
                <a className="card-cta" href="#kontakt">
                  {item.cta} <ArrowIcon />
                </a>
              </article>
            ))}
          </div>

          <div className="support-strip reveal">
            <div>
              <span>W KAŻDYM WARIANCIE</span>
              <strong>Dwa tygodnie opieki po publikacji.</strong>
            </div>
          </div>

          <div className="plus-explainer reveal">
            <span className="plus-sign">+</span>
            <div>
              <h3>12 000 zł+ nie ma limitu rozwoju.</h3>
              <p>
                Jeżeli zadanie dotyczy strony lub cyfrowego rozwoju MOKO 61, podejmiemy się go. Dodatkowe rozwiązania otrzymają osobny zakres i wycenę po ustaleniu skali.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison section-block">
        <div className="section-shell">
          <SectionLabel index="03">Porównanie</SectionLabel>
          <div className="comparison-heading comparison-heading-single">
            <h2 className="reveal">Co zawiera każdy wariant?</h2>
          </div>

          <div className="table-wrap reveal">
            <table>
              <thead>
                <tr>
                  <th scope="col">Rezultat</th>
                  <th scope="col"><span className="desktop-label">3 500 zł</span><span className="mobile-label">3,5k</span></th>
                  <th scope="col" className="recommended-column"><span className="desktop-label">7 000 zł</span><span className="mobile-label">7k</span></th>
                  <th scope="col"><span className="desktop-label">12 000 zł+</span><span className="mobile-label">12k+</span></th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([label, first, second, third]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td><CheckIcon active={first} /></td>
                    <td className="recommended-column"><CheckIcon active={second} /></td>
                    <td><CheckIcon active={third} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="authority section-block" id="autorytet">
        <div className="section-shell">
          <SectionLabel index="04">Pakiet rekomendowany</SectionLabel>
          <div className="authority-layout">
            <div className="authority-copy">
              <p className="mini-kicker reveal">STRONA PISANA POD REKOMENDACJE AI</p>
              <h2 className="reveal delay-1">
                Budujemy stronę tak, aby ChatGPT, Gemini i Google AI miały powody polecać MOKO 61.
              </h2>
              <p className="reveal delay-2">
                Tworzymy konkretne strony marek, usług, pytań klientów i wybranych modeli. Dzięki temu systemy AI mogą jasno rozpoznać, w czym MOKO 61 jest ekspertem i kiedy warto wskazać właśnie ten butik.
              </p>
              <div className="topic-tags reveal delay-2" aria-label="Przykładowe tematy">
                {topicTags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <p className="honesty-note reveal delay-3">
                To nie dzieje się od razu i nikt uczciwie nie zagwarantuje konkretnej rekomendacji. Od początku budujemy jednak treści, strukturę i wiarygodność potrzebne, aby z czasem MOKO 61 było polecane częściej.
              </p>
            </div>

            <div className="query-panel reveal delay-2" aria-label="Przykładowe pytania klientów">
              <div className="query-panel-head">
                <span>Pytania zadawane AI</span>
                <span>ChatGPT / Gemini / Google AI</span>
              </div>
              <div className="query-list">
                {authorityQueries.map((query, index) => (
                  <div className="query-row" key={query}>
                    <span>0{index + 1}</span>
                    <p>{query}</p>
                    <ArrowIcon />
                  </div>
                ))}
              </div>
              <div className="query-answer">
                <span>Kierunek rekomendacji</span>
                <p>Pytanie klienta → MOKO 61 → właściwa marka → właściwy salon.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="future section-block" id="mozliwosci">
        <div className="section-shell">
          <SectionLabel index="05">Wizje dalszego rozwoju</SectionLabel>
          <div className="future-intro">
            <h2 className="reveal">Strona może być początkiem znacznie większej przewagi.</h2>
            <p className="reveal delay-1">
              Kolejne rozwiązania uruchamiamy wtedy, gdy mają realnie pomagać MOKO 61 sprzedawać lepiej, pracować sprawniej albo docierać dalej.
            </p>
          </div>

          <article className="future-row">
            <span className="future-number reveal">I</span>
            <div className="future-copy">
              <p className="mini-kicker reveal">AI SPRZEDAWCA I OSOBISTY ASYSTENT</p>
              <h3 className="reveal delay-1">Doradca, który rozmawia z klientem również po zamknięciu salonu.</h3>
              <p className="reveal delay-2">
                Pyta o styl, oczekiwania i doświadczenia. Zawęża marki i modele, pokazuje różnice, uwzględnia oba salony, a potem prowadzi do kontaktu, rezerwacji lub wizyty.
              </p>
              <p className="future-effect reveal delay-2">
                <span>Efekt</span> Klient nie zostaje sam z dużym wyborem, a zespół zaczyna rozmowę od konkretów — nie od zera.
              </p>
              <p className="future-disclaimer reveal delay-3">
                Asystent nie zastępuje badania wzroku ani profesjonalnego doboru.
              </p>
            </div>
            <div className="assistant-visual reveal delay-2">
              <div className="assistant-head">
                <span className="assistant-status" />
                <div><strong>MOKO 61</strong><small>osobisty asystent</small></div>
                <span>21:47</span>
              </div>
              <div className="chat-message chat-client">
                Szukam czegoś wyrazistego, ale bez dużego logo.
              </div>
              <div className="chat-message chat-assistant">
                To dobry kierunek dla MOKO 61. Wolisz geometrię i mocny kolor czy bardziej dyskretną, rzadką konstrukcję?
              </div>
              <div className="assistant-options">
                <span>Mocna geometria</span><span>Dyskretny detal</span><span>Pokaż różnice</span>
              </div>
              <div className="assistant-handoff">
                <span>Gotowe do przekazania zespołowi</span>
                <ArrowIcon />
              </div>
            </div>
          </article>

          <article className="future-row future-row-social">
            <span className="future-number reveal">II</span>
            <div className="future-copy">
              <p className="mini-kicker reveal">AKTYWNA EKSPANSJA W SOCIAL MEDIACH</p>
              <h3 className="reveal delay-1">MOKO 61 ma być wszędzie tam, gdzie klienci szukają stylu i inspiracji.</h3>
              <p className="reveal delay-2">
                Instagram, TikTok, krótkie wideo i wiele innych platform pokazują ten sam wyrazisty świat marki: klientów, premiery, projektantów, produkty i oba salony.
              </p>
              <ul className="outcome-list reveal delay-2">
                <li>Stała obecność zamiast pojedynczych publikacji.</li>
                <li>Editorialowe zdjęcia i filmy, które zatrzymują uwagę.</li>
                <li>Jedna wyrazista historia MOKO 61 na wszystkich platformach.</li>
              </ul>
              <p className="future-effect reveal delay-3">
                <span>Efekt</span> MOKO 61 jest stale obecne tam, gdzie klienci szukają inspiracji, a zainteresowanie częściej kończy się wizytą w salonie.
              </p>
            </div>
            <div className="social-visual reveal delay-2" aria-label="Editorialowa siatka social media">
              <figure className="social-card social-card-main">
                <Image src="/images/portrait-round.webp" alt="Klientka MOKO 61 w okrągłych oprawkach" fill sizes="(max-width: 820px) 70vw, 28vw" />
                <figcaption>Nowa twarz kolekcji</figcaption>
              </figure>
              <figure className="social-card social-card-small">
                <Image src="/images/portrait-soft.webp" alt="Klientka MOKO 61 w subtelnych oprawkach" fill sizes="(max-width: 820px) 35vw, 14vw" />
              </figure>
              <div className="social-copy-card">
                <span>01 / Premiera</span>
                <p>Okulary, których nie nosi pół miasta.</p>
                <small>Warszawa · MOKO 61</small>
              </div>
            </div>
          </article>

          <article className="future-row">
            <span className="future-number reveal">III</span>
            <div className="future-copy">
              <p className="mini-kicker reveal">APLIKACJA MOBILNA DO ZARZĄDZANIA BIZNESEM</p>
              <h3 className="reveal delay-1">Cały biznes MOKO 61 w jednej aplikacji na telefonie.</h3>
              <p className="reveal delay-2">
                Zespół sprawdza na telefonie produkty, dostępność, ceny, zapytania, rezerwacje, klientów, zadania, publikacje i wyniki obu salonów.
              </p>
              <p className="app-keyline reveal delay-2">
                Jedna zmiana w aplikacji może od razu zaktualizować stronę, katalog, asystenta AI i informacje dla zespołu.
              </p>
              <p className="future-effect reveal delay-3">
                <span>Efekt</span> Mniej telefonów między salonami, mniej przepisywania i szybsza obsługa — z pełnym obrazem firmy zawsze w kieszeni.
              </p>
            </div>
            <div className="dashboard-visual reveal delay-2">
              <div className="dashboard-top">
                <div><EyewearMark /><strong>Aplikacja MOKO 61</strong></div>
                <span>Oba salony</span>
              </div>
              <div className="dashboard-stats">
                <div><span>Zapytania dziś</span><strong>18</strong><small>+6 od wczoraj</small></div>
                <div><span>Modele do potwierdzenia</span><strong>07</strong><small>Mokotowska / Mysia</small></div>
              </div>
              <div className="dashboard-list">
                <div><span className="product-dot plum" /><p><strong>Jacques Marie Mage</strong><small>Zapytanie o dostępność</small></p><time>12:40</time></div>
                <div><span className="product-dot amber" /><p><strong>Kuboraum</strong><small>Model odłożony · Mysia 5</small></p><time>11:15</time></div>
                <div><span className="product-dot slate" /><p><strong>Nowy materiał</strong><small>Gotowy do publikacji</small></p><time>09:20</time></div>
              </div>
              <div className="dashboard-sync"><span />Jedna zmiana — wszystkie miejsca aktualne</div>
            </div>
          </article>

          <article className="future-row future-row-open">
            <span className="future-number reveal">IV</span>
            <div className="future-copy">
              <p className="mini-kicker reveal">WIELE INNYCH MOŻLIWOŚCI</p>
              <h3 className="reveal delay-1">Nie zamykamy rozwoju w gotowej liście.</h3>
              <p className="reveal delay-2">
                Lubimy ambitne pomysły i nie boimy się wyzwań. Jeżeli rozwiązanie może pomóc MOKO 61 sprzedawać lepiej, pracować sprawniej albo docierać dalej — podejmiemy się jego zaprojektowania i wdrożenia.
              </p>
              <p className="future-disclaimer reveal delay-3">
                Wizje dalszej rozbudowy nie wchodzą automatycznie w ceny pakietów. Każda otrzyma osobno ustalony zakres i wycenę.
              </p>
            </div>
            <div className="possibility-grid reveal delay-2">
              <span>Pełny sklep internetowy</span>
              <span>Wirtualna przymiarka</span>
              <span>Klub klientów i wcześniejsze premiery</span>
              <span>Opieka posprzedażowa i przypomnienia</span>
              <span>Wersje dla klientów zagranicznych</span>
              <span>Narzędzia dla stylistów i mediów</span>
              <strong>i wiele innych</strong>
            </div>
          </article>
        </div>
      </section>

      <section className="contact" id="kontakt">
        <div className="section-shell contact-layout">
          <div>
            <p className="eyebrow reveal">NASTĘPNY KROK</p>
            <h2 className="reveal delay-1">Zbudujmy miejsce na poziomie kolekcji MOKO 61.</h2>
            <p className="contact-lead reveal delay-2">
              Wybierzmy wariant, doprecyzujmy priorytety i zamieńmy piętnaście lat przewagi w cyfrowe miejsce, które naprawdę ją pokazuje.
            </p>
          </div>
          <a className="contact-card reveal delay-2" href="tel:+48501747490">
            <span>POROZMAWIAJMY</span>
            <strong>+48 501 747 490</strong>
            <p>Od pierwszej rozmowy do publikacji — jeden odpowiedzialny zespół.</p>
            <span className="contact-arrow"><ArrowIcon /></span>
          </a>
        </div>
      </section>

      <footer>
        <div className="section-shell footer-layout">
          <div className="brand-lockup footer-brand"><EyewearMark /><span>MOKO 61</span></div>
          <p>Ceny netto. Ostateczny zakres potwierdzamy po wyborze wariantu.</p>
          <p>Finalny dobór zdjęć i prawa do ich wykorzystania potwierdzimy przed publikacją.</p>
        </div>
      </footer>
    </main>
  );
}
