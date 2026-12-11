import React from 'react';
import Integrantes from '../grid-images/acerca.jpg';
const Acerca = () => {
    return (  
        <section className='main-section acerca' id="nosotros">
            <h2>Conócenos</h2>
<div className='video-text'>
                  <div className='video-container'>
                  <iframe className='videoembed' src="https://www.youtube.com/embed/BikWzGx79eU?rel=0" width="560" height="315" allowfullscreen="allowfullscreen" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" title="Espiral Raiz"></iframe>
                  </div>
            <p>
            Espiral Raíz es una producción escénica de danza experimental, dirigida por dos docentes/  creadores en danza desde el año 2012, su eje central es propiciar al desarrollo de la  producción escénica de representaciones artísticas, encuentros pedagógicos y culturales con  el compromiso cultural de sensibilizar con la danza hacia el desarrollo de propuestas  escénicas que fortalezcan la construcción de público activo, con el fin de disfruta de ver  representaciones de historias, mitos, momentos, sentimientos de la cotidianidad de la  personas. < br />< br />
Nuestro formato artístico es un dúo de danza donde el performance escénico es elemento  creativo que enmarca la inquietud para representar la cotidianidad del ser humano y así  reflexionar sobre la diversidad, la identidad y la memoria cultural de nuestro territorio.  < br />< br />
Incorporamos la danza etno contemporánea de diversos elementos como la danza tradicional colombiana, la  danza creativa con elementos teatrales y exploración de movimientos gestuales que  permiten elaborar un intercambio de saberes, dinámicas, estructuras de dramaturgia  complementando la creación coreográfica. 

            </p>
            </div>
            
            <div className='youtube-cta-wrap'>
                <a
                    href='https://www.youtube.com/@527ernest/videos'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='youtube-outline-btn'
                >
                    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='24' height='24' aria-hidden='true'>
                        <path fill='#FF0000' d='M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z'/>
                        <path fill='#FFFFFF' d='M9.545 15.568V8.432L15.818 12l-6.273 3.568z'/>
                    </svg>
                    <span>Explora nuestro canal de YouTube</span>
                </a>
            </div>

            <hr className='section-divider' />

            <h2>Integrantes</h2>
            
            <div className='integrantes-info'>
            <div>
            <h3>Ernesto Alonso Peña López </h3>
            <p>Actualmente es Estudiante de la Universidad de Antioquia en la Profesionalización en Danza (2021), Técnico en ejecución en danza Sena Regional de Antioquia  (2016)  Técnico danza folclórica en la E.PA (Escuela Popular de Art) (2005), realizo taller “iniciación a la pantomima” dictado por el maestro Elkin “mimo” Giraldo en el (2001), participo en el 7° Congreso Departamental de Recreación (2007), realizo Seminario Gestión Cultural para el Desarrollo Local con la Corporación Ateneo Porfirio Barba Jacob (2013). Como bailarín se ha integrado en diferentes grupos y colectivos artísticos de la ciudad de Medellín entre ellos la Corporación Cultural Canchimalos (2002-2007), Teatro Barra del Silencio como actor en la campaña “movida urbana”(2009), como coreógrafo creador participo  en el 1 Festival Performance de la comuna 4 con la obra “la Gárgola”(2007), participo en el evento “ciudad en movimiento” con el performance la Gárgola en el Teatro Universidad de Medellín en el marco de la Quinta Fiesta de las artes escénicas (2009)</p>
            
            </div>
            <div>
            <h3>Mary Alejandra Gutiérrez González</h3>
            <p>
            es licenciada en educación básica en danza de la Universidad de Antioquia (2013), desde el año 2012 gestora, artista y representante de Espiral Raíz en las Organizaciones Sociales y Civiles de la comuna 13. Experiencia como bailarina ha sido en diferentes grupos o colectivos de la ciudad de Medellín como es Barrio comparsa (2005), el Solle (2007), bailarina en la campaña “movida urbana” (2009) con la corporación Teatro Barra del silencio, en el (2013) participo en el 1° Seminario Nacional de Danza “La dirección artística como herramienta fundamental para la producción de alto nivel en Artes Escénicas. Formadora en Danza en Folclórica y bailes de salón en Formación Artística Presupuesto Participativo, Instituciones Educativas, Programas y talleres artísticos de la ciudad.
            </p>
            </div>
            </div>
            <img src={Integrantes} alt="Integrantes" width="580px" auto="auto"/>
        </section>
        );
}
 
export default Acerca;
