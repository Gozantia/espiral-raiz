import { useEffect, useRef, useState } from 'react';
import Frasesslide from './FrasesSlide';
import ObrasGrid from './obras-grid';
import Servicios from './servicios';
import Acerca from './Acerca';
import ContactUs from './ContactUs';
import Laboratorios from './Laboratorios';
const Home = () => {
    const [videoLoaded, setVideoLoaded] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const fadeTimerRef = useRef(null);
    const videoIframeRef = useRef(null);

    useEffect(() => {
        return () => {
            if (fadeTimerRef.current) {
                clearTimeout(fadeTimerRef.current);
            }
        };
    }, []);

    const handleVideoLoad = () => {
        fadeTimerRef.current = setTimeout(() => {
            setVideoLoaded(true);
        }, 500);
    };

    const toggleSound = () => {
        const iframeWindow = videoIframeRef.current?.contentWindow;
        if (!iframeWindow) return;

        const nextMuted = !isMuted;
        iframeWindow.postMessage(
            JSON.stringify({
                event: 'command',
                func: nextMuted ? 'mute' : 'unMute',
                args: [],
            }),
            '*'
        );

        if (!nextMuted) {
            iframeWindow.postMessage(
                JSON.stringify({
                    event: 'command',
                    func: 'playVideo',
                    args: [],
                }),
                '*'
            );
        }

        setIsMuted(nextMuted);
    };

    return ( <>
        <main className='home'>
           <div className="wrapper-video">
            <div className='overlay-bg'> layer </div>
            <div className='herovideo-container'></div>
            <iframe
                ref={videoIframeRef}
                className={`hero-video ${videoLoaded ? 'is-visible' : ''}`}
                width="560"
                height="315"
                src="https://www.youtube.com/embed/FSbPdl_LntU?si=XlcZTHLn5i9O5ezO&controls=0&start=102&autoplay=1&mute=1&playsinline=1&loop=1&showinfo=0&playlist=FSbPdl_LntU&enablejsapi=1"
                title='Home video'
                allow='autoplay; encrypted-media'
                onLoad={handleVideoLoad}
            ></iframe>
            {videoLoaded && (
                <button
                    type='button'
                    onClick={toggleSound}
                    className={`hero-sound-btn ${!isMuted ? 'is-unmuted' : ''}`}
                    aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar video'}
                    title={isMuted ? 'Activar sonido' : 'Silenciar'}
                >
                    {isMuted ? (
                        <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
                            <polygon points='11 5 6 9 2 9 2 15 6 15 11 19 11 5' />
                            <line x1='23' y1='9' x2='17' y2='15' />
                            <line x1='17' y1='9' x2='23' y2='15' />
                        </svg>
                    ) : (
                        <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
                            <polygon points='11 5 6 9 2 9 2 15 6 15 11 19 11 5' />
                            <path d='M15.54 8.46a5 5 0 0 1 0 7.07' />
                            <path d='M19.07 4.93a10 10 0 0 1 0 14.14' />
                        </svg>
                    )}
                </button>
            )}
            </div> 
            <div className='hero-text'>
                 <Frasesslide />
               </div>  
              <Laboratorios />
               <ObrasGrid/>
                <Servicios />
                <Acerca/>
                <ContactUs />
              </main>
            
              </>
     );
}
 
export default Home;