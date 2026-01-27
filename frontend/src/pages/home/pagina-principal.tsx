import { Search } from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

import BannerSlide from "@/components/banner-slide";
import { SlideEventoS } from "@/components/swiper/slide-evento";
import { Input } from "@/components/ui/input";
import { useBuscarEventosImpulsionados } from "@/domains/eventos/hooks/use-buscar-eventos-impulsionados";
import { useEventos } from "@/domains/eventos/hooks/use-eventos";
import Head from "@/helpers/head";
import Loading from "@/helpers/loading";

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
  const { data: eventosAgora, loading: loadingEventosAgora } = useEventos({
    pagina: 1,
    statusEvento: "agora",
    setTemMais,
  });

  const {data: eventosImpulsionados} = useBuscarEventosImpulsionados();

  const { data: eventosMaisAcessados, loading: loadingEventosMaisAcessados } =
    useEventos({
      pagina: 1,
      maisAcessados: true,
      statusEvento: "agoraFuturo",
      setTemMais,
    });
  const { data: eventosPagos, loading: loadingEventosPagos } = useEventos({
    pagina: 1,
    isPago: true,
    setTemMais,
  });

  if (
    loadingEventosAgora ||
    loadingEventosMaisAcessados ||
    loadingEventosPagos
  ) {
    return <Loading />;
  }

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
        <div className="flex items-center justify-center w-full px-4 mb-1">
          <NavLink to="/eventos" className="relative w-full max-w-2xl">
            <div className="group relative">
              <Search className="left-4 top-1/2 text-muted-foreground group-hover:text-primary absolute z-10 w-5 h-5 transition-colors -translate-y-1/2 pointer-events-none" />
              <Input
                placeholder="Pesquise eventos na sua cidade..."
                className="h-14 hover:border-primary/50 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary pl-12 pr-4 text-base transition-all border-2 shadow-lg cursor-pointer"
                readOnly
              />
            </div>
          </NavLink>
        </div>

        <div className="md:gap-6 md:py-6 flex flex-col gap-4 py-4">
          <div className=" md:mb-20 mb-5">
            <BannerSlide
              eventos={eventosImpulsionados}
              mostrarControles={true}
              autoplay={true}
              intervalo={5000}
              proporcaoAspecto="largo"
            />
          </div>

          <div>
            <h2 className="dark:text-gray-100 sm:text-xl md:text-2xl text-lg font-semibold text-gray-900">
              Eventos Acontecendo Agora
            </h2>
            <div className="h-100 relative">
              <SlideEventoS eventos={eventosAgora} />
            </div>
          </div>

          <div>
            <h2 className="dark:text-gray-100 sm:text-xl md:text-2xl text-lg font-semibold text-gray-900">
              Eventos Mais Acessados
            </h2>
            <div className="h-100 relative">
              <SlideEventoS eventos={eventosMaisAcessados} />
            </div>
          </div>
          <div>
            <h2 className="dark:text-gray-100 sm:text-xl md:text-2xl text-lg font-semibold text-gray-900">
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
