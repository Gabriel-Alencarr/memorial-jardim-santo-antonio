import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Video, 
  Users, 
  Heart, 
  Shield, 
  MessageCircle,
  Phone,
  Monitor,
  Wifi,
  Camera,
  Clock,
  Globe,
  Lock,
  Share2,
  PlayCircle
} from "lucide-react";

const VelorioOnline = () => {
  const features = [
    {
      icon: Video,
      title: "Transmissão ao Vivo",
      description: "Cerimônia transmitida em tempo real com qualidade HD para conectar familiares distantes.",
    },
    {
      icon: Users,
      title: "Participação Remota",
      description: "Permita que parentes e amigos distantes participem da despedida de forma respeitosa.",
    },
    {
      icon: Heart,
      title: "Homenagens Virtuais",
      description: "Espaço para mensagens de condolências e homenagens online durante a cerimônia.",
    },
    {
      icon: Shield,
      title: "Privacidade Garantida",
      description: "Transmissão privada e segura, acessível apenas para convidados autorizados.",
    },
    {
      icon: Clock,
      title: "Gravação Disponível",
      description: "Cerimônia gravada e disponibilizada para a família por tempo determinado.",
    },
    {
      icon: Globe,
      title: "Acesso Mundial",
      description: "Familiares em qualquer lugar do mundo podem participar da cerimônia.",
    }
  ];

  const technicalSpecs = [
    {
      icon: Monitor,
      title: "Qualidade HD",
      description: "Transmissão em alta definição para melhor experiência visual"
    },
    {
      icon: Wifi,
      title: "Internet Estável",
      description: "Conexão dedicada e redundante para garantir estabilidade"
    },
    {
      icon: Camera,
      title: "Múltiplas Câmeras",
      description: "Diferentes ângulos para captar todos os momentos importantes"
    },
    {
      icon: Lock,
      title: "Acesso Privado",
      description: "Link exclusivo e senha para acesso restrito aos convidados"
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Agendamento",
      description: "Entre em contato conosco para agendar o velório online e definir detalhes técnicos."
    },
    {
      step: "2",
      title: "Configuração",
      description: "Nossa equipe técnica prepara todo o equipamento e testa a transmissão."
    },
    {
      step: "3",
      title: "Convites",
      description: "Enviamos o link privado e as instruções de acesso para os familiares."
    },
    {
      step: "4",
      title: "Transmissão",
      description: "A cerimônia é transmitida ao vivo com qualidade profissional."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-hero-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-elegant-earth mb-6">
              Velório Online
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Conecte familiares e amigos distantes através de transmissão ao vivo respeitosa e digna. 
              Tecnologia a serviço do amor e da memória.
            </p>
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-card">
              <PlayCircle className="w-5 h-5 text-primary-glow" />
              <span className="text-elegant-earth font-medium">
                Transmissão segura e privada
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
              Como Funciona o Velório Online
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Uma forma respeitosa e tecnológica de permitir que todos possam 
              se despedir e prestar suas homenagens, independente da distância.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="elegant-card hover-lift p-8 text-center border-0">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary-glow/10 flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-primary-glow" />
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-subtle-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
              Passo a Passo
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nosso processo é simples e cuidadoso, garantindo que tudo funcione 
              perfeitamente no momento da cerimônia.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <Card key={index} className="elegant-card p-8 text-center border-0 relative">
                <div className="w-12 h-12 mx-auto mb-6 rounded-full bg-primary-glow text-white flex items-center justify-center font-bold text-lg">
                  {step.step}
                </div>
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-4">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
                
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <div className="w-8 h-0.5 bg-primary-glow/30" />
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
                Especificações Técnicas
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Utilizamos equipamentos profissionais e tecnologia de ponta para 
                garantir uma transmissão de qualidade, estável e respeitosa.
              </p>
              
              <div className="space-y-6">
                {technicalSpecs.map((spec, index) => {
                  const IconComponent = spec.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-full bg-primary-glow/10 flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-primary-glow" />
                      </div>
                      <div>
                        <h3 className="font-playfair text-lg font-semibold text-elegant-earth mb-2">
                          {spec.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {spec.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <Card className="elegant-card p-8 border-0">
              <h3 className="font-playfair text-2xl font-bold text-elegant-earth mb-6 text-center">
                Requisitos para Participar
              </h3>
              
              <div className="space-y-6">
                <div className="bg-primary/5 rounded-lg p-4">
                  <h4 className="font-semibold text-elegant-earth mb-2">Para Computador/Notebook:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Navegador atualizado (Chrome, Firefox, Safari)</li>
                    <li>• Conexão de internet estável (mínimo 2 Mbps)</li>
                    <li>• Alto-falantes ou fones de ouvido</li>
                  </ul>
                </div>
                
                <div className="bg-primary/5 rounded-lg p-4">
                  <h4 className="font-semibold text-elegant-earth mb-2">Para Celular/Tablet:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Sistema iOS 12+ ou Android 8+</li>
                    <li>• Conexão Wi-Fi ou 4G estável</li>
                    <li>• App será disponibilizado se necessário</li>
                  </ul>
                </div>
                
                <div className="bg-primary/5 rounded-lg p-4">
                  <h4 className="font-semibold text-elegant-earth mb-2">Suporte Técnico:</h4>
                  <p className="text-sm text-muted-foreground">
                    Nossa equipe oferece suporte completo antes e durante a transmissão 
                    para garantir que todos consigam participar.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing and Contact */}
      <section className="py-16 bg-elegant-gold/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
              Solicite seu Velório Online
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Entre em contato conosco para mais informações sobre o serviço de velório online. 
              Nossa equipe esclarecerá todas as dúvidas e organizará todos os detalhes técnicos.
            </p>
            
            <Card className="elegant-card p-8 border-0 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <Phone className="w-8 h-8 text-primary-glow mx-auto mb-4" />
                  <h3 className="font-playfair font-semibold text-elegant-earth mb-2">
                    Atendimento 24h
                  </h3>
                  <p className="text-muted-foreground">(11) 94751-0007</p>
                </div>
                
                <div>
                  <MessageCircle className="w-8 h-8 text-primary-glow mx-auto mb-4" />
                  <h3 className="font-playfair font-semibold text-elegant-earth mb-2">
                    WhatsApp
                  </h3>
                  <p className="text-muted-foreground">Resposta imediata</p>
                </div>
                
                <div>
                  <Share2 className="w-8 h-8 text-primary-glow mx-auto mb-4" />
                  <h3 className="font-playfair font-semibold text-elegant-earth mb-2">
                    Consultoria Técnica
                  </h3>
                  <p className="text-muted-foreground">Suporte completo</p>
                </div>
              </div>
            </Card>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="whatsapp" 
                size="lg"
                className="group"
                onClick={() => window.open('https://api.whatsapp.com/send?phone=5511947510007&text=Ol%C3%A1%2C%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20vel%C3%B3rio%20online.', '_blank')}
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Solicitar Velório Online
              </Button>
              <Button 
                variant="hero" 
                size="lg"
                className="group"
                onClick={() => window.open('tel:+5511947510007')}
              >
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Falar com Especialista
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground mt-6">
              Oferecemos consultoria técnica gratuita para auxiliar familiares 
              com dificuldades tecnológicas
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VelorioOnline;