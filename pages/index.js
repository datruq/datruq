import Head from 'next/head';
import Script from 'next/script';
import styles from '../styles/Home.module.css';
import { useRef } from "react";
import Confetti from "@/components/ui/confetti";
import { useRouter } from 'next/router';
import Footer from '../components/Footer';

export default function Home() {
  const confettiRef = useRef(null);
  const router = useRouter();
  return (
    <div className={styles.container}>
      <Head>
        <title>DaTruQ</title>
        <link rel="icon" type="image/x-icon" href="/goat.ico"></link>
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

      <main>
        <Confetti
          ref={confettiRef}
          className="absolute left-0 top-0 z-0 size-full"
          onMouseEnter={() => {
            confettiRef.current?.fire({});
          }}
        />
        <h1 className={styles.title}>
          Welcome to DaTruQ
        </h1>
        <p className={styles.bio}>
          Hi, I am a <span className={styles.highlight}>software engineer</span> with{' '}
          <span className={styles.experience}>12+ years</span> of experience in the field.
          I am passionate about building products that are useful and easy to use.
          I am also a big fan of the {' '}
          <span className={styles.java}>Java ☕️</span> programming language.
        </p>
      </main>
      <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2rem',
          marginBottom: '2rem',
          flexDirection: 'row',
          flexWrap: 'nowrap',
          '@media (max-width: 768px)': {
            flexDirection: 'column',
          }
        }}>
          <div onClick={() => router.push('/tenemos-que-hablar')} 
          className="customGreenCard"
          >
            <img
              src="/tenemos-que-hablar.png"
              alt="Tenemos Que Hablar"
              style={{
                maxWidth: '200px',
                width: '100%',
                height: 'auto',
                display: 'block',
                borderRadius: '1rem',
              }}
            />
          </div>
          <div onClick={() => router.push('/cruce-app')} 
          className="customBrownCard"
          >
            <img
              src="/cruce.png"
              alt="Cruce App"
              style={{
                maxWidth: '200px',
                width: '100%',
                height: 'auto',
                display: 'block',
                borderRadius: '1rem',
              }}
            />
          </div>
        </div>
        <span style={{ display: 'inline-flex', gap: '1rem', marginTop: '1rem' }}>
          <button
            className={`${styles.highlight} customRoundButton`}
            onClick={() => window.open('https://www.youtube.com/@tenemosquehablar_co', '_blank')}
          >
            <img src="/youtube.svg" alt="Youtube" className={styles.logo} style={{ marginRight: '0.5rem' }} />
            Youtube channel
          </button>
        </span>
      <br></br>
      <Footer />

      <style jsx>{`
        main {
          padding: 5rem 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        code {
          background: #fafafa;
          border-radius: 5px;
          padding: 0.75rem;
          font-size: 1.1rem;
          font-family:
            Menlo,
            Monaco,
            Lucida Console,
            Liberation Mono,
            DejaVu Sans Mono,
            Bitstream Vera Sans Mono,
            Courier New,
            monospace;
        }
        .customGreenCard {
          background: #495e48;
          border-radius: 1.5rem;
          padding: 1.2rem;
          box-shadow: 0 4px 24px rgba(0,0,0,0.12);
          display: flex;
          justify-content: center;
          align-items: center;
          max-width: 260px;
          width: 100%;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .customGreenCard:hover {
          transform: translateY(-2px);
          box-shadow:
            0 0 16px 4px rgb(225, 245, 220),
            0 0 32px 8px rgba(225, 245, 220, 0.5),
            0 0 2px 1px #fff, /* subtle white core for saber effect */
            0 2px 8px rgba(0,0,0,0.12);
        }
        .customBrownCard {
          background:rgb(100, 80, 26);
          border-radius: 1.5rem;
          padding: 1.2rem;
          box-shadow: 0 4px 24px rgba(0,0,0,0.12);
          display: flex;
          justify-content: center;
          align-items: center;
          max-width: 260px;
          width: 100%;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .customBrownCard:hover {
          transform: translateY(-2px);
          box-shadow:
            0 0 16px 4px rgb(245, 245, 220),
            0 0 32px 8px rgba(245, 245, 220, 0.5),
            0 0 2px 1px #fff, /* subtle white core for saber effect */
            0 2px 8px rgba(0,0,0,0.12);
        }
        .customRoundButton {
          border: none;
          border-radius: 2rem;
          padding: 0.75em 2.5em;
          font-size: 1.2rem;
          cursor: pointer;
          transition: background 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }
        .customRoundButton:hover {
          box-shadow:
            0 0 16px 4px #7bdba3, /* strong dark green outer glow */
            0 0 32px 8px #064e3b88, /* softer, larger green glow */
            0 0 2px 1px #fff, /* subtle white core for saber effect */
            0 2px 8px rgba(0,0,0,0.08); /* original shadow for depth */
        }
      `}</style>

      <style jsx global>{`
        html,
        body {
          padding: 0;
          margin: 0;
          font-family:
            -apple-system,
            BlinkMacSystemFont,
            Segoe UI,
            Roboto,
            Oxygen,
            Ubuntu,
            Cantarell,
            Fira Sans,
            Droid Sans,
            Helvetica Neue,
            sans-serif;
        }
        * {
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
}
