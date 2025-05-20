import React from 'react';
import Footer from '../components/Footer';
export default function TenemosQueHablar() {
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
                }}
                />
            </div>
            <Footer />
        </main>
      </div>
        
  );
} 