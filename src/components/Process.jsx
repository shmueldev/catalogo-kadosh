import { config } from '../config.js';

export default function Process() {
  const steps = config.process ?? [];
  if (!steps.length) return null;
  return (
    <section id="proceso" className="section process" aria-labelledby="proc-title">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">El proceso</p>
          <h2 id="proc-title" className="section__title">
            Del boceto <em>a tu pared</em>
          </h2>
        </div>
        <ol className="process__list">
          {steps.map((s, i) => (
            <li key={s.title} className="process__step reveal" style={{ '--d': `${i * 70}ms` }}>
              <span className="process__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
