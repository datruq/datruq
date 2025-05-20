import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import styles from '../styles/Home.module.css';

export default function TenemosQueHablar() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch('/api/youtube-videos');
        const data = await response.json();
        setVideos(data.items);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching videos:', error);
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div>
      <main>
        <div style={{
          minHeight: '100vh',
          background: '#495e48',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
        }}>
          <img
            src="/tenemos-que-hablar.png"
            alt="Tenemos Que Hablar"
            style={{
              maxWidth: '90vw',
              maxHeight: '80vh',
              width: '400px',
              height: 'auto',
              display: 'block',
              marginBottom: '2rem',
            }}
          />

          <div className={styles.videoGrid}>
            <h2 style={{ color: '#f5f5dc', marginBottom: '2rem', textAlign: 'center' }}>
              Últimos Videos
            </h2>
            {loading ? (
              <div style={{ color: '#f5f5dc' }}>Cargando videos...</div>
            ) : videos && videos.length > 0 ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
                width: '100%',
                maxWidth: '1200px',
              }}>
                {videos.map((video) => (
                  <div
                    key={video.id.videoId}
                    className={styles.videoCard}
                    onClick={() => window.open(`https://www.youtube.com/watch?v=${video.id.videoId}`, '_blank')}
                    style={{
                      background: '#f5f5dc',
                      borderRadius: '1rem',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    }}
                  >
                    <img
                      src={video.snippet.thumbnails.high.url}
                      alt={video.snippet.title}
                      style={{
                        width: '100%',
                        height: 'auto',
                        aspectRatio: '16/9',
                        objectFit: 'cover',
                      }}
                    />
                    <div style={{ padding: '1rem' }}>
                      <h3 style={{
                        margin: '0 0 0.5rem 0',
                        fontSize: '1.1rem',
                        color: '#495e48',
                      }}>
                        {video.snippet.title}
                      </h3>
                      <p style={{
                        margin: '0',
                        fontSize: '0.9rem',
                        color: '#666',
                      }}>
                        {new Date(video.snippet.publishedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ color: '#f5f5dc' }}>No se encontraron videos</div>
            )}
          </div>
        </div>
        <Footer />
      </main>

      <style jsx>{`
        .videoCard:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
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