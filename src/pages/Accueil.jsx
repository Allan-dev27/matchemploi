// src/pages/Accueil.jsx
import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const BUILDINGS = [
  { h:90,  w:38, color:'#bdd4ff' },
  { h:130, w:50, color:'#93c5fd' },
  { h:70,  w:44, color:'#bdd4ff' },
  { h:140, w:56, color:'#86efac' },
  { h:100, w:40, color:'#bdd4ff' },
  { h:60,  w:36, color:'#fde68a' },
]

export default function Accueil() {
  const navigate = useNavigate()
  const b1 = useRef(null), b2 = useRef(null)

  useEffect(() => {
    let t = 0
    const id = setInterval(() => {
      t += 0.05
      if (b1.current) b1.current.style.transform = `translateY(${Math.sin(t) * 8}px)`
      if (b2.current) b2.current.style.transform = `translateY(${Math.sin(t + 1) * 8}px)`
    }, 30)
    return () => clearInterval(id)
  }, [])

  const go = () => navigate('/choix-role')

  return (
    <div className="page-enter" style={{ flex:1, overflowY:'auto', background:'#fff', position:'relative' }}>

      {/* Fond dégradé */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:420, background:'linear-gradient(160deg,#deeaff,#eaf6ff,#d4f5e4)', zIndex:0 }} />

      <div style={{ position:'relative', zIndex:1, display:'flex', flexDirection:'column', alignItems:'center', padding:'24px 28px 32px' }}>

        {/* Logo */}
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', marginBottom:16 }}>
          <div style={{ width:88, height:88, background:'#fff', borderRadius:28, display:'flex', alignItems:'center', justifyContent:'center', fontSize:42, boxShadow:'0 8px 28px rgba(27,79,216,0.18)', marginBottom:12 }}>🤝</div>
          <div style={{ fontSize:30, fontWeight:900, letterSpacing:-0.5 }}>
            <span style={{ color:'#1B4FD8' }}>MATCH'</span>
            <span style={{ color:'#16A34A' }}>EMPLOI</span>
          </div>
          <div style={{ fontSize:13, color:'#6B7280', fontWeight:600, marginTop:4 }}>Trouvez votre match parfait</div>
        </div>

        {/* Illustration */}
        <div style={{ width:'100%', height:160, position:'relative', marginBottom:16 }}>
          <div ref={b1} style={{ position:'absolute', top:0, right:0, background:'#fff', borderRadius:16, padding:'6px 12px', display:'flex', alignItems:'center', gap:5, boxShadow:'0 4px 16px rgba(0,0,0,0.12)', fontSize:12, fontWeight:700, whiteSpace:'nowrap', transition:'transform 0.03s' }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background:'#22C55E' }} />✅ Match trouvé !
          </div>
          <div ref={b2} style={{ position:'absolute', top:20, left:-10, background:'#fff', borderRadius:16, padding:'6px 12px', display:'flex', alignItems:'center', gap:5, boxShadow:'0 4px 16px rgba(0,0,0,0.12)', fontSize:12, fontWeight:700, whiteSpace:'nowrap', transition:'transform 0.03s' }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background:'#3B82F6' }} />🎯 1 240 offres
          </div>
          <div style={{ position:'absolute', bottom:12, left:0, right:0, display:'flex', alignItems:'flex-end', justifyContent:'center', gap:6 }}>
            {BUILDINGS.map((b,i) => (
              <div key={i} style={{ width:b.w, height:b.h, borderRadius:6, background:b.color, opacity:0.9 }} />
            ))}
          </div>
        </div>

        {/* Tagline */}
        <div style={{ textAlign:'center', marginBottom:20 }}>
          <h2 style={{ fontSize:22, fontWeight:900, color:'#1a1a2e', lineHeight:1.3 }}>
            L'emploi qui vous <span style={{ color:'#1B4FD8' }}>correspond</span>
          </h2>
          <p style={{ fontSize:14, color:'#6B7280', fontWeight:600, marginTop:8, lineHeight:1.5 }}>
            Candidats et employeurs connectés<br/>grâce à l'algorithme de matching
          </p>
        </div>

        {/* Stats */}
        <div style={{ display:'flex', gap:10, width:'100%', marginBottom:20 }}>
          {[{n:'12K+',l:'Candidats',c:'#1B4FD8'},{n:'3K+',l:'Entreprises',c:'#16A34A'},{n:'95%',l:'Satisfaction',c:'#F59E0B'}].map((s,i) => (
            <div key={i} style={{ flex:1, background:'#F4F6FF', borderRadius:14, padding:10, textAlign:'center' }}>
              <div style={{ fontSize:18, fontWeight:900, color:s.c, lineHeight:1 }}>{s.n}</div>
              <div style={{ fontSize:10, color:'#6B7280', fontWeight:700, marginTop:3 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Boutons */}
        <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:14, marginBottom:16 }}>
          <button onClick={go} style={{ width:'100%', height:56, borderRadius:18, border:'none', cursor:'pointer', background:'linear-gradient(135deg,#1B4FD8,#3B82F6)', color:'#fff', fontSize:16, fontWeight:800, display:'flex', alignItems:'center', justifyContent:'center', gap:10, boxShadow:'0 6px 20px rgba(27,79,216,0.38)', transition:'transform 0.15s' }}
            onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            <span style={{ fontSize:20, background:'rgba(255,255,255,0.2)', padding:'4px 6px', borderRadius:8 }}>🔑</span>
            Se Connecter
          </button>
          <button onClick={go} style={{ width:'100%', height:56, borderRadius:18, border:'none', cursor:'pointer', background:'linear-gradient(135deg,#16A34A,#22C55E)', color:'#fff', fontSize:16, fontWeight:800, display:'flex', alignItems:'center', justifyContent:'center', gap:10, boxShadow:'0 6px 20px rgba(34,197,94,0.35)', transition:'transform 0.15s' }}
            onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            <span style={{ fontSize:20, background:'rgba(255,255,255,0.2)', padding:'4px 6px', borderRadius:8 }}>✨</span>
            Créer un Compte Gratuit
          </button>
        </div>

        {/* Divider */}
        <div style={{ display:'flex', alignItems:'center', gap:12, width:'100%', marginBottom:12 }}>
          <div style={{ flex:1, height:1, background:'#e5e7eb' }} />
          <span style={{ fontSize:13, color:'#6B7280', fontWeight:600 }}>ou continuer avec</span>
          <div style={{ flex:1, height:1, background:'#e5e7eb' }} />
        </div>

        {/* Social */}
        <div style={{ display:'flex', gap:10, width:'100%', marginBottom:20 }}>
          {['🔵 Google','🍎 Apple','🔗 LinkedIn'].map((s,i) => (
            <button key={i} onClick={go} style={{ flex:1, height:48, background:'#fff', borderRadius:14, border:'2px solid #e5e7eb', fontSize:12, fontWeight:700, color:'#1a1a2e', cursor:'pointer', transition:'border-color 0.2s' }}
              onMouseOver={e=>e.currentTarget.style.borderColor='#3B82F6'} onMouseOut={e=>e.currentTarget.style.borderColor='#e5e7eb'}>{s}</button>
          ))}
        </div>

        <p style={{ fontSize:11, color:'#9ca3af', fontWeight:600, textAlign:'center' }}>
          En continuant, vous acceptez nos <span style={{ color:'#1B4FD8', cursor:'pointer' }}>CGU</span> et <span style={{ color:'#1B4FD8', cursor:'pointer' }}>politique de confidentialité</span>
        </p>
      </div>
    </div>
  )
}
