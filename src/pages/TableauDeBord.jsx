// src/pages/TableauDeBord.jsx
import React, { useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

const PIPELINE = [
  {label:'Candidatures',value:124,pct:100,color:'linear-gradient(90deg,#0F766E,#0D9488)'},
  {label:'Présélection', value:89, pct:72, color:'linear-gradient(90deg,#1B4FD8,#3B82F6)'},
  {label:'Matchs actifs',value:47, pct:38, color:'linear-gradient(90deg,#7C3AED,#a855f7)'},
  {label:'Entretiens',   value:8,  pct:18, color:'linear-gradient(90deg,#d97706,#F59E0B)'},
  {label:'Recrutés',     value:3,  pct:6,  color:'linear-gradient(90deg,#16A34A,#22C55E)'},
]
const CHART = [{d:'Lun',v:28,m:18},{d:'Mar',v:36,m:24},{d:'Mer',v:44,m:30},{d:'Jeu',v:32,m:20},{d:'Ven',v:48,m:36},{d:'Sam',v:22,m:14},{d:'Dim',v:16,m:10}]
const OFFRES = [
  {icon:'🌐',title:'Développeur Full-Stack React',meta:'Paris · CDI · 2j',apps:47,status:'active'},
  {icon:'🎨',title:'UX/UI Designer Senior',meta:'Remote · CDI · 5j',apps:32,status:'active'},
  {icon:'📊',title:'Data Analyst Python',meta:'Lyon · CDD · 1 sem',apps:18,status:'paused'},
]
const ACTIVITY = [
  {emoji:'👩',bg:'linear-gradient(135deg,#fde68a,#fb923c)',name:'Sarah Dupont',  desc:'A postulé au poste Full-Stack React — Match 96% 🔥',time:'Il y a 2h',  tag:'Nouveau',   tBg:'#F0FDF4',tC:'#16A34A'},
  {emoji:'👨',bg:'linear-gradient(135deg,#bfdbfe,#3b82f6)',name:'Paul Leroy',    desc:'A envoyé un message suite au match React',           time:'Il y a 4h',  tag:'Message',   tBg:'#EEF2FF',tC:'#1B4FD8'},
  {emoji:'👩',bg:'linear-gradient(135deg,#d9f99d,#4ade80)',name:'Julie Martin',  desc:"A consulté votre offre UX/UI Designer — Match 82%",  time:'Il y a 6h',  tag:'Visite',    tBg:'#F5F3FF',tC:'#6D28D9'},
  {emoji:'👨',bg:'linear-gradient(135deg,#e9d5ff,#a855f7)',name:'Thomas Bernard',desc:'Entretien confirmé — Demain 14h 🎤',                 time:'Il y a 1j',  tag:'Entretien', tBg:'#F0FDF4',tC:'#16A34A'},
]

function PipeBar({ item, delay }) {
  const ref = useRef(null)
  useEffect(()=>{ setTimeout(()=>{ if(ref.current) ref.current.style.width=`${item.pct}%` }, delay) },[])
  return (
    <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
      <span style={{fontSize:12,fontWeight:700,color:'#6B7280',width:90}}>{item.label}</span>
      <div style={{flex:1,height:10,background:'#F0FDFA',borderRadius:10,overflow:'hidden'}}>
        <div ref={ref} style={{height:'100%',background:item.color,borderRadius:10,width:'0%',transition:'width 0.9s ease'}} />
      </div>
      <span style={{fontSize:13,fontWeight:900,color:'#1a1a2e',width:28,textAlign:'right'}}>{item.value}</span>
    </div>
  )
}

function ChartBars() {
  const refs = useRef([])
  const refs2 = useRef([])
  const max = Math.max(...CHART.map(c=>c.v))
  useEffect(()=>{
    CHART.forEach((_,i)=>{
      setTimeout(()=>{
        if(refs.current[i])  refs.current[i].style.height  = `${(CHART[i].v/max)*48}px`
        if(refs2.current[i]) refs2.current[i].style.height = `${(CHART[i].m/max)*48}px`
      }, 100+i*80)
    })
  },[])
  return (
    <div>
      <div style={{display:'flex',gap:4,alignItems:'flex-end',height:52,marginBottom:6}}>
        {CHART.map((c,i)=>(
          <div key={i} style={{flex:1,display:'flex',gap:2,alignItems:'flex-end',justifyContent:'center'}}>
            <div ref={el=>refs.current[i]=el}  style={{width:10,borderRadius:3,background:'#14B8A6',height:0,transition:'height 0.8s ease'}} />
            <div ref={el=>refs2.current[i]=el} style={{width:10,borderRadius:3,background:'#22C55E',height:0,transition:'height 0.8s ease 0.1s'}} />
          </div>
        ))}
      </div>
      <div style={{display:'flex',gap:4}}>
        {CHART.map((c,i)=><div key={i} style={{flex:1,textAlign:'center',fontSize:9,fontWeight:700,color:'#6B7280'}}>{c.d}</div>)}
      </div>
      <div style={{display:'flex',gap:16,marginTop:10}}>
        {[{c:'#14B8A6',l:'Candidatures'},{c:'#22C55E',l:'Matchs'}].map((l,i)=>(
          <div key={i} style={{display:'flex',alignItems:'center',gap:5}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:l.c}} />
            <span style={{fontSize:11,fontWeight:700,color:'#6B7280'}}>{l.l}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TableauDeBord() {
  const navigate = useNavigate()
  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',background:'#F0FDFA'}}>
      {/* Header */}
      <div style={{background:'linear-gradient(135deg,#0F766E,#0D9488)',padding:'12px 20px 28px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:18}}>
          <div>
            <div style={{fontSize:13,color:'rgba(255,255,255,0.7)',fontWeight:600}}>Bonjour Martin 👋</div>
            <div style={{fontSize:20,fontWeight:800,color:'#fff'}}>Tableau de <span style={{color:'#99f6e4'}}>Bord</span></div>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button style={{width:38,height:38,background:'rgba(255,255,255,0.15)',borderRadius:12,border:'none',cursor:'pointer',fontSize:18}}>🔔</button>
            <button onClick={()=>navigate('/')} style={{width:38,height:38,background:'rgba(255,255,255,0.15)',borderRadius:12,border:'none',cursor:'pointer',fontSize:18}} title="Déconnexion">🚪</button>
          </div>
        </div>
        <div style={{display:'flex',gap:10}}>
          {[{icon:'👥',n:'124',l:'Candidatures',d:'▲ +18',up:true,screen:'/recherche-candidats'},
            {icon:'💚',n:'47', l:'Matchs',      d:'▲ +6', up:true,screen:'/recherche-candidats'},
            {icon:'🎤',n:'8',  l:'Entretiens',  d:'▼ -2', up:false,screen:null}
          ].map((k,i)=>(
            <div key={i} onClick={()=>k.screen&&navigate(k.screen)} style={{flex:1,background:'rgba(255,255,255,0.14)',borderRadius:14,padding:10,textAlign:'center',border:'1px solid rgba(255,255,255,0.2)',cursor:k.screen?'pointer':'default',transition:'transform 0.15s'}}
              onMouseOver={e=>k.screen&&(e.currentTarget.style.transform='translateY(-2px)')} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
              <div style={{fontSize:18,marginBottom:4}}>{k.icon}</div>
              <div style={{fontSize:22,fontWeight:800,color:'#fff',lineHeight:1}}>{k.n}</div>
              <div style={{fontSize:10,color:'rgba(255,255,255,0.7)',fontWeight:700,marginTop:3}}>{k.l}</div>
              <div style={{fontSize:9,fontWeight:800,marginTop:4,color:k.up?'#86efac':'#fca5a5'}}>{k.d}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{flex:1,overflowY:'auto',padding:'2px 16px 16px',marginTop:-14,display:'flex',flexDirection:'column',gap:12}}>

        {/* Pipeline */}
        <Card title="📊 Pipeline de recrutement" action="Détails →" onAction={()=>navigate('/recherche-candidats')}>
          {PIPELINE.map((item,i)=><PipeBar key={i} item={item} delay={100+i*100} />)}
        </Card>

        {/* Graphique */}
        <Card title="📈 Activité cette semaine" action="Ce mois →">
          <ChartBars />
        </Card>

        {/* Offres */}
        <Card title="💼 Offres actives" action="Tout voir →" onAction={()=>navigate('/recherche-offres')}>
          {OFFRES.map((o,i,a)=>(
            <div key={i} style={{display:'flex',alignItems:'center',gap:10,padding:'10px 0',borderBottom:i<a.length-1?'1px solid #CCFBF1':'none'}}>
              <div style={{width:40,height:40,borderRadius:12,background:'#F0FDFA',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20}}>{o.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:800,color:'#1a1a2e'}}>{o.title}</div>
                <div style={{fontSize:11,color:'#6B7280',fontWeight:600,marginTop:2}}>{o.meta}</div>
              </div>
              <div style={{textAlign:'right'}}>
                <div style={{padding:'3px 8px',borderRadius:7,background:o.status==='active'?'#F0FDF4':'#FFFBEB',fontSize:10,fontWeight:800,color:o.status==='active'?'#16A34A':'#92400e',marginBottom:4}}>
                  {o.status==='active'?'● Active':'⏸ Pausée'}
                </div>
                <div style={{fontSize:11,fontWeight:700,color:'#0D9488'}}>{o.apps} candidats</div>
              </div>
            </div>
          ))}
        </Card>

        {/* Activité */}
        <Card title="⚡ Activité récente" action="Tout voir →" onAction={()=>navigate('/recherche-candidats')}>
          {ACTIVITY.map((a,i,arr)=>(
            <div key={i} onClick={()=>navigate('/match-trouve')} style={{display:'flex',gap:10,padding:'8px 0',borderBottom:i<arr.length-1?'1px solid #CCFBF1':'none',alignItems:'flex-start',cursor:'pointer',transition:'opacity 0.2s'}}
              onMouseOver={e=>e.currentTarget.style.opacity='0.8'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>
              <div style={{width:38,height:38,borderRadius:12,background:a.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,flexShrink:0}}>{a.emoji}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:800,color:'#1a1a2e'}}>{a.name}</div>
                <div style={{fontSize:12,color:'#6B7280',fontWeight:600,marginTop:2,lineHeight:1.4}}>{a.desc}</div>
                <div style={{fontSize:10,color:'#6B7280',fontWeight:700,marginTop:3}}>⏱ {a.time}</div>
              </div>
              <div style={{padding:'3px 8px',borderRadius:7,background:a.tBg,flexShrink:0}}><span style={{fontSize:10,fontWeight:800,color:a.tC}}>{a.tag}</span></div>
            </div>
          ))}
        </Card>
        <div style={{height:8}} />
      </div>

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
