import React from 'react';
import alcaldiaLogo from '../alcaldia_blanco.webp';
import ppLogo from '../logo_pp.webp';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='site-footer'>
      <div className='footer-institutional'>
        <div className='footer-institutional-text'>
          <p>
            Producto beneficiado por el programa de Planeación del Desarrollo
            Local y Presupuesto Participativo.
          </p>
          <p>
            Fortalecimiento del plan de trabajo Espiral Raíz Danza Experimental
            {' • '}Comuna 13
          </p>
        </div>

        <div className='footer-institutional-logos'>
          <div className='footer-logo-slot'>
            <img
              src={alcaldiaLogo}
              alt='Alcaldía de Medellín'
              loading='lazy'
            />
          </div>
          <div className='footer-logo-slot'>
            <img
              src={ppLogo}
              alt='Planeación del Desarrollo Local y Presupuesto Participativo'
              loading='lazy'
            />
          </div>
        </div>
      </div>

      <div className='footer-copyright'>
        <p>
          &copy; {currentYear} Espiral Raíz Danza Experimental. Todos los
          derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
