import Head from 'next/head';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import styles from '@/styles/Landing.module.css';

function Reveal({ children, className = '', left = false, as: Tag = 'div', style }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(styles.visible);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} style={style} className={`${styles.reveal} ${left ? styles.revealLeft : ''} ${className}`}>
      {children}
    </Tag>
  );
}

const CALLOUTS = [
  {
    title: 'Scan & join',
    body: 'The customer scans a flyer QR, fills a tiny form, and taps "Add to Wallet". One HTTPS POST creates the member, the card, and the first pass — no app store in the way.',
  },
  {
    title: 'Append-only ledger',
    body: 'Every stamp or point is an event in Postgres, never an update. Balances are projections, which made refunds, audits, and "wait, I had 8 stamps" questions trivial to answer.',
  },
  {
    title: 'Pass update service',
    body: 'A worker reads new events, regenerates the signed .pkpass or Google Wallet object, and invalidates the old one. Idempotent by design, because retries happen.',
  },
  {
    title: 'Push, for free',
    body: 'APNs and Google Pay push the update to the lock screen themselves. Zero notification infrastructure on my side — the wallet platforms do the delivering.',
  },
];

const NOTES = [
  {
    featured: true,
    date: 'Jul 2026',
    title: 'What wallet passes taught me about eventual consistency',
    teaser: 'Your customer\u2019s lock screen is a read replica you don\u2019t control. Designing Pointos around that fact changed how I think about every distributed system.',
  },
  {
    date: 'Jun 2026',
    title: 'Stripe webhooks will retry at the worst possible time',
    teaser: 'Idempotency keys, or it didn\u2019t happen.',
  },
  {
    date: 'May 2026',
    title: 'Java in 2026: still my first choice for boring reliability',
    teaser: 'Twelve years in, boring is the nicest thing I can say about a runtime.',
  },
  {
    date: 'Apr 2026',
    title: 'Push notifications are a distributed systems problem',
    teaser: 'Delivery is a rumor, not a guarantee. Plan accordingly.',
  },
  {
    date: 'Mar 2026',
    title: 'Notes on pricing a SaaS for Latam',
    teaser: 'MXN 350 was not a random number.',
  },
];

const SITE_URL = 'https://datruq.co';

export default function Home() {
  const [openCallout, setOpenCallout] = useState(1);

  return (
    <div className={styles.root}>
      <Head>
        <title>DaTruQ — Backend Engineer</title>
        <meta
          name="description"
          content="I build systems that scale — APIs, data pipelines, and infrastructure that just works. Pointos, Kikillo, and other things I've shipped."
        />
        <link rel="icon" type="image/x-icon" href="/goat.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&family=Inter:wght@400;600&family=JetBrains+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="DaTruQ — Backend Engineer" />
        <meta
          property="og:description"
          content="I build systems that scale — APIs, data pipelines, and infrastructure that just works."
        />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={`${SITE_URL}/web/goat.png`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@datruq" />
        <meta name="twitter:title" content="DaTruQ — Backend Engineer" />
        <meta
          name="twitter:description"
          content="I build systems that scale — APIs, data pipelines, and infrastructure that just works."
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'David Trujillo',
              alternateName: 'DaTruQ',
              url: SITE_URL,
              jobTitle: 'Backend Engineer',
              sameAs: [
                'https://x.com/datruq',
                'https://github.com/datruq',
                'https://www.linkedin.com/in/david-trujillo-1ab66379/',
              ],
            }),
          }}
        />
      </Head>

      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5TQJ7LXM');
          `,
        }}
      />
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-5TQJ7LXM"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>

      {/* ============ HERO ============ */}
      <header className={styles.wrap}>
        <div className={styles.hero}>
          <div className={styles.heroCopy}>
            <Reveal left>
              <p className={styles.kicker}>David Trujillo · backend engineer</p>
              <h1 className={styles.heroTitle}>
                <span className={styles.dropCap}>B</span>ackend
                <br />
                Engineer
              </h1>
            </Reveal>
            <Reveal left>
              <p className={styles.heroSub}>
                I build systems that scale — APIs, data pipelines, and infrastructure that just
                works.
              </p>
              <a href="#work" className={`${styles.squiggleLink} ${styles.heroCta}`}>
                See my work ↓
              </a>
            </Reveal>
            <Reveal left className={styles.heroMeta}>
              <span>Java first, TypeScript when it helps</span>
              <span>12+ years shipping</span>
              <span>Latam, remote</span>
            </Reveal>
          </div>
          <Reveal className={styles.heroArt}>
            <svg viewBox="0 0 420 400" role="img" aria-label="Abstract geometric illustration">
              <path
                d="M60 340 L60 180 A150 150 0 0 1 360 180 L360 340 Z"
                fill="#3D5A40"
              />
              <circle cx="130" cy="150" r="88" fill="#E07A5F" />
              <path
                d="M240 320 A80 80 0 0 1 400 320 Z"
                fill="#E9C46A"
              />
              <rect x="180" y="230" width="90" height="90" rx="14" fill="#9B8AA6" transform="rotate(-8 225 275)" />
              <path
                d="M40 60 Q 80 40, 110 62 T 175 58"
                stroke="#2B2D42"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="370" cy="90" r="10" fill="#2B2D42" />
              <path d="M90 370 q 30 -14 60 0 q 30 14 60 0" stroke="#2B2D42" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
            <div className={styles.avatar}>
              <img src="/me.jpg" alt="David Trujillo" />
            </div>
          </Reveal>
        </div>
      </header>

      <main>
        {/* ============ ABOUT ============ */}
        <section className={styles.wrap} aria-labelledby="about-heading">
          <div className={styles.about}>
            <Reveal left>
              <p className={styles.kicker} id="about-heading">A short hello</p>
              <blockquote className={styles.pullQuote}>
                Good backend work is <em>invisible</em> — until it isn&rsquo;t. I build for the
                invisible part.
              </blockquote>
            </Reveal>
            <Reveal className={styles.aboutBody}>
              <p>
                I&rsquo;m David. For the last twelve years I&rsquo;ve been the person teams call
                when the thing has to work: payments that reconcile, queues that drain, APIs that
                answer in milliseconds instead of apologies.
              </p>
              <p>
                I started in Java and never really left — these days it&rsquo;s Spring Boot and
                Postgres doing the heavy lifting, with Next.js and TypeScript when the work needs
                a face. I like small teams, clear interfaces, and deleting code.
              </p>
              <p>
                Right now I split my time between consulting and my own products. If something
                below catches your eye, my inbox is open.
              </p>
              <aside className={styles.currently}>
                <h3>Currently</h3>
                <dl>
                  <dt>reading</dt>
                  <dd>&ldquo;Designing Data-Intensive Applications&rdquo; — third pass, still finding things</dd>
                  <dt>building</dt>
                  <dd>Geofenced wallet alerts for Pointos merchants</dd>
                  <dt>drinking</dt>
                  <dd>Too much pour-over. Not changing that.</dd>
                </dl>
              </aside>
              <div className={styles.hobbies}>
                <figure>
                  <svg viewBox="0 0 48 48" fill="none" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M10 20 q -1 16 8 18 q 14 3 16 -15 l 0 -3 z" />
                    <path d="M34 22 q 10 -2 8 6 q -2 7 -10 5" />
                    <path d="M16 12 q 2 -4 0 -7 M24 12 q 2 -4 0 -7" />
                  </svg>
                  <figcaption>coffee</figcaption>
                </figure>
                <figure>
                  <svg viewBox="0 0 48 48" fill="none" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M4 38 L18 14 q 2 -3 4 0 L30 28 l 5 -8 q 2 -3 4 0 L44 38 z" />
                    <path d="M18 14 l 4 6 q -3 3 -6 1" />
                  </svg>
                  <figcaption>hiking</figcaption>
                </figure>
                <figure>
                  <svg viewBox="0 0 48 48" fill="none" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <rect x="4" y="14" width="40" height="20" rx="4" />
                    <path d="M10 21 h 4 M18 21 h 4 M26 21 h 4 M34 21 h 4 M10 28 h 24" />
                  </svg>
                  <figcaption>keyboards</figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ STACK ============ */}
        <section className={styles.stack} aria-labelledby="stack-heading">
          <div className={styles.wrap}>
            <Reveal>
              <p className={styles.kicker}>Index</p>
              <h2 id="stack-heading" className={styles.heroTitle} style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', margin: '1rem 0 0' }}>
                Tools I reach for
              </h2>
            </Reveal>
            <div className={styles.stackGrid}>
              <Reveal className={styles.stackCol}>
                <h3>Languages</h3>
                {[
                  ['Java 17', '01'],
                  ['SQL', '02'],
                  ['TypeScript', '03'],
                  ['Kotlin', '04'],
                  ['Bash, reluctantly', '05'],
                ].map(([name, pg]) => (
                  <div className={styles.indexRow} key={name}>
                    <span>{name}</span>
                    <span className={styles.dots} />
                    <span className={styles.pg}>{pg}</span>
                  </div>
                ))}
              </Reveal>
              <Reveal className={styles.stackCol}>
                <h3>Spring ecosystem</h3>
                {[
                  ['Spring Boot & MVC', '06'],
                  ['Spring Data JPA / Hibernate', '07'],
                  ['Spring Security', '08'],
                  ['Spring AMQP / WebSocket', '09'],
                  ['JUnit & Mockito', '10'],
                ].map(([name, pg]) => (
                  <div className={styles.indexRow} key={name}>
                    <span>{name}</span>
                    <span className={styles.dots} />
                    <span className={styles.pg}>{pg}</span>
                  </div>
                ))}
              </Reveal>
              <Reveal className={styles.stackCol}>
                <h3>Cloud &amp; data</h3>
                {[
                  ['AWS — ECS Fargate, RDS, S3, Cognito', '11'],
                  ['PostgreSQL & Redshift', '12'],
                  ['DynamoDB & InfluxDB', '13'],
                  ['RabbitMQ', '14'],
                  ['Docker & Bitbucket Pipelines', '15'],
                ].map(([name, pg]) => (
                  <div className={styles.indexRow} key={name}>
                    <span>{name}</span>
                    <span className={styles.dots} />
                    <span className={styles.pg}>{pg}</span>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ PROJECTS ============ */}
        <section className={styles.wrap} id="work" aria-labelledby="work-heading">
          <div className={styles.projects}>
            <Reveal className={styles.projectsHead}>
              <p className={styles.kicker}>Selected work</p>
              <h2 id="work-heading">Three things I&rsquo;ve shipped lately</h2>
              <p>
                Not client galleries — real systems, with real trade-offs. Here&rsquo;s what each
                one is, and what I learned building it.
              </p>
            </Reveal>

            {/* Pointos */}
            <Reveal as="article" className={styles.chapter} style={{ '--accent': '#E07A5F' }}>
              <div className={styles.chapterBody}>
                <span className={styles.chapterNum}>01 / SaaS · loyalty platform</span>
                <h3 className={styles.chapterTitle}>Pointos</h3>
                <span className={styles.chapterTag}>pointos.club · Next.js, Postgres, APNs &amp; Google Wallet</span>
                <p className={styles.chapterMetric}>0 apps</p>
                <span className={styles.chapterMetricLabel}>installed by customers — ever</span>
                <p className={styles.copy}>
                  Local businesses in Mexico and Colombia run their loyalty programs on paper
                  cards that get lost, or apps nobody downloads. I built Pointos so the loyalty
                  card lives where customers already are: Apple and Google Wallet. Merchants scan,
                  the backend appends to an event ledger, and the wallet platforms push the update
                  themselves — which means my infrastructure stays small even as membership grows.
                  The hardest part wasn&rsquo;t the passes; it was making pricing and onboarding
                  simple enough that a café owner launches in a day.
                </p>
                <div className={styles.chapterLinks}>
                  <a className={styles.arrowLink} href="https://pointos.club/" target="_blank" rel="noopener noreferrer">
                    visit pointos.club →
                  </a>
                </div>
              </div>
              <figure className={styles.chapterArt}>
                <svg viewBox="0 0 400 240" fill="none" stroke="#2B2D42" strokeWidth="2.5" strokeLinecap="round" role="img" aria-label="Pointos system sketch">
                  <rect x="16" y="86" width="76" height="68" rx="10" />
                  <path d="M30 104 h 20 M30 118 h 28 M30 132 h 16" />
                  <text x="54" y="176" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">scan QR</text>
                  <path d="M96 118 q 22 -6 44 0" markerEnd="url(#arrT)" />
                  <rect x="144" y="88" width="92" height="64" rx="10" />
                  <path d="M158 110 h 60 M158 126 h 44" />
                  <text x="190" y="176" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">API</text>
                  <path d="M240 104 q 26 -22 54 -14" markerEnd="url(#arrT)" />
                  <ellipse cx="330" cy="72" rx="44" ry="22" />
                  <text x="330" y="76" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">ledger</text>
                  <path d="M240 136 q 26 24 54 16" strokeDasharray="6 6" markerEnd="url(#arrT)" />
                  <rect x="300" y="140" width="64" height="70" rx="12" />
                  <path d="M314 168 h 36 M314 182 h 24" />
                  <text x="332" y="230" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">wallet push</text>
                  <defs>
                    <marker id="arrT" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                      <path d="M0 0 L8 4 L0 8" fill="none" stroke="#2B2D42" strokeWidth="2" />
                    </marker>
                  </defs>
                </svg>
                <figcaption>fig. 1 — scan, append, push. that&rsquo;s the whole loop.</figcaption>
              </figure>
            </Reveal>

            {/* Kikillo */}
            <Reveal as="article" className={`${styles.chapter} ${styles.chapterFlip}`} style={{ '--accent': '#3D5A40' }}>
              <div className={styles.chapterBody}>
                <span className={styles.chapterNum}>02 / Consulting · company platform</span>
                <h3 className={styles.chapterTitle}>Kikillo</h3>
                <span className={styles.chapterTag}>kikillo.co · consulting for US-based businesses</span>
                <p className={styles.chapterMetric}>98%</p>
                <span className={styles.chapterMetricLabel}>client retention, year over year</span>
                <p className={styles.copy}>
                  Kikillo is my consulting LLC — strategy and operations for companies that have
                  outgrown their spreadsheets. The site itself is deliberately boring: static,
                  fast, one contact form. The interesting backend work happens off-stage —
                  pipeline dashboards and reporting tooling I build for clients once we start.
                  If I did it again I&rsquo;d launch with half the pages; nobody reads page two.
                </p>
                <div className={styles.chapterLinks}>
                  <a className={styles.arrowLink} href="https://kikillo.co/" target="_blank" rel="noopener noreferrer">
                    visit kikillo.co →
                  </a>
                </div>
              </div>
              <figure className={styles.chapterArt}>
                <svg viewBox="0 0 400 240" fill="none" stroke="#2B2D42" strokeWidth="2.5" strokeLinecap="round" role="img" aria-label="Kikillo system sketch">
                  <rect x="20" y="70" width="110" height="90" rx="10" />
                  <path d="M36 96 h 76 M36 116 h 58 M36 136 h 66" />
                  <text x="75" y="182" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">static site</text>
                  <path d="M134 112 q 20 -8 40 0" markerEnd="url(#arrO)" />
                  <rect x="178" y="80" width="86" height="66" rx="10" />
                  <path d="M192 104 h 56 M192 122 h 40" />
                  <text x="221" y="168" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">one form</text>
                  <path d="M268 112 q 22 -4 42 2" strokeDasharray="6 6" markerEnd="url(#arrO)" />
                  <rect x="312" y="80" width="68" height="66" rx="10" />
                  <path d="M326 100 l 20 16 l 20 -16 M326 128 v -24 M366 128 v -24" />
                  <text x="346" y="168" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">inbox</text>
                  <path d="M60 208 q 70 -16 140 0 q 70 16 140 0" stroke="#3D5A40" />
                  <defs>
                    <marker id="arrO" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                      <path d="M0 0 L8 4 L0 8" fill="none" stroke="#2B2D42" strokeWidth="2" />
                    </marker>
                  </defs>
                </svg>
                <figcaption>fig. 2 — boring on purpose. boring converts.</figcaption>
              </figure>
            </Reveal>

            {/* Victoria */}
            <Reveal as="article" className={styles.chapter} style={{ '--accent': '#9B8AA6' }}>
              <div className={styles.chapterBody}>
                <span className={styles.chapterNum}>03 / Personal · payments</span>
                <h3 className={styles.chapterTitle}>Victoria&rsquo;s list</h3>
                <span className={styles.chapterTag}>victoria.datruq.co · Next.js + Stripe Checkout</span>
                <p className={styles.chapterMetric}>1 checkout</p>
                <span className={styles.chapterMetricLabel}>any card, any country, zero accounts</span>
                <p className={styles.copy}>
                  For my daughter&rsquo;s baby shower I didn&rsquo;t want a registry locked to one
                  store or one country — family is spread out. So I built a small gift list where
                  each item is a symbolic amount and Stripe handles the rest: any card, any
                  currency, no sign-up. Webhooks mark gifts as funded and send the thank-you. A
                  weekend project, but webhook idempotency still mattered — aunties double-click.
                </p>
                <div className={styles.chapterLinks}>
                  <a className={styles.arrowLink} href="https://victoria.datruq.co/" target="_blank" rel="noopener noreferrer">
                    visit victoria.datruq.co →
                  </a>
                </div>
              </div>
              <figure className={styles.chapterArt}>
                <svg viewBox="0 0 400 240" fill="none" stroke="#2B2D42" strokeWidth="2.5" strokeLinecap="round" role="img" aria-label="Victoria gift list system sketch">
                  <rect x="18" y="80" width="92" height="78" rx="10" />
                  <path d="M32 100 h 30 M32 118 h 44 M32 136 h 24" />
                  <circle cx="88" cy="100" r="7" />
                  <text x="64" y="180" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">gift list</text>
                  <path d="M114 118 q 18 -6 38 0" markerEnd="url(#arrL)" />
                  <rect x="156" y="84" width="92" height="66" rx="10" />
                  <path d="M170 106 h 62 M170 124 h 34" />
                  <text x="202" y="172" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">stripe</text>
                  <path d="M252 104 q 26 -20 54 -12" strokeDasharray="6 6" markerEnd="url(#arrL)" />
                  <rect x="310" y="60" width="72" height="56" rx="10" />
                  <path d="M324 80 h 44 M324 94 h 30" />
                  <text x="346" y="138" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">webhook</text>
                  <path d="M252 136 q 40 34 92 20" markerEnd="url(#arrL)" />
                  <path d="M330 176 q 16 -20 32 0 q -4 16 -16 18 q -12 -2 -16 -18 z" stroke="#9B8AA6" strokeWidth="3" />
                  <text x="346" y="216" textAnchor="middle" fontSize="11" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace">thank-you sent</text>
                  <defs>
                    <marker id="arrL" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                      <path d="M0 0 L8 4 L0 8" fill="none" stroke="#2B2D42" strokeWidth="2" />
                    </marker>
                  </defs>
                </svg>
                <figcaption>fig. 3 — gifts in, gratitude out.</figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* ============ SPOTLIGHT ============ */}
        <section className={styles.spotlight} aria-labelledby="spotlight-heading">
          <div className={styles.wrap}>
            <Reveal>
              <p className={styles.kicker}>System design spotlight</p>
              <h2 id="spotlight-heading">How a stamp gets from a café counter to a lock screen</h2>
              <p className={styles.spotlightSub}>
                The Pointos write path, drawn honestly. Tap a number to see why each piece exists.
              </p>
            </Reveal>
            <Reveal className={styles.diagram}>
              <svg viewBox="0 0 900 320" fill="none" stroke="#FDF8F3" strokeWidth="2.5" strokeLinecap="round" role="img" aria-label="Pointos write-path architecture diagram">
                <rect x="24" y="120" width="130" height="90" rx="12" />
                <path d="M44 148 h 50 M44 168 h 70 M44 188 h 36" />
                <text x="89" y="240" textAnchor="middle" fontSize="13" fill="#FDF8F3" stroke="none" fontFamily="JetBrains Mono, monospace">merchant scan</text>
                <circle cx="150" cy="112" r="14" fill="#E9C46A" stroke="none" />
                <text x="150" y="117" textAnchor="middle" fontSize="13" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="700">1</text>

                <path d="M158 162 q 40 -10 80 0" markerEnd="url(#arrW)" />
                <rect x="242" y="122" width="140" height="86" rx="12" />
                <path d="M262 150 h 90 M262 172 h 66" />
                <text x="312" y="240" textAnchor="middle" fontSize="13" fill="#FDF8F3" stroke="none" fontFamily="JetBrains Mono, monospace">next.js api</text>

                <path d="M386 150 q 30 -46 74 -56" markerEnd="url(#arrW)" />
                <ellipse cx="520" cy="72" rx="70" ry="30" />
                <text x="520" y="77" textAnchor="middle" fontSize="13" fill="#FDF8F3" stroke="none" fontFamily="JetBrains Mono, monospace">event ledger</text>
                <circle cx="452" cy="102" r="14" fill="#E9C46A" stroke="none" />
                <text x="452" y="107" textAnchor="middle" fontSize="13" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="700">2</text>

                <path d="M386 182 q 40 26 86 18" strokeDasharray="7 7" markerEnd="url(#arrW)" />
                <rect x="480" y="164" width="140" height="76" rx="12" />
                <path d="M500 190 h 86 M500 210 h 60" />
                <text x="550" y="268" textAnchor="middle" fontSize="13" fill="#FDF8F3" stroke="none" fontFamily="JetBrains Mono, monospace">pass service</text>
                <circle cx="618" cy="156" r="14" fill="#E9C46A" stroke="none" />
                <text x="618" y="161" textAnchor="middle" fontSize="13" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="700">3</text>

                <path d="M624 190 q 50 -20 90 -44" strokeDasharray="7 7" markerEnd="url(#arrW)" />
                <rect x="722" y="96" width="120" height="110" rx="18" />
                <path d="M742 128 h 80 M742 150 h 56 M742 172 h 68" />
                <text x="782" y="236" textAnchor="middle" fontSize="13" fill="#FDF8F3" stroke="none" fontFamily="JetBrains Mono, monospace">apns / google</text>
                <circle cx="838" cy="88" r="14" fill="#E9C46A" stroke="none" />
                <text x="838" y="93" textAnchor="middle" fontSize="13" fill="#2B2D42" stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="700">4</text>

                <path d="M60 290 q 180 -20 380 0 q 200 20 400 -4" stroke="#E9C46A" strokeWidth="3" />
                <defs>
                  <marker id="arrW" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
                    <path d="M0 0 L9 4.5 L0 9" fill="none" stroke="#FDF8F3" strokeWidth="2" />
                  </marker>
                </defs>
              </svg>
            </Reveal>
            <Reveal className={styles.callouts}>
              {CALLOUTS.map((c, i) => (
                <button
                  key={c.title}
                  type="button"
                  className={`${styles.callout} ${openCallout === i ? styles.calloutOpen : ''}`}
                  onClick={() => setOpenCallout(openCallout === i ? -1 : i)}
                  aria-expanded={openCallout === i}
                >
                  <span className={styles.calloutNum}>{i + 1}</span>
                  <span className={styles.calloutTitle}>{c.title}</span>
                  {openCallout === i && <p className={styles.calloutBody}>{c.body}</p>}
                </button>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ============ NOTES ============ */}
        <section className={styles.wrap} aria-labelledby="notes-heading">
          <div className={styles.notes}>
            <Reveal>
              <p className={styles.kicker}>Field notes</p>
              <h2 id="notes-heading">Things I wrote down so you don&rsquo;t have to learn them the hard way</h2>
            </Reveal>
            <div className={styles.notesGrid}>
              {NOTES.map((n) => (
                <Reveal
                  key={n.title}
                  as="article"
                  className={`${styles.noteCard} ${n.featured ? styles.noteFeatured : ''}`}
                >
                  <span className={styles.noteDate}>{n.date}</span>
                  <h3 className={styles.noteTitle}>{n.title}</h3>
                  <p className={styles.noteTeaser}>{n.teaser}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <Reveal>
            <h2>
              Let&rsquo;s <em>talk</em>.
            </h2>
            <a href="mailto:hola@datruq.co" className={`${styles.squiggleLink} ${styles.footerMail}`}>
              hola@datruq.co
            </a>
          </Reveal>
          <Reveal className={styles.footerLinks}>
            <ul>
              <li><a href="https://github.com/datruq" target="_blank" rel="noopener noreferrer">github</a></li>
              <li><a href="https://x.com/datruq" target="_blank" rel="noopener noreferrer">x / twitter</a></li>
              <li><a href="https://www.linkedin.com/in/david-trujillo-1ab66379/" target="_blank" rel="noopener noreferrer">linkedin</a></li>
              <li><a href={`${SITE_URL}/feed.xml`}>rss</a></li>
            </ul>
          </Reveal>
          <div className={styles.signature}>
            <svg viewBox="0 0 160 60" fill="none" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              <path d="M10 50 L10 32 A17 17 0 0 1 44 32 L44 50 Z" fill="#3D5A40" stroke="none" />
              <circle cx="20" cy="24" r="13" fill="#E07A5F" stroke="none" />
              <rect x="50" y="28" width="20" height="20" rx="4" fill="#9B8AA6" stroke="none" transform="rotate(-8 60 38)" />
              <path d="M78 50 A13 13 0 0 1 104 50 Z" fill="#E9C46A" stroke="none" />
              <path d="M112 20 Q 122 10 132 18 T 152 16" stroke="#FDF8F3" strokeWidth="3.5" />
              <circle cx="145" cy="40" r="4" fill="#E9C46A" stroke="none" />
              <path d="M12 56 q 60 -8 136 -4" stroke="#E07A5F" />
            </svg>
            <p className={styles.finePrint}>
              © {new Date().getFullYear()} datruq · set in fraunces &amp; inter · no trackers beyond gtm
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
