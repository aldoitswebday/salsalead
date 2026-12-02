import PageAnimations from "@/components/PageAnimations";

const problems = [
  { n: "01", title: "The freeze", text: "The song changes and your mind goes blank." },
  { n: "02", title: "The repeat", text: "Same patterns, every social, every partner." },
  { n: "03", title: "The disconnect", text: "You know moves, but linking them is hard." },
];

const sets = [
  { name: "Flow", start: 1 },
  { name: "Turns & rotation", start: 5 },
  { name: "Transitions", start: 9 },
];

const steps = [
  { title: "1 · Watch", text: "The full combo, with music." },
  { title: "2 · Break it down", text: "Steps, hands and timing." },
  { title: "3 · Fix mistakes", text: "What makes it feel awkward." },
  { title: "4 · Dance it again", text: "The full combo, ready to practice." },
];

const included = ["12 video lessons", "Breakdowns and common mistakes", "English subtitles"];

const faqs = [
  { q: "What level is it for?", a: "Late-beginner to intermediate leaders." },
  { q: "Which salsa style?", a: "[On1 / On2 / Cuban: confirm]" },
  { q: "How do I get access?", a: "[Delivery method and access terms]" },
  { q: "Can I get a refund?", a: "[Refund policy]" },
];

function Beats() {
  return (
    <span className="beats" aria-hidden="true">
      <i />
      <i />
      <i />
      <i className="o" />
      <i />
      <i />
      <i />
      <i className="o" />
    </span>
  );
}

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="pg">
      <header className="hdr">
        <div className="w">
          <div className="d logo">
            SALSA LEAD<span className="dot">.</span>
          </div>
          <a className="btn sm" href="#offer">
            Get Vol. 1
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="w g2">
            <div className="hero-copy">
              <div className="eb">
                <Beats />
                For salsa leaders
              </div>
              <h1 className="d h1">
                Stop dancing the same 5&nbsp;moves<span className="dot">.</span>
              </h1>
              <p className="mut lead">12 social-floor combinations, broken down step by step.</p>
              <div className="hero-ctas">
                <a className="btn" href="#offer">
                  Get Vol. 1 · €[19]
                </a>
                <a className="btn g" href="#free">
                  Try 1 free combo
                </a>
              </div>
              <p className="mut small hero-note">
                Late-beginner to intermediate · English subtitles
              </p>
            </div>
            <div className="ph video">
              <svg viewBox="0 0 84 84" role="img" aria-label="Play preview">
                <circle cx="42" cy="42" r="40" fill="var(--accent)" />
                <path d="M34 26 L60 42 L34 58 Z" fill="#1A0F0B" />
              </svg>
              <span>[Silent combo preview]</span>
              <div className="video-bar" aria-hidden="true">
                <span />
              </div>
            </div>
          </div>
        </section>

        {/* Problems */}
        <section className="sec alt">
          <div className="w">
            <div className="sec-head" data-anim="head">
              <div className="eb">Sound familiar?</div>
              <h2 className="d h2">You know the moves. It still feels repetitive.</h2>
            </div>
            <div className="g3" data-anim="wipe">
              {problems.map((p) => (
                <div className="prob" key={p.n}>
                  <div className="num" aria-hidden="true">
                    {p.n}
                  </div>
                  <h3 className="d h3">{p.title}</h3>
                  <p className="mut">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Inside Vol. 1 */}
        <section className="sec">
          <div className="w">
            <div className="sec-head" data-anim="head">
              <div className="eb">Inside Vol. 1</div>
              <h2 className="d h2">12 combos in 3 sets.</h2>
            </div>
            <div className="g3" data-anim="rise">
              {sets.map((s) => (
                <div className="set" key={s.name}>
                  <h3 className="d set-title">{s.name}</h3>
                  <ol>
                    {[0, 1, 2, 3].map((i) => (
                      <li key={i}>
                        <b>{s.start + i}</b>[Combo name]
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lesson format */}
        <section className="sec-sm alt">
          <div className="w">
            <div className="sec-head" data-anim="head">
              <h2 className="d h2" style={{ marginTop: 0 }}>
                Every lesson, four steps.
              </h2>
            </div>
            <div className="g4" data-anim="fade">
              {steps.map((s) => (
                <div className="step" key={s.title}>
                  <h3 className="d">{s.title}</h3>
                  <p className="mut">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Offer */}
        <section className="sec" id="offer">
          <div className="w g2 offer" data-anim="zoom">
            <div className="card card-price">
              <span className="badge">FOUNDING PRICE</span>
              <div className="mut">Salsa Lead · Vol. 1</div>
              <div className="price-row">
                <span className="d price">€[19]</span>
                <span className="mut price-old">€[29–39]</span>
              </div>
              <p className="mut small" style={{ margin: "0 0 24px" }}>
                Until [date] · one-time, no subscription
              </p>
              <ul className="checks">
                {included.map((item) => (
                  <li key={item}>
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
              <a className="btn block" href="#">
                Get Vol. 1
              </a>
            </div>

            <div className="card card-free" id="free">
              <div className="eb">Not sure yet?</div>
              <h3 className="d">Get one combo free.</h3>
              <p className="mut">See how the lessons work first.</p>
              <div className="free-form">
                <label htmlFor="em" className="sr-only-label">
                  Your email
                </label>
                <input
                  id="em"
                  className="input"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@email.com"
                />
                {/* TODO: connect to an email provider */}
                <button type="button" className="btn g block">
                  Send me the free combo
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="sec-sm alt">
          <div className="w">
            <div className="sec-head" data-anim="head">
              <h2 className="d h2" style={{ marginTop: 0 }}>
                What dancers say.
              </h2>
            </div>
            <div className="g3" data-anim="soft">
              <div className="q">[Testimonial · name, city]</div>
              <div className="q">[Testimonial · name, city]</div>
              <div className="q">[Testimonial · name, city]</div>
            </div>
          </div>
        </section>

        {/* Teacher */}
        <section className="sec">
          <div className="w g2">
            <div className="ph photo" data-anim="curtain">[Your photo, dancing]</div>
            <div className="teacher-copy" data-anim="side">
              <div className="eb">Your teacher</div>
              <h2 className="d h2">Hi, I’m [Your name].</h2>
              <p className="mut">
                [Two sentences: how long you’ve danced and taught, and why you made Vol. 1.]
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec-sm alt">
          <div className="w w-narrow">
            <div className="sec-head" data-anim="head">
              <h2 className="d h2" style={{ marginTop: 0 }}>
                Quick questions.
              </h2>
            </div>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="w ftr">
        <span>© Salsa Lead</span>
        <nav aria-label="Footer">
          <a href="#">Instagram</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </nav>
      </footer>

      <PageAnimations />
    </div>
  );
}
