import React from 'react'
export default function Navbar({ auth, setAuth }){
  const logout = () => { localStorage.removeItem('token'); setAuth(false) }
  return (
    <div className='navbar'>
      <div style={{display:'flex',alignItems:'center',gap:10}}>
        <div className='brand'>QP</div>
        <div style={{fontWeight:800}}>QuotePoster</div>
      </div>
      <div>
        {!auth ? <span style={{marginRight:12}}>Welcome</span> : <button onClick={logout} style={{padding:'8px 12px',borderRadius:8}}>Logout</button>}
      </div>
    </div>
  )
}
