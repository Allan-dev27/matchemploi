// src/pages/TableauDeBord.jsx
import React, { useRef, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { offresDB, candidaturesDB, messagesDB } from '../store/db'
import BottomNav from '../components/BottomNav'

function PipeBar({ label, value, pct, color, delay }) {
  const ref = useRef(null)
  useEffect(()=>{ setTimeout(()=>{ if(ref.current) ref.current.style.width=`${pct}%` },delay) },[])
  return (
    <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:10}}>
      <span style={{fontSize:12,fontWeight:700,color:'#6B7280',width:90,flexShrink:0}}>{label}</span>
      <div style={{flex:1,height:10,background:'#F0FDFA',borderRadius:10,overflow:'hidden'}}>
        <div ref={ref} style={{height:'100%',background:color,borderRadius:10,width:'0%',transition:'width 0.9s ease'}} />
      </div>
      <span style={{fontSize:13,fontWeight:900,color:'#1a1a2e',width:28,textAlign:'right'}}>{value}</span>
    </div>
  )
}

export default function TableauDeBord() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [data, setData] = useState({ offres:[], totalCands:0, unread:0, convCount:0 })
  const [toast, setToast] = useState('')
  const [newOffre, setNewOffre] = useState(false)
  const [offreForm, setOffreForm] = useState({ titre:'', type:'CDI', lieu:'', salaire:'', remote:'', desc:'', skills:'' })

  useEffect(() => {
    const offres = offresDB.getByEmployeur(user.userId)
    const toutes = offresDB.getAll()
    const totalCands = offres.reduce((a,o)=>a+candidaturesDB.getByOffre(o.id).length,0)
    const unread = messagesDB.countUnread(user.userId)
    const convCount = messagesDB.getConversations(user.userId).length
    setData({ offres, toutes, totalCands, unread, convCount })
  }, [])

  const showToast = msg => { setToast(msg); setTimeout(()=>setToast(''),3000) }

  const publierOffre = (e) => {
    e.preventDefault()
    const o = offresDB.add({
      ...offreForm,
      skills: offreForm.skills.split(',').map(s=>s.trim()).filter(Boolean),
      employeurId: user.userId,
      icon: '💼',
      entreprise: user.entreprise || user.nom,
    })
    setData(d=>({...d, offres:[...d.offres, o]}))
    setNewOffre(false)
    setOffreForm({ titre:'', type:'CDI', lieu:'', salaire:'', remote:'', desc:'', skills:'' })
    showToast('✅ Offre publiée avec succès !')
  }

  const toggleOffre = (id) => {
    offresDB.toggle(id)
    setData(d=>({ ...d, offres: d.offres.map(o=>o.id===id?{...o,actif:!o.actif}:o) }))
  }

  const pipeline = [
    { label:'Offres actives',    value:data.offres.filter(o=>o.actif).length, pct:100, color:'linear-gradient(90deg,#0F766E,#0D9488)' },
    { label:'Candidatures',     value:data.totalCands, pct:Math.min(100,data.totalCands*5), color:'linear-gradient(90deg,#1B4FD8,#3B82F6)' },
    { label:'Conversations',    value:data.convCount,  pct:Math.min(100,data.convCount*15), color:'linear-gradient(90deg,#7C3AED,#a855f7)' },
    { label:'Msgs non lus',     value:data.unread,     pct:Math.min(100,data.unread*20),  color:'linear-gradient(90deg,#d97706,#F59E0B)' },
  ]

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',background:'#F0FDFA'}}>
      {toast && <div style={{position:'absolute',top:60,left:16,right:16,background:'#1a1a2e',color:'#fff',borderRadius:14,padding:'12px 16px',fontSize:13,fontWeight:700,zIndex:99,textAlign:'center',boxShadow:'0 4px 20px rgba(0,0,0,0.2)'}}>{toast}</div>}

      <div style={{background:'linear-gradient(135deg,#0F766E,#0D9488)',padding:'12px 20px 28px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:16}}>
          <div>
            <div style={{fontSize:13,color:'rgba(255,255,255,0.7)',fontWeight:600}}>Bonjour {user.nom.split(' ')[0]} 👋</div>
            <div style={{fontSize:19,fontWeight:800,color:'#fff'}}>Tableau de <span style={{color:'#99f6e4'}}>Bord</span></div>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button onClick={()=>navigate('/messagerie')} style={{position:'relative',width:38,height:38,background:'rgba(255,255,255,0.15)',borderRadius:12,border:'none',cursor:'pointer',fontSize:18}}>
              💬{data.unread>0&&<span style={{position:'absolute',top:-4,right:-4,background:'#ef4444',color:'#fff',borderRadius:'50%',width:16,height:16,fontSize:9,fontWeight:900,display:'flex',alignItems:'center',justifyContent:'center'}}>{data.unread}</span>}
            </button>
            <button onClick={logout} style={{width:38,height:38,background:'rgba(255,255,255,0.15)',borderRadius:12,border:'none',cursor:'pointer',fontSize:18}} title="Déconnexion">🚪</button>
          </div>
        </div>
        <div style={{display:'flex',gap:8}}>
          {[{i:'💼',n:data.offres.filter(o=>o.actif).length,l:'Offres actives',s:'/tableau-de-bord'},
            {i:'📋',n:data.totalCands,l:'Candidatures',s:'/recherche-candidats'},
            {i:'💬',n:data.convCount,l:'Conversations',s:'/messagerie'}
          ].map((k,i)=>(
            <div key={i} onClick={()=>navigate(k.s)} style={{flex:1,background:'rgba(255,255,255,0.14)',borderRadius:14,padding:'10px 6px',textAlign:'center',border:'1px solid rgba(255,255,255,0.2)',cursor:'pointer',transition:'transform 0.15s'}}
              onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
              <div style={{fontSize:18,marginBottom:3}}>{k.i}</div>
              <div style={{fontSize:22,fontWeight:800,color:'#fff',lineHeight:1}}>{k.n}</div>
              <div style={{fontSize:9,color:'rgba(255,255,255,0.7)',fontWeight:700,marginTop:3}}>{k.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{flex:1,overflowY:'auto',padding:'2px 16px 16px',marginTop:-14,display:'flex',flexDirection:'column',gap:12}}>

        {/* Pipeline */}
        <Card title="📊 Activité" action="Voir candidats →" onAction={()=>navigate('/recherche-candidats')}>
          {pipeline.map((p,i)=><PipeBar key={i} {...p} delay={100+i*100} />)}
        </Card>

        {/* Offres */}
        <Card title="💼 Mes offres" action="+ Publier" onAction={()=>setNewOffre(true)}>
          {data.offres.length === 0 && (
            <div style={{textAlign:'center',padding:'20px 0',color:'#6B7280'}}>
              <div style={{fontSize:32,marginBottom:8}}>📭</div>
              <div style={{fontSize:13,fontWeight:600}}>Aucune offre publiée</div>
              <button onClick={()=>setNewOffre(true)} style={{marginTop:12,padding:'8px 18px',borderRadius:12,border:'none',cursor:'pointer',background:'#0D9488',color:'#fff',fontSize:13,fontWeight:700}}>+ Publier votre 1ère offre</button>
            </div>
          )}
          {data.offres.map((o,i,a)=>{
            const nbCands = candidaturesDB.getByOffre(o.id).length
            return (
              <div key={o.id} style={{display:'flex',alignItems:'center',gap:10,padding:'10px 0',borderBottom:i<a.length-1?'1px solid #CCFBF1':'none'}}>
                <div style={{width:38,height:38,borderRadius:12,background:'#F0FDFA',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,flexShrink:0}}>{o.icon}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:700,color:'#1a1a2e',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{o.titre}</div>
                  <div style={{fontSize:11,color:'#6B7280',fontWeight:600}}>{o.type} · {o.lieu} · {nbCands} candidature{nbCands!==1?'s':''}</div>
                </div>
                <button onClick={()=>toggleOffre(o.id)} style={{padding:'4px 10px',borderRadius:8,border:'none',cursor:'pointer',background:o.actif?'#F0FDF4':'#FFF1F2',fontSize:10,fontWeight:800,color:o.actif?'#16A34A':'#e11d48',flexShrink:0}}>
                  {o.actif?'● Active':'⏸ Pause'}
                </button>
              </div>
            )
          })}
        </Card>

        {/* Candidatures reçues */}
        {data.totalCands > 0 && (
          <Card title="📋 Candidatures reçues" action="Voir tout →" onAction={()=>navigate('/recherche-candidats')}>
            {data.offres.map(o => {
              const cands = candidaturesDB.getByOffre(o.id)
              if (!cands.length) return null
              return (
                <div key={o.id} style={{padding:'10px 0',borderBottom:'1px solid #CCFBF1'}}>
                  <div style={{fontSize:13,fontWeight:700,color:'#1a1a2e',marginBottom:6}}>{o.titre}</div>
                  <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                    {cands.slice(0,3).map(c=>(
                      <div key={c.id} style={{background:'#F0FDFA',borderRadius:8,padding:'4px 10px',fontSize:11,fontWeight:700,color:'#0D9488'}}>{c.matchScore}% match</div>
                    ))}
                    {cands.length>3&&<div style={{background:'#F0FDFA',borderRadius:8,padding:'4px 10px',fontSize:11,fontWeight:700,color:'#6B7280'}}>+{cands.length-3}</div>}
                  </div>
                </div>
              )
            })}
          </Card>
        )}

        <div style={{height:8}} />
      </div>

      {/* Modal nouvelle offre */}
      {newOffre && (
        <div style={{position:'absolute',inset:0,background:'rgba(0,0,0,0.5)',display:'flex',alignItems:'flex-end',zIndex:100}}>
          <div style={{background:'#fff',width:'100%',borderRadius:'24px 24px 0 0',padding:'24px 20px',maxHeight:'85%',overflowY:'auto'}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:20}}>
              <span style={{fontSize:18,fontWeight:800,color:'#1a1a2e'}}>📝 Publier une offre</span>
              <button onClick={()=>setNewOffre(false)} style={{background:'#F4F6FF',border:'none',width:32,height:32,borderRadius:10,cursor:'pointer',fontSize:18}}>✕</button>
            </div>
            <form onSubmit={publierOffre} style={{display:'flex',flexDirection:'column',gap:12}}>
              {[{l:'Titre du poste*',k:'titre',p:'Ex: Développeur React Senior'},{l:'Lieu*',k:'lieu',p:'Ex: Paris, Remote'},{l:'Salaire',k:'salaire',p:'Ex: 45–55k€'},{l:'Type de remote',k:'remote',p:'Ex: Full Remote, Hybride'}].map(f=>(
                <div key={f.k}>
                  <label style={{fontSize:12,fontWeight:700,color:'#6B7280',display:'block',marginBottom:4}}>{f.l}</label>
                  <input value={offreForm[f.k]} onChange={e=>setOffreForm(p=>({...p,[f.k]:e.target.value}))} placeholder={f.p} required={f.l.includes('*')}
                    style={{width:'100%',height:44,borderRadius:12,border:'2px solid #E5E9FF',padding:'0 12px',fontSize:13,fontWeight:600,outline:'none',boxSizing:'border-box'}}
                    onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor='#E5E9FF'} />
                </div>
              ))}
              <div>
                <label style={{fontSize:12,fontWeight:700,color:'#6B7280',display:'block',marginBottom:4}}>Type de contrat</label>
                <div style={{display:'flex',gap:8}}>
                  {['CDI','CDD','Freelance'].map(t=>(
                    <button key={t} type="button" onClick={()=>setOffreForm(p=>({...p,type:t}))}
                      style={{flex:1,padding:'8px',borderRadius:10,border:`2px solid ${offreForm.type===t?'#0D9488':'#E5E9FF'}`,background:offreForm.type===t?'#F0FDFA':'#fff',cursor:'pointer',fontSize:12,fontWeight:700,color:offreForm.type===t?'#0D9488':'#6B7280'}}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{fontSize:12,fontWeight:700,color:'#6B7280',display:'block',marginBottom:4}}>Compétences (séparées par virgule)</label>
                <input value={offreForm.skills} onChange={e=>setOffreForm(p=>({...p,skills:e.target.value}))} placeholder="React, Node.js, PostgreSQL"
                  style={{width:'100%',height:44,borderRadius:12,border:'2px solid #E5E9FF',padding:'0 12px',fontSize:13,fontWeight:600,outline:'none',boxSizing:'border-box'}}
                  onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor='#E5E9FF'} />
              </div>
              <div>
                <label style={{fontSize:12,fontWeight:700,color:'#6B7280',display:'block',marginBottom:4}}>Description</label>
                <textarea value={offreForm.desc} onChange={e=>setOffreForm(p=>({...p,desc:e.target.value}))} placeholder="Décrivez le poste..." rows={3}
                  style={{width:'100%',borderRadius:12,border:'2px solid #E5E9FF',padding:'10px 12px',fontSize:13,fontWeight:600,outline:'none',resize:'vertical',fontFamily:'inherit',boxSizing:'border-box'}}
                  onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor='#E5E9FF'} />
              </div>
              <button type="submit" style={{height:52,borderRadius:16,border:'none',cursor:'pointer',background:'linear-gradient(135deg,#0F766E,#0D9488)',color:'#fff',fontSize:15,fontWeight:800,boxShadow:'0 4px 16px rgba(13,148,136,0.3)',marginTop:4}}>
                🚀 Publier l'offre
              </button>
            </form>
          </div>
        </div>
      )}

      <BottomNav active="Dashboard" mode="employeur" />
    </div>
  )
}

function Card({ title, action, onAction, children }) {
  return (
    <div style={{background:'#fff',borderRadius:20,padding:16,boxShadow:'0 2px 12px rgba(13,148,136,0.07)'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
        <span style={{fontSize:15,fontWeight:800,color:'#1a1a2e'}}>{title}</span>
        {action && <span onClick={onAction} style={{fontSize:12,fontWeight:700,color:'#0D9488',cursor:'pointer'}}>{action}</span>}
      </div>
      {children}
    </div>
  )
}
