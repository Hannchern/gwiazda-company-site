import { useState } from "react";
import useRevealOnScroll from "../useRevealOnScroll";

export default function Hero() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  useRevealOnScroll();

  const openModal = () => setIsContactOpen(true);
  const closeModal = () => setIsContactOpen(false);

  return (
    <>
      <section className="hero" id="top">
        <div className="container hero__grid">
          <div className="hero__content reveal">
            <h1 className="hero__title">
              <span className="hero__line hero__line--top">
                Zaufaj doświadczeniu – <span className="hero__accent">tworzymy</span>
              </span>
              <span className="hero__line hero__line--bottom">
                z precyzją od 1989 roku
              </span>
            </h1>

            <p className="hero__text reveal reveal--delay-1">
              Od ponad 30 lat dostarczamy formy wtryskowe, wykrojniki, tłoczniki i
              rozwiązania techniczne dopasowane do potrzeb naszych klientów. Dzięki
              własnej narzędziowni i doświadczeniu oferujemy szybkie modyfikacje i
              fachowe doradztwo.
            </p>

            <button className="hero__btn reveal reveal--delay-2" onClick={openModal}>
              SKONTAKTUJ SIĘ
            </button>
          </div>

          <div className="hero__media reveal reveal--delay-1">
            <div className="hero__photoFrame">
              <img className="hero__photo" src="/wtryskarka.png" alt="Wtryskarka" />
            </div>
          </div>
        </div>
      </section>

      {isContactOpen && (
        <div className="contactModal" onClick={closeModal}>
          <div className="contactModal__box" onClick={(e) => e.stopPropagation()}>
            <button
              className="contactModal__close"
              onClick={closeModal}
              aria-label="Zamknij okno kontaktowe"
            >
              ×
            </button>

            <h2 className="contactModal__title">Skontaktuj się</h2>

            <div className="contactModal__grid">
              <div className="contactModal__item">
                <p className="contactModal__label">ZADZWONIĆ</p>
                <a className="contactModal__action" href="tel:+48607928654">
                  +48 607 928 654
                </a>
              </div>

              <div className="contactModal__item">
                <p className="contactModal__label">NAPISAĆ E-MAIL</p>
                <a className="contactModal__action" href="mailto:gwiazda@onet.pl">
                  gwiazda@onet.pl
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}