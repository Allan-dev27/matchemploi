// src/pages/ProfilCandidat.jsx
import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { profilesDB } from '../store/db'
import BottomNav from '../components/BottomNav'

const SKILL_OPTIONS = ['React','JavaScript','TypeScript','Vue.js','Angular','Node.js','Python','Django','PHP','Java','PostgreSQL','MySQL','MongoDB','Docker','AWS','Git','Figma','UX/UI','Mobile','Kotlin','Swift']

export default function ProfilCandidat() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const barRef = useRef(null)
  const [tab, setTab] = useState('Infos')
  const [editing, setEditing] = useState(false)
  const [toast, setToast] = useState('')
  const [form, setForm] = useState({
    bio:'', poste:'', lieu:'', salaire:'', dispo:'now',
    skills:[], remote:true, partiel:false
  })

  useEffect(() => {
    const profil = profilesDB.get(user.userId)
    if (profil) {
      setForm(f=>({...f,
        bio:    profil.bio    || '',
        poste:  profil.role   || '',
        lieu:   profil.lieu   || '',
        salaire:profil.salaire|| '',
        dispo:  profil.dispo  || 'now',
        skills: profil.skills || [],
        remote: profil.remote !== false,
        partiel:profil.partiel || false,
      }))
    }
    setTimeout(() => { if(barRef.current) barRef.current.style.width = `${completion}%` }, 200)
  }, [])

  const completion = Math.min(100, 30
    + (form.bio?15:0) + (form.poste?10:0) + (form.lieu?10:0)
    + (form.skills.length>0?20:0) + (form.salaire?10:0) + 5)

  const save = () => {
    profilesDB.save(user.userId, {
      bio:form.bio, role:form.poste, lieu:form.lieu,
      salaire:form.salaire, dispo:form.dispo,
      skills:form.skills, remote:form.remote, partiel:form.partiel,
      avatar:'👤', avatarBg:'#bdd4ff', nom:user.nom
    })
    setEditing(false)
    setToast('✅ Profil sauvegardé !')
    setTimeout(()=>setToast(''),3000)
  }

  const toggleSkill = (s) => setForm(f=>({ ...f, skills: f.skills.includes(s) ? f.skills.filter(x=>x!==s) : [...f.skills, s] }))

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      {toast && <div style={{position:'absolute',top:60,left:16,right:16,background:'#1a1a2e',color:'#fff',borderRadius:14,padding:'12px 16px',fontSize:13,fontWeight:700,zIndex:99,textAlign:'center',boxShadow:'0 4px 20px rgba(0,0,0,0.2)'}}>{toast}</div>}

      {/* Header */}
      <div style={{background:'linear-gradient(135deg,#1B4FD8,#3B82F6)',padding:'12px 20px 24px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
          <button onClick={()=>navigate(-1)} style={{width:36,height:36,background:'rgba(255,255,255,0.18)',borderRadius:12,border:'none',cursor:'pointer',color:'#fff',fontSize:18,fontWeight:700}}>←</button>
          <span style={{fontSize:17,fontWeight:700,color:'#fff'}}>Mon Profil</span>
          <button onClick={logout} style={{width:36,height:36,background:'rgba(255,255,255,0.18)',borderRadius:12,border:'none',cursor:'pointer',fontSize:18}} title="Déconnexion">🚪</button>
        </div>
        <div style={{display:'flex',gap:14,marginBottom:14}}>
          <div style={{width:68,height:68,borderRadius:22,background:'rgba(255,200,80,0.9)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32,border:'3px solid rgba(255,255,255,0.5)',flexShrink:0}}>👤</div>
          <div>
            <div style={{fontSize:19,fontWeight:700,color:'#fff'}}>{user.nom}</div>
            <div style={{fontSize:13,color:'rgba(255,255,255,0.8)',fontWeight:600,marginTop:3}}>{form.poste||'💼 Ajoutez votre poste'}</div>
            <div style={{fontSize:12,color:'rgba(255,255,255,0.6)',fontWeight:600,marginTop:3}}>📧 {user.email}</div>
          </div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:10,background:'rgba(255,255,255,0.15)',borderRadius:16,padding:'8px 12px'}}>
          <span style={{fontSize:12,color:'rgba(255,255,255,0.85)',fontWeight:700,whiteSpace:'nowrap'}}>Profil : {completion}%</span>
          <div style={{flex:1,height:6,background:'rgba(255,255,255,0.2)',borderRadius:10,overflow:'hidden'}}>
            <div ref={barRef} style={{height:'100%',background:'#22C55E',borderRadius:10,width:'0%',transition:'width 1.2s ease'}} />
          </div>
          {!editing && <button onClick={()=>setEditing(true)} style={{background:'rgba(255,255,255,0.2)',border:'none',borderRadius:8,padding:'4px 10px',cursor:'pointer',fontSize:11,fontWeight:700,color:'#fff'}}>✏️ Modifier</button>}
          {editing  && <button onClick={save} style={{background:'#22C55E',border:'none',borderRadius:8,padding:'4px 10px',cursor:'pointer',fontSize:11,fontWeight:700,color:'#fff'}}>💾 Sauver</button>}
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:'flex',background:'#fff',padding:5,margin:'0 16px',borderRadius:16,marginTop:-12,position:'relative',zIndex:2,boxShadow:'0 4px 16px rgba(27,79,216,0.1)',flexShrink:0}}>
        {['Infos','Compétences','Préférences'].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{flex:1,height:36,borderRadius:12,border:'none',cursor:'pointer',fontSize:12,fontWeight:700,background:tab===t?'#1B4FD8':'transparent',color:tab===t?'#fff':'#6B7280',transition:'all 0.2s'}}>{t}</button>
        ))}
      </div>

      <div style={{flex:1,overflowY:'auto',padding:16,display:'flex',flexDirection:'column',gap:12}}>

        {tab === 'Infos' && (
          <>
            <Card title="👤 Informations personnelles">
              <Field label="Nom complet" value={user.nom} readonly />
              <Field label="Email" value={user.email} readonly />
              {editing ? (
                <>
                  <EditField label="Poste / titre" value={form.poste} onChange={v=>setForm(f=>({...f,poste:v}))} placeholder="Ex: Développeur Full-Stack" />
                  <EditField label="Ville" value={form.lieu} onChange={v=>setForm(f=>({...f,lieu:v}))} placeholder="Ex: Paris" />
                  <EditField label="Bio" value={form.bio} onChange={v=>setForm(f=>({...f,bio:v}))} placeholder="Décrivez-vous en quelques mots..." textarea />
                </>
              ) : (
                <>
                  <Field label="Poste" value={form.poste||'—'} />
                  <Field label="Ville" value={form.lieu||'—'} />
                  {form.bio && <Field label="Bio" value={form.bio} />}
                </>
              )}
            </Card>
            <button onClick={()=>navigate('/recherche-offres')} style={{width:'100%',height:52,borderRadius:18,border:'none',cursor:'pointer',background:'linear-gradient(135deg,#1B4FD8,#3B82F6)',color:'#fff',fontSize:15,fontWeight:800,boxShadow:'0 6px 20px rgba(27,79,216,0.35)'}}>
              🔍 Voir les offres →
            </button>
          </>
        )}

        {tab === 'Compétences' && (
          <Card title={`⚡ Mes compétences (${form.skills.length})`}>
            <div style={{fontSize:13,color:'#6B7280',fontWeight:600,marginBottom:12}}>
              {editing ? 'Sélectionnez vos compétences :' : form.skills.length === 0 ? 'Aucune compétence ajoutée' : 'Vos compétences :'}
            </div>
            {editing ? (
              <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                {SKILL_OPTIONS.map(s=>{
                  const sel = form.skills.includes(s)
                  return (
                    <button key={s} onClick={()=>toggleSkill(s)} style={{padding:'7px 14px',borderRadius:12,border:`2px solid ${sel?'#1B4FD8':'#E5E9FF'}`,background:sel?'#1B4FD8':'#fff',color:sel?'#fff':'#6B7280',fontSize:13,fontWeight:700,cursor:'pointer',transition:'all 0.2s'}}>
                      {sel?'✓ ':''}{s}
                    </button>
                  )
                })}
              </div>
            ) : (
              <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                {form.skills.length===0 && <button onClick={()=>setEditing(true)} style={{padding:'8px 16px',borderRadius:12,border:'2px dashed #E5E9FF',background:'transparent',color:'#6B7280',fontSize:13,fontWeight:700,cursor:'pointer'}}>+ Ajouter des compétences</button>}
                {form.skills.map((s,i)=>(
                  <div key={i} style={{padding:'7px 14px',borderRadius:12,background:'#EEF2FF'}}>
                    <span style={{fontSize:13,fontWeight:700,color:'#1B4FD8'}}>{s}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {tab === 'Préférences' && (
          <Card title="🎯 Préférences emploi">
            {editing ? (
              <>
                <EditField label="Salaire souhaité" value={form.salaire} onChange={v=>setForm(f=>({...f,salaire:v}))} placeholder="Ex: 42–50k€" />
                <div style={{marginTop:12,display:'flex',flexDirection:'column',gap:10}}>
                  {[{k:'remote',l:'Télétravail accepté'},{k:'partiel',l:'Temps partiel OK'}].map(p=>(
                    <div key={p.k} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid #E5E9FF'}}>
                      <span style={{fontSize:14,fontWeight:700,color:'#1a1a2e'}}>{p.l}</span>
                      <div onClick={()=>setForm(f=>({...f,[p.k]:!f[p.k]}))}
                        style={{width:44,height:26,borderRadius:13,background:form[p.k]?'#22C55E':'#d1d5db',position:'relative',cursor:'pointer',transition:'background 0.2s'}}>
                        <div style={{position:'absolute',top:3,left:form[p.k]?21:3,width:20,height:20,background:'#fff',borderRadius:'50%',boxShadow:'0 2px 4px rgba(0,0,0,0.15)',transition:'left 0.2s'}} />
                      </div>
                    </div>
                  ))}
                  <div style={{display:'flex',gap:8}}>
                    {['now','soon'].map(d=>(
                      <button key={d} onClick={()=>setForm(f=>({...f,dispo:d}))} style={{flex:1,padding:'10px',borderRadius:12,border:`2px solid ${form.dispo===d?'#22C55E':'#E5E9FF'}`,background:form.dispo===d?'#F0FDF4':'#fff',cursor:'pointer',fontSize:12,fontWeight:700,color:form.dispo===d?'#16A34A':'#6B7280'}}>
                        {d==='now'?'✅ Disponible maintenant':'⏳ Dispo dans 1 mois'}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <Field label="Salaire souhaité" value={form.salaire||'—'} />
                <Field label="Disponibilité" value={form.dispo==='now'?'✅ Disponible maintenant':'⏳ Dans 1 mois'} />
                <Field label="Télétravail" value={form.remote?'✅ Oui':'❌ Non'} />
                <Field label="Temps partiel" value={form.partiel?'✅ Oui':'❌ Non'} />
                <button onClick={()=>setEditing(true)} style={{marginTop:8,width:'100%',padding:'10px',borderRadius:12,border:'2px dashed #E5E9FF',background:'transparent',cursor:'pointer',fontSize:13,fontWeight:700,color:'#6B7280'}}>✏️ Modifier mes préférences</button>
              </>
            )}
          </Card>
        )}

        <div style={{height:8}} />
      </div>

      <BottomNav active="Profil" mode="candidat" />
    </div>
  )
}

function Card({ title, children }) {
  return <div style={{background:'#fff',borderRadius:20,padding:16,boxShadow:'0 2px 12px rgba(27,79,216,0.07)'}}><div style={{fontSize:15,fontWeight:800,color:'#1a1a2e',marginBottom:14}}>{title}</div>{children}</div>
}
function Field({ label, value }) {
  return <div style={{padding:'8px 0',borderBottom:'1px solid #E5E9FF'}}><div style={{fontSize:11,color:'#9ca3af',fontWeight:700,marginBottom:2}}>{label}</div><div style={{fontSize:13,fontWeight:700,color:'#1a1a2e'}}>{value}</div></div>
}
function EditField({ label, value, onChange, placeholder, textarea }) {
  const style = {width:'100%',borderRadius:12,border:'2px solid #E5E9FF',padding:'8px 12px',fontSize:13,fontWeight:600,color:'#1a1a2e',outline:'none',background:'#F9FAFE',boxSizing:'border-box',fontFamily:'inherit',marginBottom:10}
  return (
    <div style={{marginBottom:4}}>
      <label style={{fontSize:12,fontWeight:700,color:'#6B7280',display:'block',marginBottom:4}}>{label}</label>
      {textarea
        ? <textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} rows={3} style={{...style,resize:'vertical'}} onFocus={e=>e.target.style.borderColor='#1B4FD8'} onBlur={e=>e.target.style.borderColor='#E5E9FF'} />
        : <input type="text" value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={style} onFocus={e=>e.target.style.borderColor='#1B4FD8'} onBlur={e=>e.target.style.borderColor='#E5E9FF'} />}
    </div>
  )
}
