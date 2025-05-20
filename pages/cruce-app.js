import Head from 'next/head';
import { useState } from 'react';
import styles from '../styles/CruceApp.module.css';
import { useRouter } from 'next/router';

export default function CruceApp() {
  const [driveUrl, setDriveUrl] = useState('');
  const [timeRange, setTimeRange] = useState('');
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement processing logic
    console.log('Processing:', { driveUrl, timeRange });
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Cruce App - DaTruQ</title>
        <link rel="icon" type="image/x-icon" href="/goat.ico"></link>
      </Head>
      <div 
        onClick={() => router.push('/')}
        style={{
          position: 'fixed',
          top: '1rem',
          left: '1rem',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          overflow: 'hidden',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          zIndex: 1000,
          background: '#f5f5dc',
          padding: '0.5rem',
        }}
      >
        <img
          src="/goat.ico"
          alt="Home"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
      <main className={styles.main}>
        <h1 className={styles.title}>Cruce App</h1>
        
        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="driveUrl">Google Drive URL:</label>
              <input
                type="url"
                id="driveUrl"
                value={driveUrl}
                onChange={(e) => setDriveUrl(e.target.value)}
                placeholder="Enter Google Drive URL"
                required
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="timeRange">Time Range:</label>
              <input
                type="text"
                id="timeRange"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                placeholder="Enter time range (e.g., 9:00-17:00)"
                required
                className={styles.input}
              />
            </div>

            <button type="submit" className={styles.submitButton}>
              Process
            </button>
          </form>
        </div>
      </main>

      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 0 0.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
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