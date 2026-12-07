import { useEffect, useRef, useState } from 'react';
import Frasesslide from './FrasesSlide';
import ObrasGrid from './obras-grid';
import Servicios from './servicios';
import Acerca from './Acerca';
import ContactUs from './ContactUs';
import Laboratorios from './Laboratorios';
import Bullerengue from './bullerengue';
const Home = () => {
    const [videoLoaded, setVideoLoaded] = useState(false);
    const fadeTimerRef = useRef(null);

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

    return ( <>
        <main className='home'>
           <div className="wrapper-video">
            <div className='overlay-bg'> layer </div>
            <div className='herovideo-container'></div>
            <iframe
                className={`hero-video ${videoLoaded ? 'is-visible' : ''}`}
                width="560"
                height="315"
                src="https://www.youtube.com/embed/FSbPdl_LntU?si=XlcZTHLn5i9O5ezO&amp;controls=0&amp;start=102&amp;autoplay=1&amp;mute=1&amp;playsinline=1&amp;loop=1&amp;showinfo=0&amp;playlist=FSbPdl_LntU"
                title='Home video'
                onLoad={handleVideoLoad}
            ></iframe>
            </div> 
            <div className='hero-text'>
                 <Frasesslide />
               </div>  
              <Laboratorios />
              <Bullerengue />   
               <ObrasGrid/>
                <Servicios />
                <Acerca/>
                <ContactUs />
              </main>
            
              </>
     );
}
 
export default Home;