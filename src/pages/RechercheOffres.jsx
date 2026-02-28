// src/pages/RechercheOffres.jsx
import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { offresDB, candidaturesDB, profilesDB, messagesDB } from '../store/db'
import BottomNav from '../components/BottomNav'

function MatchBar({ score }) {
  const ref = useRef(null)
  useEffect(() => { setTimeout(() => { if (ref.current) ref.current.style.width = `${score}%` }, 120) }, [score])
  return (
    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
      <span style={{fontSize:11,fontWeight:700,color:'#6B7280'}}>Match</span>
      <div style={{flex:1,height:6,background:'#F4F6FF',borderRadius:10,overflow:'hidden'}}>
        <div ref={ref} style={{height:'100%',background:'#22C55E',borderRadius:10,width:'0%',transition:'width 0.9s ease'}} />
      </div>
      <span style={{fontSize:13,fontWeight:900,color:'#16A34A',minWidth:56}}>
        {score}% {score>=90?'🔥':score>=80?'✅':score>=70?'👍':'👌'}
      </span>
    </div>
  )
}

export default function RechercheOffres() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Tous')
  const [toast, setToast] = useState('')
  const [offres, setOffres] = useState([])
  const [applied, setApplied] = useState({})
  const [unread, setUnread] = useState(0)

  const profil = profilesDB.get(user.userId)
  const userSkills = profil?.skills || []

  useEffect(() => {
    const all = offresDB.getAll()
    setOffres(all)
    const appMap = {}
    all.forEach(o => { appMap[o.id] = candidaturesDB.hasApplied(user.userId, o.id) })
    setApplied(appMap)
    setUnread(messagesDB.countUnread(user.userId))
  }, [])

  const showToast = (msg) => { setToast(msg); setTimeout(()=>setToast(''),3000) }

  const postuler = (offre, e) => {
    e.stopPropagation()
    const score = offresDB.calcMatch(offre.skills, userSkills)
    const res = candidaturesDB.postuler(user.userId, offre.id, offre.titre, offre.entreprise, score)
    if (res.error) { showToast('⚠️ ' + res.error); return }
    setApplied(p => ({...p, [offre.id]: true}))
    showToast('✅ Candidature envoyée à ' + offre.entreprise + ' !')
  }

  const FILTERS = ['Tous','Remote','CDI','CDD','Startup']
  const filtered = offres.filter(o => {
    const q = search.toLowerCase()
    const matchSearch = !search || o.titre.toLowerCase().includes(q) || o.entreprise.toLowerCase().includes(q) || o.skills.some(s=>s.toLowerCase().includes(q))
    const matchFilter = filter==='Tous' || (filter==='Remote'&&o.remote?.includes('Remote')) || o.type===filter
    return matchSearch && matchFilter
  })

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',background:'#F4F6FF'}}>
      {/* Toast */}
      {toast && <div style={{position:'absolute',top:60,left:16,right:16,background:'#1a1a2e',color:'#fff',borderRadius:14,padding:'12px 16px',fontSize:13,fontWeight:700,zIndex:99,textAlign:'center',boxShadow:'0 4px 20px rgba(0,0,0,0.2)',animation:'popIn 0.3s ease'}}>{toast}</div>}

      {/* Header */}
      <div style={{background:'#fff',padding:'12px 16px 14px',flexShrink:0,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12}}>
          <div>
            <div style={{fontSize:13,color:'#6B7280',fontWeight:600}}>Bonjour {user.nom.split(' ')[0]} 👋</div>
            <div style={{fontSize:19,fontWeight:900,color:'#1a1a2e'}}>Vos <span style={{color:'#1B4FD8'}}>offres</span></div>
          </div>
          <div style={{display:'flex',gap:8,alignItems:'center'}}>
            <button onClick={()=>navigate('/messagerie')} style={{position:'relative',width:38,height:38,borderRadius:13,background:'#F4F6FF',border:'none',cursor:'pointer',fontSize:18}}>
              💬{unread>0&&<span style={{position:'absolute',top:-4,right:-4,background:'#ef4444',color:'#fff',borderRadius:'50%',width:16,height:16,fontSize:9,fontWeight:900,display:'flex',alignItems:'center',justifyContent:'center'}}>{unread}</span>}
            </button>
            <button onClick={()=>navigate('/profil-candidat')} style={{width:38,height:38,borderRadius:13,background:'#fde68a',border:'none',cursor:'pointer',fontSize:20}}>👤</button>
          </div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <div style={{flex:1,height:44,background:'#F4F6FF',borderRadius:13,display:'flex',alignItems:'center',gap:8,padding:'0 12px',border:'2px solid #E5E9FF'}}>
            <span>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Poste, entreprise, compétence..." style={{flex:1,border:'none',background:'transparent',fontSize:13,fontWeight:600,color:'#1a1a2e',outline:'none'}} />
            {search && <button onClick={()=>setSearch('')} style={{background:'none',border:'none',cursor:'pointer',fontSize:16,color:'#6B7280'}}>✕</button>}
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div style={{display:'flex',gap:8,padding:'10px 16px 6px',overflowX:'auto',flexShrink:0}}>
        {FILTERS.map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{padding:'6px 14px',borderRadius:12,border:f===filter?'none':'2px solid #E5E9FF',background:f===filter?'#1B4FD8':'#fff',color:f===filter?'#fff':'#6B7280',fontSize:12,fontWeight:700,cursor:'pointer',whiteSpace:'nowrap',flexShrink:0}}>{f}</button>
        ))}
      </div>

      <div style={{padding:'4px 16px 8px',display:'flex',justifyContent:'space-between',alignItems:'center',flexShrink:0}}>
        <span style={{fontSize:13,fontWeight:700,color:'#6B7280'}}><span style={{color:'#1B4FD8',fontWeight:900}}>{filtered.length}</span> offre{filtered.length>1?'s':''}</span>
        <button onClick={()=>navigate('/mes-candidatures')} style={{fontSize:12,fontWeight:700,color:'#1B4FD8',background:'#EEF2FF',border:'none',cursor:'pointer',borderRadius:8,padding:'4px 10px'}}>
          📋 Mes candidatures
        </button>
      </div>

      <div style={{flex:1,overflowY:'auto',padding:'0 16px 16px',display:'flex',flexDirection:'column',gap:10}}>
        {filtered.length===0 && (
          <div style={{textAlign:'center',padding:'40px 0',color:'#6B7280'}}>
            <div style={{fontSize:48,marginBottom:12}}>🔍</div>
            <div style={{fontSize:15,fontWeight:700}}>Aucune offre trouvée</div>
            <div style={{fontSize:13,marginTop:6}}>Essayez avec d'autres mots-clés</div>
          </div>
        )}
        {filtered.map((o, idx) => {
          const score = offresDB.calcMatch(o.skills, userSkills)
          const isFeatured = idx === 0 && !search && filter === 'Tous'
          const isApplied = applied[o.id]
          return (
            <div key={o.id} onClick={()=>navigate(`/match-trouve/${o.id}`)}
              style={{borderRadius:20,padding:16,cursor:'pointer',transition:'transform 0.2s',background:isFeatured?'linear-gradient(135deg,#1B4FD8,#3B82F6)':'#fff',boxShadow:'0 2px 12px rgba(27,79,216,0.08)'}}
              onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
              {isFeatured && <div style={{background:'rgba(255,255,255,0.2)',borderRadius:8,padding:'3px 8px',fontSize:9,fontWeight:900,color:'#fff',display:'inline-block',marginBottom:10,letterSpacing:0.5}}>⭐ MEILLEUR MATCH</div>}
              <div style={{display:'flex',gap:12,marginBottom:10}}>
                <div style={{width:46,height:46,borderRadius:14,background:isFeatured?'rgba(255,255,255,0.2)':'#F4F6FF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,flexShrink:0}}>{o.icon}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:14,fontWeight:700,color:isFeatured?'#fff':'#1a1a2e',lineHeight:1.3,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{o.titre}</div>
                  <div style={{fontSize:12,color:isFeatured?'rgba(255,255,255,0.8)':'#3B82F6',fontWeight:700,marginTop:2}}>{o.entreprise}</div>
                </div>
                {isApplied && <div style={{background:isFeatured?'rgba(255,255,255,0.2)':'#F0FDF4',padding:'3px 8px',borderRadius:7,height:'fit-content',flexShrink:0}}>
                  <span style={{fontSize:10,fontWeight:800,color:isFeatured?'#86efac':'#16A34A'}}>✅ Postulé</span>
                </div>}
              </div>
              <MatchBar score={score} />
              <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:10}}>
                {[['💼 '+o.type,'#EEF2FF','#1B4FD8'],['📍 '+o.lieu,'#F0FDF4','#16A34A'],['💰 '+o.salaire,'#FFFBEB','#92400e'],...(o.remote?[['🏠 '+o.remote,'#F5F3FF','#6D28D9']]:[])]
                  .map(([t,bg,c],i)=><div key={i} style={{padding:'4px 9px',borderRadius:8,background:isFeatured?'rgba(255,255,255,0.2)':bg}}><span style={{fontSize:11,fontWeight:700,color:isFeatured?'#fff':c}}>{t}</span></div>)}
              </div>
              <div style={{display:'flex',justifyContent:'flex-end'}}>
                <button onClick={e=>postuler(o,e)} disabled={isApplied}
                  style={{padding:'8px 18px',borderRadius:11,border:'none',cursor:isApplied?'not-allowed':'pointer',background:isApplied?'rgba(255,255,255,0.15)':(isFeatured?'#fff':'#1B4FD8'),color:isApplied?'rgba(255,255,255,0.6)':(isFeatured?'#1B4FD8':'#fff'),fontSize:13,fontWeight:800,boxShadow:isApplied?'none':'0 3px 10px rgba(27,79,216,0.25)',transition:'transform 0.15s'}}
                  onMouseOver={e=>!isApplied&&(e.currentTarget.style.transform='scale(1.05)')} onMouseOut={e=>e.currentTarget.style.transform='scale(1)'}>
                  {isApplied ? '✅ Postulé' : 'Postuler →'}
                </button>
              </div>
            </div>
          )
        })}
        <div style={{height:8}} />
      </div>

      <BottomNav active="Offres" mode="candidat" extras={[{icon:'📋',label:'Candidatures',path:'/mes-candidatures'}]} />
    </div>
  )
}
