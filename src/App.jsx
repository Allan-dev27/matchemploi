// src/App.jsx
import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import PhoneShell from './components/PhoneShell'

import Accueil            from './pages/Accueil'
import ChoixRole          from './pages/ChoixRole'
import ProfilCandidat     from './pages/ProfilCandidat'
import RechercheOffres    from './pages/RechercheOffres'
import MatchTrouve        from './pages/MatchTrouve'
import RechercheCandidats from './pages/RechercheCandidats'
import TableauDeBord      from './pages/TableauDeBord'

export default function App() {
  return (
    <BrowserRouter>
      <PhoneShell>
        <Routes>
          <Route path="/"                    element={<Accueil />} />
          <Route path="/choix-role"          element={<ChoixRole />} />
          <Route path="/profil-candidat"     element={<ProfilCandidat />} />
          <Route path="/recherche-offres"    element={<RechercheOffres />} />
          <Route path="/match-trouve"        element={<MatchTrouve />} />
          <Route path="/recherche-candidats" element={<RechercheCandidats />} />
          <Route path="/tableau-de-bord"     element={<TableauDeBord />} />
          <Route path="*"                    element={<Navigate to="/" />} />
        </Routes>
      </PhoneShell>
    </BrowserRouter>
  )
}
