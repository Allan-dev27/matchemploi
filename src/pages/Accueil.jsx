// src/pages/Accueil.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Accueil() {
  const navigate = useNavigate()
  return (
    <div className="page-enter" style={{flex:1,overflowY:'auto',background:'#fff',position:'relative'}}>
      <div style={{position:'absolute',top:0,left:0,right:0,height:420,background:'linear-gradient(160deg,#deeaff,#eaf6ff,#d4f5e4)',zIndex:0}} />
      <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',padding:'28px 28px 32px'}}>
        <div style={{display:'flex',flexDirection:'column',alignItems:'center',marginBottom:20}}>
          <div style={{width:88,height:88,background:'#fff',borderRadius:28,display:'flex',alignItems:'center',justifyContent:'center',fontSize:42,boxShadow:'0 8px 28px rgba(27,79,216,0.18)',marginBottom:12}}>🤝</div>
          <div style={{fontSize:30,fontWeight:900}}>
            <span style={{color:'#1B4FD8'}}>MATCH'</span><span style={{color:'#16A34A'}}>EMPLOI</span>
          </div>
          <div style={{fontSize:13,color:'#6B7280',fontWeight:600,marginTop:4}}>Trouvez votre match parfait</div>
        </div>

        <div style={{width:'100%',height:140,position:'relative',marginBottom:20}}>
          <div style={{position:'absolute',bottom:12,left:0,right:0,display:'flex',alignItems:'flex-end',justifyContent:'center',gap:6}}>
            {[[90,38,'#bdd4ff'],[130,50,'#93c5fd'],[70,44,'#bdd4ff'],[140,56,'#86efac'],[100,40,'#bdd4ff'],[60,36,'#fde68a']].map(([h,w,c],i)=>(
              <div key={i} style={{width:w,height:h,borderRadius:6,background:c,opacity:0.9}} />
            ))}
          </div>
          <div style={{position:'absolute',top:0,right:0,background:'#fff',borderRadius:16,padding:'6px 12px',display:'flex',alignItems:'center',gap:5,boxShadow:'0 4px 16px rgba(0,0,0,0.1)',fontSize:12,fontWeight:700}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:'#22C55E'}} />✅ Match trouvé !
          </div>
          <div style={{position:'absolute',top:20,left:-10,background:'#fff',borderRadius:16,padding:'6px 12px',display:'flex',alignItems:'center',gap:5,boxShadow:'0 4px 16px rgba(0,0,0,0.1)',fontSize:12,fontWeight:700}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:'#3B82F6'}} />🎯 1 240 offres
          </div>
        </div>

        <div style={{textAlign:'center',marginBottom:20}}>
          <h2 style={{fontSize:22,fontWeight:900,color:'#1a1a2e',lineHeight:1.3}}>L'emploi qui vous <span style={{color:'#1B4FD8'}}>correspond</span></h2>
          <p style={{fontSize:14,color:'#6B7280',fontWeight:600,marginTop:8,lineHeight:1.5}}>Candidats et employeurs connectés<br/>grâce à l'algorithme de matching</p>
        </div>

        <div style={{display:'flex',gap:10,width:'100%',marginBottom:24}}>
          {[{n:'12K+',l:'Candidats',c:'#1B4FD8'},{n:'3K+',l:'Entreprises',c:'#16A34A'},{n:'95%',l:'Satisfaction',c:'#F59E0B'}].map((s,i)=>(
            <div key={i} style={{flex:1,background:'#F4F6FF',borderRadius:14,padding:10,textAlign:'center'}}>
              <div style={{fontSize:18,fontWeight:900,color:s.c}}>{s.n}</div>
              <div style={{fontSize:10,color:'#6B7280',fontWeight:700,marginTop:3}}>{s.l}</div>
            </div>
          ))}
        </div>

        <div style={{width:'100%',display:'flex',flexDirection:'column',gap:14,marginBottom:20}}>
          <button onClick={()=>navigate('/login')} style={{width:'100%',height:56,borderRadius:18,border:'none',cursor:'pointer',background:'linear-gradient(135deg,#1B4FD8,#3B82F6)',color:'#fff',fontSize:16,fontWeight:800,boxShadow:'0 6px 20px rgba(27,79,216,0.38)',transition:'transform 0.15s'}}
            onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            🔑 Se Connecter
          </button>
          <button onClick={()=>navigate('/choix-role')} style={{width:'100%',height:56,borderRadius:18,border:'none',cursor:'pointer',background:'linear-gradient(135deg,#16A34A,#22C55E)',color:'#fff',fontSize:16,fontWeight:800,boxShadow:'0 6px 20px rgba(34,197,94,0.35)',transition:'transform 0.15s'}}
            onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            ✨ Créer un Compte Gratuit
          </button>
        </div>

        <div style={{background:'#F0FDF4',border:'1.5px solid #bbf7d0',borderRadius:16,padding:'12px 16px',width:'100%',textAlign:'center'}}>
          <p style={{fontSize:12,fontWeight:700,color:'#16A34A',marginBottom:8}}>⚡ Tester sans inscription</p>
          <div style={{display:'flex',gap:8}}>
            <button onClick={()=>navigate('/login')} style={{flex:1,padding:'8px',borderRadius:10,border:'1.5px solid #86efac',background:'#fff',cursor:'pointer',fontSize:12,fontWeight:700,color:'#16A34A'}}>👤 Démo Candidat</button>
            <button onClick={()=>navigate('/login')} style={{flex:1,padding:'8px',borderRadius:10,border:'1.5px solid #86efac',background:'#fff',cursor:'pointer',fontSize:12,fontWeight:700,color:'#16A34A'}}>🏢 Démo Employeur</button>
          </div>
        </div>
      </div>
    </div>
  )
}
