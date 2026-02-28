// src/pages/MesCandidatures.jsx
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { candidaturesDB, offresDB } from '../store/db'
import BottomNav from '../components/BottomNav'

const STATUTS = {
  'envoyée':   { label:'Envoyée',     bg:'#EEF2FF', color:'#1B4FD8',   icon:'📤' },
  'vue':       { label:'Vue',         bg:'#FFFBEB', color:'#92400e',   icon:'👁️' },
  'entretien': { label:'Entretien',   bg:'#F0FDF4', color:'#16A34A',   icon:'🎤' },
  'refusée':   { label:'Refusée',     bg:'#FFF1F2', color:'#e11d48',   icon:'❌' },
  'acceptée':  { label:'Acceptée !',  bg:'#F0FDF4', color:'#16A34A',   icon:'🎉' },
}

export default function MesCandidatures() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [cands, setCands] = useState([])

  useEffect(() => {
    const list = candidaturesDB.getByUser(user.userId)
    setCands(list.sort((a,b)=>new Date(b.datePost)-new Date(a.datePost)))
  }, [])

  const formatDate = (iso) => new Date(iso).toLocaleDateString('fr-FR',{day:'2-digit',month:'short',year:'numeric'})

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',background:'#F4F6FF'}}>
      <div style={{background:'linear-gradient(135deg,#1B4FD8,#3B82F6)',padding:'12px 20px 20px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:4}}>
          <button onClick={()=>navigate(-1)} style={{width:36,height:36,background:'rgba(255,255,255,0.15)',borderRadius:12,border:'none',cursor:'pointer',color:'#fff',fontSize:18,fontWeight:700}}>←</button>
          <div>
            <div style={{fontSize:18,fontWeight:800,color:'#fff'}}>📋 Mes candidatures</div>
            <div style={{fontSize:12,color:'rgba(255,255,255,0.75)',fontWeight:600}}>{cands.length} candidature{cands.length!==1?'s':''}</div>
          </div>
        </div>
        {/* Stats */}
        <div style={{display:'flex',gap:8,marginTop:12}}>
          {Object.entries(STATUTS).map(([k,v])=>{
            const count = cands.filter(c=>c.statut===k).length
            if(!count) return null
            return (
              <div key={k} style={{flex:1,background:'rgba(255,255,255,0.15)',borderRadius:12,padding:'8px 6px',textAlign:'center',border:'1px solid rgba(255,255,255,0.2)'}}>
                <div style={{fontSize:14}}>{v.icon}</div>
                <div style={{fontSize:16,fontWeight:900,color:'#fff'}}>{count}</div>
                <div style={{fontSize:9,color:'rgba(255,255,255,0.7)',fontWeight:700}}>{v.label}</div>
              </div>
            )
          })}
        </div>
      </div>

      <div style={{flex:1,overflowY:'auto',padding:'12px 16px',display:'flex',flexDirection:'column',gap:10}}>
        {cands.length === 0 && (
          <div style={{textAlign:'center',padding:'60px 0',color:'#6B7280'}}>
            <div style={{fontSize:56,marginBottom:16}}>📋</div>
            <div style={{fontSize:17,fontWeight:800,color:'#1a1a2e',marginBottom:8}}>Aucune candidature</div>
            <div style={{fontSize:13,fontWeight:600,marginBottom:20}}>Postulez à des offres pour les retrouver ici</div>
            <button onClick={()=>navigate('/recherche-offres')} style={{padding:'12px 24px',borderRadius:16,border:'none',cursor:'pointer',background:'#1B4FD8',color:'#fff',fontSize:14,fontWeight:700,boxShadow:'0 4px 16px rgba(27,79,216,0.35)'}}>
              🔍 Chercher des offres
            </button>
          </div>
        )}
        {cands.map(c => {
          const statut = STATUTS[c.statut] || STATUTS['envoyée']
          const offre = offresDB.getById(c.offreId)
          return (
            <div key={c.id} style={{background:'#fff',borderRadius:20,padding:16,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}>
              <div style={{display:'flex',alignItems:'flex-start',gap:12,marginBottom:12}}>
                <div style={{width:46,height:46,borderRadius:14,background:'#F4F6FF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,flexShrink:0}}>{offre?.icon||'🏢'}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:14,fontWeight:700,color:'#1a1a2e',lineHeight:1.3}}>{c.offreTitre}</div>
                  <div style={{fontSize:12,color:'#3B82F6',fontWeight:700,marginTop:2}}>{c.entreprise}</div>
                </div>
                <div style={{background:statut.bg,padding:'4px 10px',borderRadius:9,flexShrink:0}}>
                  <span style={{fontSize:11,fontWeight:800,color:statut.color}}>{statut.icon} {statut.label}</span>
                </div>
              </div>

              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <div style={{display:'flex',gap:6,alignItems:'center'}}>
                  <div style={{padding:'3px 9px',borderRadius:8,background:'#F4F6FF'}}>
                    <span style={{fontSize:11,fontWeight:700,color:'#6B7280'}}>Match : </span>
                    <span style={{fontSize:11,fontWeight:900,color:'#16A34A'}}>{c.matchScore}%</span>
                  </div>
                  <div style={{fontSize:11,color:'#9ca3af',fontWeight:600}}>📅 {formatDate(c.datePost)}</div>
                </div>
                <div style={{display:'flex',gap:8}}>
                  {offre && <button onClick={()=>navigate(`/match-trouve/${offre.id}`)}
                    style={{padding:'6px 12px',borderRadius:10,border:'1.5px solid #E5E9FF',background:'#fff',cursor:'pointer',fontSize:12,fontWeight:700,color:'#1B4FD8'}}>
                    Voir l'offre →
                  </button>}
                </div>
              </div>

              {/* Progression */}
              <div style={{display:'flex',gap:0,marginTop:12,borderRadius:10,overflow:'hidden'}}>
                {['envoyée','vue','entretien','acceptée'].map((s,i)=>{
                  const steps = ['envoyée','vue','entretien','acceptée']
                  const currentIdx = steps.indexOf(c.statut)
                  const isActive = i <= currentIdx && c.statut !== 'refusée'
                  return (
                    <div key={s} style={{flex:1,height:4,background:isActive?'#22C55E':'#E5E9FF',marginRight:i<3?2:0}} />
                  )
                })}
              </div>
            </div>
          )
        })}
        <div style={{height:8}} />
      </div>

      <BottomNav active="Candidatures" mode="candidat" />
    </div>
  )
}
