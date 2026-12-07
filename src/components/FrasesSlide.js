import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';

const frases = [
  "Danzamos para vivir con alegría de movernos, de disfrutar de la creación constante del cuerpo, él es un instrumento de comunicación que nos une desde lo ancestral de la danza…",
  "Las plantas de nuestros pies transmiten las vibraciones de la tierra, del viento, el agua, los ríos, los mares y las rocas son las que nos conectan con el ritmo interno de nuestro corazón."
];

const TypewriterPhrase = ({ text, isActive, wordDelay = 320 }) => {
  const words = text.split(" ");
  const [visibleWords, setVisibleWords] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setVisibleWords(0);
      return;
    }

    setVisibleWords(0);
    const interval = setInterval(() => {
      setVisibleWords((prev) => {
        if (prev >= words.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, wordDelay);

    return () => clearInterval(interval);
  }, [isActive, words.length, wordDelay]);

  return (
    <h2>
      {words.map((word, idx) => (
        <span
          key={idx}
          className={`typewriter-word ${idx < visibleWords ? "is-shown" : ""}`}
        >
          {word}
          {idx < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h2>
  );
};

const FrasesSlide = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Swiper
      spaceBetween={30}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      speed={1800}
      autoplay={{
        delay: 15500,
        disableOnInteraction: true,
      }}
      pagination={{
        clickable: true,
      }}
      navigation={false}
      onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      modules={[Autoplay, Pagination, Navigation, EffectFade]}
      className="mySwiper"
    >
      {frases.map((frase, index) => (
        <SwiperSlide key={index}>
          <TypewriterPhrase text={frase} isActive={activeIndex === index} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default FrasesSlide;
