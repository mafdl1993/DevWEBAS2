import React, { useEffect, useState } from 'react'
import { auth, db } from '../firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

export default function Principal() {
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate('/login')
        return
      }
      try {
        const snap = await getDoc(doc(db, 'users', user.uid))
        if (snap.exists()) {
          setUserData(snap.data())
        } else {
          setUserData({ email: user.email })
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    })
    return () => unsub()
  }, [])

  if (loading) return <div>Carregando...</div>

  return (
    <div>
      <h2>Página Principal</h2>
      {userData ? (
        <div style={{ lineHeight: 1.6 }}>
          <div><strong>Nome:</strong> {userData.nome || '—'}</div>
          <div><strong>Sobrenome:</strong> {userData.sobrenome || '—'}</div>
          <div><strong>Data de nascimento:</strong> {userData.nascimento || '—'}</div>
          <div><strong>Email:</strong> {userData.email}</div>
        </div>
      ) : (
        <div>Usuário não encontrado.</div>
      )}
    </div>
  )
}
