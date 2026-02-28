// src/pages/Login.jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email:'', password:'' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    const res = login(form.email.trim(), form.password)
    setLoading(false)
    if (res.error) { setError(res.error); return }
    navigate('/')
  }

  const fillDemo = (role) => {
    if (role === 'candidat') setForm({ email:'sarah@demo.fr', password:'demo123' })
    else setForm({ email:'martin@demo.fr', password:'demo123' })
  }

  return (
    <div className="page-enter" style={{flex:1,overflowY:'auto',background:'linear-gradient(160deg,#deeaff,#eaf6ff)',display:'flex',flexDirection:'column',justifyContent:'center',padding:'24px 24px'}}>

      <div style={{textAlign:'center',marginBottom:32}}>
        <div style={{fontSize:56,marginBottom:10}}>🤝</div>
        <h1 style={{fontSize:26,fontWeight:900,color:'#1a1a2e'}}><span style={{color:'#1B4FD8'}}>MATCH'</span><span style={{color:'#16A34A'}}>EMPLOI</span></h1>
        <p style={{fontSize:14,color:'#6B7280',fontWeight:600,marginTop:6}}>Connectez-vous à votre compte</p>
      </div>

      {/* Comptes démo */}
      <div style={{background:'#fff',borderRadius:16,padding:14,marginBottom:20,border:'2px solid #E5E9FF'}}>
        <p style={{fontSize:12,fontWeight:800,color:'#6B7280',marginBottom:10,textAlign:'center'}}>⚡ COMPTES DÉMO</p>
        <div style={{display:'flex',gap:8}}>
          <button onClick={()=>fillDemo('candidat')} style={{flex:1,padding:'8px',borderRadius:10,border:'1.5px solid #bdd4ff',background:'#EEF2FF',cursor:'pointer',fontSize:12,fontWeight:700,color:'#1B4FD8'}}>
            👤 Candidat<br/><span style={{fontSize:10,opacity:0.7}}>sarah@demo.fr</span>
          </button>
          <button onClick={()=>fillDemo('employeur')} style={{flex:1,padding:'8px',borderRadius:10,border:'1.5px solid #99f6e4',background:'#F0FDFA',cursor:'pointer',fontSize:12,fontWeight:700,color:'#0F766E'}}>
            🏢 Employeur<br/><span style={{fontSize:10,opacity:0.7}}>martin@demo.fr</span>
          </button>
        </div>
      </div>

      <form onSubmit={handle} style={{display:'flex',flexDirection:'column',gap:14}}>
        <div>
          <label style={{fontSize:13,fontWeight:700,color:'#1a1a2e',display:'block',marginBottom:6}}>📧 Email</label>
          <input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="votre@email.fr" required
            style={{width:'100%',height:48,borderRadius:14,border:'2px solid #E5E9FF',padding:'0 16px',fontSize:14,fontWeight:600,color:'#1a1a2e',outline:'none',background:'#fff',boxSizing:'border-box'}}
            onFocus={e=>e.target.style.borderColor='#1B4FD8'} onBlur={e=>e.target.style.borderColor='#E5E9FF'} />
        </div>
        <div>
          <label style={{fontSize:13,fontWeight:700,color:'#1a1a2e',display:'block',marginBottom:6}}>🔒 Mot de passe</label>
          <input type="password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} placeholder="••••••••" required
            style={{width:'100%',height:48,borderRadius:14,border:'2px solid #E5E9FF',padding:'0 16px',fontSize:14,fontWeight:600,color:'#1a1a2e',outline:'none',background:'#fff',boxSizing:'border-box'}}
            onFocus={e=>e.target.style.borderColor='#1B4FD8'} onBlur={e=>e.target.style.borderColor='#E5E9FF'} />
        </div>

        {error && (
          <div style={{background:'#FFF1F2',border:'1.5px solid #fecdd3',borderRadius:12,padding:'10px 14px',fontSize:13,fontWeight:700,color:'#e11d48'}}>
            ⚠️ {error}
          </div>
        )}

        <button type="submit" disabled={loading} style={{height:54,borderRadius:18,border:'none',cursor:'pointer',background:'linear-gradient(135deg,#1B4FD8,#3B82F6)',color:'#fff',fontSize:16,fontWeight:800,boxShadow:'0 6px 20px rgba(27,79,216,0.35)',opacity:loading?0.7:1,transition:'transform 0.15s'}}
          onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
          {loading ? '⏳ Connexion...' : '🔑 Se connecter'}
        </button>
      </form>

      <div style={{textAlign:'center',marginTop:20}}>
        <span style={{fontSize:14,color:'#6B7280',fontWeight:600}}>Pas encore de compte ? </span>
        <button onClick={()=>navigate('/choix-role')} style={{background:'none',border:'none',cursor:'pointer',fontSize:14,fontWeight:800,color:'#1B4FD8'}}>Créer un compte →</button>
      </div>
    </div>
  )
}
