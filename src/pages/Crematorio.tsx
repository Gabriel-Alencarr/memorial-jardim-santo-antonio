import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Flame, Users, Leaf, HandHeart, Clock, Phone, CheckCircle, Shield, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Crematorio = () => {
  const features = [
    {
      icon: Flame,
      title: "Primeiro de Santo André",
      description: "Inovação e exclusividade com mais essa opção para prestar atendimentos ainda mais exclusivos"
    },
    {
      icon: HandHeart,
      title: "Estrutura Moderna",
      description: "Excelente estrutura física e ótimo ambiente, tudo pensado para melhor atender a todos"
    },
    {
      icon: Leaf,
      title: "Processo Respeitoso",
      description: "Garantimos um processo digno e respeitoso, com total suporte e transparência para a família"
    },
    {
      icon: Shield,
      title: "Segurança Total",
      description: "Equipamentos modernos e seguros, com monitoramento constante durante todo o processo"
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Documentação",
      description: "Coleta de toda documentação necessária e autorizações legais"
    },
    {
      step: "2", 
      title: "Preparação",
      description: "Preparação respeitosa do corpo conforme as tradições familiares"
    },
    {
      step: "3",
      title: "Cerimônia",
      description: "Cerimônia de despedida em ambiente climatizado e acolhedor"
    },
    {
      step: "4",
      title: "Cremação",
      description: "Processo de cremação em equipamentos modernos e seguros"
    },
    {
      step: "5",
      title: "Entrega",
      description: "Entrega das cinzas em urna personalizada conforme escolha da família"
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
              🔥 Primeiro de Santo André • Inovação e Respeito
            </div>
          </div>
          
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Crematório
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            O primeiro crematório de Santo André, buscando inovação e boas alternativas para sua família
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button variant="hero" size="lg" className="group">
              <Phone className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" /> (11) 3775-4455
            </Button>
            <Button variant="outline" size="lg" className="text-white border-2 border-white hover:bg-white hover:text-elegant-earth group font-semibold">
              <Flame className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" /> Saiba Mais
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">1º</div>
              <div className="text-white text-sm font-medium">Crematório da Cidade</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24h</div>
              <div className="text-white text-sm font-medium">Atendimento</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-white text-sm font-medium">Seguro</div>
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
                Inovação em Santo André
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Buscando inovação e boas alternativas, o Memorial Jardim ampliou os seus serviços 
                inaugurando em Santo André o primeiro crematório da cidade.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Com mais essa opção, prestamos atendimentos ainda mais exclusivos de acordo com as 
                vontades e necessidades de cada família. A área conta com uma excelente estrutura 
                física e um ótimo ambiente, tudo pensado para melhor atender a todos.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">1º</div>
                  <div className="text-gray-600">Crematório da Cidade</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">24h</div>
                  <div className="text-gray-600">Atendimento</div>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-left">
              <img
                src="/memorial-interior.jpg"
                alt="Crematório Memorial Jardim"
                className="w-full h-96 object-cover rounded-xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-subtle-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Nossas Características
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Oferecemos um serviço completo de cremação com toda a estrutura e cuidado que sua família merece
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="elegant-card p-6 hover:shadow-card transition-all duration-300">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-700">
                        {feature.description}
                      </p>
                    </div>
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
              Como Funciona o Processo
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Um processo respeitoso e transparente, com suporte completo para sua família
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <Card key={index} className="elegant-card p-6 text-center hover:shadow-card transition-all duration-300">
                <CardContent className="p-0">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">{step.step}</span>
                  </div>
                  <h3 className="font-playfair text-lg font-semibold text-elegant-earth mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-700 text-sm">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-subtle-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-right">
              <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
                Vantagens da Cremação
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                A cremação oferece uma alternativa moderna e respeitosa, alinhada com as necessidades 
                contemporâneas das famílias.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Sustentabilidade</h4>
                    <p className="text-gray-700 text-sm">Processo mais ecológico e sustentável</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Flexibilidade</h4>
                    <p className="text-gray-700 text-sm">Possibilidade de escolher onde depositar as cinzas</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Custo-benefício</h4>
                    <p className="text-gray-700 text-sm">Opção mais acessível para muitas famílias</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Modernidade</h4>
                    <p className="text-gray-700 text-sm">Alinhado com as tendências contemporâneas</p>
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
                      <Clock className="w-5 h-5 text-amber-600" />
                      <span className="text-gray-700">Processo completo em até 4 horas</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-amber-600" />
                      <span className="text-gray-700">Equipamentos certificados e seguros</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-amber-600" />
                      <span className="text-gray-700">Suporte completo da equipe</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <HandHeart className="w-5 h-5 text-amber-600" />
                      <span className="text-gray-700">Atendimento humanizado 24h</span>
                    </div>
                  </div>
                  
                  <div className="mt-8 text-center">
                    <Button variant="hero" size="lg" className="w-full">
                      <Phone className="mr-2 h-5 w-5" /> Solicitar Informações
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
            Interessado em Cremação?
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            Nossa equipe está disponível para esclarecer todas as suas dúvidas sobre o processo de cremação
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

export default Crematorio;
