import { BookOpen, Calendar, Flower, Camera, Heart, Star } from "lucide-react";

const Tributes = () => {
  return (
    <section id="cartas" className="py-20 bg-gradient-to-b from-warm-cream to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Homenagens
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              O Memorial Jardim oferece desde fevereiro de 2020 os serviços de Homenagens e Atendimento Personalizado. 
              Tal iniciativa conta com as Cartas de homenagem Póstuma e com as homenagens em datas especiais, 
              como aniversário e data de falecimento do ente querido.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            
            {/* Cartas de Homenagem */}
            <div className="space-y-8">
              <div className="bg-white/70 rounded-2xl p-8 backdrop-blur-sm hover:shadow-card transition-all duration-300">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl font-semibold text-elegant-earth">
                      Cartas de Homenagem Póstuma
                    </h3>
                    <p className="text-amber-600 font-medium">Biografias Especiais</p>
                  </div>
                </div>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  As Cartas de Homenagem Póstuma são lindas biografias escritas por uma profissional 
                  historiadora e entregues à família para esta decidir o melhor uso, seja a leitura 
                  durante a cerimônia ou até mesmo a criação de uma placa com a homenagem.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-amber-600" />
                    <span className="text-gray-700">Escrita por historiadora profissional</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-amber-600" />
                    <span className="text-gray-700">Personalizada para cada pessoa</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-amber-600" />
                    <span className="text-gray-700">Múltiplas formas de utilização</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-amber-600" />
                    <span className="text-gray-700">Eterniza a jornada de vida</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Datas Especiais */}
            <div className="space-y-8">
              <div className="bg-white/70 rounded-2xl p-8 backdrop-blur-sm hover:shadow-card transition-all duration-300">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl font-semibold text-elegant-earth">
                      Datas Especiais
                    </h3>
                    <p className="text-amber-600 font-medium">Atendimento Personalizado</p>
                  </div>
                </div>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  Os Atendimentos Personalizados em datas especiais contam com serviço de flores e 
                  cuidados para com o ente querido na data escolhida pela família. O contato é todo 
                  feito via online e a equipe do Jardim Memorial se responsabiliza por exibir as 
                  opções de buquês e vasos de flores, por arrumar e cuidar da placa e enviar 
                  registros fotográficos do serviço realizado.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Flower className="w-5 h-5 text-amber-600" />
                    <span className="text-gray-700">Serviço de flores especializado</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Heart className="w-5 h-5 text-amber-600" />
                    <span className="text-gray-700">Cuidados com a placa</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Camera className="w-5 h-5 text-amber-600" />
                    <span className="text-gray-700">Registros fotográficos</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-amber-600" />
                    <span className="text-gray-700">Data escolhida pela família</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white/50 rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-gradient flex items-center justify-center">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <h4 className="font-playfair text-xl font-semibold text-elegant-earth mb-4">
                Biografias Profissionais
              </h4>
              <p className="text-gray-600 leading-relaxed">
                Historiadora especializada cria biografias únicas que eternizam 
                a jornada de vida do seu ente querido.
              </p>
            </div>

            <div className="text-center p-8 bg-white/50 rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-gradient flex items-center justify-center">
                <Flower className="w-10 h-10 text-white" />
              </div>
              <h4 className="font-playfair text-xl font-semibold text-elegant-earth mb-4">
                Flores e Cuidados
              </h4>
              <p className="text-gray-600 leading-relaxed">
                Serviço completo de floricultura com opções de buquês e vasos, 
                além de cuidados especiais com a placa.
              </p>
            </div>

            <div className="text-center p-8 bg-white/50 rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-gradient flex items-center justify-center">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h4 className="font-playfair text-xl font-semibold text-elegant-earth mb-4">
                Humanismo e Carinho
              </h4>
              <p className="text-gray-600 leading-relaxed">
                Tudo elaborado e feito da melhor forma para garantir muito mais 
                humanismo e carinho em cada detalhe.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-4">
                Conheça Nossos Serviços de Homenagem
              </h3>
              <p className="text-gray-600 mb-6">
                Entre em contato conosco para conhecer mais sobre como podemos ajudar 
                a eternizar a memória do seu ente querido.
              </p>
              <button 
                className="bg-gold-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-gold transition-all duration-300 transform hover:-translate-y-1"
                onClick={() => window.open('https://api.whatsapp.com/send?phone=5511976399424&text=Ol%C3%A1%2C%20vim%20atrav%C3%A9s%20do%20site%2C%20gostaria%20de%20conhecer%20mais%20sobre%20os%20servi%C3%A7os%20de%20homenagem.', '_blank')}
              >
                Saiba Mais
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tributes;
