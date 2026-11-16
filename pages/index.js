import Head from 'next/head';
import Script from 'next/script';
import { useEffect, useRef } from 'react';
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

const SITE_URL = 'https://datruq.co';

export default function Home() {
  return (
    <div className={styles.root}>
      <Head>
        <title>DaTruQ — Senior Software Engineer</title>
        <meta
          name="description"
          content="David Trujillo. 14+ years building backend systems. Nuvve energy data, reproducible reporting, and products of my own."
        />
        <link rel="icon" type="image/x-icon" href="/goat.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&family=Inter:wght@400;600&family=JetBrains+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="DaTruQ — Senior Software Engineer" />
        <meta
          property="og:description"
          content="Backend systems. Reliable data. 14+ years shipping, from Nuvve energy platforms to products of my own."
        />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={`${SITE_URL}/web/goat.png`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@datruq" />
        <meta name="twitter:title" content="DaTruQ — Senior Software Engineer" />
        <meta
          name="twitter:description"
          content="Backend systems. Reliable data. 14+ years shipping, from Nuvve energy platforms to products of my own."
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
              jobTitle: 'Senior Software Engineer',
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
              <p className={styles.kicker}>David Trujillo · senior software engineer</p>
              <h1 className={styles.heroTitle}>
                <span className={styles.dropCap}>B</span>ackend
                <br />
                Engineer
              </h1>
            </Reveal>
            <Reveal left>
              <p className={styles.heroSub}>
                Backend systems. Reliable data. From energy platforms to products of my own.
              </p>
              <a href="#work" className={`${styles.squiggleLink} ${styles.heroCta}`}>
                See my work ↓
              </a>
            </Reveal>
            <Reveal left className={styles.heroMeta}>
              <span>Java · Python · TypeScript</span>
              <span>14+ years shipping</span>
              <span>Mexico · remote</span>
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
                I&rsquo;m David. At Nuvve, I build energy platforms, data pipelines, and
                reporting systems. Outside work, I build products of my own.
              </p>
              <p>
                I take work from requirements to production: backend, UI, tests, deployment,
                and monitoring. Coding agents help me build and review; I own the release.
              </p>
              <aside className={styles.currently}>
                <h3>Currently</h3>
                <dl>
                  <dt>building</dt>
                  <dd>Reproducible reports &amp; data quality gates</dd>
                  <dt>with</dt>
                  <dd>Claude Code, Codex, Cursor &amp; Gemini</dd>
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
                <h3>Backend</h3>
                {[
                  ['Java 17 / 21 · Spring Boot', '01'],
                  ['Python', '02'],
                  ['TypeScript · Next.js', '03'],
                  ['REST · gRPC · WebSockets', '04'],
                  ['RabbitMQ · Kafka', '05'],
                ].map(([name, pg]) => (
                  <div className={styles.indexRow} key={name}>
                    <span>{name}</span>
                    <span className={styles.dots} />
                    <span className={styles.pg}>{pg}</span>
                  </div>
                ))}
              </Reveal>
              <Reveal className={styles.stackCol}>
                <h3>Data</h3>
                {[
                  ['SQL · PostgreSQL · ClickHouse', '06'],
                  ['Kinesis · Glue · Redshift', '07'],
                  ['DynamoDB · Redis · InfluxDB', '08'],
                  ['Deterministic reporting', '09'],
                  ['Data quality · keyed diffs', '10'],
                ].map(([name, pg]) => (
                  <div className={styles.indexRow} key={name}>
                    <span>{name}</span>
                    <span className={styles.dots} />
                    <span className={styles.pg}>{pg}</span>
                  </div>
                ))}
              </Reveal>
              <Reveal className={styles.stackCol}>
                <h3>Delivery &amp; quality</h3>
                {[
                  ['AWS · ECS / Fargate · ECR', '11'],
                  ['Docker · Bitbucket CI/CD', '12'],
                  ['CloudWatch · SSM', '13'],
                  ['JUnit · Mockito · mutation tests', '14'],
                  ['Agent-assisted development', '15'],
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
              <h2 id="work-heading">Systems in the wild</h2>
              <p>Energy data, wallet passes, and payments.</p>
            </Reveal>

            {/* Nuvve */}
            <Reveal as="article" className={styles.chapter} style={{ '--accent': '#3D5A40', '--surface': '#EAF2ED' }}>
              <div className={styles.chapterBody}>
                <span className={styles.chapterNum}>01 / Nuvve · energy technology</span>
                <h3 className={styles.chapterTitle}>From events to evidence</h3>
                <span className={styles.chapterTag}>Senior Software Engineer · Jun 2020–present</span>
                <p className={styles.chapterMetric}>500+ / sec</p>
                <span className={styles.chapterMetricLabel}>RabbitMQ messages processed by a Python service</span>
                <p className={styles.copy}>
                  Java/Spring services, a production data warehouse, and reliable Python
                  consumers. From live device telemetry to time-series storage, a data lake,
                  and automated customer reports.
                </p>
                <div className={styles.chapterLinks}>
                  <a className={styles.arrowLink} href="#reporting">Follow the data ↓</a>
                </div>
              </div>
              <figure className={styles.chapterArt}>
                <div className={styles.pipelineHeading}><span className={styles.liveDot} /> Energy data, in motion</div>
                <ol className={styles.eventPipeline} aria-label="Data warehouse flow">
                  <li><span>01</span><div><strong>AMQP events</strong><small>RabbitMQ</small></div></li>
                  <li><span>02</span><div><strong>Stream &amp; transform</strong><small>Kinesis · Glue · Lambda</small></div></li>
                  <li><span>03</span><div><strong>Historical analytics</strong><small>Redshift warehouse</small></div></li>
                </ol>
                <figcaption>fig. 1 — events become queryable history.</figcaption>
              </figure>
            </Reveal>

            {/* Pointos */}
            <Reveal as="article" className={styles.chapter} style={{ '--accent': '#B6503A', '--surface': '#FFF0E9' }}>
              <div className={styles.chapterBody}>
                <span className={styles.chapterNum}>02 / SaaS · loyalty platform</span>
                <h3 className={styles.chapterTitle}>Pointos</h3>
                <span className={styles.chapterTag}>pointos.club · Next.js, Postgres, APNs &amp; Google Wallet</span>
                <p className={styles.chapterMetric}>0 apps</p>
                <span className={styles.chapterMetricLabel}>installed by customers — ever</span>
                <p className={styles.copy}>
                  Loyalty cards in Apple and Google Wallet. A merchant scans, the backend records
                  the event, and the pass updates. Built for local businesses in Mexico and Colombia.
                </p>
                <div className={styles.chapterLinks}>
                  <a className={styles.arrowLink} href="https://pointos.club/" target="_blank" rel="noopener noreferrer">
                    visit pointos.club →
                  </a>
                </div>
              </div>
              <figure className={`${styles.chapterArt} ${styles.pointosDiagram}`} aria-label="Pointos journey: join through the public QR, save a Wallet card, staff scan its personal QR, the backend records the balance and history, and the customer's Wallet card updates.">
                <div className={styles.pointosHeading}>Two QR codes. One loyalty loop.</div>
                <div className={styles.pointosFlow}>
                  <ol className={styles.loyaltySteps}>
                    <li><span>01</span><div><strong>Join the club</strong><small>Public QR → registration</small></div></li>
                    <li><span>02</span><div><strong>Save the card</strong><small>Apple / Google Wallet</small></div></li>
                    <li><span>03</span><div><strong>Staff scans your QR</strong><small>Signed-in scanner · personal QR</small></div></li>
                    <li><span>04</span><div><strong>Record the visit</strong><small>Backend → balance + history</small></div></li>
                  </ol>
                  <div className={styles.walletDelivery}>
                    <span className={styles.walletUpdateLabel}>05 / Wallet update</span>
                    <div className={styles.walletPhone}>
                      <div className={styles.phoneSpeaker} />
                      <div className={styles.loyaltyPass}>
                        <span className={styles.passBrand}>pointos café</span>
                        <span className={styles.passBalance}>8 / 10</span>
                        <span className={styles.passCaption}>stamps collected</span>
                        <div className={styles.stampGrid} aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <span key={i} className={i < 8 ? styles.stampFilled : ''}>{i < 8 ? '✦' : '·'}</span>)}</div>
                        <svg viewBox="0 0 48 48" className={styles.passQr} aria-hidden="true"><path d="M4 4h14v14H4ZM30 4h14v14H30ZM4 30h14v14H4Z" /><path d="M9 9h4v4H9ZM35 9h4v4h-4ZM9 35h4v4H9ZM24 4v9m0 8v8h9v15m-9-6h20M4 24h12m20 0h8m-2 4v5m-18 9v2" /></svg>
                      </div>
                      <div className={styles.walletNotification}><span aria-hidden="true">↻</span><div><strong>Card updated</strong><small>New visit. New balance.</small></div></div>
                    </div>
                    <span className={styles.walletPlatforms}>Apple Wallet · Google Wallet</span>
                  </div>
                </div>
                <div className={styles.loyaltyExtras}>Campaigns · birthday rewards · nearby reminders</div>
                <figcaption>fig. 2 — join once. scan, earn, return.</figcaption>
              </figure>
            </Reveal>

            {/* Kikillo */}
            <Reveal as="article" className={`${styles.chapter} ${styles.chapterFlip}`} style={{ '--accent': '#3D5A40', '--surface': '#EAF2ED' }}>
              <div className={styles.chapterBody}>
                <span className={styles.chapterNum}>03 / Consulting · company platform</span>
                <h3 className={styles.chapterTitle}>Kikillo</h3>
                <span className={styles.chapterTag}>kikillo.co · consulting for US-based businesses</span>
                <p className={styles.chapterMetric}>98%</p>
                <span className={styles.chapterMetricLabel}>client retention, year over year</span>
                <p className={styles.copy}>
                  My consulting LLC for US-based businesses. A fast site and one contact form
                  up front; custom dashboards and reporting tools behind the scenes.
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
                <figcaption>fig. 3 — one form, a direct conversation.</figcaption>
              </figure>
            </Reveal>

            {/* Victoria */}
            <Reveal as="article" className={styles.chapter} style={{ '--accent': '#76558F', '--surface': '#F0EAF8' }}>
              <div className={styles.chapterBody}>
                <span className={styles.chapterNum}>04 / Personal · payments</span>
                <h3 className={styles.chapterTitle}>Victoria&rsquo;s list</h3>
                <span className={styles.chapterTag}>victoria.datruq.co · gift registry + Stripe Checkout</span>
                <p className={styles.chapterMetric}>1 checkout</p>
                <span className={styles.chapterMetricLabel}>any card, any country, zero accounts</span>
                <p className={styles.copy}>
                  A gift registry for my daughter, built for family across borders. Pick a symbolic
                  gift or a custom amount, add a note, and pay through Stripe. Confirmed gifts
                  are marked as given.
                </p>
                <div className={styles.chapterLinks}>
                  <a className={styles.arrowLink} href="https://victoria.datruq.co/" target="_blank" rel="noopener noreferrer">
                    visit victoria.datruq.co →
                  </a>
                </div>
              </div>
              <figure className={`${styles.chapterArt} ${styles.victoriaDiagram}`} aria-label="Victoria's gift journey: choose symbolic gifts or a custom contribution, add your name, email and optional message, pay through Stripe, then return to a thank-you and confirmed gift status.">
                <div className={styles.giftWindow}>
                  <div className={styles.giftBrowserBar} aria-hidden="true"><i /><i /><i /><span>victoria.datruq.co</span></div>
                  <div className={styles.giftWelcome}><span>01 / A little something for</span><strong>Victoria <span aria-hidden="true">✧</span></strong></div>
                  <div className={styles.giftChoices}>
                    <div><span aria-hidden="true">🧸</span><small>A cozy friend</small></div>
                    <div className={styles.giftSelected}><span aria-hidden="true">👟</span><small>Tiny first steps</small><b aria-hidden="true">✓</b></div>
                    <div><span aria-hidden="true">💝</span><small>Your own amount</small></div>
                  </div>
                </div>
                <div className={styles.giftJourneyArrow} aria-hidden="true">↓</div>
                <div className={styles.giftFinalSteps}>
                  <div className={styles.giftCheckout}>
                    <span className={styles.giftStepLabel}>02 / Send some love</span>
                    <svg className={styles.giftCardIcon} viewBox="0 0 72 48" aria-hidden="true"><rect x="3" y="3" width="66" height="42" rx="7" /><path d="M3 15h66M12 33h17M50 33h10" /></svg>
                    <strong>Stripe Checkout</strong>
                    <small>Name, email &amp; a little note.<br />Pay securely from abroad.</small>
                  </div>
                  <span className={styles.giftAcrossArrow} aria-hidden="true">→</span>
                  <div className={styles.giftThankYou}>
                    <span className={styles.giftStepLabel}>03 / A happy ending</span>
                    <span className={styles.giftConfetti} aria-hidden="true">✦ <span>♡</span> ✧</span>
                    <strong>¡Gracias!</strong>
                    <small>A gift for her first chapter.<br />A thank-you from our family.</small>
                    <span className={styles.giftConfirmed}>✓ Gift confirmed</span>
                  </div>
                </div>
                <div className={styles.giftBackend}>Create session → confirm payment → update gift list</div>
                <figcaption>fig. 4 — a small checkout for a very big welcome.</figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* ============ SPOTLIGHT ============ */}
        <section className={styles.spotlight} id="reporting" aria-labelledby="spotlight-heading">
          <div className={styles.wrap}>
            <Reveal>
              <p className={styles.kicker}>Nuvve · energy data pipeline</p>
              <h2 id="spotlight-heading">Every second in. Insight out.</h2>
              <p className={styles.spotlightSub}>
                Device telemetry becomes automated customer reports.
              </p>
            </Reveal>
            <Reveal className={styles.diagram}>
              <figure className={styles.energyFigure} aria-describedby="pipeline-caption">
                <div className={styles.pipelineLegend}>
                  <span><span className={styles.telemetryDot} /> Multiple streams · every second</span>
                  <span>Devices → customer</span>
                </div>
                <div className={styles.energyFlow}>
                  <div className={styles.deviceSources}>
                    <span className={styles.flowLabel}>01 / Collect</span>
                    {[1, 2, 3].map((device) => (
                      <div className={styles.deviceNode} key={device}>
                        <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="3" width="18" height="26" rx="4" /><path d="M11 11h10M11 16h6M14 24h4" /></svg>
                        <div><strong>Device 0{device}</strong><small>Live telemetry</small></div>
                        <span className={styles.telemetryDot} />
                      </div>
                    ))}
                  </div>

                  <svg className={styles.flowConnector} viewBox="0 0 40 300" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 65H12V150H36M0 150H36M0 235H12V150" />
                    <path d="M30 144l6 6-6 6" />
                  </svg>

                  <div className={styles.processingStage}>
                    <span className={styles.flowLabel}>02 / Buffer</span>
                    <div className={styles.energyNode}>
                      <svg className={styles.flowIcon} viewBox="0 0 48 48" aria-hidden="true"><circle cx="12" cy="12" r="5" /><circle cx="12" cy="36" r="5" /><circle cx="36" cy="24" r="5" /><path d="M17 12h7l8 9M17 36h7l8-9M12 17v14" /></svg>
                      <h3>Kafka</h3>
                      <p>Message broker<br />Buffer · stream</p>
                      <span className={styles.nodeTech}>Event streams</span>
                    </div>
                  </div>

                  <svg className={styles.flowConnector} viewBox="0 0 40 300" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 150H36M30 144l6 6-6 6" />
                  </svg>

                  <div className={styles.processingStage}>
                    <span className={styles.flowLabel}>03 / Process</span>
                    <div className={styles.energyNode}>
                      <svg className={styles.flowIcon} viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="7" width="36" height="14" rx="4" /><rect x="6" y="27" width="36" height="14" rx="4" /><path d="M13 14h12M13 34h12M34 14h1M34 34h1M24 21v6" /></svg>
                      <h3>Backend</h3>
                      <p>Ingest · validate<br />Transform · route</p>
                      <span className={styles.nodeTech}>Java / Python · AMQP</span>
                    </div>
                  </div>

                  <svg className={styles.flowConnector} viewBox="0 0 40 300" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 150H12V65H36M12 150V235H36" />
                    <path d="M30 59l6 6-6 6M30 229l6 6-6 6" />
                  </svg>

                  <div className={styles.storageStage}>
                    <span className={styles.flowLabel}>04 / Store</span>
                    <div className={styles.storageNode}>
                      <svg className={styles.flowIcon} viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="10" rx="16" ry="6" /><path d="M8 10v26c0 8 32 8 32 0V10M8 23c0 8 32 8 32 0" /></svg>
                      <h3>Time series</h3><p>Recent measurements</p>
                    </div>
                    <span className={styles.storageAnd}>+</span>
                    <div className={styles.storageNode}>
                      <svg className={styles.flowIcon} viewBox="0 0 48 48" aria-hidden="true"><path d="M7 13l17-7 17 7-17 7-17-7ZM7 24l17 7 17-7M7 35l17 7 17-7" /></svg>
                      <h3>Data lake</h3><p>Historical data</p>
                    </div>
                  </div>

                  <svg className={styles.flowConnector} viewBox="0 0 40 300" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 65H14V150H36M0 235H14V150" />
                    <path d="M30 144l6 6-6 6" />
                  </svg>

                  <div className={styles.deliveryStage}>
                    <span className={styles.flowLabel}>05 / Deliver</span>
                    <div className={`${styles.energyNode} ${styles.customerNode}`}>
                      <svg className={styles.flowIcon} viewBox="0 0 48 48" aria-hidden="true"><path d="M10 4h20l8 8v32H10V4ZM29 4v10h9M17 34v-7M24 34V22M31 34V18M16 39h17" /></svg>
                      <h3>Customer reports</h3>
                      <p>Aggregate · summarize<br />Generate automatically</p>
                      <span className={styles.reportBadge}>Ready for customers ↗</span>
                    </div>
                  </div>
                </div>
                <figcaption id="pipeline-caption">One connected flow. From live measurements to reporting history.</figcaption>
              </figure>
            </Reveal>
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
              © {new Date().getFullYear()} David Trujillo
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
