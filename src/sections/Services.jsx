export default function Services() {
  return (
    <section className="services">
      <div className="container services__container">
        <div className="services__top reveal">
          <div className="services__content">
            <h2 className="services__title">Nasze usługi</h2>

            <p className="services__text">
              Specjalizujemy się w projektowaniu i wykonywaniu form wtryskowych,
              wykrojników, tłoczników oraz kokil. Oferujemy również szybkie
              modyfikacje istniejących narzędzi — wszystko realizowane w naszej
              własnej narzędziowni, co gwarantuje najwyższą precyzję i kontrolę jakości.
            </p>
          </div>

          <div className="services__media reveal reveal--delay-1">
            <div className="services__photoFrame">
              <img className="services__photo" src="/wtryskarka.png" alt="Usługi" />
            </div>
          </div>
        </div>

        <div className="services__cards">
          <article className="services__card reveal">
            <h3 className="services__cardTitle">Ślusarstwo narzędziowe</h3>

            <ul className="services__list">
              <li className="services__item">frezowanie</li>
              <li className="services__item">szlifowanie</li>
              <li className="services__item">elektrodrążenie</li>
              <li className="services__item">wykrojniki</li>
              <li className="services__item">zaginaki</li>
              <li className="services__item">tłoczniki</li>
              <li className="services__item">kokile</li>
            </ul>
          </article>

          <article className="services__card reveal reveal--delay-1">
            <h3 className="services__cardTitle">Tworzywa sztuczne</h3>

            <ul className="services__list">
              <li className="services__item">produkcja form wtryskowych</li>
              <li className="services__item">produkcja z tworzyw sztucznych</li>
              <li className="services__item">kooperacja</li>
              <li className="services__item">modyfikacje istniejących narzędzi</li>
              <li className="services__item">wsparcie produkcyjne</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}