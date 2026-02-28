// src/App.jsx
import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import PhoneShell from './components/PhoneShell'

import Accueil            from './pages/Accueil'
import ChoixRole          from './pages/ChoixRole'
import Login              from './pages/Login'
import Register           from './pages/Register'
import ProfilCandidat     from './pages/ProfilCandidat'
import RechercheOffres    from './pages/RechercheOffres'
import MatchTrouve        from './pages/MatchTrouve'
import RechercheCandidats from './pages/RechercheCandidats'
import TableauDeBord      from './pages/TableauDeBord'
import Messagerie         from './pages/Messagerie'
import MesCandidatures    from './pages/MesCandidatures'

function PrivateRoute({ children, role }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'candidat' ? '/recherche-offres' : '/tableau-de-bord'} replace />
  }
  return children
}

function AppRoutes() {
  const { user } = useAuth()
  return (
    <PhoneShell>
      <Routes>
        <Route path="/" element={user ? <Navigate to={user.role==='candidat' ? '/recherche-offres' : '/tableau-de-bord'} /> : <Accueil />} />
        <Route path="/choix-role" element={<ChoixRole />} />
        <Route path="/login"    element={user ? <Navigate to="/" /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />

        <Route path="/profil-candidat"     element={<PrivateRoute role="candidat"><ProfilCandidat /></PrivateRoute>} />
        <Route path="/recherche-offres"    element={<PrivateRoute role="candidat"><RechercheOffres /></PrivateRoute>} />
        <Route path="/match-trouve/:id"    element={<PrivateRoute role="candidat"><MatchTrouve /></PrivateRoute>} />
        <Route path="/mes-candidatures"    element={<PrivateRoute role="candidat"><MesCandidatures /></PrivateRoute>} />

        <Route path="/recherche-candidats" element={<PrivateRoute role="employeur"><RechercheCandidats /></PrivateRoute>} />
        <Route path="/tableau-de-bord"     element={<PrivateRoute role="employeur"><TableauDeBord /></PrivateRoute>} />

        <Route path="/messagerie"          element={<PrivateRoute><Messagerie /></PrivateRoute>} />
        <Route path="/messagerie/:convId"  element={<PrivateRoute><Messagerie /></PrivateRoute>} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </PhoneShell>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
