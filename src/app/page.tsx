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
      "Treści budujące widoczność w Google i odpowiedziach AI",
      "Możliwość samodzielnego dodawania kolejnych materiałów",
      "Wiedza o pytaniach i markach, które przyciągają wartościowych klientów",
    ],
    result:
      "MOKO 61 zyskuje więcej konkretnych powodów, by pojawiać się jako źródło lub rekomendacja przy pytaniach o niszowe oprawki i eksperckie usługi.",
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
  ["Widoczność w Google i odpowiedziach AI", false, true, true],
  ["Historie i materiały eksperckie", false, true, true],
  ["Samodzielne dodawanie treści", false, true, true],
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
  "Limitowane kolekcje",
  "Okulary bez logo",
  "Soczewki progresywne",
  "Barwienia i fotochromy",
  "Materiały i jakość",
  "Dobór oprawek",
  "Personalizacja",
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
          <div className="hero-proof reveal delay-3" aria-label="Najważniejsze założenia">
            <span>01 / Własne miejsce</span>
            <span>02 / Marka pierwszego wyboru</span>
            <span>03 / Kolekcja widoczna szerzej</span>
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
            <p className="needs-intro reveal">
              Strona powinna od razu zamienić wyjątkowość MOKO 61 w cztery proste odpowiedzi.
            </p>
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
            <h2 className="reveal">Jedna marka. Trzy poziomy ambicji.</h2>
            <p className="reveal delay-1">
              Każdy wariant buduje klasę MOKO 61. Różni je to, jak szeroko strona ma pracować na odkrywanie marki i jej kolekcji.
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
            <p>
              Dopilnujemy pierwszych dni działania strony i sprawnie wprowadzimy potrzebne korekty.
            </p>
          </div>

          <div className="plus-explainer reveal">
            <span className="plus-sign">+</span>
            <div>
              <h3>Plus oznacza brak zamkniętego sufitu.</h3>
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
          <div className="comparison-heading">
            <h2 className="reveal">Co dokładnie zyskuje MOKO 61?</h2>
            <p className="reveal delay-1">Najważniejsze rezultaty zestawione bez drobnego druku.</p>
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
              <p className="mini-kicker reveal">MARKA POLECANA, ZANIM KLIENT POZNA JEJ NAZWĘ</p>
              <h2 className="reveal delay-1">
                MOKO 61 ma być znajdowane także wtedy, gdy klient nie wie jeszcze, że szuka właśnie MOKO 61.
              </h2>
              <p className="reveal delay-2">
                Każde ważne pytanie otrzymuje własną, użyteczną odpowiedź: przez strony marek, usług, wybranych produktów i poradników.
              </p>
              <div className="topic-tags reveal delay-2" aria-label="Przykładowe tematy">
                {topicTags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <p className="honesty-note reveal delay-3">
                Nie gwarantujemy poleceń ani pierwszych pozycji. Tworzymy wiele konkretnych powodów, aby Google i systemy AI uznały MOKO 61 za wiarygodne źródło.
              </p>
            </div>

            <div className="query-panel reveal delay-2" aria-label="Przykładowe pytania klientów">
              <div className="query-panel-head">
                <span>Jak klienci szukają</span>
                <span>4 pytania / 1 specjalista</span>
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
                <span>Cel odpowiedzi</span>
                <p>Ekspercka treść → właściwa marka → właściwy salon → rozmowa z zespołem.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="products section-block">
        <div className="section-shell products-layout">
          <div className="products-image reveal">
            <Image
              src="/images/frame-collection.webp"
              alt="Kolorowe, niszowe oprawki w witrynie MOKO 61"
              fill
              sizes="(max-width: 820px) 100vw, 48vw"
            />
            <div className="image-caption">
              <span>Pełna kolekcja</span>
              <span>Tylko wariant 12 000 zł+</span>
            </div>
          </div>
          <div className="products-copy">
            <SectionLabel index="05">Produkty poza stroną</SectionLabel>
            <h2 className="reveal">Produkt nie kończy się na karcie w katalogu.</h2>
            <p className="reveal delay-1">
              Dobrze przygotowana kolekcja może prowadzić klienta do MOKO 61 również zanim odwiedzi stronę — pokazując model, dostępność i właściwy salon.
            </p>
            <div className="google-surfaces reveal delay-2">
              <span>Wyszukiwarka Google</span>
              <span>Mapy Google</span>
              <span>Zakupy Google</span>
              <span>Google Images i Lens</span>
              <span>Profil salonu</span>
            </div>
            <p className="honesty-note reveal delay-3">
              Przygotujemy produkty i zwiększymy możliwość ich widoczności. Ostateczne pokazanie zależy od wymagań i decyzji Google.
            </p>
          </div>
        </div>
      </section>

      <section className="future section-block" id="mozliwosci">
        <div className="section-shell">
          <SectionLabel index="06">Wizje dalszego rozwoju</SectionLabel>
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
                Asystent nie zastępuje badania wzroku ani profesjonalnego doboru. Prowadzi do eksperta, nie udaje eksperta medycznego.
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
              <h3 className="reveal delay-1">Strona buduje wiedzę. Social media zamieniają ją w regularną uwagę.</h3>
              <p className="reveal delay-2">
                Instagram, TikTok, Pinterest i krótkie wideo otrzymują własne zadania, ale wszystkie prowadzą do jednego świata marki: klientów, premier, projektantów, produktów i salonów.
              </p>
              <ul className="outcome-list reveal delay-2">
                <li>Regularna obecność zamiast pojedynczych zrywów.</li>
                <li>Editorialowe zdjęcia i filmy, które pokazują osobowość.</li>
                <li>Więcej wartościowych przejść do produktów, treści i salonów.</li>
              </ul>
              <p className="future-effect reveal delay-3">
                <span>Efekt</span> Marka systematycznie buduje uwagę, rozpoznawalność i wizyty — bez zależności od pojedynczej publikacji.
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
              <p className="mini-kicker reveal">APLIKACJA DO ZARZĄDZANIA BIZNESEM</p>
              <h3 className="reveal delay-1">Jedno miejsce, w którym cały zespół widzi ten sam obraz firmy.</h3>
              <p className="reveal delay-2">
                Produkty, dostępność, ceny, zapytania, rezerwacje, klienci, zadania, publikacje i wyniki mogą tworzyć jeden spójny obraz obu salonów.
              </p>
              <p className="app-keyline reveal delay-2">
                Zmiana wykonana raz może trafić jednocześnie do strony, katalogu, asystenta AI i zespołu.
              </p>
              <p className="future-effect reveal delay-3">
                <span>Efekt</span> Mniej przepisywania i pomyłek, szybsza obsługa oraz pełniejsza wiedza o tym, co naprawdę sprzedaje.
              </p>
            </div>
            <div className="dashboard-visual reveal delay-2">
              <div className="dashboard-top">
                <div><EyewearMark /><strong>Centrum MOKO 61</strong></div>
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
                To nie jest zamknięta lista. Lubimy ambitne pomysły i nie boimy się wyzwań. Jeżeli rozwiązanie może pomóc MOKO 61 sprzedawać lepiej, pracować sprawniej albo docierać dalej — podejmiemy się jego zaprojektowania i wdrożenia.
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
          <p>Materiały wizualne w koncepcji pochodzą z publicznych kanałów marki i publikacji o salonie. Finalny dobór oraz prawa potwierdzimy przed publikacją.</p>
        </div>
      </footer>
    </main>
  );
}
