import useRevealOnScroll from "../useRevealOnScroll";

export default function Why() {
  useRevealOnScroll();

  return (
    <section className="why">
      <div className="container why__container">
        <h2 className="why__title reveal">Dlaczego my?</h2>

        <p className="why__intro reveal reveal--delay-1">
          Każde zlecenie traktujemy indywidualnie, opierając się na wieloletnim
          doświadczeniu i zaufaniu naszych klientów.
        </p>

        <div className="why__grid">
          <article className="why__card reveal">
            <h3 className="why__cardTitle">Własna narzędziownia</h3>
            <p className="why__cardText">
              Każde zlecenie traktujemy indywidualnie, opierając się na wieloletnim
              doświadczeniu i zaufaniu naszych klientów.
            </p>
          </article>

          <article className="why__card reveal reveal--delay-1">
            <h3 className="why__cardTitle">Praktyczne podejście</h3>
            <p className="why__cardText">
              Dzięki temu, że sami korzystamy z naszych rozwiązań, tworzymy formy
              dostosowane do realnych warunków produkcyjnych — funkcjonalne, trwałe i
              przemyślane.
            </p>
          </article>

          <article className="why__card reveal reveal--delay-2">
            <h3 className="why__cardTitle">Zaufanie i doświadczenie</h3>
            <p className="why__cardText">
              Działamy nieprzerwanie od 1989 roku. Zrealizowaliśmy setki projektów dla
              różnych branż — a wielu klientów współpracuje z nami do dziś.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}