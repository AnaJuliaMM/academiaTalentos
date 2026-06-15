import { createContext, useState, useEffect } from 'react';

import { sportColors } from './SportColors';


// Administrador do tema de esportes (contexto)
export const SportContext = createContext();


// Provedor do contexto para os componentes
export function SportProvider({ children }) {
  const [currentSport, setCurrentSport] = useState('tenis');

  useEffect(
    () => {
      const sport = sportColors[currentSport];

      // Injeta as cores dinamicamente no CSS global do navegador
      document.documentElement.style.setProperty('--color-primary', sport.primary);
      document.documentElement.style.setProperty('--color-secondary', sport.secondary);
      document.documentElement.style.setProperty('--color-bg', sport.background);
    }, 
    [currentSport]
  );

  return (
    <SportContext.Provider value={{ currentSport, setCurrentSport, themes: sportColors }}>
      {children}
    </SportContext.Provider>
  );
}