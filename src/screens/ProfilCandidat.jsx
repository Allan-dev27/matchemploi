// src/screens/ProfilCandidat.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const SKILLS = [
  {s:'⚛️ React',bg:'#EEF2FF',c:'#1B4FD8'},{s:'🟨 JavaScript',bg:'#EEF2FF',c:'#1B4FD8'},
  {s:'🐍 Python',bg:'#F0FDF4',c:'#16A34A'},{s:'🔥 Node.js',bg:'#FFFBEB',c:'#92400e'},
  {s:'🗄️ PostgreSQL',bg:'#F5F3FF',c:'#6D28D9'},{s:'🐙 Git',bg:'#F0FDF4',c:'#16A34A'},
  {s:'🎨 Figma',bg:'#EEF2FF',c:'#1B4FD8'},{s:'☁️ AWS',bg:'#FFFBEB',c:'#92400e'},
];

export default function ProfilCandidat() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('Infos');
  const [prefs, setPrefs] = useState({remote:true,partiel:false,salaire:true,geo:true});

  return (
    <div style={{display:'flex',flexDirection:'column',flex:1,background:'#F4F6FF',overflow:'hidden'}}>
      {/* Header */}
      <div style={{background:'linear-gradient(135deg,#1B4FD8,#3B82F6)',padding:'0 20px 24px',flexShrink:0}}>
        <div style={{height:44,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <button onClick={()=>navigate(-1)} style={{width:36,height:36,borderRadius:12,background:'rgba(255,255,255,0.18)',border:'none',color:'#fff',fontSize:18,fontWeight:700,cursor:'pointer'}}>←</button>
          <span style={{fontSize:18,fontWeight:700,color:'#fff',fontFamily:'Poppins,sans-serif'}}>Mon Profil</span>
          <button style={{width:36,height:36,borderRadius:12,background:'rgba(255,255,255,0.18)',border:'none',fontSize:18,cursor:'pointer'}}>🔔</button>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:14}}>
          <div style={{position:'relative'}}>
            <div style={{width:72,height:72,borderRadius:22,background:'rgba(255,200,80,0.9)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32,border:'3px solid rgba(255,255,255,0.5)'}}>👩</div>
            <div style={{position:'absolute',bottom:-4,right:-4,width:22,height:22,background:'#22C55E',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,border:'2px solid #1B4FD8'}}>✏️</div>
          </div>
          <div>
            <div style={{fontSize:20,fontWeight:700,color:'#fff',fontFamily:'Poppins,sans-serif'}}>Sarah Dupont</div>
            <div style={{fontSize:13,color:'rgba(255,255,255,0.8)',fontWeight:600,marginTop:3}}>💼 Développeuse Web Full-Stack</div>
            <div style={{fontSize:12,color:'rgba(255,255,255,0.6)',fontWeight:600,marginTop:4}}>📍 Paris, Île-de-France</div>
          </div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:12,background:'rgba(255,255,255,0.15)',borderRadius:20,padding:10}}>
          <span style={{fontSize:12,color:'rgba(255,255,255,0.85)',fontWeight:700}}>Profil complété</span>
          <div style={{flex:1,height:6,background:'rgba(255,255,255,0.2)',borderRadius:10,overflow:'hidden'}}>
            <div style={{height:'100%',width:'78%',background:'#22C55E',borderRadius:10,transition:'width 1.2s ease'}} />
          </div>
          <span style={{fontSize:13,fontWeight:900,color:'#22C55E'}}>78%</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:'flex',background:'#fff',padding:6,margin:'0 16px',borderRadius:16,marginTop:-12,zIndex:2,boxShadow:'0 4px 16px rgba(27,79,216,0.1)',flexShrink:0}}>
        {['Infos','CV','Préférences'].map(t => (
          <button key={t} onClick={()=>setTab(t)} style={{flex:1,height:38,borderRadius:12,border:'none',fontFamily:'Nunito,sans-serif',fontSize:13,fontWeight:700,cursor:'pointer',background:tab===t?'#1B4FD8':'transparent',color:tab===t?'#fff':'#6B7280',transition:'all 0.2s'}}>
            {t}
          </button>
        ))}
      </div>

      <div className="scroll-content" style={{marginTop:12}}>
        {/* Infos card */}
        <div className="card">
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <div style={{width:28,height:28,borderRadius:9,background:'#EEF2FF',display:'flex',alignItems:'center',justifyContent:'center'}}>👤</div>
              <span style={{fontSize:15,fontWeight:800,color:'var(--text)'}}>Informations</span>
            </div>
            <span style={{fontSize:12,fontWeight:700,color:'#3B82F6',background:'#EEF2FF',padding:'4px 10px',borderRadius:8,cursor:'pointer'}}>✏️ Modifier</span>
          </div>
          {[['📧','Email','sarah.dupont@email.fr'],['📱','Téléphone','+33 6 12 34 56 78'],['🎓','Formation','Master Informatique — Paris VI'],['⏱️','Disponibilité','Immédiate ✅']].map(([icon,label,value],i,arr) => (
            <div key={i} style={{display:'flex',alignItems:'center',gap:10,paddingTop:8,paddingBottom:8,borderBottom:i<arr.length-1?'1px solid var(--border)':'none'}}>
              <div style={{width:32,height:32,background:'#F4F6FF',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,flexShrink:0}}>{icon}</div>
              <div><div style={{fontSize:11,color:'var(--gray)',fontWeight:700}}>{label}</div><div style={{fontSize:13,color:'var(--text)',fontWeight:700}}>{value}</div></div>
            </div>
          ))}
        </div>

        {/* Compétences */}
        <div className="card">
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <div style={{width:28,height:28,borderRadius:9,background:'#F5F3FF',display:'flex',alignItems:'center',justifyContent:'center'}}>⚡</div>
              <span style={{fontSize:15,fontWeight:800,color:'var(--text)'}}>Compétences</span>
            </div>
            <span style={{fontSize:12,fontWeight:700,color:'#3B82F6',background:'#EEF2FF',padding:'4px 10px',borderRadius:8,cursor:'pointer'}}>+ Ajouter</span>
          </div>
          <div style={{display:'flex',gap:3,marginBottom:12}}>{[1,2,3,4].map(i=><span key={i} style={{fontSize:18,color:'#F59E0B'}}>★</span>)}<span style={{fontSize:18,color:'#e5e7eb'}}>★</span></div>
          <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
            {SKILLS.map((sk,i)=>(
              <span key={i} style={{padding:'6px 12px',borderRadius:10,background:sk.bg,color:sk.c,fontSize:12,fontWeight:700}}>{sk.s}</span>
            ))}
          </div>
        </div>

        {/* Expériences */}
        <div className="card">
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <div style={{width:28,height:28,borderRadius:9,background:'#FFFBEB',display:'flex',alignItems:'center',justifyContent:'center'}}>💼</div>
              <span style={{fontSize:15,fontWeight:800,color:'var(--text)'}}>Expériences</span>
            </div>
          </div>
          {[
            {icon:'🏢',title:'Développeuse Full-Stack',co:'Réussites Web Agency',date:'Jan 2022 – Aujourd\'hui',badge:'En poste'},
            {icon:'🚚',title:'Dev Backend Python',co:'Tachison Logistiques',date:'Mar 2020 – Dec 2021'},
            {icon:'🎓',title:'Stage Développement Web',co:'StartupTech Paris',date:'Juin 2019 – Sept 2019'},
          ].map((exp,i,arr) => (
            <div key={i} style={{display:'flex',gap:12,paddingTop:10,paddingBottom:10,borderBottom:i<arr.length-1?'1px solid var(--border)':'none',alignItems:'flex-start'}}>
              <div style={{width:40,height:40,borderRadius:12,background:'#F4F6FF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,flexShrink:0}}>{exp.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:800,color:'var(--text)'}}>{exp.title}</div>
                <div style={{fontSize:12,color:'#3B82F6',fontWeight:700}}>{exp.co}</div>
                <div style={{fontSize:11,color:'var(--gray)',fontWeight:600,marginTop:2}}>{exp.date}</div>
              </div>
              {exp.badge && <span style={{background:'#F0FDF4',color:'#16A34A',fontSize:10,fontWeight:800,padding:'3px 8px',borderRadius:6,flexShrink:0}}>{exp.badge}</span>}
            </div>
          ))}
        </div>

        {/* Préférences */}
        <div className="card">
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:14}}>
            <div style={{width:28,height:28,borderRadius:9,background:'#F0FDF4',display:'flex',alignItems:'center',justifyContent:'center'}}>🎯</div>
            <span style={{fontSize:15,fontWeight:800,color:'var(--text)'}}>Préférences emploi</span>
          </div>
          {[
            {key:'remote', icon:'🏠',label:'Télétravail',sub:'Accepte le full remote'},
            {key:'partiel',icon:'⏰',label:'Temps partiel',sub:'Min. 4 jours / semaine'},
            {key:'salaire',icon:'💰',label:'Salaire minimum',sub:'45 000 € / an'},
            {key:'geo',    icon:'📍',label:'Zone géographique',sub:'Paris + 30 km'},
          ].map((p,i,arr) => (
            <div key={p.key} style={{display:'flex',alignItems:'center',justifyContent:'space-between',paddingTop:8,paddingBottom:8,borderBottom:i<arr.length-1?'1px solid var(--border)':'none'}}>
              <div style={{display:'flex',alignItems:'center',gap:10}}>
                <div style={{width:32,height:32,background:'#F4F6FF',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16}}>{p.icon}</div>
                <div><div style={{fontSize:13,fontWeight:700,color:'var(--text)'}}>{p.label}</div><div style={{fontSize:11,color:'var(--gray)',fontWeight:600}}>{p.sub}</div></div>
              </div>
              <button className={`toggle ${prefs[p.key]?'on':'off'}`} onClick={()=>setPrefs(prev=>({...prev,[p.key]:!prev[p.key]}))} />
            </div>
          ))}
        </div>

        <button className="btn btn-blue" onClick={()=>navigate('/offres')}>🔍 Rechercher des offres →</button>
        <div style={{height:8}} />
      </div>

      <BottomNav active="Profil" mode="candidat" />
    </div>
  );
}
