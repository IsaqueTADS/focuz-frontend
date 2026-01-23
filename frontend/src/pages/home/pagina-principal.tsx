import React from "react";

import BannerSlide from "@/components/banner-slide";
import EventoSlide from "@/components/EventoSlide";
import { SlideEventoS } from "@/components/swiper/slide-evento";
import { useEventos } from "@/domains/eventos/hooks/use-eventos";
import Head from "@/helpers/head";

import banner1 from "../../assets/mock/banner1.jpg";
import banner2 from "../../assets/mock/banner2.jpg";
import banner3 from "../../assets/mock/banner3.jpg";
import banner4 from "../../assets/mock/banner4.jpg";
import banner5 from "../../assets/mock/banner5.jpg";
import banner6 from "../../assets/mock/banner6.jpg";
import banner7 from "../../assets/mock/banner7.jpg";
import banner8 from "../../assets/mock/banner8.jpg";
import banner9 from "../../assets/mock/banner9.jpg";
import banner10 from "../../assets/mock/banner10.jpg";
import banner11 from "../../assets/mock/banner11.jpg";
import banner12 from "../../assets/mock/banner12.jpg";
import banner14 from "../../assets/mock/banner14.jpg";

export function PaginaPrincipal() {
  const [temMais, setTemMais] = React.useState(false);
  const { data: eventosAgora } = useEventos({
    pagina: 1,
    statusEvento: "agora",
    setTemMais,
  });
  const { data: eventosMaisAcessados } = useEventos({
    pagina: 1,
    maisAcessados: true,
    statusEvento: "futuro",
    setTemMais,
  });
  const { data: eventosPagos } = useEventos({
    pagina: 1,
    isPago: true,
    setTemMais,
  });

  const bannersMock = [
    { id: 1, url: banner1 },
    { id: 2, url: banner2 },
    { id: 3, url: banner3 },
    { id: 4, url: banner4 },
    { id: 5, url: banner5 },
    { id: 6, url: banner6 },
    { id: 7, url: banner7 },
    { id: 8, url: banner8 },
    { id: 9, url: banner9 },
    { id: 10, url: banner10 },
    { id: 11, url: banner11 },
    { id: 12, url: banner12 },
    // pula o 13
    { id: 14, url: banner14 },
  ];
  return (
    <>
      <Head title="Home" />
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="md:gap-6 md:py-6 flex flex-col gap-4 py-4">
          <div className=" md:mb-20  mb-5  ">
            <BannerSlide
              banners={bannersMock}
              mostrarControles={true}
              autoplay={true}
              intervalo={8000}
              proporcaoAspecto="largo"
            />
          </div>

          <div>
            <h2 className="dark:text-gray-100 sm:text-xl md:text-2xl  text-lg font-semibold text-gray-900">
              Eventos Acontecendo Agora
            </h2>
            <div className="h-100 relative">
              <SlideEventoS eventos={eventosAgora} />
            </div>
          </div>

          <div>
            <h2 className="dark:text-gray-100 sm:text-xl md:text-2xl  text-lg font-semibold text-gray-900">
              Eventos Mais Acessados
            </h2>
            <div className="h-100 relative">
              <SlideEventoS eventos={eventosMaisAcessados} />
            </div>
          </div>
          <div>
            <h2 className="dark:text-gray-100 sm:text-xl md:text-2xl  text-lg font-semibold text-gray-900">
              Eventos Pagos
            </h2>
            <div className="h-100 relative">
              <SlideEventoS eventos={eventosPagos} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
