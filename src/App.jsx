import React from 'react'
import AppRoutes from './routes'

export default function App() {
  return (
    <div style={{ maxWidth: 720, margin: '24px auto', padding: 12 }}>
      <h1>React Router + Firebase Example</h1>
      <AppRoutes />
    </div>
  )
}
