import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div className="state-wrapper" style={{ paddingTop: '4rem' }}>
      <p style={{ fontSize: '4rem' }}>404</p>
      <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>Página no encontrada</p>
      <button
        onClick={() => navigate('/')}
        style={{
          padding: '0.7rem 1.5rem',
          background: 'var(--accent)',
          color: '#fff',
          borderRadius: '8px',
          fontWeight: 600,
        }}
      >
        Volver al inicio
      </button>
    </div>
  )
}
