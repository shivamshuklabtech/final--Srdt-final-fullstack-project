import React, { useState } from 'react'
import { ThemeProvider, CssBaseline } from '@mui/material'
import theme from './theme'
import Navbar from './components/Navbar'
import Home from './components/Home'
export default function App(){ const [auth,setAuth]=useState(!!localStorage.getItem('token')); return (<ThemeProvider theme={theme}><CssBaseline /><div className='app-bg'><Navbar auth={auth} setAuth={setAuth} /><Home auth={auth} setAuth={setAuth} /></div></ThemeProvider>)}
