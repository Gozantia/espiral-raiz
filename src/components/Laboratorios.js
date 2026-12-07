import React from 'react';
import Gallery from './Gallery';

import bodypaintImg from '../galleries/laboratorios/bodypaint.webp';
import detalleImg from '../galleries/laboratorios/detalle.webp';
import ejercicioImg from '../galleries/laboratorios/ejercicio.webp';
import escenografiaImg from '../galleries/laboratorios/escenografia.webp';
import jovenes1Img from '../galleries/laboratorios/jovenes 1.webp';
import jovenes2Img from '../galleries/laboratorios/jovenes 2.webp';
import jovenes3Img from '../galleries/laboratorios/jovenes 3.webp';
import registroImg from '../galleries/laboratorios/registro fotográfico.webp';

const Laboratorios = () => {
  const images = [
    bodypaintImg,
    detalleImg,
    ejercicioImg,
    escenografiaImg,
    jovenes1Img,
    jovenes2Img,
    jovenes3Img,
    registroImg,
  ];

  const scrollToGallery = (e) => {
    e.preventDefault();
    const galleryEl = document.getElementById('laboratorios-galeria');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className='main-section laboratorios-section' id='laboratorios'>
      <h2>
        Laboratorios Creativos y Pedagógicos:{' '}
        <span className='title-highlight'>
          Sentirse arcilla – Cuerpos que dejan huella
        </span>
      </h2>

      {/* Subsección image-text 1 */}
      <div className='lab-subsection'>
        <div className='lab-text-col'>
          <h3 className='lab-subtitle'>
            <em>El cuerpo como territorio de encuentro, memoria y transformación</em>
          </h3>
          <p>
            En Espiral Raíz concebimos la danza, el performance y el movimiento como
            lenguajes vivos que nos permiten escuchar el pulso de nuestras
            emociones, reconectar con nuestras raíces y habitar los espacios
            cotidianos de una manera sensible y compartida. Nuestros laboratorios
            pedagógicos nacen como espacios de encuentro donde el cuerpo es el
            primer territorio de diálogo: un lugar donde las tensiones, los
            silencios y las vivencias escolares se expresan y transforman a través
            del arte vivo, el juego colectivo y el contacto con elementos de la
            tierra, texturas ancestrales y pigmentos naturales.
          </p>
          <p>
            Sustentados en la Investigación Basada en las Artes (IBA), proponemos
            una pedagogía vivencial en la que las y los estudiantes dejan de ser
            espectadores pasivos para convertirse en protagonistas de su propia
            transformación emocional y comunitaria. Desde la exploración con el
            barro, las totumas y el lienzo escénico hasta la creación de imágenes
            y memorias colectivas, abrimos caminos donde el arte escolar fortalece
            la empatía, el cuidado mutuo y la resolución pacífica de los
            conflictos.
          </p>
        </div>

        <div className='lab-media-card'>
          <img
            src={bodypaintImg}
            alt='Sentirse arcilla: Cuerpos que dejan huella'
            loading='lazy'
            className='lab-media-img'
          />
          <div className='lab-card-overlay'>
            <span className='lab-card-tag'>
              I.E. La Independencia | Danza-Performance y Convivencia Escolar
            </span>
            <h4 className='lab-card-title'>
              Sentirse arcilla: Cuerpos que dejan huella
            </h4>
            <a
              href='#laboratorios-galeria'
              onClick={scrollToGallery}
              className='button button-primary lab-card-btn'
            >
              Ver experiencia ↓
            </a>
          </div>
        </div>
      </div>

      {/* Subsección image-text 2 */}
      <div className='lab-subsection lab-subsection--reversed'>
        <div className='lab-media-card'>
          <img
            src={jovenes2Img}
            alt='De la montaña hacia el mar'
            loading='lazy'
            className='lab-media-img'
          />
          <div className='lab-card-overlay'>
            <span className='lab-card-tag'>
              Comuna 13 | Memoria Territorial, Bullerengue y Danza Andina
            </span>
            <h4 className='lab-card-title'>De la montaña hacia el mar</h4>
            <a
              href='#laboratorios-galeria'
              onClick={scrollToGallery}
              className='button button-primary lab-card-btn'
            >
              Ver experiencia ↓
            </a>
          </div>
        </div>

        <div className='lab-text-col'>
          <h3 className='lab-subtitle'>
            <em>
              Una co-creación sensible en el territorio escolar: Ficha de Créditos
              y Colaboración Institucional
            </em>
          </h3>
          <p>
            Este proyecto fue posible gracias al respaldo y apertura de las
            directivas de la I.E. La Independencia, lideradas por la rectora
            Beatriz Eugenia Ríos y la coordinación de Elkin Alonso Varela Guzmán,
            sumado al trabajo pedagógico conjunto con el docente de educación
            artística Carlos Andrés Pineda González y el equipo de Espiral Raíz.
            Juntos, abrieron el espacio para que las y los jóvenes de 9.°3 y
            11.°2 transformaran su colegio en un escenario de encuentro,
            creatividad y convivencia. que se atrevieron a habitar sus pasillos,
            rampas y aulas desde una mirada distinta; prestando sus cuerpos, sus
            vivencias y su sensibilidad para co-crear un espacio de exploración
            donde la danza, el performance y la pintura se convirtieron en
            herramientas vivas para el encuentro, la empatía y la transformación
            pacífica del conflicto escolar.
          </p>
        </div>
      </div>

      {/* Nota final ancho completo */}
      <div className='lab-credits-note'>
        <h3>Apoyos y Agradecimientos:</h3>
        <p>
          Este proceso creativo y pedagógico contó con el apoyo institucional de:
        </p>
        <ul className='lab-credits-list'>
          <li>
            Secretaría de Cultura Ciudadana y Presupuesto Participativo de la
            Comuna 13
          </li>
        </ul>
      </div>

      {/* Bloque de galería */}
      <div id='laboratorios-galeria' className='lab-gallery-block'>
        <Gallery images={images} />
      </div>
    </section>
  );
};

export default Laboratorios;
