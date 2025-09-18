import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MapPin, Building, Users, Shield, Heart, Clock, Phone, CheckCircle, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Jazigos = () => {
  const jazigoTypes = [
    {
      title: "Jazigo Individual",
      description: "Espaço dedicado para uma pessoa, com opções de mármore e granito",
      features: ["Mármore Carrara", "Granito importado", "Placa personalizada", "Manutenção inclusa"],
      price: "A partir de R$ 8.500"
    },
    {
      title: "Jazigo Familiar",
      description: "Para até 4 pessoas, ideal para famílias que desejam ficar juntas",
      features: ["Até 4 gavetas", "Design personalizado", "Área de homenagem", "Jardim lateral"],
      price: "A partir de R$ 15.000"
    },
    {
      title: "Jazigo Duplo",
      description: "Para casais, com design elegante e espaço para homenagens",
      features: ["2 gavetas", "Mármore premium", "Decoração floral", "Iluminação LED"],
      price: "A partir de R$ 12.000"
    },
    {
      title: "Jazigo Premium",
      description: "Localização privilegiada com acabamentos de luxo",
      features: ["Mármore italiano", "Design exclusivo", "Área VIP", "Concierge dedicado"],
      price: "Sob consulta"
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
              🏛️ Espaços Eternos • Localização Privilegiada
            </div>
          </div>
          
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Jazigos
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Espaços dedicados para o descanso eterno, com diferentes opções e localizações privilegiadas
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button variant="hero" size="lg" className="group">
              <Phone className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" /> (11) 3775-4455
            </Button>
            <Button variant="outline" size="lg" className="text-white border-2 border-white hover:bg-white hover:text-elegant-earth group font-semibold">
              <MapPin className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" /> Ver Localização
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">4</div>
              <div className="text-white text-sm font-medium">Tipos de Jazigos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-white text-sm font-medium">Materiais Premium</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24h</div>
              <div className="text-white text-sm font-medium">Segurança</div>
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
                Sobre Nossos Jazigos
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Oferecemos diferentes tipos de jazigos para atender às necessidades e preferências de cada família. 
                Todos os nossos jazigos são construídos com materiais de alta qualidade e localizados em áreas 
                privilegiadas do Memorial.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Cada jazigo é projetado para proporcionar um ambiente de paz e serenidade, onde as famílias 
                podem visitar e homenagear seus entes queridos com conforto e tranquilidade.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">4</div>
                  <div className="text-gray-600">Tipos de Jazigos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">100%</div>
                  <div className="text-gray-600">Materiais Premium</div>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-left">
              <img
                src="/memorial-garden.jpg"
                alt="Jazigos do Memorial Jardim"
                className="w-full h-96 object-cover rounded-xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Jazigo Types */}
      <section className="py-20 bg-subtle-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Tipos de Jazigos
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Escolha o jazigo ideal para sua família, com diferentes opções de tamanho, localização e acabamento
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {jazigoTypes.map((jazigo, index) => (
              <Card key={index} className="elegant-card p-6 hover:shadow-card transition-all duration-300 group">
                <CardContent className="p-0">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Building className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-playfair text-2xl font-semibold text-elegant-earth">
                        {jazigo.title}
                      </h3>
                      <p className="text-gray-600">{jazigo.description}</p>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {jazigo.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-amber-600">
                      {jazigo.price}
                    </div>
                    <Button variant="outline" size="sm" className="group-hover:bg-amber-600 group-hover:text-white transition-colors">
                      Saiba Mais
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Por Que Escolher Nossos Jazigos?
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Oferecemos qualidade, segurança e um ambiente de paz para sua família
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="elegant-card p-6 text-center hover:shadow-card transition-all duration-300">
              <CardContent className="p-0">
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                  Segurança 24h
                </h3>
                <p className="text-gray-700">
                  Monitoramento constante com câmeras de segurança e equipe treinada para garantir a tranquilidade de sua família
                </p>
              </CardContent>
            </Card>

            <Card className="elegant-card p-6 text-center hover:shadow-card transition-all duration-300">
              <CardContent className="p-0">
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                  Localização Privilegiada
                </h3>
                <p className="text-gray-700">
                  Área nobre de Santo André com fácil acesso, estacionamento amplo e transporte público próximo
                </p>
              </CardContent>
            </Card>

            <Card className="elegant-card p-6 text-center hover:shadow-card transition-all duration-300">
              <CardContent className="p-0">
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                  Ambiente Sereno
                </h3>
                <p className="text-gray-700">
                  Espaços cuidadosamente projetados para proporcionar paz e serenidade durante as visitas
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-gradient-to-r from-amber-50 to-amber-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-right">
              <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
                Localização dos Jazigos
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Nossos jazigos estão localizados em áreas privilegiadas do Memorial, com fácil acesso e 
                ambiente tranquilo para as visitas familiares.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-600" />
                  <span className="text-gray-700">Área VIP com acesso exclusivo</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-600" />
                  <span className="text-gray-700">Estacionamento próximo aos jazigos</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-600" />
                  <span className="text-gray-700">Área de homenagem e reflexão</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-600" />
                  <span className="text-gray-700">Jardim paisagístico ao redor</span>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-left">
              <div className="relative h-96 w-full rounded-xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.9009999999996!2d-46.5033516844609!3d-23.6782382846279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce4211c1b3a111%3A0x2a1a1a1a1a1a1a1a!2sAv.%20Queir%C3%B3s%20Filho%2C%201750%20-%20Vila%20Humaita%2C%20Santo%20Andr%C3%A9%20-%20SP%2C%2009121-000!5e0!3m2!1spt-BR!2sbr!4v1678901234567!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-50 to-amber-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
            Interessado em um Jazigo?
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            Nossa equipe está disponível para mostrar as opções disponíveis e esclarecer todas as suas dúvidas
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

export default Jazigos;
