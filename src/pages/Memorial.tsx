import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MapPin, Building, Users, Shield, Heart, Clock, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Memorial = () => {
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
              ⭐ Desde 1999 • Santo André
            </div>
          </div>
          
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Memorial Jardim Santo André
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Um lugar de paz, serenidade e respeito para eternizar a memória daqueles que amamos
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
              <div className="text-3xl font-bold text-white mb-2">25+</div>
              <div className="text-white text-sm font-medium">Anos de Experiência</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">1000+</div>
              <div className="text-white text-sm font-medium">Famílias Atendidas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24h</div>
              <div className="text-white text-sm font-medium">Atendimento</div>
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
                Sobre o Memorial
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                O Memorial Jardim Santo André é um espaço dedicado ao descanso eterno e à preservação 
                da memória de nossos entes queridos. Localizado em uma área privilegiada de Santo André, 
                oferecemos um ambiente de paz e serenidade.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Nossa missão é proporcionar um atendimento humanizado e completo, com toda a estrutura 
                e cuidado que as famílias merecem em momentos delicados.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">25+</div>
                  <div className="text-gray-600">Anos de Experiência</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">1000+</div>
                  <div className="text-gray-600">Famílias Atendidas</div>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-left">
              <img
                src="/memorial-interior.jpg"
                alt="Interior do Memorial Jardim"
                className="w-full h-96 object-cover rounded-xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-subtle-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Nossos Serviços
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Oferecemos uma gama completa de serviços funerários com o cuidado e respeito que sua família merece
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="elegant-card p-6 hover:shadow-card transition-all duration-300 group">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Building className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                  Jazigos
                </h3>
                <p className="text-gray-700 mb-4">
                  Espaços dedicados para o descanso eterno, com diferentes opções e localizações
                </p>
                <Link to="/jazigos">
                  <Button variant="outline" size="sm" className="w-full group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    Saiba Mais
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="elegant-card p-6 hover:shadow-card transition-all duration-300 group">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                  Velório Diário
                </h3>
                <p className="text-gray-700 mb-4">
                  Salas climatizadas e bem equipadas para cerimônias de despedida dignas
                </p>
                <Link to="/velorio-diario">
                  <Button variant="outline" size="sm" className="w-full group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    Ver Agenda
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="elegant-card p-6 hover:shadow-card transition-all duration-300 group">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                  Crematório
                </h3>
                <p className="text-gray-700 mb-4">
                  O primeiro crematório de Santo André, com estrutura moderna e respeitosa
                </p>
                <Link to="/crematorio">
                  <Button variant="outline" size="sm" className="w-full group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    Conhecer
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="elegant-card p-6 hover:shadow-card transition-all duration-300 group">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                  Velório Online
                </h3>
                <p className="text-gray-700 mb-4">
                  Transmissões ao vivo para que familiares distantes possam participar
                </p>
                <Link to="/velorio-online">
                  <Button variant="outline" size="sm" className="w-full group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    Acessar
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="elegant-card p-6 hover:shadow-card transition-all duration-300 group">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                  Segurança 24h
                </h3>
                <p className="text-gray-700 mb-4">
                  Monitoramento constante e equipe de segurança dedicada
                </p>
                <Button variant="outline" size="sm" className="w-full group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  Detalhes
                </Button>
              </CardContent>
            </Card>

            <Card className="elegant-card p-6 hover:shadow-card transition-all duration-300 group">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                  Localização Privilegiada
                </h3>
                <p className="text-gray-700 mb-4">
                  Área nobre de Santo André com fácil acesso e estacionamento amplo
                </p>
                <Button variant="outline" size="sm" className="w-full group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  Ver Mapa
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-50 to-amber-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
            Precisa de Ajuda?
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            Nossa equipe está disponível 24 horas por dia para oferecer o suporte e cuidado que sua família precisa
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

export default Memorial;
