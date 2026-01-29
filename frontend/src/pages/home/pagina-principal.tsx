  import { Calendar, DollarSign, Eye, Search, TrendingUp, Zap } from "lucide-react";
  import React from "react";
  import { NavLink } from "react-router-dom";

  import BannerSlide from "@/components/banner-slide";
  import { SlideEventoS } from "@/components/swiper/slide-evento";
  import { Badge } from "@/components/ui/badge";
  import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
  import { Input } from "@/components/ui/input";
  import { Separator } from "@/components/ui/separator";
  import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
  import { useBuscarEventosImpulsionados } from "@/domains/eventos/hooks/use-buscar-eventos-impulsionados";
  import { useEventos } from "@/domains/eventos/hooks/use-eventos";
  import Head from "@/helpers/head";
  import Loading from "@/helpers/loading";

  export function PaginaPrincipal() {
    const [temMais, setTemMais] = React.useState(false);
    
    const { data: eventosAgora, loading: loadingEventosAgora } = useEventos({
      pagina: 1,
      statusEvento: "agora",
      setTemMais,
    });

    const { data: eventosImpulsionados } = useBuscarEventosImpulsionados();

    const { data: eventosMaisAcessados, loading: loadingEventosMaisAcessados } = useEventos({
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

    const { data: eventosFuturos, loading: loadingEventosFuturos } = useEventos({
      pagina: 1,
      statusEvento: "futuro",
      setTemMais,
    });

    if (loadingEventosAgora || loadingEventosMaisAcessados || loadingEventosPagos || loadingEventosFuturos) {
      return <Loading />;
    }

    return (
      <>
        <Head title="Home" />
        <div className="@container/main flex flex-1 flex-col gap-2">
          {/* Header com busca */}
          <div className="space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                Descubra Eventos
              </h1>
              <p className="text-muted-foreground text-base md:text-lg">
                Encontre os melhores eventos da sua região
              </p>
            </div>

            {/* Busca destacada */}
            <NavLink to="/eventos" className="block">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors pointer-events-none z-10" />
                <Input
                  placeholder="Pesquise eventos na sua cidade..."
                  className="h-14 pl-12 pr-4 text-base border-2 shadow-lg hover:border-primary/50 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary transition-all cursor-pointer"
                  readOnly
                />
              </div>
            </NavLink>
          </div>

          {/* Banner de eventos impulsionados */}
          {eventosImpulsionados && eventosImpulsionados.length > 0 && (
            <Card className="overflow-hidden border-2">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <CardTitle>Eventos em Destaque</CardTitle>
                  </div>
                  <Badge variant="secondary" className="gap-1">
                    <TrendingUp className="h-3 w-3" />
                    Impulsionados
                  </Badge>
                </div>
                <CardDescription>
                  Eventos promovidos que estão acontecendo agora
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <BannerSlide
                  eventos={eventosImpulsionados}
                  mostrarControles={true}
                  autoplay={true}
                  intervalo={5000}
                  proporcaoAspecto="largo"
                />
              </CardContent>
            </Card>
          )}

          {/* Grid de estatísticas rápidas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Acontecendo Agora
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{eventosAgora?.length || 0}</div>
                <p className="text-xs text-muted-foreground">
                  eventos ao vivo
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Mais Populares
                </CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{eventosMaisAcessados?.length || 0}</div>
                <p className="text-xs text-muted-foreground">
                  com mais visualizações
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Eventos Premium
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{eventosPagos?.length || 0}</div>
                <p className="text-xs text-muted-foreground">
                  eventos pagos disponíveis
                </p>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Tabs de categorias */}
          <Tabs defaultValue="agora" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="agora" className="gap-2">
                <Zap className="h-4 w-4" />
                <span className="hidden sm:inline">Agora</span>
              </TabsTrigger>
              <TabsTrigger value="populares" className="gap-2">
                <TrendingUp className="h-4 w-4" />
                <span className="hidden sm:inline">Populares</span>
              </TabsTrigger>
              <TabsTrigger value="pagos" className="gap-2">
                <DollarSign className="h-4 w-4" />
                <span className="hidden sm:inline">Premium</span>
              </TabsTrigger>
              <TabsTrigger value="proximos" className="gap-2">
                <Calendar className="h-4 w-4" />
                <span className="hidden sm:inline">Próximos</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="agora" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Eventos Acontecendo Agora
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Eventos ao vivo neste momento
                  </p>
                </div>
                <Badge variant="outline" className="gap-1">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  Ao vivo
                </Badge>
              </div>
              <div className="relative">
                <SlideEventoS eventos={eventosAgora} />
              </div>
            </TabsContent>

            <TabsContent value="populares" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Eventos Mais Acessados
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Os eventos com maior engajamento
                  </p>
                </div>
                <Badge variant="outline" className="gap-1">
                  <Eye className="h-3 w-3" />
                  Top {eventosMaisAcessados?.length || 0}
                </Badge>
              </div>
              <div className="relative">
                <SlideEventoS eventos={eventosMaisAcessados} />
              </div>
            </TabsContent>

            <TabsContent value="pagos" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Eventos Premium
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Experiências exclusivas que valem a pena
                  </p>
                </div>
                <Badge variant="outline" className="gap-1 bg-green-500/10 text-green-700 border-green-500/20">
                  <DollarSign className="h-3 w-3" />
                  Pagos
                </Badge>
              </div>
              <div className="relative">
                <SlideEventoS eventos={eventosPagos} />
              </div>
            </TabsContent>

            <TabsContent value="proximos" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Próximos Eventos
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Planeje-se para os eventos futuros
                  </p>
                </div>
                <Badge variant="outline" className="gap-1">
                  <Calendar className="h-3 w-3" />
                  Em breve
                </Badge>
              </div>
              <div className="relative">
                <SlideEventoS eventos={eventosFuturos} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </>
    );
  }