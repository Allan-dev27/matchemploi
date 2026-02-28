// src/screens/MatchTrouve.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SkillBar({label,score,color}) {
  const [w,setW]=useState(0);
  useEffect(()=>{setTimeout(()=>setW(score),200)},[score]);
  return (
    <div style={{display:'flex',alignItems:'center',gap:10,paddingBlock:8,borderBottom:'1px solid var(--border)'}}>
      <span style={{fontSize:13,fontWeight:700,color:'var(--text)',width:90}}>{label}</span>
      <div style={{flex:1,height:8,background:'#F4F6FF',borderRadius:10,overflow:'hidden'}}>
        <div style={{height:'100%',width:`${w}%`,background:color,borderRadius:10,transition:'width 0.9s ease'}} />
      </div>
      <span style={{fontSize:12,fontWeight:900,color,width:36,textAlign:'right'}}>{score}%</span>
    </div>
  );
}

export default function MatchTrouve() {
  const navigate = useNavigate();
  return (
    <div style={{display:'flex',flexDirection:'column',flex:1,background:'#F4F6FF',overflow:'hidden'}}>
      <div style={{background:'linear-gradient(160deg,#0f2fa8,#1B4FD8,#2563eb)',padding:'20px 20px 28px',flexShrink:0,position:'relative',overflow:'hidden'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
          <button onClick={()=>navigate(-1)} style={{width:36,height:36,borderRadius:12,background:'rgba(255,255,255,0.15)',border:'none',color:'#fff',fontSize:18,fontWeight:700,cursor:'pointer'}}>←</button>
          <span style={{fontSize:17,fontWeight:700,color:'#fff',fontFamily:'Poppins,sans-serif'}}>Match Trouvé !</span>
          <button style={{width:36,height:36,borderRadius:12,background:'rgba(255,255,255,0.15)',border:'none',fontSize:18,cursor:'pointer'}}>📤</button>
        </div>

        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:0,marginBottom:16}}>
          {[{emoji:'👩',bg:'#fde68a',name:'Sarah\nDupont',role:'Dev Full-Stack'},{emoji:'🌐',bg:'#a5f3fc',name:'Martin\nDupuis',role:'Recruteur RH'}].map((p,i)=>(
            <React.Fragment key={i}>
              {i===1 && (
                <div style={{display:'flex',flexDirection:'column',alignItems:'center',paddingInline:12}}>
                  <div className="anim-heartbeat" style={{width:56,height:56,background:'#fff',borderRadius:28,display:'flex',alignItems:'center',justifyContent:'center',fontSize:28}}>💚</div>
                  <span style={{fontSize:12,fontWeight:900,color:'#22C55E',marginTop:6}}>96%</span>
                </div>
              )}
              <div className="anim-pop-in" style={{display:'flex',flexDirection:'column',alignItems:'center',gap:8,animationDelay:`${i*0.2}s`}}>
                <div style={{width:76,height:76,borderRadius:24,background:p.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:36,border:'3px solid rgba(255,255,255,0.4)'}}>
                  {p.emoji}
                </div>
                <span style={{fontSize:13,fontWeight:800,color:'#fff',textAlign:'center',whiteSpace:'pre-line'}}>{p.name}</span>
                <span style={{fontSize:11,color:'rgba(255,255,255,0.7)',fontWeight:600}}>{p.role}</span>
              </div>
            </React.Fragment>
          ))}
        </div>

        <div style={{background:'#16A34A',padding:12,borderRadius:14,textAlign:'center'}}>
          <div style={{fontSize:20,fontWeight:800,color:'#fff'}}>🎉 Match Parfait !</div>
          <div style={{fontSize:13,color:'rgba(255,255,255,0.85)',fontWeight:600,marginTop:3}}>Vous correspondez à 96% à ce poste</div>
        </div>
      </div>

      <div className="scroll-content">
        {/* Entreprise */}
        <div className="card">
          <div style={{display:'flex',gap:12,marginBottom:14,alignItems:'flex-start'}}>
            <div style={{width:52,height:52,borderRadius:16,background:'#a5f3fc',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26}}>🌐</div>
            <div style={{flex:1}}>
              <div style={{fontSize:17,fontWeight:700,color:'var(--text)',fontFamily:'Poppins,sans-serif'}}>Réussites Web Agency</div>
              <div style={{fontSize:12,color:'#16A34A',fontWeight:700}}>✅ Entreprise vérifiée</div>
              <div style={{fontSize:12,color:'var(--gray)',fontWeight:600,marginTop:2}}>🏙️ Paris · 50–200 employés</div>
            </div>
          </div>
          <div style={{display:'flex',gap:8,marginBottom:14}}>
            {[['4.8','⭐ Note'],['12','Postes'],['98%','Réponse']].map(([n,l],i)=>(
              <div key={i} style={{flex:1,background:'#F4F6FF',borderRadius:12,padding:10,textAlign:'center'}}>
                <div style={{fontSize:18,fontWeight:900,color:'var(--blue)'}}>{n}</div>
                <div style={{fontSize:10,color:'var(--gray)',fontWeight:700,marginTop:2}}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{fontSize:16,fontWeight:700,color:'var(--text)',marginBottom:8}}>Développeur Full-Stack React</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:7,marginBottom:10}}>
            {[['💼 CDI','#EEF2FF','var(--blue)'],['📍 Paris 9e','#F0FDF4','var(--green-dark)'],['💰 48–55k€','#FFFBEB','#92400e'],['🏠 Hybride','#F5F3FF','#6D28D9']].map(([t,bg,c],i)=>(
              <span key={i} style={{padding:'5px 11px',borderRadius:9,background:bg,color:c,fontSize:12,fontWeight:700}}>{t}</span>
            ))}
          </div>
          <p style={{fontSize:13,color:'var(--gray)',fontWeight:600,lineHeight:1.6}}>
            Nous recherchons un développeur Full-Stack passionné pour rejoindre notre équipe produit avec une stack React / Node.js / PostgreSQL dans un environnement agile et bienveillant.
          </p>
        </div>

        {/* Skills */}
        <div className="card">
          <div style={{fontSize:15,fontWeight:800,color:'var(--text)',marginBottom:14}}>⚡ Compatibilité des compétences</div>
          <SkillBar label="React"      score={98} color="#16A34A" />
          <SkillBar label="JavaScript" score={95} color="#16A34A" />
          <SkillBar label="Node.js"    score={88} color="var(--blue)" />
          <SkillBar label="PostgreSQL" score={82} color="var(--blue)" />
          <SkillBar label="Git / CI"   score={75} color="var(--orange)" />
        </div>

        {/* Recruteur */}
        <div className="card">
          <div style={{fontSize:15,fontWeight:800,color:'var(--text)',marginBottom:14}}>👨‍💼 Votre recruteur</div>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:52,height:52,borderRadius:16,background:'#bfdbfe',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26}}>👨</div>
            <div style={{flex:1}}>
              <div style={{fontSize:15,fontWeight:800,color:'var(--text)'}}>Martin Dupuis</div>
              <div style={{fontSize:12,color:'#3B82F6',fontWeight:700}}>Head of Talent Acquisition</div>
              <div style={{fontSize:11,color:'var(--gray)',fontWeight:600,marginTop:2}}>⚡ Répond en moins de 2h</div>
            </div>
            <span style={{background:'#F0FDF4',color:'#16A34A',fontSize:11,fontWeight:800,padding:'4px 8px',borderRadius:8}}>En ligne</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{padding:'0 16px 16px',display:'flex',flexDirection:'column',gap:10,flexShrink:0}}>
        <button className="btn btn-green" onClick={()=>alert('💬 Messagerie bientôt disponible !')}>💬 Démarrer la conversation</button>
        <button className="btn btn-white" onClick={()=>navigate('/dashboard')}>🏢 Voir le profil de l'entreprise</button>
        <button className="btn btn-ghost" onClick={()=>navigate('/offres')}>← Voir d'autres offres</button>
      </div>
    </div>
  );
}
