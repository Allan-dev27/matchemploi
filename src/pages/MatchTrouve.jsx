// src/pages/MatchTrouve.jsx
import React, { useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const SKILLS = [
  {l:'React',s:98,c:'#16A34A'},{l:'JavaScript',s:95,c:'#16A34A'},
  {l:'Node.js',s:88,c:'#1B4FD8'},{l:'PostgreSQL',s:82,c:'#1B4FD8'},{l:'Git / CI',s:75,c:'#F59E0B'},
]

function SkillBar({ label, score, color, delay }) {
  const ref = useRef(null)
  useEffect(() => {
    setTimeout(() => { if (ref.current) ref.current.style.width = `${score}%` }, delay)
  }, [])
  return (
    <div style={{display:'flex',alignItems:'center',gap:10,padding:'8px 0',borderBottom:'1px solid #E5E9FF'}}>
      <span style={{fontSize:13,fontWeight:700,color:'#1a1a2e',width:90}}>{label}</span>
      <div style={{flex:1,height:8,background:'#F4F6FF',borderRadius:10,overflow:'hidden'}}>
        <div ref={ref} style={{height:'100%',background:color,borderRadius:10,width:'0%',transition:'width 0.9s ease'}} />
      </div>
      <span style={{fontSize:12,fontWeight:900,color,width:36,textAlign:'right'}}>{score}%</span>
    </div>
  )
}

export default function MatchTrouve() {
  const navigate = useNavigate()
  const heartRef = useRef(null)

  useEffect(() => {
    let t = 0
    const id = setInterval(() => {
      t++
      if (heartRef.current) {
        const s = t % 30 < 10 ? 1 + Math.sin((t % 10) / 10 * Math.PI) * 0.15 : 1
        heartRef.current.style.transform = `scale(${s})`
      }
    }, 40)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',background:'#F4F6FF'}}>
      {/* Hero */}
      <div style={{background:'linear-gradient(160deg,#0f2fa8,#1B4FD8,#2563eb)',padding:'12px 20px 24px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
          <button onClick={()=>navigate(-1)} style={{width:36,height:36,background:'rgba(255,255,255,0.15)',borderRadius:12,border:'none',cursor:'pointer',color:'#fff',fontSize:18,fontWeight:700}}>←</button>
          <span style={{fontSize:17,fontWeight:700,color:'#fff'}}>Match Trouvé !</span>
          <button style={{width:36,height:36,background:'rgba(255,255,255,0.15)',borderRadius:12,border:'none',cursor:'pointer',fontSize:18}}>📤</button>
        </div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:20,marginBottom:16}}>
          <div style={{textAlign:'center'}}>
            <div style={{width:76,height:76,borderRadius:24,background:'rgba(255,200,80,0.9)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:36,border:'3px solid rgba(255,255,255,0.4)',margin:'0 auto 8px'}}>👩</div>
            <div style={{fontSize:13,fontWeight:800,color:'#fff'}}>Sarah{'\n'}Dupont</div>
            <div style={{fontSize:11,color:'rgba(255,255,255,0.7)',fontWeight:600}}>Dev Full-Stack</div>
          </div>
          <div style={{textAlign:'center'}}>
            <div ref={heartRef} style={{width:56,height:56,background:'#fff',borderRadius:28,display:'flex',alignItems:'center',justifyContent:'center',fontSize:28,margin:'0 auto',transition:'transform 0.04s'}}>💚</div>
            <div style={{fontSize:12,fontWeight:900,color:'#22C55E',marginTop:6}}>96%</div>
          </div>
          <div style={{textAlign:'center'}}>
            <div style={{width:76,height:76,borderRadius:24,background:'rgba(165,243,252,0.9)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:36,border:'3px solid rgba(255,255,255,0.4)',margin:'0 auto 8px'}}>🌐</div>
            <div style={{fontSize:13,fontWeight:800,color:'#fff'}}>Martin{'\n'}Dupuis</div>
            <div style={{fontSize:11,color:'rgba(255,255,255,0.7)',fontWeight:600}}>Recruteur RH</div>
          </div>
        </div>
        <div style={{background:'#16A34A',padding:12,borderRadius:14,textAlign:'center'}}>
          <div style={{fontSize:20,fontWeight:800,color:'#fff'}}>🎉 Match Parfait !</div>
          <div style={{fontSize:13,color:'rgba(255,255,255,0.85)',fontWeight:600,marginTop:3}}>Vous correspondez à 96% à ce poste</div>
        </div>
      </div>

      <div style={{flex:1,overflowY:'auto',padding:'16px 16px 0',display:'flex',flexDirection:'column',gap:12}}>

        {/* Entreprise */}
        <div style={{background:'#fff',borderRadius:20,padding:16,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}>
          <div style={{display:'flex',gap:12,marginBottom:14}}>
            <div style={{width:52,height:52,borderRadius:16,background:'#a5f3fc',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26}}>🌐</div>
            <div style={{flex:1}}>
              <div style={{fontSize:17,fontWeight:700,color:'#1a1a2e'}}>Réussites Web Agency</div>
              <div style={{fontSize:12,color:'#16A34A',fontWeight:700}}>✅ Entreprise vérifiée</div>
              <div style={{fontSize:12,color:'#6B7280',fontWeight:600,marginTop:2}}>🏙️ Paris · 50–200 employés</div>
            </div>
          </div>
          <div style={{display:'flex',gap:8,marginBottom:14}}>
            {[{n:'4.8',l:'⭐ Note'},{n:'12',l:'Postes'},{n:'98%',l:'Réponse'}].map((s,i)=>(
              <div key={i} style={{flex:1,background:'#F4F6FF',borderRadius:12,padding:10,textAlign:'center'}}>
                <div style={{fontSize:18,fontWeight:900,color:'#1B4FD8'}}>{s.n}</div>
                <div style={{fontSize:10,color:'#6B7280',fontWeight:700,marginTop:2}}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{fontSize:16,fontWeight:700,color:'#1a1a2e',marginBottom:8}}>Développeur Full-Stack React</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:7,marginBottom:10}}>
            {[['💼 CDI','#EEF2FF','#1B4FD8'],['📍 Paris 9e','#F0FDF4','#16A34A'],['💰 48–55k€','#FFFBEB','#92400e'],['🏠 Hybride','#F5F3FF','#6D28D9']].map(([t,bg,c],i)=>(
              <div key={i} style={{padding:'5px 11px',borderRadius:9,background:bg}}><span style={{fontSize:12,fontWeight:700,color:c}}>{t}</span></div>
            ))}
          </div>
          <div style={{fontSize:13,color:'#6B7280',fontWeight:600,lineHeight:1.5}}>
            Nous recherchons un développeur Full-Stack passionné pour rejoindre notre équipe produit avec une stack React / Node.js / PostgreSQL dans un environnement agile et bienveillant.
          </div>
        </div>

        {/* Skills */}
        <div style={{background:'#fff',borderRadius:20,padding:16,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}>
          <div style={{fontSize:15,fontWeight:800,color:'#1a1a2e',marginBottom:14}}>⚡ Compatibilité des compétences</div>
          {SKILLS.map((s,i)=><SkillBar key={i} label={s.l} score={s.s} color={s.c} delay={100+i*100} />)}
        </div>

        {/* Recruteur */}
        <div style={{background:'#fff',borderRadius:20,padding:16,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}>
          <div style={{fontSize:15,fontWeight:800,color:'#1a1a2e',marginBottom:14}}>👨‍💼 Votre recruteur</div>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:52,height:52,borderRadius:16,background:'#bfdbfe',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26}}>👨</div>
            <div style={{flex:1}}>
              <div style={{fontSize:15,fontWeight:800,color:'#1a1a2e'}}>Martin Dupuis</div>
              <div style={{fontSize:12,color:'#3B82F6',fontWeight:700}}>Head of Talent Acquisition</div>
              <div style={{fontSize:11,color:'#6B7280',fontWeight:600,marginTop:2}}>⚡ Répond en moins de 2h</div>
            </div>
            <div style={{background:'#F0FDF4',padding:'4px 8px',borderRadius:8}}><span style={{fontSize:11,fontWeight:800,color:'#16A34A'}}>En ligne</span></div>
          </div>
        </div>
        <div style={{height:8}} />
      </div>

      {/* CTA */}
      <div style={{padding:16,display:'flex',flexDirection:'column',gap:10,background:'#F4F6FF',flexShrink:0}}>
        <button onClick={()=>alert('💬 Messagerie bientôt disponible !')} style={{width:'100%',height:54,borderRadius:16,border:'none',cursor:'pointer',background:'linear-gradient(135deg,#16A34A,#22C55E)',color:'#fff',fontSize:15,fontWeight:800,boxShadow:'0 6px 20px rgba(34,197,94,0.35)',transition:'transform 0.15s'}}
          onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
          💬 Démarrer la conversation
        </button>
        <button onClick={()=>navigate('/tableau-de-bord')} style={{width:'100%',height:54,borderRadius:16,cursor:'pointer',background:'#fff',border:'2px solid #E5E9FF',fontSize:15,fontWeight:800,color:'#1B4FD8',transition:'transform 0.15s'}}
          onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
          🏢 Voir le profil de l'entreprise
        </button>
        <button onClick={()=>navigate('/recherche-offres')} style={{background:'none',border:'none',cursor:'pointer',fontSize:13,color:'#6B7280',fontWeight:700,padding:'4px 0'}}>← Voir d'autres offres</button>
      </div>
    </div>
  )
}
