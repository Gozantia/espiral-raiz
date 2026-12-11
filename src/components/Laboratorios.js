import React from 'react';
import { Link } from 'react-router-dom';
import WaveDivider from './WaveDivider';

const Laboratorios = () => {
  return (
    <section className='main-section laboratorios-section' id='laboratorios'>
      <h2>Laboratorios Creativos y Pedagógicos</h2>

      <div className='grid-obras grid-laboratorios'>
        <Link to='/laboratorios/de-la-montana-al-mar'>
          <div className='item-grid-container lab-card-item'>
            <div className='item-grid lab-montana-mar'></div>
            <h3 className='lab-card-heading'>
              <span className='lab-short-title'>De la montaña al mar</span>
              <span className='lab-full-title'>
                "De la montaña al mar" Laboratorio creativo de danza de los
                Gallinazos y Danza del Bullerengue.
              </span>
            </h3>
          </div>
        </Link>

        <Link to='/laboratorios/sentirse-arcilla'>
          <div className='item-grid-container lab-card-item'>
            <div className='item-grid lab-sentirse-arcilla'></div>
            <h3 className='lab-card-heading'>
              <span className='lab-short-title'>Sentirse arcilla</span>
              <span className='lab-full-title'>
                "Sentirse arcilla" – Cuerpos que dejan huella - Laboratorio
                Creativo y Pedagógico
              </span>
            </h3>
          </div>
        </Link>
      </div>
      <WaveDivider position='bottom' variant={1} fill='#000000' />
    </section>
  );
};

export default Laboratorios;
