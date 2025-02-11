import Head from 'next/head';
import styles from '../styles/Home.module.css';
import { useRef } from "react";
import { ConfettiRef } from "@/components/ui/confetti";
import Confetti from "@/components/ui/confetti";

export default function Home() {
  const confettiRef = useRef(null);
  return (
    <div className={styles.container}>
      <Head>
        <title>DaTruQ</title>
        <link rel="icon" type="image/x-icon" href="/goat.ico"></link>
      </Head>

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

      <footer>
        <a
          href="https://www.x.com/datruq"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by{' '}
          <img src="/x.svg" alt="X" className={styles.logo} />
        </a>
      </footer>

      <style jsx>{`
        main {
          padding: 5rem 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        footer {
          width: 100%;
          height: 100px;
          border-top: 1px solid #eaeaea;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        footer img {
          margin-left: 0.5rem;
        }
        footer a {
          display: flex;
          justify-content: center;
          align-items: center;
          text-decoration: none;
          color: inherit;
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
