import { useState, useEffect, useContext } from 'react';

import { SportContext } from '../../context/SportContext';
import './Carousel.css';
import './themes/Ballet.css'
import './themes/Natacao.css'
import './themes/Tenis.css'



export function Carousel() {
    // Sintoniza no tema ativo
    const { currentSport } = useContext(SportContext);

    const [images, setImages] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);


    // Funções para controlar as imagens ----------
    const nextImage = () => {
        if (images.length === 0) return;
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    const prevImage = () => {
        if (images.length === 0) return;
        setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };


    // Funções para monitorar o teclado ----------
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'ArrowRight') nextImage();
            if (event.key === 'ArrowLeft') prevImage();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [images]);


    // Funções que gerenciam o drag and drop de imagens ----------
    const handleDragOver = (e) => {
        // Impede o navegador de abrir a foto em outra aba
        e.preventDefault();
    };

    const handleDrop = (e) => {
        e.preventDefault();

        const files = Array.from(e.dataTransfer.files);
        const imageFiles = files.filter(file => file.type.startsWith('image/'));

        const imagesDetails = imageFiles.map(file => ({
            url: URL.createObjectURL(file),
            rotation: (Math.random() * 10 - 5).toFixed(1)
        }));

        if (imagesDetails.length > 0) {
            setImages((prevImages) => [...prevImages, ...imagesDetails]);
            if (images.length === 0) setCurrentIndex(0);
        }
    };



    return (
        <div className="carousel-section">
            <h3>Painel de Inspiração</h3>

            {/* Zona de Drop para arrastar e soltar arquivos  */}
            <div
                className="drop-zone"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >

                {/* Tratativa: 
                    Se houver imagens, exibe o carossel
                    Caso contrário, exibe a area para drop  
                */}
                {images.length === 0 ? (
                    <p>Arraste e solte suas fotos de inspiração aqui</p>
                ) : (
                    <div className="carousel-container">
                        <button className="nav-btn left" onClick={prevImage}>&larr;</button>

                        <div className="viewer-window">
                            {images.map((img, index) => {
                                const isActive = index === currentIndex;

                                // Verificações para o tema BALLET e NATACAO ----------
                                const isVisible = (
                                    currentSport === 'ballet' ?
                                        index <= currentIndex :
                                        index === currentIndex
                                )
                                const isPreviousNatacao = (
                                    currentSport === 'natacao' &&
                                    images.length > 1 &&
                                    index === (currentIndex - 1 + images.length) % images.length
                                )
                                if (!isVisible && !isPreviousNatacao) return null;


                                // Efeito 3D no tema NATAÇÃO ----------
                                if (currentSport === 'natacao') {
                                    return (
                                        <div
                                            key={index}
                                            className={`natacao-wrapper ${isActive ? 'active-layer' : 'outgoing-layer'}`}
                                            style={{ zIndex: isActive ? 1 : 2 }}
                                        >
                                            {!isActive && (
                                                <div className="door-container">
                                                    <div
                                                        className="door left-door"
                                                        style={{ backgroundImage: `url(${img.url})` }}
                                                    />
                                                    <div
                                                        className="door right-door"
                                                        style={{ backgroundImage: `url(${img.url})` }}
                                                    />
                                                </div>
                                            )}

                                            {/* Se for a foto ativa atual, ela apenas fica estática no fundo 
                                            esperando as portas abrirem */}
                                            {isActive && (
                                                <img src={img.url} alt="Inspiração" className="display-img theme-natacao" />
                                            )}
                                        </div>
                                    );
                                }

                                // Efeito para outros temas ----------
                                const estiloImagem = { zIndex: index };
                                if (currentSport === 'ballet') {
                                    estiloImagem.transform = `translateX(0) rotate(${img.rotation}deg)`;
                                }

                                return (
                                    <img
                                        key={index}
                                        src={img.url}
                                        alt="Inspiração"
                                        style={estiloImagem}
                                        className={`display-img theme-${currentSport} ${isActive ? 'active-slide' : 'static-stacked'}`}
                                    />
                                );
                            })}

                        </div>

                        <button className="nav-btn right" onClick={nextImage}>&rarr;</button>
                    </div>
                )}
            </div>
            {images.length > 0 && (
                <p className="counter">Imagem {currentIndex + 1} de {images.length}</p>
            )}
        </div>
    );
}