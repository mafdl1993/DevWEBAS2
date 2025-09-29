import React, { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, db } from '../firebase'
import { setDoc, doc } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

export default function Cadastro() {
  const [form, setForm] = useState({ email: '', senha: '', nome: '', sobrenome: '', nascimento: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.senha)
      const uid = userCredential.user.uid
      await setDoc(doc(db, 'users', uid), {
        uid,
        email: form.email,
        nome: form.nome,
        sobrenome: form.sobrenome,
        nascimento: form.nascimento,
        createdAt: new Date().toISOString()
      })
      setLoading(false)
      navigate('/principal')
    } catch (err) {
      console.error(err)
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div>
      <h2>Cadastro</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
        <input name="email" placeholder="E-mail" value={form.email} onChange={handleChange} required />
        <input name="senha" type="password" placeholder="Senha" value={form.senha} onChange={handleChange} required />
        <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required />
        <input name="sobrenome" placeholder="Sobrenome" value={form.sobrenome} onChange={handleChange} required />
        <input name="nascimento" type="date" placeholder="Data de nascimento" value={form.nascimento} onChange={handleChange} required />
        <button type="submit" disabled={loading}>{loading ? 'Cadastrando...' : 'Cadastrar'}</button>
        {error && <div style={{ color: 'red' }}>{error}</div>}
      </form>
    </div>
  )
}
