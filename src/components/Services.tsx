import { MapPin, Building, Flower, Shield, Flame, Church, Monitor, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import velorioImage from "@/assets/velorio-hall.jpg";
import flowersImage from "@/assets/flowers-memorial.jpg";
import memorialImage from "@/assets/memorial-interior.jpg";

const Services = () => {
  const services = [
    {
      icon: MapPin,
      title: "Localização Privilegiada",
      description: "Situado em uma área nobre de Santo André, com fácil acesso e estacionamento amplo para sua comodidade.",
      image: "/localizacao-privilegiada.svg",
      features: ["Fácil acesso", "Estacionamento amplo", "Transporte público próximo", "Área verde preservada"]
    },
    {
      icon: Building,
      title: "Ambiente e Estrutura",
      description: "Instalações modernas e elegantes, projetadas para oferecer conforto e serenidade em momentos delicados.",
      image: "/ambiente-estrutura.svg",
      features: ["Arquitetura moderna", "Ambientes climatizados", "Decoração elegante", "Espaços amplos"]
    },
    {
      icon: Flower,
      title: "Salas de Velório",
      description: "Salas de velório confortáveis e bem equipadas, proporcionando um ambiente digno para a despedida.",
      image: "/salas-velorio.svg",
      features: ["Salas climatizadas", "Som ambiente", "Iluminação adequada", "Capacidade variada"]
    },
    {
      icon: Shield,
      title: "Segurança 24h",
      description: "Monitoramento constante e equipe de segurança dedicada, garantindo tranquilidade para você e sua família.",
      image: "/seguranca-24h.svg",
      features: ["Câmeras de segurança", "Portaria 24h", "Equipe treinada", "Controle de acesso"]
    }
  ];

  return (
    <section id="memorial" className="py-20 bg-subtle-gradient">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
            Nossos Serviços
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Oferecemos um atendimento completo com toda a estrutura e cuidado que você precisa
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className={`elegant-card rounded-2xl overflow-hidden hover-lift ${
                index % 2 === 0 ? 'animate-fade-left' : 'animate-fade-right'
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="md:flex">
                <div className="md:w-2/3 p-8">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center mr-4">
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-playfair text-2xl font-semibold text-elegant-earth">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-elegant-gold mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button variant="memorial" size="sm">
                    Saiba Mais
                  </Button>
                </div>
                
                <div className="md:w-1/3">
                  <div 
                    className="h-48 md:h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${service.image})` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Jazigos */}
          <div id="jazigos" className="elegant-card p-6 rounded-2xl hover-slide animate-fade-left">
            <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center mb-4">
              <Church className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
              Jazigos
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Sepultamentos verticais e horizontais em localizações privilegiadas.
            </p>
            <Link to="/jazigos">
              <Button variant="memorial" size="sm" className="w-full">
                Ver Disponibilidade
              </Button>
            </Link>
          </div>

          {/* Crematório */}
          <div className="elegant-card p-6 rounded-2xl hover-slide animate-fade-left" style={{ animationDelay: '100ms' }}>
            <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center mb-4">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
              Crematório
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Processo de cremação com todo respeito e dignidade.
            </p>
            <Link to="/crematorio">
              <Button variant="memorial" size="sm" className="w-full">
                Saiba Mais
              </Button>
            </Link>
          </div>

          {/* Velório Online */}
          <div className="elegant-card p-6 rounded-2xl hover-slide animate-fade-right" style={{ animationDelay: '200ms' }}>
            <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center mb-4">
              <Monitor className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
              Velório Online
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Acompanhe a cerimônia de qualquer lugar do mundo.
            </p>
            <Link to="/velorio-online">
              <Button variant="memorial" size="sm" className="w-full">
                Acessar
              </Button>
            </Link>
          </div>

          {/* Memorial Virtual */}
          <div className="elegant-card p-6 rounded-2xl hover-slide animate-fade-right" style={{ animationDelay: '300ms' }}>
            <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
              Memorial Virtual
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Crie homenagens eternas e compartilhe memórias.
            </p>
            <Link to="/cartas">
              <Button variant="memorial" size="sm" className="w-full">
                Criar Memorial
              </Button>
            </Link>
          </div>
        </div>

        {/* Floricultura Section */}
        <div className="elegant-card rounded-2xl overflow-hidden animate-fade-up">
          <div className="md:flex">
            <div className="md:w-1/2">
              <div 
                className="h-64 md:h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${flowersImage})` }}
              />
            </div>
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-xl bg-gold-gradient flex items-center justify-center mr-4">
                  <Flower className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-3xl font-semibold text-elegant-earth">
                  Floricultura Memorial
                </h3>
              </div>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Arranjos florais exclusivos e coroas de flores para homenagear quem você ama. 
                Nossa floricultura oferece peças únicas, feitas com carinho e delicadeza.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="text-center p-4 bg-background/50 rounded-lg">
                  <h4 className="font-semibold text-elegant-earth mb-1">Arranjos</h4>
                  <p className="text-sm text-muted-foreground">Exclusivos</p>
                </div>
                <div className="text-center p-4 bg-background/50 rounded-lg">
                  <h4 className="font-semibold text-elegant-earth mb-1">Coroas</h4>
                  <p className="text-sm text-muted-foreground">Personalizadas</p>
                </div>
              </div>

              <Link to="/floricultura">
                <Button variant="hero" size="lg" className="w-full">
                  Ver Floricultura
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;