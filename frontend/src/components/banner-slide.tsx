import Autoplay from "embla-carousel-autoplay";
import React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Banner {
  id: number;
  url: string;
  alt?: string;
}

interface PropriedadesBannerSlide {
  banners: Banner[];
  autoplay?: boolean;
  intervalo?: number;
  mostrarControles?: boolean;
  proporcaoAspecto?: "video" | "largo" | "quadrado";
  className?: string;
}

const BannerSlide = ({
  banners,
  autoplay = true,
  intervalo = 8000,
  mostrarControles = false,
  proporcaoAspecto = "largo",
  className = "",
}: PropriedadesBannerSlide) => {
  const pluginAutoplay = React.useRef(
    Autoplay({
      delay: intervalo,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
    })
  );

  const classesProporcoesAspecto = {
    video: "aspect-video",
    largo: "aspect-[15/9] md:aspect-[25/9]",
    quadrado: "aspect-square",
  };

  if (!banners || banners.length === 0) {
    return null;
  }

  return (
    <Carousel
      opts={{
        loop: true,
        align: "center",
      }}
      plugins={autoplay ? [pluginAutoplay.current] : []}
      className={`w-full mx-auto ${className}`}
    >
      <CarouselContent className="md:-ml-4 -ml-2">
        {banners.map((banner, indice) => (
          <CarouselItem key={banner.id} className="md:pl-4 pl-2">
            <div
              className={`relative w-full overflow-hidden rounded-2xl md:rounded-3xl ${classesProporcoesAspecto[proporcaoAspecto]} group`}
            >
              <img
                src={banner.url}
                alt={banner.alt || `Banner ${indice + 1}`}
                className="group-hover:scale-105 object-cover w-full h-full transition-transform duration-700 ease-out"
                loading={indice === 0 ? "eager" : "lazy"}
              />

              {/* Gradient overlay sutil para melhor legibilidade */}
              <div className="bg-linear-to-t from-black/20 to-transparent group-hover:opacity-100 absolute inset-0 transition-opacity duration-300 opacity-0" />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {mostrarControles && banners.length > 1 && (
        <>
          <CarouselPrevious className="left-4 md:flex hidden" />
          <CarouselNext className="right-4 md:flex hidden" />
        </>
      )}
    </Carousel>
  );
};

export default BannerSlide;
