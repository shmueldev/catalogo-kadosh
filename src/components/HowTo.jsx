import { config } from '../config.js';

export default function HowTo() {
  return (
    <section className="section howto" aria-labelledby="howto-title">
      <div className="container">
        <h2 id="howto-title" className="section__title">
          ¿Cómo pedir su cuadro?
        </h2>
        <ol className="howto__list">
          {config.howTo.map((step, i) => (
            <li key={step}>
              <span className="howto__num" aria-hidden="true">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
