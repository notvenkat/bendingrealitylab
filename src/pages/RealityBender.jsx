import ParticleNetwork from '../components/ParticleNetwork'
import '../styles/RealityBender.css'

function RealityBender() {
  return (
    <main className="reality-bender">
      <ParticleNetwork />

      <div className="engine-content">
        <h1 className="engine-title">
          Reality Bender Engine<span>.</span>
        </h1>

        <div className="engine-status">
          <span className="status-dot"></span>
          <span>Work in Progress</span>
        </div>
      </div>
    </main>
  )
}

export default RealityBender