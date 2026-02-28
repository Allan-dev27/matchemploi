// src/pages/ChoixRole.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ChoixRole() {
  const navigate = useNavigate()
  return (
    <div className="page-enter" style={{flex:1,overflowY:'auto',background:'linear-gradient(160deg,#deeaff,#eaf6ff,#d4f5e4)',padding:'16px 20px 24px'}}>
      <button onClick={()=>navigate(-1)} style={{background:'none',border:'none',fontSize:15,fontWeight:700,color:'#1B4FD8',cursor:'pointer',marginBottom:8,padding:'6px 0'}}>← Retour</button>
      <div style={{textAlign:'center',marginBottom:28}}>
        <div style={{fontSize:48,marginBottom:10}}>🤝</div>
        <h1 style={{fontSize:32,fontWeight:900,color:'#1a1a2e'}}>Je suis…</h1>
        <p style={{fontSize:14,color:'#6B7280',fontWeight:600,marginTop:6}}>Choisissez votre profil pour créer votre compte</p>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:16}}>
        {[
          {role:'candidat',color:'linear-gradient(135deg,#1B4FD8,#3B82F6)',shadow:'rgba(27,79,216,0.25)',icon:'👤',title:'Candidat',desc:"Je cherche un emploi et je veux être mis en relation avec les meilleures entreprises",features:['✅ Créer mon profil','🔍 Parcourir les offres','💚 Recevoir des matchs','📋 Postuler en 1 clic']},
          {role:'employeur',color:'linear-gradient(135deg,#0F766E,#14B8A6)',shadow:'rgba(13,148,136,0.25)',icon:'🏢',title:'Employeur',desc:"Je recrute des talents et je veux trouver les meilleurs candidats pour mon équipe",features:['✅ Publier des offres','🔍 Chercher des candidats','📊 Tableau de bord','💬 Messagerie intégrée']},
        ].map(r=>(
          <button key={r.role} onClick={()=>navigate(`/register?role=${r.role}`)} style={{background:r.color,borderRadius:24,padding:22,border:'none',cursor:'pointer',textAlign:'left',boxShadow:`0 8px 28px ${r.shadow}`,transition:'transform 0.2s'}}
            onMouseOver={e=>e.currentTarget.style.transform='translateY(-3px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            <div style={{width:56,height:56,borderRadius:18,background:'rgba(255,255,255,0.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:28,marginBottom:14}}>{r.icon}</div>
            <div style={{fontSize:24,fontWeight:900,color:'#fff',marginBottom:8}}>{r.title}</div>
            <div style={{fontSize:13,color:'rgba(255,255,255,0.85)',fontWeight:600,lineHeight:1.5,marginBottom:16}}>{r.desc}</div>
            <div style={{display:'flex',flexDirection:'column',gap:6,marginBottom:20}}>
              {r.features.map((f,i)=><div key={i} style={{fontSize:13,color:'rgba(255,255,255,0.9)',fontWeight:700}}>{f}</div>)}
            </div>
            <div style={{background:'rgba(255,255,255,0.2)',borderRadius:14,padding:'12px 16px',textAlign:'center',border:'1.5px solid rgba(255,255,255,0.35)'}}>
              <span style={{fontSize:14,fontWeight:800,color:'#fff'}}>Commencer comme {r.title.toLowerCase()} →</span>
            </div>
          </button>
        ))}
      </div>
      <div style={{textAlign:'center',marginTop:20}}>
        <span style={{fontSize:14,color:'#6B7280',fontWeight:600}}>Déjà un compte ? </span>
        <button onClick={()=>navigate('/login')} style={{background:'none',border:'none',cursor:'pointer',fontSize:14,fontWeight:800,color:'#1B4FD8'}}>Se connecter →</button>
      </div>
    </div>
  )
}
