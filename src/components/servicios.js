import React from 'react';
import foroGrupal2 from '../galleries/laboratorios/foro grupal 2.webp';
import WaveDivider from './WaveDivider';

const Servicios = () => {
    return (
        <section className='servicios' id="servicios">
            <WaveDivider position='top' variant={2} fill='#000000' />
            <h2>Servicios</h2>
            <div className='servicios-content'>
                <ul className='servicios-list'>
                    <li>
                        Pausas activas para el equipo de trabajo en empresas a través de la danza y los ritmos tradicionales de Colombia.
                    </li>
                    <li>
                        Sketches dancísticos
                    </li>
                    <li>
                        Talleres pedagógicos: Libera el movimiento, taller de sensibilización con la danza creativa. Eventos y festivales culturales de espectáculos y puestas en escena.
                    </li>
                </ul>
                <div className='servicios-media'>
                    <img
                        src={foroGrupal2}
                        alt='Servicios Espiral Raíz Danza Experimental'
                        loading='lazy'
                    />
                </div>
            </div>
            <WaveDivider position='bottom' variant={3} fill='#000000' />
        </section>
    );
};

export default Servicios;
