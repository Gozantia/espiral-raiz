import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='site-footer'>
      <p>
        &copy; {currentYear} Espiral Raíz Danza Experimental. Todos los derechos
        reservados.
      </p>
    </footer>
  );
};

export default Footer;
