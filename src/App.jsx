import { BrowserRouter as Router } from 'react-router-dom'
import './styles/globals.css'
import Navigation from './components/Navigation'
import Accueil from './components/Accueil'
import APropos from './components/APropos'
import Projets from './components/Projets'
import Contact from './components/Contact'
import PiedDePage from './components/PiedDePage'
import Curseur from './components/Curseur'
import TransitionSection from './components/TransitionSection'
import FondAnime from './components/FondAnime'

function App() {
  return (
    <Router>
      <Curseur />
      <FondAnime />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navigation />
        <main>
          <Accueil />
          <TransitionSection direction="up"><APropos /></TransitionSection>
          <TransitionSection direction="left"><Projets /></TransitionSection>
          <TransitionSection direction="up"><Contact /></TransitionSection>
        </main>
        <PiedDePage />
      </div>
    </Router>
  )
}

export default App