import React from 'react';
import './App.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';
import NavBar from './components/navBar';
import BackButton from './components/BackButton';
import Footer from './components/Footer';
import Home from './components/home';
import Acerca from './components/Acerca';
import Servicios from './components/servicios';
import Contacto from './components/contacto';
import Portafolio from './components/portafolio';
import Gargola from './components/obras/gargola';
import EntreMezclas from './components/obras/EntreMezclas';
import HabitantesInvisibles from './components/obras/HabitantesInvisibles';
import MemoriasEnLienzo from './components/obras/MemoriasEnLienzo';
import Amoradanza from './components/obras/Amoradanza';
import DeLaMontanaAlMar from './components/laboratorios/DeLaMontanaAlMar';
import SentirseArcilla from './components/laboratorios/SentirseArcilla';
function App() {
  const location = useLocation();
  return (
<>
    <NavBar />
    {location.pathname !== '/' && <BackButton />}
 
    <Routes location={location} key={location.pathname}>
      <Route index element={<Home />} />
      <Route path="/conocenos" element={<Acerca/>} />
      <Route path="/exploranos" element={<Portafolio/>} />
      <Route path='/obras/gargola' element={<Gargola/>}/>
      <Route path='/obras/entre-mezclas' element={<EntreMezclas />}/>
      <Route path='/obras/amoradanza' element={<Amoradanza/>}/>
      <Route path='/obras/habitantes-invisibles' element={<HabitantesInvisibles/>}/>
      <Route path='/obras/memorias-lienzo' element={<MemoriasEnLienzo/>}/>
      <Route path='/laboratorios/de-la-montana-al-mar' element={<DeLaMontanaAlMar />} />
      <Route path='/laboratorios/sentirse-arcilla' element={<SentirseArcilla />} />
      <Route path="/aliemonos" element={<Servicios/>} />
      <Route path="/bailemos" element={<Contacto/>} />
    </Routes>
    <Footer />
    <SpeedInsights />
</>
    
  );
}

export default App;
