// src/pages/RechercheCandidats.jsx
import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { profilesDB, messagesDB, candidaturesDB, offresDB } from '../store/db'
import BottomNav from '../components/BottomNav'

function MatchBar({ score }) {
  const ref = useRef(null)
  useEffect(()=>{ setTimeout(()=>{ if(ref.current) ref.current.style.width=`${score}%` },120) },[score])
  return (
    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
      <span style={{fontSize:11,fontWeight:700,color:'rgba(255,255,255,0.7)'}}>Match</span>
      <div style={{flex:1,height:6,background:'rgba(255,255,255,0.2)',borderRadius:10,overflow:'hidden'}}>
        <div ref={ref} style={{height:'100%',background:'#22C55E',borderRadius:10,width:'0%',transition:'width 0.9s ease'}} />
      </div>
      <span style={{fontSize:13,fontWeight:900,color:'#86efac',minWidth:50}}>{score}% {score>=90?'🔥':score>=80?'✅':'👍'}</span>
    </div>
  )
}

export default function RechercheCandidats() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [candidats, setCandidats] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Tous')
  const [toast, setToast] = useState('')
  const [unread, setUnread] = useState(0)

  // Compter les candidatures sur nos offres
  const mesOffres = offresDB.getByEmployeur(user.userId)
  const totalCandidatures = mesOffres.reduce((acc, o) => acc + candidaturesDB.getByOffre(o.id).length, 0)

  useEffect(() => {
    setCandidats(profilesDB.getAllCandidats())
    setUnread(messagesDB.countUnread(user.userId))
  }, [])

  const showToast = msg => { setToast(msg); setTimeout(()=>setToast(''),3000) }

  const contacter = (c, e) => {
    e.stopPropagation()
    const convId = messagesDB.getConvId(user.userId, c.userId)
    const existing = messagesDB.getMessages(convId)
    if (existing.length === 0) {
      messagesDB.send(user.userId, user.nom, c.userId, c.nom,
        `Bonjour ${c.nom.split(' ')[0]}, votre profil nous intéresse beaucoup. Seriez-vous disponible pour un échange ?`)
    }
    navigate(`/messagerie/${convId}`)
  }

  const FILTERS = ['Tous','Disponible','Remote','Senior']
  const calcScore = (c) => {
    const mesSkills = mesOffres.flatMap(o => o.skills)
    return Math.min(99, 60 + Math.round((c.skills?.filter(s => mesSkills.some(ms => ms.toLowerCase().includes(s.toLowerCase()))).length || 0) * 8))
  }

  const filtered = candidats.filter(c => {
    const q = search.toLowerCase()
    const matchSearch = !search || c.nom.toLowerCase().includes(q) || c.role?.toLowerCase().includes(q) || c.skills?.some(s=>s.toLowerCase().includes(q))
    const matchFilter = filter==='Tous' || (filter==='Disponible'&&c.dispo==='now') || (filter==='Remote'&&c.skills?.length>0) || (filter==='Senior'&&parseInt(c.exp)>=5)
    return matchSearch && matchFilter
  }).map(c => ({ ...c, score: calcScore(c) })).sort((a,b) => b.score - a.score)

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',background:'#F0FDFA'}}>
      {toast && <div style={{position:'absolute',top:60,left:16,right:16,background:'#1a1a2e',color:'#fff',borderRadius:14,padding:'12px 16px',fontSize:13,fontWeight:700,zIndex:99,textAlign:'center',boxShadow:'0 4px 20px rgba(0,0,0,0.2)'}}>{toast}</div>}

      <div style={{background:'linear-gradient(135deg,#0F766E,#0D9488)',padding:'12px 16px 20px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12}}>
          <div>
            <div style={{fontSize:13,color:'rgba(255,255,255,0.7)',fontWeight:600}}>Bonjour {user.nom.split(' ')[0]} 👋</div>
            <div style={{fontSize:19,fontWeight:800,color:'#fff'}}>Vos <span style={{color:'#99f6e4'}}>talents</span> 🎯</div>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button onClick={()=>navigate('/messagerie')} style={{position:'relative',width:38,height:38,borderRadius:13,background:'rgba(255,255,255,0.15)',border:'none',cursor:'pointer',fontSize:18}}>
              💬{unread>0&&<span style={{position:'absolute',top:-4,right:-4,background:'#ef4444',color:'#fff',borderRadius:'50%',width:16,height:16,fontSize:9,fontWeight:900,display:'flex',alignItems:'center',justifyContent:'center'}}>{unread}</span>}
            </button>
            <button onClick={()=>navigate('/tableau-de-bord')} style={{width:38,height:38,borderRadius:13,background:'rgba(255,255,255,0.15)',border:'none',cursor:'pointer',fontSize:18}}>📊</button>
          </div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <div style={{flex:1,height:44,background:'rgba(255,255,255,0.15)',borderRadius:13,display:'flex',alignItems:'center',gap:8,padding:'0 12px',border:'1.5px solid rgba(255,255,255,0.25)'}}>
            <span>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Nom, compétence, poste..." style={{flex:1,border:'none',background:'transparent',fontSize:13,fontWeight:600,color:'#fff',outline:'none'}} />
            {search && <button onClick={()=>setSearch('')} style={{background:'none',border:'none',cursor:'pointer',fontSize:16,color:'rgba(255,255,255,0.7)'}}>✕</button>}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{display:'flex',background:'#fff',margin:'0 16px',borderRadius:16,marginTop:-14,zIndex:2,position:'relative',boxShadow:'0 4px 16px rgba(13,148,136,0.12)',flexShrink:0,overflow:'hidden'}}>
        {[{n:filtered.length,l:'Candidats',c:'#0D9488'},{n:totalCandidatures,l:'Candidatures',c:'#F59E0B'},{n:unread,l:'Nouveaux msgs',c:'#1B4FD8'}].map((s,i)=>(
          <div key={i} style={{flex:1,padding:10,textAlign:'center',borderRight:i<2?'1px solid #CCFBF1':'none'}}>
            <div style={{fontSize:18,fontWeight:900,color:s.c,lineHeight:1}}>{s.n}</div>
            <div style={{fontSize:10,color:'#6B7280',fontWeight:700,marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{display:'flex',gap:8,padding:'10px 16px 6px',overflowX:'auto',flexShrink:0}}>
        {FILTERS.map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{padding:'6px 14px',borderRadius:12,border:f===filter?'none':'2px solid #CCFBF1',background:f===filter?'#0D9488':'#fff',color:f===filter?'#fff':'#6B7280',fontSize:12,fontWeight:700,cursor:'pointer',whiteSpace:'nowrap',flexShrink:0}}>{f}</button>
        ))}
      </div>

      <div style={{flex:1,overflowY:'auto',padding:'6px 16px 16px',display:'flex',flexDirection:'column',gap:10}}>
        {filtered.map((c,idx)=>(
          <div key={c.id||c.userId} style={{borderRadius:20,padding:16,cursor:'pointer',transition:'transform 0.2s',position:'relative',overflow:'hidden',background:`linear-gradient(135deg,${idx===0&&!search&&filter==='Tous'?'#0F766E,#14B8A6':'#0F766E,#0D9488'})`,boxShadow:'0 2px 12px rgba(13,148,136,0.15)'}}
            onClick={()=>navigate(`/messagerie/${messagesDB.getConvId(user.userId,c.userId)}`)}
            onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            {idx===0&&!search&&filter==='Tous'&&<div style={{position:'absolute',top:12,right:12,background:'#F59E0B',padding:'3px 8px',borderRadius:7,fontSize:9,fontWeight:900,color:'#fff'}}>⭐ TOP MATCH</div>}
            <div style={{display:'flex',gap:10,marginBottom:10}}>
              <div style={{width:50,height:50,borderRadius:16,background:`linear-gradient(135deg,${c.avatarBg||'#fde68a'},#fb923c)`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,border:'2px solid rgba(255,255,255,0.4)',flexShrink:0}}>
                {c.avatar||c.emoji||'👤'}
                <div style={{position:'absolute',bottom:-2,right:-2,width:10,height:10,borderRadius:'50%',background:c.online?'#22C55E':'#9ca3af',border:'2px solid #0D9488'}} />
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:14,fontWeight:700,color:'#fff'}}>{c.nom}</div>
                <div style={{fontSize:12,color:'rgba(255,255,255,0.8)',fontWeight:600,marginTop:1}}>{c.role}</div>
                <div style={{fontSize:11,color:'rgba(255,255,255,0.65)',fontWeight:600,marginTop:2}}>📍 {c.lieu} · {c.exp}</div>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:6}}>
                <button onClick={e=>contacter(c,e)} style={{width:34,height:34,borderRadius:11,border:'none',cursor:'pointer',background:'rgba(255,255,255,0.2)',fontSize:16}}>💬</button>
              </div>
            </div>
            <MatchBar score={c.score} />
            <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:8}}>
              {(c.skills||[]).slice(0,4).map((s,i)=>(
                <div key={i} style={{padding:'3px 9px',borderRadius:8,background:'rgba(255,255,255,0.2)'}}>
                  <span style={{fontSize:11,fontWeight:700,color:'#fff'}}>{s}</span>
                </div>
              ))}
            </div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <div style={{padding:'4px 9px',borderRadius:8,background:c.dispo==='now'?'rgba(255,255,255,0.15)':'rgba(255,150,0,0.2)'}}>
                <span style={{fontSize:11,fontWeight:700,color:c.dispo==='now'?'#86efac':'#fde68a'}}>
                  {c.dispo==='now'?'✅ Disponible maintenant':'⏳ Dispo dans 1 mois'}
                </span>
              </div>
              <button onClick={e=>contacter(c,e)} style={{padding:'6px 14px',borderRadius:10,border:'none',cursor:'pointer',background:'#fff',fontSize:12,fontWeight:800,color:'#0D9488',boxShadow:'0 2px 8px rgba(0,0,0,0.1)'}}>
                Contacter →
              </button>
            </div>
          </div>
        ))}
        <div style={{height:8}} />
      </div>

      <BottomNav active="Candidats" mode="employeur" />
    </div>
  )
}
