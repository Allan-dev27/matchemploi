// src/pages/RechercheOffres.jsx
import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

const FILTERS = ['✨ Tous','🏠 Remote','💼 CDI','🕐 CDD','🚀 Startup','🏦 Grand groupe']
const OFFRES = [
  {id:1,icon:'🌐',title:'Développeur Full-Stack React',company:'Réussites Web Agency',match:96,type:'CDI',loc:'Paris 9e',salary:'48–55k€',remote:'Hybrid',date:'2h',featured:true},
  {id:2,icon:'🚚',title:'Dev Backend Python / Django',company:'Tachison Logistiques',match:87,type:'CDI',loc:'Lyon',salary:'42–48k€',remote:'Remote',date:'hier'},
  {id:3,icon:'💡',title:'Lead Developer Front-End',company:'InnovateTech SAS',match:79,type:'CDI',loc:'Bordeaux',salary:'50–60k€',date:'3 jours'},
  {id:4,icon:'🏦',title:'Développeur JavaScript Senior',company:'BNP Paribas Digital',match:73,type:'CDI',loc:'La Défense',salary:'55–65k€',date:'5 jours'},
  {id:5,icon:'🎮',title:'Développeur React Native',company:'GameStudio Paris',match:68,type:'CDD',loc:'Paris 11e',salary:'40–45k€',remote:'Hybrid',date:'1 semaine'},
]

function MatchBar({ score, featured }) {
  const ref = useRef(null)
  useEffect(() => {
    if (ref.current) { ref.current.style.width='0%'; setTimeout(()=>{ if(ref.current) ref.current.style.width=`${score}%` },100) }
  }, [])
  return (
    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
      <span style={{fontSize:11,fontWeight:700,color:featured?'rgba(255,255,255,0.7)':'#6B7280'}}>Match</span>
      <div style={{flex:1,height:6,background:featured?'rgba(255,255,255,0.2)':'#F4F6FF',borderRadius:10,overflow:'hidden'}}>
        <div ref={ref} style={{height:'100%',background:'#22C55E',borderRadius:10,transition:'width 0.9s ease'}} />
      </div>
      <span style={{fontSize:13,fontWeight:900,color:featured?'#86efac':'#16A34A',minWidth:60}}>
        {score}% {score>=90?'🔥':score>=80?'✅':score>=70?'👍':'👌'}
      </span>
    </div>
  )
}

export default function RechercheOffres() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState(0)
  const [liked, setLiked] = useState({1:true,4:true})

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      {/* Header */}
      <div style={{background:'#fff',padding:'12px 20px 16px',flexShrink:0,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
          <div><div style={{fontSize:13,color:'#6B7280',fontWeight:600}}>Bonjour Sarah 👋</div>
            <div style={{fontSize:20,fontWeight:900,color:'#1a1a2e'}}>Trouvez votre <span style={{color:'#1B4FD8'}}>job idéal</span></div>
          </div>
          <button onClick={()=>navigate('/profil-candidat')} style={{width:40,height:40,borderRadius:14,background:'#fde68a',border:'none',cursor:'pointer',fontSize:20}}>👩</button>
        </div>
        <div style={{display:'flex',gap:10}}>
          <div style={{flex:1,height:46,background:'#F4F6FF',borderRadius:14,display:'flex',alignItems:'center',gap:10,padding:'0 14px',border:'2px solid #E5E9FF'}}>
            <span style={{fontSize:18}}>🔍</span>
            <input defaultValue="Développeur Web" style={{flex:1,border:'none',background:'transparent',fontSize:14,fontWeight:600,color:'#1a1a2e',outline:'none'}} placeholder="Poste, entreprise..." />
          </div>
          <button style={{width:46,height:46,background:'#1B4FD8',borderRadius:14,border:'none',cursor:'pointer',fontSize:20,boxShadow:'0 4px 12px rgba(27,79,216,0.3)'}}>⚙️</button>
        </div>
      </div>

      {/* Chips */}
      <div style={{display:'flex',gap:8,padding:'12px 16px 4px',overflowX:'auto',flexShrink:0}}>
        {FILTERS.map((f,i)=>(
          <button key={i} onClick={()=>setFilter(i)} style={{padding:'7px 14px',borderRadius:12,border:i===filter?'none':'2px solid #E5E9FF',background:i===filter?'#1B4FD8':'#fff',color:i===filter?'#fff':'#6B7280',fontSize:12,fontWeight:700,cursor:'pointer',whiteSpace:'nowrap',flexShrink:0}}>{f}</button>
        ))}
      </div>

      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 16px 8px',flexShrink:0}}>
        <span style={{fontSize:14,fontWeight:800,color:'#1a1a2e'}}><span style={{color:'#1B4FD8'}}>47</span> offres trouvées</span>
        <button style={{background:'#fff',border:'1.5px solid #E5E9FF',borderRadius:10,padding:'5px 10px',fontSize:12,fontWeight:700,color:'#6B7280',cursor:'pointer'}}>⬇️ Pertinence</button>
      </div>

      <div style={{flex:1,overflowY:'auto',padding:'4px 16px 16px',display:'flex',flexDirection:'column',gap:12}}>
        {OFFRES.map(o => (
          <div key={o.id} onClick={()=>navigate('/match-trouve')} style={{borderRadius:20,padding:16,cursor:'pointer',transition:'transform 0.2s',background:o.featured?'linear-gradient(135deg,#1B4FD8,#3B82F6)':'#fff',boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}
            onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            <div style={{display:'flex',alignItems:'flex-start',gap:12,marginBottom:12}}>
              <div style={{width:48,height:48,borderRadius:14,background:o.featured?'rgba(255,255,255,0.2)':'#F4F6FF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24}}>{o.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:15,fontWeight:700,color:o.featured?'#fff':'#1a1a2e',lineHeight:1.3}}>{o.title}</div>
                <div style={{fontSize:12,color:o.featured?'rgba(255,255,255,0.8)':'#3B82F6',fontWeight:700,marginTop:3}}>{o.company}</div>
              </div>
              <button onClick={e=>{e.stopPropagation();setLiked(p=>({...p,[o.id]:!p[o.id]}))}} style={{width:36,height:36,borderRadius:12,border:'none',cursor:'pointer',background:liked[o.id]?'#FFF1F2':(o.featured?'rgba(255,255,255,0.2)':'#F4F6FF'),fontSize:18}}>
                {liked[o.id]?'❤️':'🤍'}
              </button>
            </div>
            <MatchBar score={o.match} featured={o.featured} />
            <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:10}}>
              {[['💼 '+o.type,o.featured?null:'#EEF2FF',o.featured?'#fff':'#1B4FD8'],
                ['📍 '+o.loc,o.featured?null:'#F0FDF4',o.featured?'#fff':'#16A34A'],
                ['💰 '+o.salary,o.featured?null:'#FFFBEB',o.featured?'#fff':'#92400e'],
                ...(o.remote?[['🏠 '+o.remote,o.featured?null:'#F5F3FF',o.featured?'#fff':'#6D28D9']]:[])
              ].map(([t,bg,c],i)=>(
                <div key={i} style={{padding:'4px 10px',borderRadius:8,background:bg||'rgba(255,255,255,0.2)'}}>
                  <span style={{fontSize:11,fontWeight:700,color:c}}>{t}</span>
                </div>
              ))}
            </div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <span style={{fontSize:11,color:o.featured?'rgba(255,255,255,0.6)':'#6B7280',fontWeight:600}}>⏱️ Il y a {o.date}</span>
              <div style={{padding:'7px 16px',borderRadius:10,background:o.featured?'#fff':'#1B4FD8',boxShadow:'0 3px 10px rgba(27,79,216,0.3)'}}>
                <span style={{fontSize:12,fontWeight:800,color:o.featured?'#1B4FD8':'#fff'}}>Postuler →</span>
              </div>
            </div>
          </div>
        ))}
        <div style={{height:16}} />
      </div>

      <BottomNav active="Offres" mode="candidat" />
    </div>
  )
}
