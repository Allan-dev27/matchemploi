// src/pages/RechercheCandidats.jsx
import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

const FILTERS = ['✨ Tous','🔥 Top match','✅ Dispo immédiate','🏠 Remote OK','🎓 Bac+5']
const CANDIDATS = [
  {id:1,emoji:'👩',bg:['#fde68a','#fb923c'],name:'Sarah Dupont',  role:'Développeuse Full-Stack',loc:'Paris · 3 ans',  match:96,skills:['⚛️ React','🟨 JS','🐍 Python','🔥 Node.js'],dispo:'now', online:true, top:true},
  {id:2,emoji:'👨',bg:['#bfdbfe','#3b82f6'],name:'Paul Leroy',    role:'Dev Frontend React',     loc:'Lyon · 5 ans',  match:89,skills:['⚛️ React','🎨 CSS/UX','🧪 Testing'],         dispo:'soon',online:false},
  {id:3,emoji:'👩',bg:['#d9f99d','#4ade80'],name:'Julie Martin',  role:'Lead Developer',         loc:'Remote · 7 ans',match:82,skills:['⚛️ React','☁️ AWS','🗄️ PostgreSQL'],         dispo:'now', online:true},
  {id:4,emoji:'👨',bg:['#e9d5ff','#a855f7'],name:'Thomas Bernard',role:'Dev Full-Stack JS',      loc:'Bordeaux · 4 ans',match:74,skills:['🟨 JavaScript','🔥 Node.js','🐙 Git'],    dispo:'soon',online:false},
]

function MatchBar({ score, featured }) {
  const ref = useRef(null)
  useEffect(()=>{ setTimeout(()=>{ if(ref.current) ref.current.style.width=`${score}%` },100) },[])
  return (
    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
      <span style={{fontSize:11,fontWeight:700,color:featured?'rgba(255,255,255,0.7)':'#6B7280'}}>Match</span>
      <div style={{flex:1,height:6,background:featured?'rgba(255,255,255,0.2)':'#F0FDFA',borderRadius:10,overflow:'hidden'}}>
        <div ref={ref} style={{height:'100%',background:'#22C55E',borderRadius:10,width:'0%',transition:'width 0.9s ease'}} />
      </div>
      <span style={{fontSize:13,fontWeight:900,color:featured?'#86efac':'#16A34A',minWidth:60}}>
        {score}% {score>=90?'🔥':score>=80?'✅':score>=70?'👍':'👌'}
      </span>
    </div>
  )
}

export default function RechercheCandidats() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState(0)
  const [liked, setLiked] = useState({1:true,3:true})

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',background:'#F0FDFA'}}>
      {/* Header teal */}
      <div style={{background:'linear-gradient(135deg,#0F766E,#0D9488)',padding:'12px 20px 20px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
          <div style={{display:'flex',alignItems:'center',gap:10}}>
            <div style={{width:42,height:42,borderRadius:13,background:'rgba(255,255,255,0.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,border:'2px solid rgba(255,255,255,0.3)'}}>🌐</div>
            <div>
              <div style={{fontSize:15,fontWeight:700,color:'#fff'}}>Réussites Web Agency</div>
              <div style={{fontSize:11,color:'rgba(255,255,255,0.7)',fontWeight:600}}>Martin Dupuis · RH</div>
            </div>
          </div>
          <button onClick={()=>navigate('/tableau-de-bord')} style={{width:38,height:38,background:'rgba(255,255,255,0.2)',borderRadius:12,border:'none',cursor:'pointer',fontSize:18}}>📊</button>
        </div>
        <div style={{fontSize:20,fontWeight:800,color:'#fff',marginBottom:14}}>Trouvez vos <span style={{color:'#99f6e4'}}>talents</span> 🎯</div>
        <div style={{display:'flex',gap:10}}>
          <div style={{flex:1,height:46,background:'rgba(255,255,255,0.15)',borderRadius:14,display:'flex',alignItems:'center',gap:10,padding:'0 14px',border:'1.5px solid rgba(255,255,255,0.25)'}}>
            <span style={{fontSize:18}}>🔍</span>
            <input defaultValue="React Developer" style={{flex:1,border:'none',background:'transparent',fontSize:14,fontWeight:600,color:'#fff',outline:'none'}} placeholder="Compétence, poste..." />
          </div>
          <button style={{width:46,height:46,background:'rgba(255,255,255,0.2)',borderRadius:14,border:'none',cursor:'pointer',fontSize:20}}>⚙️</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{display:'flex',background:'#fff',margin:'0 16px',borderRadius:16,marginTop:-14,zIndex:2,position:'relative',boxShadow:'0 4px 16px rgba(13,148,136,0.12)',flexShrink:0,overflow:'hidden'}}>
        {[{n:'124',l:'Candidats',c:'#0D9488'},{n:'8',l:'Nouveaux',c:'#F59E0B'},{n:'3',l:'En entretien',c:'#16A34A'}].map((s,i)=>(
          <div key={i} style={{flex:1,padding:12,textAlign:'center',borderRight:i<2?'1px solid #CCFBF1':'none'}}>
            <div style={{fontSize:20,fontWeight:900,color:s.c,lineHeight:1}}>{s.n}</div>
            <div style={{fontSize:10,color:'#6B7280',fontWeight:700,marginTop:3}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Chips */}
      <div style={{display:'flex',gap:8,padding:'12px 16px 4px',overflowX:'auto',flexShrink:0}}>
        {FILTERS.map((f,i)=>(
          <button key={i} onClick={()=>setFilter(i)} style={{padding:'7px 13px',borderRadius:11,border:i===filter?'none':'2px solid #CCFBF1',background:i===filter?'#0D9488':'#fff',color:i===filter?'#fff':'#6B7280',fontSize:12,fontWeight:700,cursor:'pointer',whiteSpace:'nowrap',flexShrink:0,boxShadow:i===filter?'0 3px 10px rgba(13,148,136,0.25)':'none'}}>{f}</button>
        ))}
      </div>

      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 16px 8px',flexShrink:0}}>
        <span style={{fontSize:14,fontWeight:800,color:'#1a1a2e'}}><span style={{color:'#0D9488'}}>124</span> candidats trouvés</span>
        <button style={{background:'#fff',border:'1.5px solid #CCFBF1',borderRadius:10,padding:'5px 10px',fontSize:12,fontWeight:700,color:'#6B7280',cursor:'pointer'}}>⬇️ Meilleur match</button>
      </div>

      <div style={{flex:1,overflowY:'auto',padding:'4px 16px 16px',display:'flex',flexDirection:'column',gap:12}}>
        {CANDIDATS.map(c => (
          <div key={c.id} onClick={()=>navigate('/match-trouve')}
            style={{borderRadius:20,padding:16,cursor:'pointer',transition:'transform 0.2s',position:'relative',overflow:'hidden',
              background:c.top?`linear-gradient(135deg,#0F766E,#14B8A6)`:'#fff',
              boxShadow:'0 2px 12px rgba(13,148,136,0.1)'}}
            onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            {c.top && <div style={{position:'absolute',top:14,right:14,background:'#F59E0B',padding:'3px 8px',borderRadius:7,fontSize:9,fontWeight:900,color:'#fff',letterSpacing:0.5}}>⭐ TOP MATCH</div>}
            <div style={{display:'flex',gap:12,marginBottom:12,alignItems:'flex-start'}}>
              <div style={{width:52,height:52,borderRadius:16,background:`linear-gradient(135deg,${c.bg[0]},${c.bg[1]})`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,position:'relative',border:c.top?'2px solid rgba(255,255,255,0.4)':'none',flexShrink:0}}>
                {c.emoji}
                <div style={{position:'absolute',bottom:-2,right:-2,width:12,height:12,borderRadius:'50%',background:c.online?'#22C55E':'#9ca3af',border:'2px solid #fff'}} />
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:15,fontWeight:700,color:c.top?'#fff':'#1a1a2e'}}>{c.name}</div>
                <div style={{fontSize:12,color:c.top?'rgba(255,255,255,0.8)':'#0D9488',fontWeight:700,marginTop:2}}>{c.role}</div>
                <div style={{fontSize:11,color:c.top?'rgba(255,255,255,0.65)':'#6B7280',fontWeight:600,marginTop:3}}>📍 {c.loc}</div>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:6}}>
                {[liked[c.id]?'❤️':'🤍','💬'].map((icon,i)=>(
                  <button key={i} onClick={e=>{e.stopPropagation();if(i===0)setLiked(p=>({...p,[c.id]:!p[c.id]}))}}
                    style={{width:34,height:34,borderRadius:11,border:'none',cursor:'pointer',background:c.top?'rgba(255,255,255,0.2)':'#F0FDFA',fontSize:16}}>{icon}</button>
                ))}
              </div>
            </div>
            <MatchBar score={c.match} featured={c.top} />
            <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:10}}>
              {c.skills.map((s,i)=>(
                <div key={i} style={{padding:'4px 10px',borderRadius:8,background:c.top?'rgba(255,255,255,0.2)':'#F0FDFA'}}>
                  <span style={{fontSize:11,fontWeight:700,color:c.top?'#fff':'#0F766E'}}>{s}</span>
                </div>
              ))}
            </div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <div style={{padding:'4px 9px',borderRadius:8,background:c.dispo==='now'?(c.top?'rgba(255,255,255,0.2)':'#F0FDF4'):'#FFFBEB'}}>
                <span style={{fontSize:11,fontWeight:700,color:c.dispo==='now'?(c.top?'#86efac':'#16A34A'):'#92400e'}}>
                  {c.dispo==='now'?'✅ Disponible immédiatement':'⏳ Dispo dans 1 mois'}
                </span>
              </div>
              <div style={{padding:'7px 14px',borderRadius:10,background:c.top?'#fff':'#0D9488',boxShadow:'0 3px 10px rgba(13,148,136,0.25)'}}>
                <span style={{fontSize:12,fontWeight:800,color:c.top?'#0D9488':'#fff'}}>Voir →</span>
              </div>
            </div>
          </div>
        ))}
        <div style={{height:16}} />
      </div>

      <BottomNav active="Candidats" mode="employeur" />
    </div>
  )
}
