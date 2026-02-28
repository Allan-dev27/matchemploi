// src/screens/RechercheOffres.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const OFFRES = [
  {id:1,icon:'🌐',title:'Développeur Full-Stack React',company:'Réussites Web Agency',match:96,type:'CDI',loc:'Paris 9e',salary:'48–55k€',remote:'Hybrid',date:'2h',featured:true},
  {id:2,icon:'🚚',title:'Dev Backend Python / Django',company:'Tachison Logistiques',match:87,type:'CDI',loc:'Lyon',salary:'42–48k€',remote:'Remote',date:'hier'},
  {id:3,icon:'💡',title:'Lead Developer Front-End',company:'InnovateTech SAS',match:79,type:'CDI',loc:'Bordeaux',salary:'50–60k€',date:'3 jours'},
  {id:4,icon:'🏦',title:'Développeur JavaScript Senior',company:'BNP Paribas Digital',match:73,type:'CDI',loc:'La Défense',salary:'55–65k€',date:'5 jours'},
  {id:5,icon:'🎮',title:'Développeur React Native',company:'GameStudio Paris',match:68,type:'CDD',loc:'Paris 11e',salary:'40–45k€',remote:'Hybrid',date:'1 semaine'},
];
const FILTERS = ['✨ Tous','🏠 Remote','💼 CDI','🕐 CDD','🚀 Startup'];

function MatchBar({score,featured}) {
  const [w,setW]=useState(0);
  useEffect(()=>{setTimeout(()=>setW(score),100)},[score]);
  return (
    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
      <span style={{fontSize:11,fontWeight:700,color:featured?'rgba(255,255,255,0.7)':'var(--gray)'}}>Match</span>
      <div className={`match-bar-bg${featured?' featured':''}`} style={{flex:1}}>
        <div className="match-bar-fill" style={{width:`${w}%`}} />
      </div>
      <span style={{fontSize:13,fontWeight:900,color:featured?'#86efac':'#16A34A',minWidth:60}}>
        {score}% {score>=90?'🔥':score>=80?'✅':score>=70?'👍':'👌'}
      </span>
    </div>
  );
}

export default function RechercheOffres() {
  const navigate = useNavigate();
  const [filter,setFilter]=useState(0);
  const [liked,setLiked]=useState({1:true,4:true});

  return (
    <div style={{display:'flex',flexDirection:'column',flex:1,background:'#F4F6FF',overflow:'hidden'}}>
      <div style={{background:'#fff',padding:'8px 20px 16px',flexShrink:0,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
          <div>
            <div style={{fontSize:13,color:'var(--gray)',fontWeight:600}}>Bonjour Sarah 👋</div>
            <div style={{fontSize:20,fontWeight:900,color:'var(--text)'}}>Trouvez votre <span style={{color:'var(--blue)'}}>job idéal</span></div>
          </div>
          <div onClick={()=>navigate('/profil')} style={{width:40,height:40,borderRadius:14,background:'#fde68a',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,cursor:'pointer'}}>👩</div>
        </div>
        <div style={{display:'flex',gap:10}}>
          <div style={{flex:1,height:46,background:'#F4F6FF',borderRadius:14,display:'flex',alignItems:'center',gap:10,paddingInline:14,border:'2px solid var(--border)'}}>
            <span style={{fontSize:18}}>🔍</span>
            <input defaultValue="Développeur Web" style={{flex:1,border:'none',background:'transparent',fontFamily:'Nunito,sans-serif',fontSize:14,fontWeight:600,color:'var(--text)',outline:'none'}} placeholder="Poste, entreprise..." />
          </div>
          <div style={{width:46,height:46,background:'var(--blue)',borderRadius:14,display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,cursor:'pointer',boxShadow:'0 4px 12px rgba(27,79,216,0.3)'}}>⚙️</div>
        </div>
      </div>

      <div style={{display:'flex',gap:8,padding:'12px 16px 4px',overflowX:'auto',flexShrink:0}}>
        {FILTERS.map((f,i)=>(
          <button key={i} className={`chip ${filter===i?'chip-active-blue':'chip-inactive'}`} onClick={()=>setFilter(i)}>{f}</button>
        ))}
      </div>

      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 16px 8px',flexShrink:0}}>
        <span style={{fontSize:14,fontWeight:800,color:'var(--text)'}}><span style={{color:'var(--blue)'}}>47</span> offres trouvées</span>
        <span style={{fontSize:12,fontWeight:700,color:'var(--gray)',background:'#fff',padding:'5px 10px',borderRadius:10,border:'1.5px solid var(--border)',cursor:'pointer'}}>⬇️ Pertinence</span>
      </div>

      <div className="scroll-content">
        {OFFRES.map(o=>(
          <div key={o.id} onClick={()=>navigate('/match')} style={{borderRadius:20,padding:16,cursor:'pointer',background:o.featured?'linear-gradient(135deg,#1B4FD8,#3B82F6)':'#fff',boxShadow:'0 2px 12px rgba(27,79,216,0.07)',transition:'transform 0.2s'}}
            onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'}
            onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            <div style={{display:'flex',alignItems:'flex-start',gap:12,marginBottom:12}}>
              <div style={{width:48,height:48,borderRadius:14,background:o.featured?'rgba(255,255,255,0.2)':'#F4F6FF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24}}>{o.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:15,fontWeight:700,color:o.featured?'#fff':'var(--text)',lineHeight:1.3}}>{o.title}</div>
                <div style={{fontSize:12,color:o.featured?'rgba(255,255,255,0.8)':'#3B82F6',fontWeight:700,marginTop:3}}>{o.company}</div>
              </div>
              <button onClick={e=>{e.stopPropagation();setLiked(p=>({...p,[o.id]:!p[o.id]}))}} style={{width:36,height:36,borderRadius:12,background:liked[o.id]?'#FFF1F2':(o.featured?'rgba(255,255,255,0.2)':'#F4F6FF'),border:'none',cursor:'pointer',fontSize:16}}>
                {liked[o.id]?'❤️':'🤍'}
              </button>
            </div>
            <MatchBar score={o.match} featured={o.featured} />
            <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:10}}>
              {[['💼 '+o.type,'#EEF2FF','var(--blue)'],['📍 '+o.loc,'#F0FDF4','var(--green-dark)'],['💰 '+o.salary,'#FFFBEB','#92400e'],o.remote&&['🏠 '+o.remote,'#F5F3FF','#6D28D9']].filter(Boolean).map(([t,bg,c],i)=>(
                <span key={i} style={{padding:'4px 10px',borderRadius:8,background:o.featured?'rgba(255,255,255,0.2)':bg,color:o.featured?'#fff':c,fontSize:11,fontWeight:700}}>{t}</span>
              ))}
            </div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <span style={{fontSize:11,color:o.featured?'rgba(255,255,255,0.6)':'var(--gray)',fontWeight:600}}>⏱️ Il y a {o.date}</span>
              <span style={{padding:'7px 16px',borderRadius:10,background:o.featured?'#fff':'var(--blue)',color:o.featured?'var(--blue)':'#fff',fontSize:12,fontWeight:800,cursor:'pointer'}}>Postuler →</span>
            </div>
          </div>
        ))}
        <div style={{height:8}} />
      </div>
      <BottomNav active="Offres" mode="candidat" />
    </div>
  );
}
