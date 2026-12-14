import Home from './pages/Home'
import RealityBender from './pages/RealityBender'
import Navbar from './components/Navbar'

function App() {
  const isRealityBender = window.location.pathname
    .split('/')
    .includes('realitybender')

  return (
    <>
      <Navbar />
      {isRealityBender ? <RealityBender /> : <Home />}
    </>
  )
}

export default App