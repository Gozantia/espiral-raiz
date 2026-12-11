import React from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Gallery from '../Gallery';
import OtherWorks from '../OtherWorks';

import image1 from '../../galleries/bullerengue/de-la-montaña-al-mar-1.jpeg';
import image2 from '../../galleries/bullerengue/de-la-montaña-al-mar-2.jpeg';
import image3 from '../../galleries/bullerengue/de-la-montaña-al-mar-3.jpeg';
import image4 from '../../galleries/bullerengue/de-la-montaña-al-mar-4.jpeg';
import image5 from '../../galleries/bullerengue/de-la-montaña-al-mar-5.jpg';

const DeLaMontanaAlMar = () => {
  const images = [image1, image2, image3, image4, image5];

  return (
    <main className='main-section'>
      <h1>
        "De la montaña al mar" Laboratorio creativo de danza de los Gallinazos
        y Danza del Bullerengue.
      </h1>

      <div className='video-text'>
        <div className='video-container'>
          <iframe
            width='560'
            height='315'
            className='videoembed'
            src='https://www.youtube.com/embed/A55iwLSwM8o?rel=0'
            title='De la montaña al mar - Espiral Raíz'
            frameBorder='0'
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
            referrerPolicy='strict-origin-when-cross-origin'
            allowFullScreen
          ></iframe>
        </div>

        <Tabs>
          <TabList>
            <Tab>Descripción</Tab>
            <Tab>Galería</Tab>
          </TabList>

          <TabPanel>
            <div className='container-section tab-content'>
              <article>
                <p>
                  El laboratorio creativo y pedagógico "De la Montaña hacia el
                  Mar" reunió a diversos grupos artísticos de danza de la Comuna
                  13 para explorar y resaltar los conocimientos y las tradiciones
                  culturales de dos danzas emblemáticas de Antioquia: el
                  bullerengue y la danza andina.
                </p>
                <p>
                  Este espacio se diseñó para generar aprendizaje, encuentro y
                  promoción cultural a través de la danza, fomentando el
                  crecimiento de saberes ancestrales y el conocimiento cultural
                  mediante el movimiento, la expresión corporal y encuentros
                  comunitarios. El objetivo principal es salvaguardar el
                  conocimiento de los sabedores y portadores culturales del
                  territorio, fortaleciendo así la herencia dancística de
                  Antioquia.
                </p>
              </article>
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

export default DeLaMontanaAlMar;
