import { useState, useContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import { SportContext } from './context/SportContext'
import { Selector } from './components/selector/Selector'


function App() {
  return (
    <div className="app-container">
      {/* Nosso seletor global bonitão e responsivo */}
      <Selector />

      {/* As próximas seções (Carrossel, Form, Heatmap) entrarão aqui embaixo */}
      <main style={{ marginTop: '20px', textAlign: 'center' }}>
        <h3>Área de Treinos e Inspiração</h3>
        <p>Pronto para começar a construir a próxima seção!</p>
      </main>
    </div>
  );
}

export default App
