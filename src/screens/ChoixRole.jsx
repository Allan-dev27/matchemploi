// src/screens/ChoixRole.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ChoixRole() {
  const navigate = useNavigate();

  const Card = ({ gradient, icon, title, desc, features, cta, path }) => (
    <div onClick={() => navigate(path)} style={{ background:gradient, borderRadius:24, padding:22, cursor:'pointer', transition:'transform 0.2s, box-shadow 0.2s', boxShadow:'0 8px 32px rgba(0,0,0,0.15)' }}
      onMouseOver={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow='0 16px 40px rgba(0,0,0,0.2)'}}
      onMouseOut={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 8px 32px rgba(0,0,0,0.15)'}}>
      <div style={{ width:56, height:56, borderRadius:18, background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, marginBottom:14 }}>{icon}</div>
      <h2 style={{ fontSize:24, fontWeight:900, color:'#fff', marginBottom:8, fontFamily:'Poppins,sans-serif' }}>{title}</h2>
      <p style={{ fontSize:13, color:'rgba(255,255,255,0.85)', fontWeight:600, lineHeight:1.6, marginBottom:16 }}>{desc}</p>
      <div style={{ display:'flex', flexDirection:'column', gap:6, marginBottom:20 }}>
        {features.map((f,i) => <span key={i} style={{ fontSize:13, color:'rgba(255,255,255,0.9)', fontWeight:700 }}>{f}</span>)}
      </div>
      <div style={{ background:'rgba(255,255,255,0.2)', borderRadius:14, padding:'12px 16px', textAlign:'center', border:'1.5px solid rgba(255,255,255,0.35)' }}>
        <span style={{ fontSize:14, fontWeight:800, color:'#fff' }}>{cta}</span>
      </div>
    </div>
  );

  return (
    <div style={{ flex:1, position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(160deg,#deeaff 0%,#eaf6ff 50%,#d4f5e4 100%)', zIndex:0 }} />
      <div style={{ position:'relative', zIndex:1, padding:'16px 20px 32px', overflowY:'auto', height:'100%' }}>

        <button onClick={() => navigate(-1)} style={{ background:'none', border:'none', fontSize:15, fontWeight:700, color:'var(--blue)', cursor:'pointer', marginBottom:16, padding:'6px 0' }}>← Retour</button>

        <div className="anim-fade-down" style={{ textAlign:'center', marginBottom:28 }}>
          <div style={{ fontSize:48, marginBottom:10 }}>🤝</div>
          <h1 style={{ fontSize:32, fontWeight:900, color:'var(--text)', fontFamily:'Poppins,sans-serif' }}>Je suis…</h1>
          <p style={{ fontSize:14, color:'var(--gray)', fontWeight:600, marginTop:6 }}>Choisissez votre profil pour commencer</p>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div className="anim-fade-up delay-100">
            <Card
              gradient="linear-gradient(135deg,#1B4FD8,#3B82F6)"
              icon="👤" title="Candidat"
              desc="Je cherche un emploi et je veux être mis en relation avec les meilleures entreprises"
              features={['✅ Créer mon profil','🔍 Parcourir les offres','💚 Recevoir des matchs']}
              cta="Commencer comme candidat →"
              path="/profil"
            />
          </div>
          <div className="anim-fade-up delay-200">
            <Card
              gradient="linear-gradient(135deg,#0F766E,#14B8A6)"
              icon="🏢" title="Employeur"
              desc="Je recrute des talents et je veux trouver les meilleurs candidats pour mon équipe"
              features={['✅ Publier des offres','🔍 Chercher des candidats','📊 Tableau de bord RH']}
              cta="Commencer comme employeur →"
              path="/candidats"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
