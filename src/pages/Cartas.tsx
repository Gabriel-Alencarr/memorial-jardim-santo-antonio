import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookOpen, Heart, Calendar, Phone, CheckCircle, Star, PenTool, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Cartas = () => {
  const services = [
    {
      icon: BookOpen,
      title: "Cartas de Homenagem Póstuma",
      description: "Lindas biografias escritas por profissional historiadora para eternizar a memória",
      features: ["Biografia profissional", "Entregue à família", "Possibilidade de leitura", "Criação de placa"]
    },
    {
      icon: Calendar,
      title: "Atendimento em Datas Especiais",
      description: "Serviço especial para aniversários, finados e outras datas importantes",
      features: ["Flores e cuidados", "Registros fotográficos", "Contato online", "Escolha de opções"]
    },
    {
      icon: Heart,
      title: "Homenagens Personalizadas",
      description: "Criação de homenagens únicas e personalizadas para seu ente querido",
      features: ["Conteúdo personalizado", "Design exclusivo", "Entrega especial", "Suporte completo"]
    },
    {
      icon: PenTool,
      title: "Redação de Textos",
      description: "Serviço de redação para obituários, homenagens e textos memoriais",
      features: ["Textos profissionais", "Revisão inclusa", "Múltiplas versões", "Entrega rápida"]
    }
  ];

  const testimonials = [
    {
      name: "Maria Silva",
      text: "A biografia da minha mãe ficou linda. A historiadora capturou perfeitamente a essência dela."
    },
    {
      name: "João Santos",
      text: "O serviço de datas especiais é maravilhoso. Recebo fotos e sei que minha avó está bem cuidada."
    },
    {
      name: "Ana Costa",
      text: "A homenagem personalizada foi emocionante. Recomendo para todas as famílias."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-hero-gradient overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
          <div className="absolute top-40 right-20 w-24 h-24 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="mb-8 animate-fade-in">
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
              📝 Homenagens Póstumas • Memórias Eternas
            </div>
          </div>
          
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Cartas e Homenagens
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Eternize a memória daqueles que você ama com nossas cartas de homenagem póstuma e serviços especiais
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button variant="hero" size="lg" className="group">
              <Phone className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" /> (11) 3775-4455
            </Button>
            <Button variant="outline" size="lg" className="text-white border-2 border-white hover:bg-white hover:text-elegant-earth group font-semibold">
              <BookOpen className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" /> Saiba Mais
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-white text-sm font-medium">Personalizado</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24h</div>
              <div className="text-white text-sm font-medium">Suporte</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">Pro</div>
              <div className="text-white text-sm font-medium">Historiadora</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-right">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
                Sobre Nossos Serviços
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                O Memorial Jardim oferece serviços de Homenagens e Atendimento Personalizado 
                para eternizar a memória de quem você ama. Nossa equipe especializada trabalha 
                com carinho e dedicação em cada projeto.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Desde biografias escritas por profissionais até serviços especiais para datas 
                importantes, oferecemos tudo o que sua família precisa para manter viva a memória 
                de seus entes queridos.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">100%</div>
                  <div className="text-gray-600">Personalizado</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">24h</div>
                  <div className="text-gray-600">Suporte</div>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-left">
              <img
                src="/memorial-interior.jpg"
                alt="Serviços de Homenagem do Memorial Jardim"
                className="w-full h-96 object-cover rounded-xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-subtle-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Nossos Serviços
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Oferecemos diferentes tipos de homenagens para eternizar a memória de seus entes queridos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="elegant-card p-6 hover:shadow-card transition-all duration-300">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-700 mb-4">{service.description}</p>
                    </div>
                  </div>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-6">
                    <Button variant="outline" size="sm" className="w-full">
                      Solicitar Serviço
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Como Funciona
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Um processo simples e respeitoso para criar homenagens únicas e significativas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="elegant-card p-6 text-center hover:shadow-card transition-all duration-300">
              <CardContent className="p-0">
                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">1</span>
                </div>
                <h3 className="font-playfair text-lg font-semibold text-elegant-earth mb-3">
                  Contato Inicial
                </h3>
                <p className="text-gray-700 text-sm">
                  Entre em contato conosco para discutir suas necessidades e preferências
                </p>
              </CardContent>
            </Card>

            <Card className="elegant-card p-6 text-center hover:shadow-card transition-all duration-300">
              <CardContent className="p-0">
                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">2</span>
                </div>
                <h3 className="font-playfair text-lg font-semibold text-elegant-earth mb-3">
                  Coleta de Informações
                </h3>
                <p className="text-gray-700 text-sm">
                  Coletamos histórias, memórias e informações sobre a pessoa a ser homenageada
                </p>
              </CardContent>
            </Card>

            <Card className="elegant-card p-6 text-center hover:shadow-card transition-all duration-300">
              <CardContent className="p-0">
                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">3</span>
                </div>
                <h3 className="font-playfair text-lg font-semibold text-elegant-earth mb-3">
                  Criação
                </h3>
                <p className="text-gray-700 text-sm">
                  Nossa equipe especializada cria a homenagem com carinho e profissionalismo
                </p>
              </CardContent>
            </Card>

            <Card className="elegant-card p-6 text-center hover:shadow-card transition-all duration-300">
              <CardContent className="p-0">
                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">4</span>
                </div>
                <h3 className="font-playfair text-lg font-semibold text-elegant-earth mb-3">
                  Entrega
                </h3>
                <p className="text-gray-700 text-sm">
                  Entregamos a homenagem finalizada para sua família decidir o melhor uso
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-subtle-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Depoimentos
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Veja o que as famílias dizem sobre nossos serviços de homenagem
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="elegant-card p-6 text-center hover:shadow-card transition-all duration-300">
                <CardContent className="p-0">
                  <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <h4 className="font-semibold text-elegant-earth">
                    {testimonial.name}
                  </h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Special Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-right">
              <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
                Características Especiais
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Nossos serviços de homenagem são únicos e personalizados, criados com 
                carinho e profissionalismo para cada família.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Profissional Historiadora</h4>
                    <p className="text-gray-700 text-sm">Biografias escritas por especialista em história</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Entrega à Família</h4>
                    <p className="text-gray-700 text-sm">A família decide o melhor uso da homenagem</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Possibilidade de Leitura</h4>
                    <p className="text-gray-700 text-sm">Pode ser lida durante a cerimônia</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Criação de Placa</h4>
                    <p className="text-gray-700 text-sm">Opção de transformar em placa memorial</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-left">
              <Card className="elegant-card p-8">
                <CardContent className="p-0">
                  <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-6 text-center">
                    Informações Importantes
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <BookOpen className="w-5 h-5 text-amber-600" />
                      <span className="text-gray-700">Biografias profissionais inclusas</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-amber-600" />
                      <span className="text-gray-700">Serviço para datas especiais</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Heart className="w-5 h-5 text-amber-600" />
                      <span className="text-gray-700">Homenagens personalizadas</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <PenTool className="w-5 h-5 text-amber-600" />
                      <span className="text-gray-700">Redação profissional</span>
                    </div>
                  </div>
                  
                  <div className="mt-8 text-center">
                    <Button variant="hero" size="lg" className="w-full">
                      <Phone className="mr-2 h-5 w-5" /> Solicitar Homenagem
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-50 to-amber-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
            Quer Eternizar uma Memória?
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            Nossa equipe está disponível para ajudar você a criar uma homenagem única e especial
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="whatsapp" size="lg">
              <Phone className="mr-2 h-5 w-5" /> (11) 97639-9424
            </Button>
            <Button variant="hero" size="lg">
              <Phone className="mr-2 h-5 w-5" /> (11) 3775-4455
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Cartas;
