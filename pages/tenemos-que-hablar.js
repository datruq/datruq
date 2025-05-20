import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import styles from '../styles/Home.module.css';
import { useRouter } from 'next/router';

export default function TenemosQueHablar() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch('/api/youtube-videos');
        const data = await response.json();
        
        if (data.error) {
          setError(data.error);
          console.error('API Error:', data.error);
        } else {
          setVideos(data.items || []);
        }
      } catch (error) {
        console.error('Error fetching videos:', error);
        setError('Error al cargar los videos');
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div>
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
            ) : error ? (
              <div style={{ color: '#f5f5dc', textAlign: 'center' }}>
                <p>No se pudieron cargar los videos</p>
                <p style={{ fontSize: '0.9rem', marginTop: '1rem' }}>
                  <a 
                    href="https://www.youtube.com/@tenemosquehablar_co" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ 
                      color: '#f5f5dc', 
                      textDecoration: 'underline',
                      display: 'inline-block',
                      padding: '0.5rem 1rem',
                      border: '1px solid #f5f5dc',
                      borderRadius: '0.5rem',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = '#f5f5dc';
                      e.currentTarget.style.color = '#495e48';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#f5f5dc';
                    }}
                  >
                    Ver canal en YouTube
                  </a>
                </p>
              </div>
            ) : videos && videos.length > 0 ? (
              <div className="video-grid-container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '2rem',
                width: '100%',
                maxWidth: '1200px',
                padding: '0 2rem',
              }}>
                {videos.map((video) => (
                  <div
                    key={video.id.videoId}
                    style={{
                      background: '#f5f5dc',
                      borderRadius: '1rem',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      width: '100%',
                    }}
                    onClick={() => window.open(`https://www.youtube.com/watch?v=${video.id.videoId}`, '_blank')}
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
              <div style={{ color: '#f5f5dc', textAlign: 'center' }}>
                <p>No se encontraron videos</p>
                <p style={{ fontSize: '0.9rem', marginTop: '1rem' }}>
                  <a 
                    href="https://www.youtube.com/@tenemosquehablar_co" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ 
                      color: '#f5f5dc', 
                      textDecoration: 'underline',
                      display: 'inline-block',
                      padding: '0.5rem 1rem',
                      border: '1px solid #f5f5dc',
                      borderRadius: '0.5rem',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = '#f5f5dc';
                      e.currentTarget.style.color = '#495e48';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#f5f5dc';
                    }}
                  >
                    Ver canal en YouTube
                  </a>
                </p>
              </div>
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
        div[style*="position: fixed"]:hover {
          transform: scale(1.1);
          box-shadow: 
            0 0 16px 4px rgb(225, 245, 220),
            0 0 32px 8px rgba(225, 245, 220, 0.5),
            0 0 64px 16px rgba(225, 245, 220, 0.2),
            0 0 2px 1px #f5f5dc;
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

        .video-grid-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          width: 100%;
          max-width: 1200px;
          padding: 0 2rem;
        }

        /* Small screens (mobile) */
        @media (max-width: 768px) {
          .video-grid-container {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
            padding: 0 1rem !important;
          }
        }
      `}</style>
    </div>
  );
}