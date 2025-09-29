import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Cadastro from './pages/Cadastro'
import Login from './pages/Login'
import Principal from './pages/Principal'

export default function AppRoutes() {
  return (
    <div>
      <nav style={{ marginBottom: 16 }}>
        <Link to="/">Cadastro</Link> |{' '}
        <Link to="/login">Login</Link> |{' '}
        <Link to="/principal">Principal</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Cadastro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/principal" element={<Principal />} />
      </Routes>
    </div>
  )
}
