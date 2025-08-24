import React, { useEffect, useState } from 'react'
import API from '../api'
export default function Home({ auth, setAuth }){
  const [quotes, setQuotes] = useState([])
  const [newQuote, setNewQuote] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const fetchQuotes = async () => {
    setError('')
    try {
      const res = await API.get('/quotes/')
      setQuotes(res.data)
    } catch (e) {
      setError('Failed to load quotes. Is backend running?')
    }
  }

  useEffect(()=>{ fetchQuotes() }, [])

  const postQuote = async () => {
    if (!newQuote.trim()) return
    setLoading(true); setError('')
    try {
      await API.post('/quotes/', { text: newQuote })
      setNewQuote('')
      fetchQuotes()
    } catch (e) {
      setError('You must be logged in to post. Please login/signup.')
    } finally { setLoading(false) }
  }

  const signupAndLogin = async () => {
    setError(''); setLoading(true)
    try {
      await API.post('/signup/', { username, password })
      const res = await API.post('/login/', { username, password })
      localStorage.setItem('token', res.data.access)
      setAuth(true); setShowAuth(false); setUsername(''); setPassword('')
    } catch (e) {
      setError(e?.response?.data?.detail || 'Signup/Login failed')
    } finally { setLoading(false) }
  }

  const login = async () => {
    setError(''); setLoading(true)
    try {
      const res = await API.post('/login/', { username, password })
      localStorage.setItem('token', res.data.access)
      setAuth(true); setShowAuth(false); setUsername(''); setPassword('')
    } catch (e) {
      setError(e?.response?.data?.detail || 'Login failed')
    } finally { setLoading(false) }
  }

  return (
    <div className='container'>
      <div className='header-hero glass'>
        <div style={{display:'flex',flexDirection:'column',gap:6}}>
          <div style={{fontSize:20,fontWeight:800}}>Share your thoughts</div>
          <div style={{color:'#444'}}>Write a short quote and post it for others to see.</div>
        </div>
        <div style={{marginLeft:'auto'}}>
          {!auth ? <button onClick={()=>setShowAuth(true)} style={{padding:'8px 12px',borderRadius:8}}>Login / Signup</button> : <div style={{color:'#2e7d32'}}>Logged in</div>}
        </div>
      </div>

      <div style={{marginTop:14}} className='glass'>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <strong>Post a quote</strong>
          <span className='small'>Public: everyone can read</span>
        </div>
        <div className='quote-input'>
          <textarea placeholder='Write your quote...' value={newQuote} onChange={e=>setNewQuote(e.target.value)} />
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            <button onClick={postQuote} disabled={loading}>Post</button>
            <button onClick={()=>{setNewQuote('')}} style={{background:'#eee'}}>Clear</button>
          </div>
        </div>
        {error && <div style={{color:'crimson',marginTop:8}}>{error}</div>}
      </div>

      <div className='container' style={{marginTop:12}}>
        <h3>Recent quotes</h3>
        <div className='quotes-grid'>
          {quotes.length===0 && <div className='quote-card'>No quotes yet.</div>}
          {quotes.map(q=>(
            <div key={q.id} className='quote-card'>
              <div style={{fontWeight:700}}>'"'+q.text+'"'</div>
              <div className='small'>— {q.user} • {new Date(q.created_at).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      {showAuth && (
        <div style={{position:'fixed',left:0,top:0,right:0,bottom:0,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(0,0,0,0.35)'}}>
          <div style={{width:360,background:'#fff',padding:18,borderRadius:12}}>
            <h3>Login or Signup</h3>
            <input placeholder='Username' value={username} onChange={e=>setUsername(e.target.value)} style={{width:'100%',padding:8,marginBottom:8}} />
            <input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',padding:8,marginBottom:8}} />
            <div style={{display:'flex',gap:8}}>
              <button onClick={login} style={{flex:1}}>Login</button>
              <button onClick={signupAndLogin} style={{flex:1,background:'linear-gradient(90deg,#6C5CE7,#00B894)',color:'#fff'}}>Signup & Login</button>
            </div>
            <div style={{marginTop:8,textAlign:'right'}}><button onClick={()=>setShowAuth(false)} style={{background:'transparent'}}>Close</button></div>
          </div>
        </div>
      )}
    </div>
  )
}
