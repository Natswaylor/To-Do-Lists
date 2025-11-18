import React from "react";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh', 
      width: '100%', 
      background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1f1f1f 100%)',
      padding: '20px',
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Floating background shapes */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          background: 'linear-gradient(135deg, #7fff00, #6fdd00)',
          borderRadius: '50%',
          opacity: 0.08,
          filter: 'blur(40px)',
          top: '-100px',
          left: '-100px',
          animation: 'float 20s infinite ease-in-out'
        }}></div>
        <div style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          background: 'linear-gradient(135deg, #7fff00, #5fbf00)',
          borderRadius: '50%',
          opacity: 0.08,
          filter: 'blur(40px)',
          bottom: '-150px',
          right: '-150px',
          animation: 'float-reverse 25s infinite ease-in-out'
        }}></div>
        <div style={{
          position: 'absolute',
          width: '250px',
          height: '250px',
          background: '#7fff00',
          borderRadius: '50%',
          opacity: 0.06,
          filter: 'blur(40px)',
          top: '50%',
          right: '-50px',
          animation: 'float 30s infinite ease-in-out'
        }}></div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-30px) translateX(20px); }
          50% { transform: translateY(-60px) translateX(-20px); }
          75% { transform: translateY(-30px) translateX(20px); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(30px) translateX(-20px); }
          50% { transform: translateY(60px) translateX(20px); }
          75% { transform: translateY(30px) translateX(-20px); }
        }
        @keyframes fadeInScale {
          from { 
            opacity: 0; 
            transform: scale(0.95);
          }
          to { 
            opacity: 1; 
            transform: scale(1);
          }
        }
      `}</style>

      <div style={{
        maxWidth: '600px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 10
      }}>
        {/* LISTS Header */}
        <div style={{
          marginBottom: '3rem'
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            color: '#7fff00',
            margin: '0 0 0.5rem 0',
            fontWeight: 700,
            letterSpacing: '3px',
            textShadow: '0 0 40px rgba(127, 255, 0, 0.5), 0 0 80px rgba(127, 255, 0, 0.2)',
            position: 'relative'
          }}>
            LIST
          </h1>
          <div style={{
            height: '3px',
            background: 'linear-gradient(90deg, transparent, #7fff00, transparent)',
            margin: '1.5rem 0 0.5rem 0',
            boxShadow: '0 0 20px rgba(127, 255, 0, 0.4)'
          }}></div>
          <p style={{
            color: '#aaa',
            fontSize: '0.95rem',
            margin: '0.5rem 0 0 0',
            fontWeight: 300,
            letterSpacing: '1px'
          }}>
            Organize • Manage • Achieve
          </p>
        </div>

        {/* Welcome Card */}
        <div style={{
          backgroundColor: 'rgba(30, 30, 30, 0.95)',
          border: '2px solid rgba(127, 255, 0, 0.15)',
          borderRadius: '20px',
          padding: '3rem 2rem',
          marginBottom: '2.5rem',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
          animation: 'fadeInScale 0.6s ease-out'
        }}>
          <h2 style={{
            fontSize: '1.8rem',
            color: '#fff',
            margin: '0 0 1rem 0',
            fontWeight: 600
          }}>
            Welcome Back!
          </h2>
          <p style={{
            fontSize: '1rem',
            color: '#bbb',
            margin: '0 0 0 0',
            lineHeight: '1.6'
          }}>
            Manage your tasks efficiently and stay productive. Create, organize, and track your to-do lists with ease.
          </p>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <button 
            onClick={() => navigate('/todo')} 
            style={{ 
              padding: '1rem 2.5rem', 
              cursor: 'pointer', 
              background: 'linear-gradient(135deg, #7fff00 0%, #6fdd00 100%)',
              color: '#1a1a1a', 
              border: 'none', 
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '1rem',
              boxShadow: '0 8px 30px rgba(127, 255, 0, 0.35)',
              transition: 'all 0.3s ease',
              letterSpacing: '0.5px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(127, 255, 0, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(127, 255, 0, 0.35)';
            }}
          >
            📋 View My Tasks
          </button>
          <button 
            onClick={() => navigate('/login')} 
            style={{ 
              padding: '1rem 2.5rem', 
              cursor: 'pointer', 
              backgroundColor: 'rgba(127, 255, 0, 0.08)', 
              color: '#7fff00', 
              border: '2px solid rgba(127, 255, 0, 0.4)',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '1rem',
              transition: 'all 0.3s ease',
              letterSpacing: '0.5px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(127, 255, 0, 0.12)';
              e.currentTarget.style.borderColor = 'rgba(127, 255, 0, 0.6)';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(127, 255, 0, 0.25)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(127, 255, 0, 0.08)';
              e.currentTarget.style.borderColor = 'rgba(127, 255, 0, 0.4)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            🚪 Logout
          </button>
        </div>

        {/* Footer Info */}
        <div style={{
          color: '#666',
          fontSize: '0.85rem',
          marginTop: '3rem',
          fontStyle: 'italic'
        }}>
          <p style={{ margin: '0' }}>✨ Stay organized. Stay focused. Achieve more. ✨</p>
        </div>
      </div>
    </div>
  );
};

export default Home;