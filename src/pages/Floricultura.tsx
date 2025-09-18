import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Flower2, Heart, Calendar, Phone, CheckCircle, Star, Gift } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Floricultura = () => {
  const services = [
    {
      icon: Flower2,
      title: "Arranjos para Velório",
      description: "Arranjos florais elegantes e respeitosos para cerimônias de despedida",
      features: ["Cores sóbrias", "Design respeitoso", "Entrega no local", "Manutenção inclusa"]
    },
    {
      icon: Heart,
      title: "Coroa de Flores",
      description: "Coroa tradicional para homenagear seu ente querido com dignidade",
      features: ["Flores frescas", "Design clássico", "Fita personalizada", "Entrega rápida"]
    },
    {
      icon: Calendar,
      title: "Datas Especiais",
      description: "Serviço especial para aniversários, finados e outras datas importantes",
      features: ["Flores sazonais", "Decoração temática", "Fotos do serviço", "Contato online"]
    },
    {
      icon: Gift,
      title: "Buquês e Ramos",
      description: "Buquês delicados para momentos de homenagem e carinho",
      features: ["Flores selecionadas", "Embalagem elegante", "Cartão personalizado", "Entrega express"]
    }
  ];

  const flowerTypes = [
    {
      name: "Rosas Brancas",
      description: "Simbolizam pureza e paz eterna",
      price: "A partir de R$ 80"
    },
    {
      name: "Crisântemos",
      description: "Flores tradicionais para cerimônias",
      price: "A partir de R$ 60"
    },
    {
      name: "Lírios",
      description: "Representam renovação e esperança",
      price: "A partir de R$ 70"
    },
    {
      name: "Orquídeas",
      description: "Elegância e sofisticação",
      price: "A partir de R$ 120"
    },
    {
      name: "Girassóis",
      description: "Simbolizam luz e vida",
      price: "A partir de R$ 90"
    },
    {
      name: "Tulipas",
      description: "Beleza simples e delicada",
      price: "A partir de R$ 65"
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
              🌸 Flores Frescas • Homenagens Respeitosas
            </div>
          </div>
          
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Floricultura
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Arranjos florais elegantes e respeitosos para homenagear seus entes queridos com carinho e dignidade
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button variant="hero" size="lg" className="group">
              <Phone className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" /> (11) 3775-4455
            </Button>
            <Button variant="outline" size="lg" className="text-white border-2 border-white hover:bg-white hover:text-elegant-earth group font-semibold">
              <Flower2 className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" /> Ver Catálogo
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-white text-sm font-medium">Flores Frescas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24h</div>
              <div className="text-white text-sm font-medium">Entrega</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">6+</div>
              <div className="text-white text-sm font-medium">Tipos de Flores</div>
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
                Nossa Floricultura
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Oferecemos uma ampla variedade de arranjos florais cuidadosamente selecionados 
                para momentos de homenagem e despedida. Nossas flores são escolhidas com carinho 
                para transmitir respeito e carinho.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Trabalhamos com fornecedores confiáveis para garantir a qualidade e frescor 
                de nossas flores, sempre respeitando a sensibilidade dos momentos especiais.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">100%</div>
                  <div className="text-gray-600">Flores Frescas</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">24h</div>
                  <div className="text-gray-600">Entrega</div>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-left">
              <img
                src="/flower-arrangements.jpg"
                alt="Arranjos Florais do Memorial Jardim"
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
              Oferecemos diferentes tipos de arranjos florais para atender às necessidades de cada família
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
                      Solicitar Orçamento
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Flower Types Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Tipos de Flores
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Trabalhamos com uma variedade de flores cuidadosamente selecionadas para cada ocasião
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flowerTypes.map((flower, index) => (
              <Card key={index} className="elegant-card p-6 text-center hover:shadow-card transition-all duration-300">
                <CardContent className="p-0">
                  <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4">
                    <Flower2 className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-playfair text-lg font-semibold text-elegant-earth mb-2">
                    {flower.name}
                  </h3>
                  <p className="text-gray-700 text-sm mb-4">
                    {flower.description}
                  </p>
                  <div className="text-amber-600 font-semibold mb-4">
                    {flower.price}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Escolher
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Special Services Section */}
      <section className="py-20 bg-subtle-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-right">
              <h2 className="font-playfair text-4xl font-bold text-elegant-earth mb-6">
                Serviços Especiais
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Oferecemos serviços personalizados para datas especiais e momentos importantes 
                na vida de sua família.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Aniversários de Falecimento</h4>
                    <p className="text-gray-700 text-sm">Arranjos especiais para homenagear datas importantes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Finados</h4>
                    <p className="text-gray-700 text-sm">Serviço completo para o Dia de Finados</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Fotos do Serviço</h4>
                    <p className="text-gray-700 text-sm">Registros fotográficos do serviço realizado</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-elegant-earth">Contato Online</h4>
                    <p className="text-gray-700 text-sm">Escolha e acompanhe via WhatsApp ou telefone</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-left">
              <Card className="elegant-card p-8">
                <CardContent className="p-0">
                  <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-6 text-center">
                    Como Funciona
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full bg-amber-600 text-white text-sm flex items-center justify-center font-bold">1</div>
                      <span className="text-gray-700">Escolha o tipo de arranjo</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full bg-amber-600 text-white text-sm flex items-center justify-center font-bold">2</div>
                      <span className="text-gray-700">Defina a data e local</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full bg-amber-600 text-white text-sm flex items-center justify-center font-bold">3</div>
                      <span className="text-gray-700">Personalize com mensagem</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full bg-amber-600 text-white text-sm flex items-center justify-center font-bold">4</div>
                      <span className="text-gray-700">Receba fotos do serviço</span>
                    </div>
                  </div>
                  
                  <div className="mt-8 text-center">
                    <Button variant="hero" size="lg" className="w-full">
                      <Phone className="mr-2 h-5 w-5" /> Solicitar Serviço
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
            Precisa de Arranjos Florais?
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            Nossa equipe está disponível para ajudar você a escolher o arranjo perfeito para homenagear seu ente querido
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

export default Floricultura;
