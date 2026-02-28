// src/components/BottomNav.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'

const CANDIDAT = [
  { label:'Accueil', icon:'🏠', path:'/' },
  { label:'Offres',  icon:'🔍', path:'/recherche-offres' },
  { label:'Profil',  icon:'👤', path:'/profil-candidat' },
  { label:'Messages',icon:'💬', path:null },
]
const EMPLOYEUR = [
  { label:'Accueil',   icon:'🏠', path:'/' },
  { label:'Candidats', icon:'🔍', path:'/recherche-candidats' },
  { label:'Offres',    icon:'📋', path:'/recherche-offres' },
  { label:'Dashboard', icon:'📊', path:'/tableau-de-bord' },
]

export default function BottomNav({ active, mode = 'candidat' }) {
  const navigate = useNavigate()
  const items      = mode === 'employeur' ? EMPLOYEUR : CANDIDAT
  const activeColor = mode === 'employeur' ? '#0D9488' : '#1B4FD8'
  const activeBg    = mode === 'employeur' ? '#F0FDFA' : '#EEF2FF'
  const borderColor = mode === 'employeur' ? '#CCFBF1' : '#E5E9FF'

  return (
    <nav style={{ display:'flex', background:'#fff', height:72, borderTop:`1px solid ${borderColor}`, alignItems:'center', justifyContent:'space-around', flexShrink:0 }}>
      {items.map(item => {
        const isActive = active === item.label
        return (
          <button
            key={item.label}
            onClick={() => item.path && navigate(item.path)}
            style={{
              display:'flex', flexDirection:'column', alignItems:'center', gap:4,
              padding:'8px 14px', borderRadius:14, border:'none', cursor: item.path ? 'pointer' : 'default',
              background: isActive ? activeBg : 'transparent',
              transition: 'background 0.2s',
            }}
          >
            <span style={{ fontSize:22 }}>{item.icon}</span>
            <span style={{ fontSize:10, fontWeight:700, color: isActive ? activeColor : '#6B7280' }}>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
