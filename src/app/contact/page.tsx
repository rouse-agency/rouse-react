import type { Metadata } from "next";
import BlurGradient from "@/components/layout/BlurGradient";
import Tag from "@/components/ui/Tag";
import LightCircles from "@/components/sections/LightCircles";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Skontaktuj się z nami, aby omówić Twój projekt.",
};

export default function ContactPage() {
  return (
    <>
      <BlurGradient variant="dark" />

      <section className="contact-section">
        <LightCircles circleStyles={[
          { opacity: 0.45, background: "rgba(255,228,201,0.3)" },
          { opacity: 0.45, background: "rgba(255,228,201,0.2)" },
          { opacity: 0.45, background: "rgba(255,228,201,0.15)" },
        ]} />

        <div className="contact-section__header">
          <Tag variant="hero" pulse>Zostały 2 miejsca</Tag>
          <h3 className="h3" style={{ color: "var(--color-white)" }}>Gotowy, by ożywić swoją wizję?</h3>
          <p className="body-lg">
            Skontaktuj się z nami, aby omówić, jak możemy współpracować i przekształcić Twoje pomysły w projekty, które robią wrażenie.
          </p>
        </div>

        <div className="contact-section__form">
          <form className="form" name="contact" method="POST" data-netlify="true">
            <input type="hidden" name="form-name" value="contact" />
            <div className="form__group">
              <label className="form__label">Email</label>
              <input type="email" name="email" className="form__input" placeholder="twoj@email.com" required />
            </div>
            <div className="form__row">
              <div className="form__group">
                <label className="form__label">Imię</label>
                <input type="text" name="name" className="form__input" placeholder="Jan Kowalski" required />
              </div>
              <div className="form__group">
                <label className="form__label">Firma</label>
                <input type="text" name="company" className="form__input" placeholder="Nazwa firmy" />
              </div>
            </div>
            <div className="form__group">
              <label className="form__label">Usługa</label>
              <select name="service" className="form__select" required defaultValue="">
                <option value="" disabled>Wybierz usługę</option>
                <option value="web-design">Projektowanie stron</option>
                <option value="branding">Branding</option>
                <option value="product-design">Projektowanie produktów</option>
                <option value="mobile-app">Aplikacje mobilne</option>
                <option value="ui-ux">UI/UX Design</option>
                <option value="other">Inne</option>
              </select>
            </div>
            <div className="form__group">
              <label className="form__label">Kiedy planujesz rozpocząć?</label>
              <select name="timeline" className="form__select" defaultValue="">
                <option value="" disabled>Wybierz termin</option>
                <option value="asap">Jak najszybciej</option>
                <option value="1-month">W ciągu miesiąca</option>
                <option value="3-months">W ciągu 3 miesięcy</option>
                <option value="not-sure">Jeszcze nie wiem</option>
              </select>
            </div>
            <button type="submit" className="form__submit">Wyślij wiadomość</button>
          </form>
        </div>

        <div className="contact-section__email-cta">
          <h5 className="h-extra">Lub napisz do nas bezpośrednio</h5>
          <a href="mailto:contact@youragency.com" className="btn btn--medium btn--white">contact@youragency.com</a>
        </div>
      </section>
    </>
  );
}
