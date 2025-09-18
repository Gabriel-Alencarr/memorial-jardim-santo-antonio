import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Clock, 
  Heart, 
  Users, 
  Coffee, 
  Shield, 
  MessageCircle,
  Phone,
  MapPin,
  CheckCircle,
  Star,
  Flower2
} from "lucide-react";
import velorio from "@/assets/velorio-hall.jpg";
import flowerArrangements from "@/assets/flower-arrangements.jpg";

const VelorioDiario = () => {
  // Agenda atual baseada no site oficial
  const agendaHoje = [
    {
      nome: "MANOEL CORDEIRO SOARES",
      inicioVelorio: "A definir",
      salao: "Branco",
      horarioSepultamento: "09:00"
    },
    {
      nome: "JOSE BATISTA RAIMUNDO",
      inicioVelorio: "A definir",
      salao: "Azul",
      horarioSepultamento: "10:00"
    },
    {
      nome: "MARLENE GOMES SOUZA",
      inicioVelorio: "A definir",
      salao: "Lilás",
      horarioSepultamento: "12:00"
    },
    {
      nome: "CARLOS JOSE PEREIRA SANTOS",
      inicioVelorio: "A definir",
      salao: "Verde",
      horarioSepultamento: "15:00"
    },
    {
      nome: "OTAVIANO ALVES DE SOUZA",
      inicioVelorio: "A definir",
      horarioTermino: "15:40",
      horarioSepultamento: "A definir"
    },
    {
      nome: "MARIANGELA DE SOUSA MOURAO",
      inicioVelorio: "A definir",
      salao: "Amarelo",
      horarioSepultamento: "16:00"
    },
    {
      nome: "JORGE LUIS",
      salao: "Azul",
      inicioVelorio: "A definir",
      horarioSepultamento: "16:20"
    },
    {
      nome: "CHRYSTIAN JOSE PEREIRA DA SILVA",
      inicioVelorio: "17:20",
      horarioSepultamento: "17:20"
    }
  ];

  const services = [
    {
      icon: Clock,
      title: "Flexibilidade de Horários",
      description: "Velórios organizados conforme a necessidade da família, com total flexibilidade de horários.",
    },
    {
      icon: Users,
      title: "Espaços Acolhedores",
      description: "Salões amplos e confortáveis para receber familiares e amigos com dignidade.",
    },
    {
      icon: Coffee,
      title: "Copa de Apoio",
      description: "Espaço reservado para servir café e água aos visitantes durante o velório.",
    },
    {
      icon: Shield,
      title: "Segurança 24h",
      description: "Vigilância e segurança durante todo o período do velório para tranquilidade da família.",
    },
    {
      icon: Flower2,
      title: "Decoração Floral",
      description: "Arranjos florais elegantes inclusos no serviço, com opções de personalização.",
    },
    {
      icon: Heart,
      title: "Apoio Emocional",
      description: "Equipe treinada para oferecer suporte emocional e orientação em momentos difíceis.",
    }
  ];

  const includes = [
    "Uso do salão por até 24 horas",
    "Decoração floral básica inclusa",
    "Copa de apoio com café e água",
    "Cadeiras e mobiliário adequado",
    "Iluminação ambiente apropriada",
    "Sistema de som para homenagens",
    "Estacionamento para visitantes",
    "Segurança e vigilância 24h",
    "Equipe de apoio especializada",
    "Limpeza e higienização dos espaços"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-hero-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-elegant-earth mb-6">
              Velório Diário
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Serviços de velório tradicional com todo o conforto e dignidade que sua família merece. 
              Oferecemos espaços acolhedores e suporte completo em momentos de despedida.
            </p>
          </div>
        </div>
      </section>

      {/* Agenda do Dia */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
              Agenda de Hoje - 26/06/2024
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Confira os velórios programados para hoje em nossos salões
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agendaHoje.map((velorio, index) => (
              <Card key={index} className="elegant-card p-6 border-0 hover:shadow-card transition-all duration-300">
                <div className="text-center mb-4">
                  <h3 className="font-playfair text-lg font-semibold text-elegant-earth mb-2">
                    {velorio.nome}
                  </h3>
                  {velorio.salao && (
                    <div className="inline-block px-3 py-1 bg-primary-glow/10 text-primary-glow rounded-full text-sm font-medium mb-3">
                      Salão {velorio.salao}
                    </div>
                  )}
                </div>
                
                <div className="space-y-2 text-sm">
                  {velorio.inicioVelorio && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Início:</span>
                      <span className="text-elegant-earth font-medium">{velorio.inicioVelorio}</span>
                    </div>
                  )}
                  {velorio.horarioTermino && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Término:</span>
                      <span className="text-elegant-earth font-medium">{velorio.horarioTermino}</span>
                    </div>
                  )}
                  {velorio.horarioSepultamento && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sepultamento:</span>
                      <span className="text-elegant-earth font-medium">{velorio.horarioSepultamento}</span>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-muted-foreground text-sm">
              * Horários podem sofrer alterações. Entre em contato para confirmação.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="elegant-card hover-lift p-8 text-center border-0">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary-glow/10 flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-primary-glow" />
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16 bg-subtle-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
                Nossas Instalações
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Nossos salões de velório foram cuidadosamente projetados para oferecer conforto 
                e serenidade em momentos de despedida. Cada detalhe foi pensado para acolher 
                famílias e amigos com dignidade e respeito.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {includes.slice(0, 6).map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary-glow flex-shrink-0" />
                    <span className="text-elegant-earth">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <Card className="elegant-card border-0 overflow-hidden">
                <img 
                  src={velorio} 
                  alt="Salão de Velório"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-2">
                    Salão Principal
                  </h3>
                  <p className="text-muted-foreground">
                    Ambiente amplo e acolhedor, com capacidade para receber familiares e amigos.
                  </p>
                </div>
              </Card>
              
              <Card className="elegant-card border-0 overflow-hidden">
                <img 
                  src={flowerArrangements} 
                  alt="Arranjos Florais"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-2">
                    Decoração Floral
                  </h3>
                  <p className="text-muted-foreground">
                    Arranjos elegantes e respeitosos para homenagear seu ente querido.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
              O que está Incluído
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nosso serviço de velório diário oferece tudo o que sua família precisa 
              para uma despedida digna e respeitosa.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {includes.map((item, index) => (
              <Card key={index} className="elegant-card p-6 border-0">
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-primary-glow flex-shrink-0" />
                  <span className="text-elegant-earth font-medium">{item}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-elegant-gold/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
              Precisa de Atendimento?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nossa equipe está disponível 24 horas para atendê-lo. Entre em contato 
              para mais informações sobre nossos serviços de velório diário.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="elegant-card p-6 text-center border-0">
                <Phone className="w-8 h-8 text-primary-glow mx-auto mb-4" />
                <h3 className="font-playfair font-semibold text-elegant-earth mb-2">
                  Telefone 24h
                </h3>
                <p className="text-muted-foreground">(11) 3775-4455</p>
              </Card>
              
              <Card className="elegant-card p-6 text-center border-0">
                <MessageCircle className="w-8 h-8 text-primary-glow mx-auto mb-4" />
                <h3 className="font-playfair font-semibold text-elegant-earth mb-2">
                  WhatsApp
                </h3>
                <p className="text-muted-foreground">Atendimento imediato</p>
              </Card>
              
              <Card className="elegant-card p-6 text-center border-0">
                <MapPin className="w-8 h-8 text-primary-glow mx-auto mb-4" />
                <h3 className="font-playfair font-semibold text-elegant-earth mb-2">
                  Localização
                </h3>
                <p className="text-muted-foreground">Vila Humaitá, Santo André</p>
              </Card>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="whatsapp" 
                size="lg"
                className="group"
                onClick={() => window.open('https://api.whatsapp.com/send?phone=5511976399424&text=Ol%C3%A1%2C%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20vel%C3%B3rio%20di%C3%A1rio.', '_blank')}
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Conversar no WhatsApp
              </Button>
              <Button 
                variant="hero" 
                size="lg"
                className="group"
                onClick={() => window.open('tel:+551137754455')}
              >
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Ligar Agora
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VelorioDiario;