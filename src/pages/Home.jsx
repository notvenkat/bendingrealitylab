import BendingGrid from '../components/BendingGrid'
import '../styles/Home.css'

function Home() {
  return (
    <main className="home">
      <BendingGrid />

      <div className="home-content">
        <h1 className="home-title">
          Bending Reality Lab<span>.</span>
        </h1>

        <div className="home-status">
          <span className="status-dot"></span>
          <span>Coming Soon</span>
        </div>
      </div>
    </main>
  )
}

export default Home