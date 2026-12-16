import React from 'react';
import { useNavigate } from 'react-router-dom';

const BackButton = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/', { state: { muteHero: true } });
    }
  };

  return (
    <button
      type='button'
      onClick={handleBack}
      className='floating-back-btn'
      aria-label='Volver a la página anterior'
    >
      <svg
        width='18'
        height='18'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2.2'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='M19 12H5' />
        <polyline points='12 19 5 12 12 5' />
      </svg>
      <span>Volver</span>
    </button>
  );
};

export default BackButton;
