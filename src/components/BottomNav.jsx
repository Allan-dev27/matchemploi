// src/components/BottomNav.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { messagesDB } from '../store/db'

export default function BottomNav({ active, mode = 'candidat' }) {
  const navigate = useNavigate()
  const { user } = useAuth()
  const unread = user ? messagesDB.countUnread(user.userId) : 0

  const CANDIDAT = [
    { label:'Offres',        icon:'🔍', path:'/recherche-offres' },
    { label:'Candidatures',  icon:'📋', path:'/mes-candidatures' },
    { label:'Messages',      icon:'💬', path:'/messagerie', badge: unread },
    { label:'Profil',        icon:'👤', path:'/profil-candidat' },
  ]
  const EMPLOYEUR = [
    { label:'Candidats',  icon:'🔍', path:'/recherche-candidats' },
    { label:'Messages',   icon:'💬', path:'/messagerie', badge: unread },
    { label:'Dashboard',  icon:'📊', path:'/tableau-de-bord' },
    { label:'Déconnexion',icon:'🚪', path:null },
  ]

  const items = mode === 'employeur' ? EMPLOYEUR : CANDIDAT
  const activeColor = mode === 'employeur' ? '#0D9488' : '#1B4FD8'
  const activeBg    = mode === 'employeur' ? '#F0FDFA' : '#EEF2FF'
  const border      = mode === 'employeur' ? '#CCFBF1' : '#E5E9FF'

  const { logout } = useAuth()

  return (
    <nav style={{ display:'flex', background:'#fff', height:72, borderTop:`1px solid ${border}`, alignItems:'center', justifyContent:'space-around', flexShrink:0 }}>
      {items.map(item => {
        const isActive = active === item.label
        return (
          <button key={item.label}
            onClick={() => item.path ? navigate(item.path) : logout()}
            style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4, padding:'8px 10px', borderRadius:14, border:'none', cursor:'pointer', background:isActive?activeBg:'transparent', position:'relative', transition:'background 0.2s' }}>
            <span style={{ fontSize:22 }}>{item.icon}</span>
            {item.badge > 0 && (
              <span style={{ position:'absolute', top:4, right:4, background:'#ef4444', color:'#fff', borderRadius:'50%', width:16, height:16, fontSize:9, fontWeight:900, display:'flex', alignItems:'center', justifyContent:'center' }}>{item.badge}</span>
            )}
            <span style={{ fontSize:10, fontWeight:700, color:isActive?activeColor:'#6B7280' }}>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
