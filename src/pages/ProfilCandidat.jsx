// src/pages/ProfilCandidat.jsx
import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

const SKILLS = [
  {s:'⚛️ React',bg:'#EEF2FF',c:'#1B4FD8'},{s:'🟨 JavaScript',bg:'#EEF2FF',c:'#1B4FD8'},
  {s:'🐍 Python',bg:'#F0FDF4',c:'#16A34A'},{s:'🔥 Node.js',bg:'#FFFBEB',c:'#92400e'},
  {s:'🗄️ PostgreSQL',bg:'#F5F3FF',c:'#6D28D9'},{s:'🐙 Git',bg:'#F0FDF4',c:'#16A34A'},
  {s:'🎨 Figma',bg:'#EEF2FF',c:'#1B4FD8'},{s:'☁️ AWS',bg:'#FFFBEB',c:'#92400e'},
]

export default function ProfilCandidat() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('Infos')
  const [prefs, setPrefs] = useState({remote:true,partiel:false,salaire:true,geo:true})
  const barRef = useRef(null)

  useEffect(() => {
    if (barRef.current) {
      barRef.current.style.width = '0%'
      setTimeout(() => { if (barRef.current) barRef.current.style.width = '78%' }, 100)
    }
  }, [])

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      {/* Header */}
      <div style={{background:'linear-gradient(135deg,#1B4FD8,#3B82F6)',padding:'12px 20px 24px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
          <button onClick={()=>navigate(-1)} style={{width:36,height:36,background:'rgba(255,255,255,0.18)',borderRadius:12,border:'none',cursor:'pointer',color:'#fff',fontSize:18,fontWeight:700}}>←</button>
          <span style={{fontSize:18,fontWeight:700,color:'#fff'}}>Mon Profil</span>
          <button style={{width:36,height:36,background:'rgba(255,255,255,0.18)',borderRadius:12,border:'none',cursor:'pointer',fontSize:18}}>🔔</button>
        </div>
        <div style={{display:'flex',gap:16,marginBottom:14}}>
          <div style={{position:'relative'}}>
            <div style={{width:72,height:72,borderRadius:22,background:'rgba(255,200,80,0.9)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32,border:'3px solid rgba(255,255,255,0.5)'}}>👩</div>
            <div style={{position:'absolute',bottom:-4,right:-4,width:22,height:22,background:'#22C55E',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,border:'2px solid #1B4FD8'}}>✏️</div>
          </div>
          <div>
            <div style={{fontSize:20,fontWeight:700,color:'#fff'}}>Sarah Dupont</div>
            <div style={{fontSize:13,color:'rgba(255,255,255,0.8)',fontWeight:600,marginTop:3}}>💼 Développeuse Web Full-Stack</div>
            <div style={{fontSize:12,color:'rgba(255,255,255,0.6)',fontWeight:600,marginTop:4}}>📍 Paris, Île-de-France</div>
          </div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:12,background:'rgba(255,255,255,0.15)',borderRadius:20,padding:10}}>
          <span style={{fontSize:12,color:'rgba(255,255,255,0.85)',fontWeight:700,whiteSpace:'nowrap'}}>Profil complété</span>
          <div style={{flex:1,height:6,background:'rgba(255,255,255,0.2)',borderRadius:10,overflow:'hidden'}}>
            <div ref={barRef} style={{height:'100%',background:'#22C55E',borderRadius:10,transition:'width 1.2s ease'}} />
          </div>
          <span style={{fontSize:13,fontWeight:900,color:'#22C55E'}}>78%</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:'flex',background:'#fff',padding:6,margin:'0 16px',borderRadius:16,marginTop:-12,position:'relative',zIndex:2,boxShadow:'0 4px 16px rgba(27,79,216,0.1)',flexShrink:0}}>
        {['Infos','CV','Préférences'].map(t => (
          <button key={t} onClick={()=>setTab(t)} style={{flex:1,height:38,borderRadius:12,border:'none',cursor:'pointer',fontSize:13,fontWeight:700,background:tab===t?'#1B4FD8':'transparent',color:tab===t?'#fff':'#6B7280',transition:'all 0.2s'}}>{t}</button>
        ))}
      </div>

      <div style={{flex:1,overflowY:'auto',padding:16,display:'flex',flexDirection:'column',gap:12}}>

        {/* Info card */}
        <Card title="👤 Informations" action="✏️ Modifier">
          {[{i:'📧',l:'Email',v:'sarah.dupont@email.fr'},{i:'📱',l:'Téléphone',v:'+33 6 12 34 56 78'},{i:'🎓',l:'Formation',v:'Master Informatique — Paris VI'},{i:'⏱️',l:'Disponibilité',v:'Immédiate ✅'}].map((r,i,a)=>(
            <div key={i} style={{display:'flex',alignItems:'center',gap:10,padding:'8px 0',borderBottom:i<a.length-1?'1px solid #E5E9FF':'none'}}>
              <div style={{width:32,height:32,background:'#F4F6FF',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16}}>{r.i}</div>
              <div><div style={{fontSize:11,color:'#6B7280',fontWeight:700}}>{r.l}</div><div style={{fontSize:13,color:'#1a1a2e',fontWeight:700}}>{r.v}</div></div>
            </div>
          ))}
        </Card>

        {/* Skills */}
        <Card title="⚡ Compétences" action="+ Ajouter">
          <div style={{display:'flex',gap:3,marginBottom:12}}>
            {[1,2,3,4].map(i=><span key={i} style={{color:'#F59E0B',fontSize:18}}>★</span>)}
            <span style={{color:'#e5e7eb',fontSize:18}}>★</span>
          </div>
          <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
            {SKILLS.map((s,i)=>(
              <div key={i} style={{padding:'6px 12px',borderRadius:10,background:s.bg}}>
                <span style={{fontSize:12,fontWeight:700,color:s.c}}>{s.s}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Expériences */}
        <Card title="💼 Expériences" action="+ Ajouter">
          {[{i:'🏢',t:"Développeuse Full-Stack",c:"Réussites Web Agency",d:"Jan 2022 – Aujourd'hui · 2 ans",b:'En poste'},
            {i:'🚚',t:"Dev Backend Python",c:"Tachison Logistiques",d:"Mar 2020 – Dec 2021 · 1 an 9 mois"},
            {i:'🎓',t:"Stage Développement Web",c:"StartupTech Paris",d:"Juin 2019 – Sept 2019 · 4 mois"}
          ].map((e,i,a)=>(
            <div key={i} style={{display:'flex',gap:12,padding:'10px 0',borderBottom:i<a.length-1?'1px solid #E5E9FF':'none',alignItems:'flex-start'}}>
              <div style={{width:40,height:40,borderRadius:12,background:'#F4F6FF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20}}>{e.i}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:800,color:'#1a1a2e'}}>{e.t}</div>
                <div style={{fontSize:12,color:'#3B82F6',fontWeight:700}}>{e.c}</div>
                <div style={{fontSize:11,color:'#6B7280',fontWeight:600,marginTop:2}}>{e.d}</div>
              </div>
              {e.b && <div style={{background:'#F0FDF4',padding:'3px 8px',borderRadius:6,fontSize:10,fontWeight:800,color:'#16A34A'}}>{e.b}</div>}
            </div>
          ))}
        </Card>

        {/* Préférences */}
        <Card title="🎯 Préférences emploi">
          {[{k:'remote',i:'🏠',l:'Télétravail',s:'Accepte le full remote'},
            {k:'partiel',i:'⏰',l:'Temps partiel',s:'Min. 4 jours / semaine'},
            {k:'salaire',i:'💰',l:'Salaire minimum',s:'45 000 € / an'},
            {k:'geo',i:'📍',l:'Zone géographique',s:'Paris + 30 km'}
          ].map((p,i,a)=>(
            <div key={p.k} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'8px 0',borderBottom:i<a.length-1?'1px solid #E5E9FF':'none'}}>
              <div style={{display:'flex',alignItems:'center',gap:10}}>
                <div style={{width:32,height:32,background:'#F4F6FF',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16}}>{p.i}</div>
                <div><div style={{fontSize:13,fontWeight:700,color:'#1a1a2e'}}>{p.l}</div><div style={{fontSize:11,color:'#6B7280',fontWeight:600}}>{p.s}</div></div>
              </div>
              <div onClick={()=>setPrefs(prev=>({...prev,[p.k]:!prev[p.k]}))}
                style={{width:44,height:26,borderRadius:13,background:prefs[p.k]?'#22C55E':'#d1d5db',position:'relative',cursor:'pointer',transition:'background 0.2s',flexShrink:0}}>
                <div style={{position:'absolute',top:3,left:prefs[p.k]?21:3,width:20,height:20,background:'#fff',borderRadius:'50%',boxShadow:'0 2px 4px rgba(0,0,0,0.15)',transition:'left 0.2s'}} />
              </div>
            </div>
          ))}
        </Card>

        {/* CTA */}
        <button onClick={()=>navigate('/recherche-offres')} style={{width:'100%',height:54,borderRadius:18,border:'none',cursor:'pointer',background:'linear-gradient(135deg,#1B4FD8,#3B82F6)',color:'#fff',fontSize:16,fontWeight:800,boxShadow:'0 6px 20px rgba(27,79,216,0.35)',transition:'transform 0.15s'}}
          onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
          🔍 Rechercher des offres →
        </button>
        <div style={{height:8}} />
      </div>

      <BottomNav active="Profil" mode="candidat" />
    </div>
  )
}

function Card({ title, action, children }) {
  return (
    <div style={{background:'#fff',borderRadius:20,padding:16,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
        <span style={{fontSize:15,fontWeight:800,color:'#1a1a2e'}}>{title}</span>
        {action && <span style={{fontSize:12,fontWeight:700,color:'#3B82F6',background:'#EEF2FF',padding:'4px 10px',borderRadius:8,cursor:'pointer'}}>{action}</span>}
      </div>
      {children}
    </div>
  )
}
