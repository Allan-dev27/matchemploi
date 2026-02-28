// src/pages/MatchTrouve.jsx
import React, { useRef, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { offresDB, candidaturesDB, profilesDB, messagesDB } from '../store/db'

function SkillBar({ label, score, color, delay }) {
  const ref = useRef(null)
  useEffect(() => { setTimeout(()=>{ if(ref.current) ref.current.style.width=`${score}%` }, delay) }, [])
  return (
    <div style={{display:'flex',alignItems:'center',gap:10,padding:'8px 0',borderBottom:'1px solid #E5E9FF'}}>
      <span style={{fontSize:13,fontWeight:700,color:'#1a1a2e',width:90,flexShrink:0}}>{label}</span>
      <div style={{flex:1,height:8,background:'#F4F6FF',borderRadius:10,overflow:'hidden'}}>
        <div ref={ref} style={{height:'100%',background:color,borderRadius:10,width:'0%',transition:'width 0.9s ease'}} />
      </div>
      <span style={{fontSize:12,fontWeight:900,color,width:36,textAlign:'right'}}>{score}%</span>
    </div>
  )
}

export default function MatchTrouve() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const heartRef = useRef(null)
  const [toast, setToast] = useState('')
  const [applied, setApplied] = useState(false)

  const offre = offresDB.getById(id)
  const profil = profilesDB.get(user.userId)
  const userSkills = profil?.skills || []
  const score = offre ? offresDB.calcMatch(offre.skills, userSkills) : 85

  useEffect(() => {
    if (offre) setApplied(candidaturesDB.hasApplied(user.userId, id))
    let t = 0
    const anim = setInterval(()=>{ t++; if(heartRef.current){ const s=t%30<10?1+Math.sin((t%10)/10*Math.PI)*0.15:1; heartRef.current.style.transform=`scale(${s})` } },40)
    return ()=>clearInterval(anim)
  }, [])

  const showToast = msg => { setToast(msg); setTimeout(()=>setToast(''),3000) }

  const postuler = () => {
    if (!offre) return
    const res = candidaturesDB.postuler(user.userId, offre.id, offre.titre, offre.entreprise, score)
    if (res.error) { showToast('⚠️ ' + res.error); return }
    setApplied(true)
    showToast('🎉 Candidature envoyée à ' + offre.entreprise + ' !')
  }

  const contacter = () => {
    if (!offre) return
    const convId = messagesDB.getConvId(user.userId, offre.employeurId || 'emp1')
    // Envoie un message d'introduction automatique
    const existing = messagesDB.getMessages(convId)
    if (existing.length === 0) {
      messagesDB.send(user.userId, user.nom, offre.employeurId || 'emp1', 'Martin Dupuis',
        `Bonjour, je viens de postuler pour le poste "${offre.titre}". Je serais ravi d'en discuter avec vous !`,
        offre.titre)
    }
    navigate(`/messagerie/${convId}`)
  }

  if (!offre) return (
    <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:16,padding:32}}>
      <div style={{fontSize:48}}>❌</div>
      <div style={{fontSize:16,fontWeight:700,color:'#1a1a2e'}}>Offre introuvable</div>
      <button onClick={()=>navigate('/recherche-offres')} style={{padding:'10px 20px',borderRadius:12,border:'none',cursor:'pointer',background:'#1B4FD8',color:'#fff',fontWeight:700}}>← Retour aux offres</button>
    </div>
  )

  const skillBars = offre.skills.slice(0,5).map((s,i)=>({ l:s, s:Math.max(72, score-(i*5)), c:i<2?'#16A34A':i<4?'#1B4FD8':'#F59E0B' }))

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',background:'#F4F6FF'}}>
      {toast && <div style={{position:'absolute',top:60,left:16,right:16,background:'#1a1a2e',color:'#fff',borderRadius:14,padding:'12px 16px',fontSize:13,fontWeight:700,zIndex:99,textAlign:'center',boxShadow:'0 4px 20px rgba(0,0,0,0.2)',animation:'popIn 0.3s ease'}}>{toast}</div>}

      {/* Hero */}
      <div style={{background:'linear-gradient(160deg,#0f2fa8,#1B4FD8,#2563eb)',padding:'12px 20px 24px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
          <button onClick={()=>navigate(-1)} style={{width:36,height:36,background:'rgba(255,255,255,0.15)',borderRadius:12,border:'none',cursor:'pointer',color:'#fff',fontSize:18,fontWeight:700}}>←</button>
          <span style={{fontSize:16,fontWeight:700,color:'#fff'}}>Match Trouvé !</span>
          <div style={{width:36}} />
        </div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:16,marginBottom:16}}>
          <div style={{textAlign:'center'}}>
            <div style={{width:68,height:68,borderRadius:22,background:'rgba(255,200,80,0.9)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32,border:'3px solid rgba(255,255,255,0.4)',margin:'0 auto 6px'}}>👤</div>
            <div style={{fontSize:12,fontWeight:800,color:'#fff'}}>{user.nom.split(' ')[0]}</div>
          </div>
          <div style={{textAlign:'center'}}>
            <div ref={heartRef} style={{width:52,height:52,background:'#fff',borderRadius:26,display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,margin:'0 auto',transition:'transform 0.04s'}}>💚</div>
            <div style={{fontSize:11,fontWeight:900,color:'#22C55E',marginTop:4}}>{score}%</div>
          </div>
          <div style={{textAlign:'center'}}>
            <div style={{width:68,height:68,borderRadius:22,background:'rgba(165,243,252,0.9)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32,border:'3px solid rgba(255,255,255,0.4)',margin:'0 auto 6px'}}>{offre.icon}</div>
            <div style={{fontSize:12,fontWeight:800,color:'#fff'}}>{offre.entreprise.split(' ')[0]}</div>
          </div>
        </div>
        <div style={{background:score>=85?'#16A34A':'#0F766E',padding:'10px 16px',borderRadius:14,textAlign:'center'}}>
          <div style={{fontSize:18,fontWeight:800,color:'#fff'}}>{score>=90?'🎉 Match Parfait !':score>=75?'✅ Excellent Match !':'👍 Bon Match !'}</div>
          <div style={{fontSize:12,color:'rgba(255,255,255,0.85)',fontWeight:600,marginTop:2}}>Vous correspondez à {score}% à ce poste</div>
        </div>
      </div>

      <div style={{flex:1,overflowY:'auto',padding:'16px 16px 0',display:'flex',flexDirection:'column',gap:12}}>
        {/* Détail offre */}
        <div style={{background:'#fff',borderRadius:20,padding:16,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}>
          <div style={{display:'flex',gap:12,marginBottom:12}}>
            <div style={{width:52,height:52,borderRadius:16,background:'#F4F6FF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26}}>{offre.icon}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:16,fontWeight:700,color:'#1a1a2e'}}>{offre.titre}</div>
              <div style={{fontSize:13,color:'#1B4FD8',fontWeight:700,marginTop:2}}>{offre.entreprise}</div>
            </div>
          </div>
          <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:12}}>
            {[['💼 '+offre.type,'#EEF2FF','#1B4FD8'],['📍 '+offre.lieu,'#F0FDF4','#16A34A'],['💰 '+offre.salaire,'#FFFBEB','#92400e'],...(offre.remote?[['🏠 '+offre.remote,'#F5F3FF','#6D28D9']]:[])]
              .map(([t,bg,c],i)=><div key={i} style={{padding:'4px 10px',borderRadius:8,background:bg}}><span style={{fontSize:12,fontWeight:700,color:c}}>{t}</span></div>)}
          </div>
          <div style={{fontSize:13,color:'#6B7280',fontWeight:600,lineHeight:1.6}}>{offre.desc}</div>
        </div>

        {/* Compatibilité */}
        {skillBars.length>0 && (
          <div style={{background:'#fff',borderRadius:20,padding:16,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}>
            <div style={{fontSize:15,fontWeight:800,color:'#1a1a2e',marginBottom:12}}>⚡ Compatibilité des compétences</div>
            {skillBars.map((s,i)=><SkillBar key={i} label={s.l} score={s.s} color={s.c} delay={100+i*100} />)}
          </div>
        )}

        {/* Recruteur */}
        <div style={{background:'#fff',borderRadius:20,padding:16,boxShadow:'0 2px 12px rgba(27,79,216,0.07)',marginBottom:0}}>
          <div style={{fontSize:15,fontWeight:800,color:'#1a1a2e',marginBottom:12}}>👨‍💼 Contacter le recruteur</div>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:48,height:48,borderRadius:14,background:'#bfdbfe',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24}}>👨</div>
            <div style={{flex:1}}>
              <div style={{fontSize:14,fontWeight:800,color:'#1a1a2e'}}>Martin Dupuis</div>
              <div style={{fontSize:12,color:'#3B82F6',fontWeight:700}}>Head of Talent Acquisition</div>
              <div style={{fontSize:11,color:'#6B7280',fontWeight:600,marginTop:2}}>⚡ Répond en moins de 2h</div>
            </div>
            <div style={{background:'#F0FDF4',padding:'4px 8px',borderRadius:8}}><span style={{fontSize:11,fontWeight:800,color:'#16A34A'}}>En ligne</span></div>
          </div>
        </div>
        <div style={{height:8}} />
      </div>

      {/* CTA */}
      <div style={{padding:'12px 16px 16px',display:'flex',flexDirection:'column',gap:10,background:'#F4F6FF',flexShrink:0}}>
        {!applied ? (
          <button onClick={postuler} style={{width:'100%',height:52,borderRadius:16,border:'none',cursor:'pointer',background:'linear-gradient(135deg,#16A34A,#22C55E)',color:'#fff',fontSize:15,fontWeight:800,boxShadow:'0 6px 20px rgba(34,197,94,0.35)',transition:'transform 0.15s'}}
            onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            📋 Postuler à cette offre
          </button>
        ) : (
          <div style={{width:'100%',height:52,borderRadius:16,background:'#F0FDF4',display:'flex',alignItems:'center',justifyContent:'center',border:'2px solid #bbf7d0'}}>
            <span style={{fontSize:15,fontWeight:800,color:'#16A34A'}}>✅ Candidature envoyée</span>
          </div>
        )}
        <button onClick={contacter} style={{width:'100%',height:52,borderRadius:16,cursor:'pointer',background:'#fff',border:'2px solid #E5E9FF',fontSize:15,fontWeight:800,color:'#1B4FD8',transition:'transform 0.15s'}}
          onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
          💬 Écrire au recruteur
        </button>
        <button onClick={()=>navigate('/recherche-offres')} style={{background:'none',border:'none',cursor:'pointer',fontSize:13,color:'#6B7280',fontWeight:700,padding:'4px 0'}}>← Voir d'autres offres</button>
      </div>
    </div>
  )
}
