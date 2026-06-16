import { useState, useContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import { SportContext } from './context/SportContext'
import { Selector } from './components/selector/Selector'
import { Carousel } from './components/carousel/Carousel'
import { Checkin } from './components/checkin/Checkin'


function App() {
  return (
    <div className="app-container">
      {/* Nosso seletor global bonitão e responsivo */}
      <Selector />

      {/* Área Principal do Site */}
      <main style={{ marginTop: '20px' }}>
        <Carousel />
        <Checkin />

        {/* Mais para frente, o Check-in e o Heatmap entrarão aqui embaixo */}
      </main>
    </div>
  );
}

export default App
