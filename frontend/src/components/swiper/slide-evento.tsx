// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "./slide-evento.css";

import React, { useRef, useState } from "react";
// import required modules
import { Navigation } from "swiper/modules";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

import type { Evento } from "@/@types/eventos";
import { useIsMobile } from "@/hooks/use-mobile";
import { EventoCard } from "@/pages/eventos/evento-card";

interface SlideEventoSProps {
  eventos: Evento[];
}

export function SlideEventoS({ eventos }: SlideEventoSProps) {
  console.log(eventos);
  const isMobile = useIsMobile();
  return (
    <>
      <Swiper
        slidesPerView={'auto'}
        centeredSlides={false}
        spaceBetween={30}
        grabCursor={true}
        navigation={!isMobile}
        modules={[Navigation]}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          480: {
            slidesPerView: 1.2,
          },
          640: {
            slidesPerView: 2,
          },
          980: {
            slidesPerView: 2.5,
          },
          1180: {
            slidesPerView: 3,
          },
          1500: {
            slidesPerView: 4,
          },
          1800: {
            slidesPerView: 5,
          },
          2000: {
            slidesPerView: 6,
          },
        }}
        className="mySwiper"
      >
        {eventos.map((evento) => (
          <SwiperSlide>
            <EventoCard evento={evento} size="sm" />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
