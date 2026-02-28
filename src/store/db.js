// src/store/db.js
// Base de données complète en localStorage

const KEYS = {
  USERS: 'me_users',
  SESSION: 'me_session',
  OFFRES: 'me_offres',
  CANDIDATURES: 'me_candidatures',
  MESSAGES: 'me_messages',
  PROFILES: 'me_profiles',
}

// ─── Helpers ────────────────────────────────────────────────
const get  = (key) => { try { return JSON.parse(localStorage.getItem(key)) || [] } catch { return [] } }
const getObj = (key) => { try { return JSON.parse(localStorage.getItem(key)) || {} } catch { return {} } }
const set  = (key, val) => localStorage.setItem(key, JSON.stringify(val))
const uid  = () => Math.random().toString(36).slice(2) + Date.now().toString(36)
const now  = () => new Date().toISOString()

// ─── Données initiales ───────────────────────────────────────
const OFFRES_INITIALES = [
  { id:'o1', employeurId:'emp1', icon:'🌐', titre:'Développeur Full-Stack React',    entreprise:'Réussites Web Agency',  type:'CDI', lieu:'Paris 9e',    salaire:'48–55k€', remote:'Hybride',  skills:['React','JavaScript','Node.js','PostgreSQL'], desc:"Nous recherchons un développeur Full-Stack passionné pour rejoindre notre équipe produit. Stack : React / Node.js / PostgreSQL dans un environnement agile.", datePost: now(), actif:true },
  { id:'o2', employeurId:'emp1', icon:'🎨', titre:'UX/UI Designer Senior',           entreprise:'Réussites Web Agency',  type:'CDI', lieu:'Remote',      salaire:'42–50k€', remote:'Full Remote', skills:['Figma','UX Research','Prototyping'], desc:"Rejoignez notre équipe design pour créer des expériences utilisateurs mémorables. Vous travaillerez sur des projets variés pour nos clients.", datePost: now(), actif:true },
  { id:'o3', employeurId:'emp2', icon:'🚚', titre:'Dev Backend Python / Django',     entreprise:'Tachison Logistiques',  type:'CDI', lieu:'Lyon',        salaire:'42–48k€', remote:'Présentiel', skills:['Python','Django','PostgreSQL','Docker'], desc:"Mission : moderniser notre système de gestion logistique. Vous aurez de l'autonomie sur l'architecture technique.", datePost: now(), actif:true },
  { id:'o4', employeurId:'emp3', icon:'💡', titre:'Lead Developer Front-End',        entreprise:'InnovateTech SAS',      type:'CDI', lieu:'Bordeaux',    salaire:'50–60k€', remote:'Hybride',  skills:['React','TypeScript','Architecture'], desc:"En tant que Lead, vous encadrerez une équipe de 4 développeurs et définirez les standards techniques front-end.", datePost: now(), actif:true },
  { id:'o5', employeurId:'emp2', icon:'🏦', titre:'Développeur JavaScript Senior',   entreprise:'BNP Paribas Digital',   type:'CDI', lieu:'La Défense',  salaire:'55–65k€', remote:'Hybride',  skills:['JavaScript','React','Angular','API REST'], desc:"Intégrez notre pôle digital pour développer des solutions bancaires innovantes à fort impact.", datePost: now(), actif:true },
  { id:'o6', employeurId:'emp3', icon:'🎮', titre:'Développeur React Native',        entreprise:'GameStudio Paris',      type:'CDD', lieu:'Paris 11e',   salaire:'40–45k€', remote:'Hybride',  skills:['React Native','JavaScript','Mobile'], desc:"Participez au développement de notre prochain jeu mobile. CDD 12 mois, possibilité CDI.", datePost: now(), actif:true },
  { id:'o7', employeurId:'emp1', icon:'📊', titre:'Data Analyst Python',             entreprise:'Réussites Web Agency',  type:'CDI', lieu:'Paris',       salaire:'40–48k€', remote:'Hybride',  skills:['Python','SQL','Pandas','Tableau'], desc:"Analysez nos données clients et construisez des tableaux de bord pour aider à la décision stratégique.", datePost: now(), actif:true },
]

const CANDIDATS_INITIALS = [
  { id:'cand1', userId:'user1', nom:'Sarah Dupont',   role:'Développeuse Full-Stack', lieu:'Paris', exp:'3 ans',   skills:['React','JavaScript','Python','Node.js','PostgreSQL','Git'], dispo:'now',  online:true,  avatar:'👩', avatarBg:'#fde68a', bio:"Passionnée par le web et les nouvelles technologies. 3 ans d'expérience en startup.", salaire:'45–55k€' },
  { id:'cand2', userId:'user2', nom:'Paul Leroy',     role:'Dev Frontend React',      lieu:'Lyon',  exp:'5 ans',   skills:['React','TypeScript','CSS','Testing','Figma'], dispo:'soon', online:false, avatar:'👨', avatarBg:'#bfdbfe', bio:"Expert React, j'aime créer des interfaces performantes et accessibles.", salaire:'48–58k€' },
  { id:'cand3', userId:'user3', nom:'Julie Martin',   role:'Lead Developer',          lieu:'Remote',exp:'7 ans',   skills:['React','AWS','PostgreSQL','Architecture','Python'], dispo:'now',  online:true,  avatar:'👩', avatarBg:'#d9f99d', bio:"Lead tech avec 7 ans d'expérience, j'accompagne les équipes vers l'excellence.", salaire:'55–70k€' },
  { id:'cand4', userId:'user4', nom:'Thomas Bernard', role:'Dev Full-Stack JS',       lieu:'Bordeaux',exp:'4 ans', skills:['JavaScript','Node.js','React','MongoDB','Git'], dispo:'soon', online:false, avatar:'👨', avatarBg:'#e9d5ff', bio:"Développeur Full-Stack polyvalent, j'aime les défis techniques et les projets innovants.", salaire:'42–52k€' },
]

// ─── Initialisation ──────────────────────────────────────────
export function initDB() {
  // Offres
  if (!localStorage.getItem(KEYS.OFFRES)) {
    set(KEYS.OFFRES, OFFRES_INITIALES)
  }
  // Comptes démo
  const users = get(KEYS.USERS)
  if (users.length === 0) {
    const demoUsers = [
      { id:'user_sarah', email:'sarah@demo.fr', password:'demo123', role:'candidat', nom:'Sarah Dupont',    createdAt:now() },
      { id:'user_martin',email:'martin@demo.fr',password:'demo123', role:'employeur',nom:'Martin Dupuis',   entreprise:'Réussites Web Agency', createdAt:now() },
    ]
    set(KEYS.USERS, demoUsers)
    // Profil candidat démo
    const profiles = getObj(KEYS.PROFILES)
    profiles['user_sarah'] = CANDIDATS_INITIALS[0]
    set(KEYS.PROFILES, profiles)
  }
}

// ─── AUTH ────────────────────────────────────────────────────
export const auth = {
  login(email, password) {
    const users = get(KEYS.USERS)
    const user = users.find(u => u.email === email && u.password === password)
    if (!user) return { error: 'Email ou mot de passe incorrect' }
    const session = { userId: user.id, role: user.role, nom: user.nom, email: user.email, entreprise: user.entreprise }
    set(KEYS.SESSION, session)
    return { user: session }
  },
  register(data) {
    const users = get(KEYS.USERS)
    if (users.find(u => u.email === data.email)) return { error: 'Cet email est déjà utilisé' }
    const newUser = { id: uid(), ...data, createdAt: now() }
    set(KEYS.USERS, [...users, newUser])
    const session = { userId: newUser.id, role: newUser.role, nom: newUser.nom, email: newUser.email, entreprise: newUser.entreprise }
    set(KEYS.SESSION, session)
    return { user: session }
  },
  logout() { localStorage.removeItem(KEYS.SESSION) },
  getSession() { return getObj(KEYS.SESSION) },
  isLoggedIn() { return !!getObj(KEYS.SESSION)?.userId },
}

// ─── OFFRES ──────────────────────────────────────────────────
export const offresDB = {
  getAll() { return get(KEYS.OFFRES).filter(o => o.actif) },
  getById(id) { return get(KEYS.OFFRES).find(o => o.id === id) },
  getByEmployeur(userId) { return get(KEYS.OFFRES).filter(o => o.employeurId === userId) },
  add(data) {
    const offres = get(KEYS.OFFRES)
    const newOffre = { id: uid(), ...data, datePost: now(), actif: true }
    set(KEYS.OFFRES, [...offres, newOffre])
    return newOffre
  },
  toggle(id) {
    const offres = get(KEYS.OFFRES).map(o => o.id === id ? {...o, actif: !o.actif} : o)
    set(KEYS.OFFRES, offres)
  },
  delete(id) {
    set(KEYS.OFFRES, get(KEYS.OFFRES).filter(o => o.id !== id))
  },
  calcMatch(offreSkills = [], userSkills = []) {
    if (!offreSkills.length) return 70
    const matches = offreSkills.filter(s => userSkills.some(us => us.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(us.toLowerCase())))
    const base = Math.round((matches.length / offreSkills.length) * 40 + 55)
    return Math.min(99, base)
  }
}

// ─── CANDIDATURES ────────────────────────────────────────────
export const candidaturesDB = {
  getAll() { return get(KEYS.CANDIDATURES) },
  getByUser(userId) { return get(KEYS.CANDIDATURES).filter(c => c.userId === userId) },
  getByOffre(offreId) { return get(KEYS.CANDIDATURES).filter(c => c.offreId === offreId) },
  hasApplied(userId, offreId) { return get(KEYS.CANDIDATURES).some(c => c.userId === userId && c.offreId === offreId) },
  postuler(userId, offreId, offreTitre, entreprise, matchScore) {
    if (this.hasApplied(userId, offreId)) return { error: 'Déjà postulé' }
    const cands = get(KEYS.CANDIDATURES)
    const entry = { id: uid(), userId, offreId, offreTitre, entreprise, matchScore, statut:'envoyée', datePost: now() }
    set(KEYS.CANDIDATURES, [...cands, entry])
    return { success: true, entry }
  },
  updateStatut(id, statut) {
    set(KEYS.CANDIDATURES, get(KEYS.CANDIDATURES).map(c => c.id === id ? {...c, statut} : c))
  }
}

// ─── PROFILS ─────────────────────────────────────────────────
export const profilesDB = {
  get(userId) {
    const profiles = getObj(KEYS.PROFILES)
    return profiles[userId] || null
  },
  save(userId, data) {
    const profiles = getObj(KEYS.PROFILES)
    profiles[userId] = { ...profiles[userId], ...data, userId }
    set(KEYS.PROFILES, profiles)
    return profiles[userId]
  },
  getAllCandidats() {
    const profiles = getObj(KEYS.PROFILES)
    const users = get(KEYS.USERS).filter(u => u.role === 'candidat')
    // Merge profils enregistrés + candidats démo
    const result = [...CANDIDATS_INITIALS]
    users.forEach(u => {
      if (profiles[u.id] && !result.find(c => c.userId === u.id)) {
        result.push({ ...profiles[u.id], userId: u.id, nom: u.nom })
      }
    })
    return result
  }
}

// ─── MESSAGES ────────────────────────────────────────────────
export const messagesDB = {
  getConversations(userId) {
    const msgs = get(KEYS.MESSAGES)
    const convIds = [...new Set(msgs.filter(m => m.fromId === userId || m.toId === userId).map(m => m.convId))]
    return convIds.map(convId => {
      const convMsgs = msgs.filter(m => m.convId === convId).sort((a,b) => new Date(b.date) - new Date(a.date))
      const last = convMsgs[0]
      const unread = convMsgs.filter(m => m.toId === userId && !m.lu).length
      return { convId, last, unread, total: convMsgs.length }
    }).sort((a,b) => new Date(b.last.date) - new Date(a.last.date))
  },
  getMessages(convId) {
    return get(KEYS.MESSAGES).filter(m => m.convId === convId).sort((a,b) => new Date(a.date) - new Date(b.date))
  },
  send(fromId, fromNom, toId, toNom, texte, offreTitre = '') {
    const convId = [fromId, toId].sort().join('_')
    const msgs = get(KEYS.MESSAGES)
    const msg = { id: uid(), convId, fromId, fromNom, toId, toNom, texte, offreTitre, date: now(), lu: false }
    set(KEYS.MESSAGES, [...msgs, msg])
    return msg
  },
  markRead(convId, userId) {
    set(KEYS.MESSAGES, get(KEYS.MESSAGES).map(m => m.convId === convId && m.toId === userId ? {...m, lu:true} : m))
  },
  countUnread(userId) {
    return get(KEYS.MESSAGES).filter(m => m.toId === userId && !m.lu).length
  },
  getConvId(id1, id2) { return [id1, id2].sort().join('_') }
}

export { KEYS, uid, now }
