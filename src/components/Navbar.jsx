import '../styles/Navbar.css'

function Navbar() {
  const base = import.meta.env.BASE_URL

  const isRealityBender = window.location.pathname
    .split('/')
    .includes('realitybender')

  return (
    <nav className={`navbar ${isRealityBender ? 'dark' : ''}`}>
      <a href={base} className="navbar-brand">
        BRL<span>.</span>
      </a>

      <a
        href={isRealityBender ? base : `${base}realitybender/`}
        className="navbar-link"
      >
        {isRealityBender
          ? '← Bending Reality Lab'
          : 'Reality Bender ↗'}
      </a>
    </nav>
  )
}

export default Navbar