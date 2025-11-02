'use client';

export default function Home() {
  return (
    <>
      <style jsx global>{`
        @keyframes glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          50% {
            opacity: 0.5;
          }
        }

        body {
          margin: 0;
          padding: 0;
          overflow: hidden;
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        padding: '20px'
      }}>
        <div style={{
          textAlign: 'center',
          position: 'relative'
        }}>
          <div style={{
            position: 'relative',
            display: 'inline-block',
            padding: '40px',
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '30px',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(76, 175, 80, 0.3)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), inset 0 0 40px rgba(76, 175, 80, 0.1)'
          }}>

            <div style={{
              position: 'absolute',
              top: '15px',
              left: '15px',
              width: '30px',
              height: '30px',
              borderTop: '3px solid #4CAF50',
              borderLeft: '3px solid #4CAF50'
            }} />
            <div style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              width: '30px',
              height: '30px',
              borderTop: '3px solid #4CAF50',
              borderRight: '3px solid #4CAF50'
            }} />
            <div style={{
              position: 'absolute',
              bottom: '15px',
              left: '15px',
              width: '30px',
              height: '30px',
              borderBottom: '3px solid #4CAF50',
              borderLeft: '3px solid #4CAF50'
            }} />
            <div style={{
              position: 'absolute',
              bottom: '15px',
              right: '15px',
              width: '30px',
              height: '30px',
              borderBottom: '3px solid #4CAF50',
              borderRight: '3px solid #4CAF50'
            }} />

            <div style={{
              width: '100px',
              height: '100px',
              margin: '0 auto 30px',
              position: 'relative',
              transform: 'rotateX(15deg) rotateY(-15deg)',
              transformStyle: 'preserve-3d'
            }}>
              <div style={{
                position: 'absolute',
                width: '100px',
                height: '100px',
                background: 'linear-gradient(135deg, #7CFC00 0%, #32CD32 100%)',
                transform: 'translateZ(50px)',
                boxShadow: 'inset 2px 2px 10px rgba(0,0,0,0.3)',
                border: '2px solid #228B22'
              }}>
                <div style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `repeating-linear-gradient(90deg, rgba(0,0,0,0.1) 0px, rgba(0,0,0,0.1) 10px, transparent 10px, transparent 20px), repeating-linear-gradient(0deg, rgba(0,0,0,0.1) 0px, rgba(0,0,0,0.1) 10px, transparent 10px, transparent 20px)`
                }} />
              </div>

              <div style={{
                position: 'absolute',
                width: '100px',
                height: '50px',
                background: 'linear-gradient(180deg, #7CFC00 0%, #8B4513 30%, #654321 100%)',
                transform: 'rotateX(-90deg) translateZ(50px)',
                transformOrigin: 'bottom',
                boxShadow: 'inset 2px 2px 10px rgba(0,0,0,0.5)',
                border: '2px solid #5D3A1A'
              }} />

              <div style={{
                position: 'absolute',
                width: '50px',
                height: '50px',
                background: 'linear-gradient(180deg, #6DC82D 0%, #6B4423 30%, #5D3A1A 100%)',
                transform: 'rotateY(90deg) translateZ(50px)',
                transformOrigin: 'right',
                boxShadow: 'inset -2px 2px 10px rgba(0,0,0,0.5)',
                border: '2px solid #4A2F17'
              }} />
            </div>

            <h1 style={{
              fontSize: '72px',
              fontWeight: '900',
              margin: '0',
              background: 'linear-gradient(135deg, #4CAF50 0%, #8BC34A 50%, #CDDC39 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 30px rgba(76, 175, 80, 0.5)',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '3px',
              textTransform: 'uppercase'
            }}>
              LAND<span style={{
                background: 'linear-gradient(135deg, #CDDC39 0%, #FFC107 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>ZONE</span>
            </h1>

            <p style={{
              fontSize: '18px',
              color: '#81C784',
              marginTop: '10px',
              fontWeight: '600',
              letterSpacing: '8px',
              textTransform: 'uppercase',
              fontFamily: 'system-ui, -apple-system, sans-serif'
            }}>
              MINECRAFT SERVER
            </p>

            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '120%',
              height: '120%',
              background: 'radial-gradient(circle, rgba(76, 175, 80, 0.2) 0%, transparent 70%)',
              animation: 'glow 3s ease-in-out infinite',
              pointerEvents: 'none',
              borderRadius: '30px'
            }} />
          </div>

          <div style={{
            marginTop: '40px',
            padding: '20px 40px',
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '15px',
            border: '1px solid rgba(76, 175, 80, 0.2)',
            backdropFilter: 'blur(10px)'
          }}>
            <p style={{
              color: '#A5D6A7',
              fontSize: '16px',
              margin: '0',
              fontFamily: 'monospace',
              letterSpacing: '2px'
            }}>
              🌍 PLAY.LANDZONE.HU
            </p>
          </div>
        </div>

        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          overflow: 'hidden'
        }}>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: '4px',
                height: '4px',
                background: '#4CAF50',
                borderRadius: '50%',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5,
                animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
