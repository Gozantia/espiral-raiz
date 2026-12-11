import React from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Gallery from '../Gallery';
import OtherWorks from '../OtherWorks';

import bodypaintImg from '../../galleries/laboratorios/bodypaint.webp';
import detalleImg from '../../galleries/laboratorios/detalle.webp';
import ejercicioImg from '../../galleries/laboratorios/ejercicio.webp';
import escenografiaImg from '../../galleries/laboratorios/escenografia.webp';
import escenografia2Img from '../../galleries/laboratorios/escenografia 2.webp';
import escenografia3Img from '../../galleries/laboratorios/escenografia 3.webp';
import foroGrupalImg from '../../galleries/laboratorios/foro grupal.webp';
import foroGrupal2Img from '../../galleries/laboratorios/foro grupal 2.webp';
import jovenes1Img from '../../galleries/laboratorios/jovenes 1.webp';
import jovenes2Img from '../../galleries/laboratorios/jovenes 2.webp';
import jovenes3Img from '../../galleries/laboratorios/jovenes 3.webp';
import joven4Img from '../../galleries/laboratorios/joven 4.webp';
import jovenes7Img from '../../galleries/laboratorios/jovenes 7.webp';
import registroImg from '../../galleries/laboratorios/registro fotográfico.webp';

const SentirseArcilla = () => {
  const images = [
    bodypaintImg,
    detalleImg,
    ejercicioImg,
    escenografiaImg,
    escenografia2Img,
    escenografia3Img,
    foroGrupalImg,
    foroGrupal2Img,
    jovenes1Img,
    jovenes2Img,
    jovenes3Img,
    joven4Img,
    jovenes7Img,
    registroImg,
  ];

  return (
    <main className='main-section'>
      <h1>
        "Sentirse arcilla" – Cuerpos que dejan huella - Laboratorio Creativo y
        Pedagógico
      </h1>

      <div className='video-text'>
        <div className='video-container'>
          <iframe
            width='560'
            height='315'
            className='videoembed'
            src='https://www.youtube.com/embed/E6gOtSfpXNk?rel=0'
            title='Sentirse arcilla - Cuerpos que dejan huella - Espiral Raíz - Medellín 2026'
            frameBorder='0'
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
            referrerPolicy='strict-origin-when-cross-origin'
            allowFullScreen
          ></iframe>
        </div>

        <Tabs>
          <TabList>
            <Tab>Descripción</Tab>
            <Tab>Ficha de Créditos y Colaboración Institucional</Tab>
            <Tab>Apoyos y Agradecimientos</Tab>
            <Tab>Galería</Tab>
          </TabList>

          <TabPanel>
            <div className='container-section tab-content'>
              <article>
                <h3>
                  <em>
                    El cuerpo como territorio de encuentro, memoria y
                    transformación
                  </em>
                </h3>
                <p>
                  En Espiral Raíz concebimos la danza, el performance y el
                  movimiento como lenguajes vivos que nos permiten escuchar el
                  pulso de nuestras emociones, reconectar con nuestras raíces y
                  habitar los espacios cotidianos de una manera sensible y
                  compartida. Nuestros laboratorios pedagógicos nacen como
                  espacios de encuentro donde el cuerpo es el primer territorio
                  de diálogo: un lugar donde las tensiones, los silencios y las
                  vivencias escolares se expresan y transforman a través del
                  arte vivo, el juego colectivo y el contacto con elementos de
                  la tierra, texturas ancestrales y pigmentos naturales.
                </p>
                <p>
                  Sustentados en la Investigación Basada en las Artes (IBA),
                  proponemos una pedagogía vivencial en la que las y los
                  estudiantes dejan de ser espectadores pasivos para convertirse
                  en protagonistas de su propia transformación emocional y
                  comunitaria. Desde la exploración con el barro, las totumas y
                  el lienzo escénico hasta la creación de imágenes y memorias
                  colectivas, abrimos caminos donde el arte escolar fortalece la
                  empatía, el cuidado mutuo y la resolución pacífica de los
                  conflictos.
                </p>
              </article>
            </div>
          </TabPanel>

          <TabPanel>
            <div className='tab-content'>
              <h3>
                <em>Una co-creación sensible en el territorio escolar</em>
              </h3>
              <p>
                Este proyecto fue posible gracias al respaldo y apertura de las
                directivas de la I.E. La Independencia, lideradas por la rectora
                Beatriz Eugenia Ríos y la coordinación de Elkin Alonso Varela
                Guzmán, sumado al trabajo pedagógico conjunto con el docente de
                educación artística Carlos Andrés Pineda González y el equipo de
                Espiral Raíz. Juntos, abrieron el espacio para que las y los
                jóvenes de 9.°3 y 11.°2 transformaran su colegio en un escenario
                de encuentro, creatividad y convivencia. que se atrevieron a
                habitar sus pasillos, rampas y aulas desde una mirada distinta;
                prestando sus cuerpos, sus vivencias y su sensibilidad para
                co-crear un espacio de exploración donde la danza, el performance
                y la pintura se convirtieron en herramientas vivas para el
                encuentro, la empatía y la transformación pacífica del conflicto
                escolar.
              </p>
            </div>
          </TabPanel>

          <TabPanel>
            <div className='tab-content'>
              <h3>Apoyos y Agradecimientos:</h3>
              <p>
                Este proceso creativo y pedagógico contó con el apoyo
                institucional de:
              </p>
              <ul>
                <li>
                  Secretaría de Cultura Ciudadana y Presupuesto Participativo de
                  la Comuna 13
                </li>
              </ul>
            </div>
          </TabPanel>

          <TabPanel>
            <div className='tab-content'>
              <Gallery images={images} />
            </div>
          </TabPanel>
        </Tabs>
      </div>

      <div>
        <OtherWorks />
      </div>
    </main>
  );
};

export default SentirseArcilla;
