import React from 'react';
import WaveDivider from './WaveDivider';

export const ContactUs = () => {
  const whatsappMessage = encodeURIComponent(
    '¡Hola! Te hablo porque estuve visitando el sitio de Espiral Raíz Danza Experimental.'
  );

  return (
    <section className='main-section contacto-section' id='contacto'>
      <WaveDivider position='top' variant={4} fill='#000000' />
      <h2>Contáctanos</h2>
      <p className='contacto-lead'>
        Si tienes alguna duda, propuesta o consulta, escríbenos directamente por
        WhatsApp o correo electrónico.
      </p>

      <div className='contact-actions'>
        <a
          href={`https://wa.me/573122395853?text=${whatsappMessage}`}
          target='_blank'
          rel='noopener noreferrer'
          className='contact-link-btn contact-whatsapp'
        >
          <span>Escribir por WhatsApp</span>
          <small>+57 312 2395853</small>
        </a>

        <a
          href='mailto:enmovimiento@espiralraiz.com'
          className='contact-link-btn contact-email'
        >
          <span>Enviar correo electrónico</span>
          <small>enmovimiento@espiralraiz.com</small>
        </a>
      </div>
      <WaveDivider position='bottom' variant={5} fill='#080808' />
    </section>
  );
};

export default ContactUs;
