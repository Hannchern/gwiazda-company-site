export default function Contact() {
  return (
    <section className="contact">
      <div className="container contact__container">

        <h2 className="contact__title reveal">Kontakt</h2>

        <div className="contact__grid">
          <div className="contact__card reveal">
          <h3>Adres</h3>

          <p>
            <a
              href="https://maps.app.goo.gl/BZMToRfKMr9kBKYWA"
              target="_blank"
              rel="noopener noreferrer"
            >
              ul. Wesoła 12 <br />
              55-000 Łany
            </a>
          </p>
        </div>

          <div className="contact__card reveal reveal--delay-1">
            <h3>Telefon</h3>
            <p>
              <a href="tel:+48607928654">+48 607 928 654</a>
            </p>
          </div>

          <div className="contact__card reveal reveal--delay-2">
            <h3>Email</h3>
            <p>
              <a href="mailto:gwiazda@onet.pl">gwiazda@onet.pl</a>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}