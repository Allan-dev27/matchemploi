// src/components/PhoneShell.jsx
import React from 'react'

const shell = {
  wrapper: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    minHeight: '100vh', background: 'linear-gradient(135deg,#c7d4f8 0%,#d0f5f1 100%)',
    padding: '24px',
  },
  phone: {
    width: 390, height: 844,
    background: '#F4F6FF',
    borderRadius: 44,
    boxShadow: '0 30px 80px rgba(27,79,216,0.22), 0 0 0 10px #c7d4f8',
    overflow: 'hidden',
    display: 'flex', flexDirection: 'column',
    position: 'relative',
  },
  statusBar: {
    height: 44, background: '#fff',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 24px', fontSize: 12, fontWeight: 700, color: '#1a1a2e',
    flexShrink: 0,
  },
  hint: {
    marginTop: 16, fontSize: 13, color: '#6B7280', fontWeight: 600,
    textAlign: 'center', letterSpacing: 0.2,
  }
}

export default function PhoneShell({ children }) {
  const now = new Date()
  const time = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

  return (
    <div style={shell.wrapper}>
      <div>
        <div style={shell.phone}>
          <div style={shell.statusBar}>
            <span>{time}</span>
            <div style={{ display:'flex', gap:6, alignItems:'center' }}>
              <span>●●●</span><span>WiFi</span><span>🔋</span>
            </div>
          </div>
          <div style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
            {children}
          </div>
        </div>
        <p style={shell.hint}>📱 Match'Emploi — Application Web</p>
      </div>
    </div>
  )
}
