// src/pages/Register.jsx
import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [role, setRole] = useState(params.get('role') || 'candidat')
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ nom:'', email:'', password:'', confirm:'', entreprise:'' })
  const [error, setError] = useState('')

  const handle = (e) => {
    e.preventDefault()
    setError('')
    if (step === 1) { setStep(2); return }
    if (form.password !== form.confirm) { setError('Les mots de passe ne correspondent pas'); return }
    if (form.password.length < 6) { setError('Mot de passe trop court (6 caractères min)'); return }
    const res = register({ ...form, role })
    if (res.error) { setError(res.error); return }
    navigate('/')
  }

  return (
    <div className="page-enter" style={{flex:1,overflowY:'auto',background:'linear-gradient(160deg,#deeaff,#eaf6ff)',padding:'20px 24px'}}>

      <button onClick={()=>step===1?navigate('/choix-role'):setStep(1)} style={{background:'none',border:'none',cursor:'pointer',fontSize:15,fontWeight:700,color:'#1B4FD8',marginBottom:16,padding:'4px 0'}}>← Retour</button>

      <div style={{textAlign:'center',marginBottom:24}}>
        <div style={{fontSize:42,marginBottom:8}}>{role==='candidat'?'👤':'🏢'}</div>
        <h1 style={{fontSize:22,fontWeight:900,color:'#1a1a2e'}}>Créer un compte</h1>
        <p style={{fontSize:13,color:'#6B7280',fontWeight:600,marginTop:4}}>
          {role==='candidat' ? 'Candidat · Trouvez votre emploi idéal' : 'Employeur · Recrutez les meilleurs talents'}
        </p>
        {/* Stepper */}
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,marginTop:16}}>
          {[1,2].map(s=>(
            <React.Fragment key={s}>
              <div style={{width:28,height:28,borderRadius:'50%',background:s<=step?'#1B4FD8':'#E5E9FF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:800,color:s<=step?'#fff':'#6B7280'}}>{s}</div>
              {s<2 && <div style={{width:40,height:2,background:step>1?'#1B4FD8':'#E5E9FF',borderRadius:2}} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Sélection rôle */}
      <div style={{display:'flex',gap:8,marginBottom:20}}>
        {['candidat','employeur'].map(r=>(
          <button key={r} onClick={()=>setRole(r)} style={{flex:1,padding:'10px',borderRadius:14,border:`2px solid ${role===r?'#1B4FD8':'#E5E9FF'}`,background:role===r?'#EEF2FF':'#fff',cursor:'pointer',fontSize:13,fontWeight:700,color:role===r?'#1B4FD8':'#6B7280',transition:'all 0.2s'}}>
            {r==='candidat'?'👤 Candidat':'🏢 Employeur'}
          </button>
        ))}
      </div>

      <form onSubmit={handle} style={{display:'flex',flexDirection:'column',gap:14}}>
        {step === 1 && <>
          <Field label="👤 Nom complet" type="text" value={form.nom} onChange={v=>setForm(f=>({...f,nom:v}))} placeholder="Jean Dupont" required />
          <Field label="📧 Email" type="email" value={form.email} onChange={v=>setForm(f=>({...f,email:v}))} placeholder="jean@email.fr" required />
          {role==='employeur' && <Field label="🏢 Entreprise" type="text" value={form.entreprise} onChange={v=>setForm(f=>({...f,entreprise:v}))} placeholder="Ma Super Entreprise" required />}
        </>}
        {step === 2 && <>
          <Field label="🔒 Mot de passe" type="password" value={form.password} onChange={v=>setForm(f=>({...f,password:v}))} placeholder="6 caractères minimum" required />
          <Field label="🔒 Confirmer" type="password" value={form.confirm} onChange={v=>setForm(f=>({...f,confirm:v}))} placeholder="Répétez le mot de passe" required />
        </>}

        {error && <div style={{background:'#FFF1F2',border:'1.5px solid #fecdd3',borderRadius:12,padding:'10px 14px',fontSize:13,fontWeight:700,color:'#e11d48'}}>⚠️ {error}</div>}

        <button type="submit" style={{height:54,borderRadius:18,border:'none',cursor:'pointer',background:'linear-gradient(135deg,#1B4FD8,#3B82F6)',color:'#fff',fontSize:16,fontWeight:800,boxShadow:'0 6px 20px rgba(27,79,216,0.3)',marginTop:4,transition:'transform 0.15s'}}
          onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
          {step===1 ? 'Suivant →' : '✅ Créer mon compte'}
        </button>
      </form>

      <div style={{textAlign:'center',marginTop:20}}>
        <span style={{fontSize:14,color:'#6B7280',fontWeight:600}}>Déjà un compte ? </span>
        <button onClick={()=>navigate('/login')} style={{background:'none',border:'none',cursor:'pointer',fontSize:14,fontWeight:800,color:'#1B4FD8'}}>Se connecter →</button>
      </div>
    </div>
  )
}

function Field({ label, type, value, onChange, placeholder, required }) {
  return (
    <div>
      <label style={{fontSize:13,fontWeight:700,color:'#1a1a2e',display:'block',marginBottom:6}}>{label}</label>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} required={required}
        style={{width:'100%',height:48,borderRadius:14,border:'2px solid #E5E9FF',padding:'0 16px',fontSize:14,fontWeight:600,color:'#1a1a2e',outline:'none',background:'#fff',boxSizing:'border-box'}}
        onFocus={e=>e.target.style.borderColor='#1B4FD8'} onBlur={e=>e.target.style.borderColor='#E5E9FF'} />
    </div>
  )
}
