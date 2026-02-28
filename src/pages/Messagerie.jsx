// src/pages/Messagerie.jsx
import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { messagesDB } from '../store/db'
import BottomNav from '../components/BottomNav'

export default function Messagerie() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { convId: paramConvId } = useParams()
  const [convs, setConvs] = useState([])
  const [activeConv, setActiveConv] = useState(paramConvId || null)
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  const load = () => {
    const c = messagesDB.getConversations(user.userId)
    setConvs(c)
    if (activeConv) {
      messagesDB.markRead(activeConv, user.userId)
      setMessages(messagesDB.getMessages(activeConv))
    }
  }

  useEffect(() => { load() }, [activeConv])
  useEffect(() => { if (paramConvId) setActiveConv(paramConvId) }, [paramConvId])
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }) }, [messages])

  const getOtherName = (conv) => {
    const msg = conv.last
    return msg.fromId === user.userId ? msg.toNom : msg.fromNom
  }

  const send = () => {
    if (!draft.trim() || !activeConv) return
    const parts = activeConv.split('_')
    const toId = parts[0] === user.userId ? parts[1] : parts[0]
    // Trouver le nom du destinataire depuis les messages
    const msgs = messagesDB.getMessages(activeConv)
    const other = msgs.find(m => m.fromId !== user.userId)
    const toNom = other ? (other.fromId !== user.userId ? other.fromNom : other.toNom) : 'Recruteur'
    messagesDB.send(user.userId, user.nom, toId, toNom, draft.trim())
    setDraft('')
    load()
    inputRef.current?.focus()
  }

  const formatTime = (iso) => {
    const d = new Date(iso)
    const now = new Date()
    const diff = (now - d) / 1000
    if (diff < 60) return 'À l\'instant'
    if (diff < 3600) return `${Math.floor(diff/60)}min`
    if (diff < 86400) return d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})
    return d.toLocaleDateString('fr-FR',{day:'2-digit',month:'short'})
  }

  const isCandidatMode = user.role === 'candidat'
  const navMode = isCandidatMode ? 'candidat' : 'employeur'

  return (
    <div className="page-enter" style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden',background:'#F4F6FF'}}>
      {/* Header */}
      <div style={{background:isCandidatMode?'linear-gradient(135deg,#1B4FD8,#3B82F6)':'linear-gradient(135deg,#0F766E,#14B8A6)',padding:'12px 16px 16px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          {activeConv && (
            <button onClick={()=>{setActiveConv(null);navigate('/messagerie')}} style={{width:36,height:36,background:'rgba(255,255,255,0.15)',borderRadius:12,border:'none',cursor:'pointer',color:'#fff',fontSize:18,fontWeight:700,flexShrink:0}}>←</button>
          )}
          <div style={{flex:1}}>
            <div style={{fontSize:18,fontWeight:800,color:'#fff'}}>
              {activeConv ? (convs.find(c=>c.convId===activeConv) ? getOtherName(convs.find(c=>c.convId===activeConv)) : 'Conversation') : '💬 Messagerie'}
            </div>
            {!activeConv && <div style={{fontSize:12,color:'rgba(255,255,255,0.75)',fontWeight:600}}>{convs.length} conversation{convs.length!==1?'s':''}</div>}
            {activeConv && <div style={{fontSize:11,color:'rgba(255,255,255,0.75)',fontWeight:600}}>⚡ En ligne</div>}
          </div>
        </div>
      </div>

      {/* Liste des conversations */}
      {!activeConv && (
        <div style={{flex:1,overflowY:'auto'}}>
          {convs.length === 0 ? (
            <div style={{textAlign:'center',padding:'60px 32px',color:'#6B7280'}}>
              <div style={{fontSize:56,marginBottom:16}}>💬</div>
              <div style={{fontSize:17,fontWeight:800,color:'#1a1a2e',marginBottom:8}}>Aucun message</div>
              <div style={{fontSize:13,fontWeight:600,lineHeight:1.5}}>Postulez à une offre et contactez un recruteur pour démarrer une conversation !</div>
              <button onClick={()=>navigate('/recherche-offres')} style={{marginTop:20,padding:'10px 20px',borderRadius:14,border:'none',cursor:'pointer',background:'#1B4FD8',color:'#fff',fontSize:14,fontWeight:700}}>
                🔍 Voir les offres
              </button>
            </div>
          ) : convs.map(conv => {
            const name = getOtherName(conv)
            const initials = name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2)
            return (
              <div key={conv.convId} onClick={()=>{setActiveConv(conv.convId);navigate(`/messagerie/${conv.convId}`)}}
                style={{display:'flex',gap:12,padding:'14px 16px',background:'#fff',borderBottom:'1px solid #F4F6FF',cursor:'pointer',transition:'background 0.15s'}}
                onMouseOver={e=>e.currentTarget.style.background='#F9FAFE'} onMouseOut={e=>e.currentTarget.style.background='#fff'}>
                <div style={{width:48,height:48,borderRadius:16,background:'linear-gradient(135deg,#bdd4ff,#93c5fd)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,fontWeight:900,color:'#1B4FD8',flexShrink:0}}>{initials}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
                    <span style={{fontSize:14,fontWeight:800,color:'#1a1a2e'}}>{name}</span>
                    <span style={{fontSize:11,color:'#9ca3af',fontWeight:600}}>{formatTime(conv.last.date)}</span>
                  </div>
                  {conv.last.offreTitre && <div style={{fontSize:11,color:'#3B82F6',fontWeight:700,marginBottom:3}}>re: {conv.last.offreTitre}</div>}
                  <div style={{fontSize:13,color:'#6B7280',fontWeight:conv.unread>0?700:600,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>
                    {conv.last.fromId===user.userId?'Vous : ':''}{conv.last.texte}
                  </div>
                </div>
                {conv.unread>0 && <div style={{width:20,height:20,borderRadius:'50%',background:'#1B4FD8',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,alignSelf:'center'}}>
                  <span style={{fontSize:10,fontWeight:900,color:'#fff'}}>{conv.unread}</span>
                </div>}
              </div>
            )
          })}
        </div>
      )}

      {/* Vue conversation */}
      {activeConv && (
        <>
          <div style={{flex:1,overflowY:'auto',padding:'12px 16px',display:'flex',flexDirection:'column',gap:8}}>
            {messages.length===0 && (
              <div style={{textAlign:'center',padding:'40px 0',color:'#9ca3af'}}>
                <div style={{fontSize:32,marginBottom:8}}>👋</div>
                <div style={{fontSize:13,fontWeight:600}}>Commencez la conversation !</div>
              </div>
            )}
            {messages.map((msg) => {
              const isMe = msg.fromId === user.userId
              return (
                <div key={msg.id} style={{display:'flex',justifyContent:isMe?'flex-end':'flex-start'}}>
                  <div style={{maxWidth:'78%'}}>
                    {msg.offreTitre && !isMe && <div style={{fontSize:11,color:'#3B82F6',fontWeight:700,marginBottom:4,paddingLeft:4}}>re: {msg.offreTitre}</div>}
                    <div style={{background:isMe?'#1B4FD8':'#fff',color:isMe?'#fff':'#1a1a2e',borderRadius:isMe?'18px 18px 4px 18px':'18px 18px 18px 4px',padding:'10px 14px',fontSize:14,fontWeight:600,lineHeight:1.5,boxShadow:isMe?'0 2px 10px rgba(27,79,216,0.25)':'0 2px 10px rgba(0,0,0,0.06)'}}>
                      {msg.texte}
                    </div>
                    <div style={{fontSize:10,color:'#9ca3af',fontWeight:600,marginTop:3,textAlign:isMe?'right':'left',paddingLeft:4,paddingRight:4}}>
                      {formatTime(msg.date)} {isMe&&'✓✓'}
                    </div>
                  </div>
                </div>
              )
            })}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{padding:'10px 12px',background:'#fff',borderTop:'1px solid #F4F6FF',display:'flex',gap:10,alignItems:'flex-end',flexShrink:0}}>
            <div style={{flex:1,minHeight:44,maxHeight:120,background:'#F4F6FF',borderRadius:16,padding:'10px 14px',display:'flex',alignItems:'center',border:'2px solid #E5E9FF'}}>
              <textarea ref={inputRef} value={draft} onChange={e=>setDraft(e.target.value)}
                onKeyDown={e=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); send() }}}
                placeholder="Votre message..." rows={1}
                style={{flex:1,border:'none',background:'transparent',fontSize:14,fontWeight:600,color:'#1a1a2e',outline:'none',resize:'none',fontFamily:'inherit',lineHeight:1.4}} />
            </div>
            <button onClick={send} disabled={!draft.trim()}
              style={{width:44,height:44,borderRadius:14,border:'none',cursor:draft.trim()?'pointer':'not-allowed',background:draft.trim()?'#1B4FD8':'#E5E9FF',color:'#fff',fontSize:20,flexShrink:0,transition:'all 0.2s',boxShadow:draft.trim()?'0 3px 12px rgba(27,79,216,0.35)':'none'}}>
              ➤
            </button>
          </div>
        </>
      )}

      <BottomNav active="Messages" mode={navMode} />
    </div>
  )
}
