import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home/Home'
import Indoor from './pages/Modalities/Indoor/Indoor'
import Outdoor from './pages/Modalities/Outdoor/Outdoor'
import CountriesGeneral from './pages/Countries/CountriesGeneral/CountriesGeneral'
import AthletesHighlights from './pages/Countries/AthletesHighlights/AthletesHighlights'
import Cities from './pages/HostCountry/Cities/Cities'
import TouristSpots from './pages/HostCountry/TouristSpots/TouristSpots'
import Registration from './pages/Registration/Registration'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modalidades/indoor" element={<Indoor />} />
        <Route path="/modalidades/outdoor" element={<Outdoor />} />
        <Route path="/paises/geral" element={<CountriesGeneral />} />
        <Route path="/paises/atletas" element={<AthletesHighlights />} />
        <Route path="/pais-sede/cidades" element={<Cities />} />
        <Route path="/pais-sede/turistico" element={<TouristSpots />} />
        <Route path="/cadastro" element={<Registration />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
