import { useContext } from 'react';

import { SportContext } from '../../context/SportContext';
import './Selector.css';


export function Selector() {
    const { currentSport, setCurrentSport, themes } = useContext(SportContext);

    return (
        <nav className="selector-nav">
            <div className="logo">
                <h2>Academia de Talentos</h2>
            </div>
            <div className="buttons-group">
                {Object.keys(themes).map((sportKey) => {
                    const isSelected = currentSport === sportKey;
                    return (
                        <button
                            key={sportKey}
                            onClick={() => setCurrentSport(sportKey)}
                            className={`sport-btn ${isSelected ? 'active' : ''}`}
                        >
                            {themes[sportKey].name}
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}