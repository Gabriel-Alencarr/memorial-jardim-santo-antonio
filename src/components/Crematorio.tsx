import { Flame, Building, Users, Heart, Clock, Shield } from "lucide-react";

const Crematorio = () => {
  return (
    <section id="crematorio" className="py-20 bg-gradient-to-b from-warm-cream to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Crematório
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Buscando inovação e boas alternativas, o Memorial Jardim ampliou os seus serviços 
              inaugurando em Santo André o primeiro crematório da cidade.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                    <Flame className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-2">
                      Primeiro Crematório da Cidade
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Com mais essa opção prestamos atendimentos ainda mais exclusivos de acordo 
                      com as vontades e necessidades de cada família.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                    <Building className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-2">
                      Excelente Estrutura Física
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      A área conta com uma excelente estrutura física e um ótimo ambiente, 
                      tudo pensado para melhor atender a todos que optarem pelo serviço de cremação.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-2">
                      Atendimento Personalizado
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Cada família recebe atenção especializada, respeitando suas escolhas 
                      e oferecendo todo o suporte necessário durante o processo.
                    </p>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-white/70 rounded-xl p-6 backdrop-blur-sm">
                <h4 className="font-playfair text-xl font-semibold text-elegant-earth mb-4">
                  Vantagens da Cremação
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-600 rounded-full" />
                    <span className="text-gray-700">Opção mais sustentável</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-600 rounded-full" />
                    <span className="text-gray-700">Flexibilidade na escolha do local</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-600 rounded-full" />
                    <span className="text-gray-700">Processo respeitoso e digno</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-600 rounded-full" />
                    <span className="text-gray-700">Cerimônia personalizada</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Element */}
            <div className="relative">
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-8 h-full flex items-center justify-center">
                <div className="text-center space-y-6">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gold-gradient flex items-center justify-center">
                    <Flame className="w-12 h-12 text-white" />
                  </div>
                  <h4 className="font-playfair text-2xl font-semibold text-elegant-earth">
                    Serviço de Cremação
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    Oferecemos um serviço completo de cremação com toda a dignidade 
                    e respeito que sua família merece.
                  </p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-amber-200 rounded-full opacity-60" />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-amber-300 rounded-full opacity-40" />
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white/50 rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-gradient flex items-center justify-center">
                <Building className="w-10 h-10 text-white" />
              </div>
              <h4 className="font-playfair text-xl font-semibold text-elegant-earth mb-4">
                Estrutura Moderna
              </h4>
              <p className="text-gray-600 leading-relaxed">
                Instalações modernas e equipamentos de última geração para garantir 
                um processo seguro e respeitoso.
              </p>
            </div>

            <div className="text-center p-8 bg-white/50 rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-gradient flex items-center justify-center">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h4 className="font-playfair text-xl font-semibold text-elegant-earth mb-4">
                Equipe Especializada
              </h4>
              <p className="text-gray-600 leading-relaxed">
                Profissionais treinados e experientes para oferecer todo o suporte 
                necessário durante este momento delicado.
              </p>
            </div>

            <div className="text-center p-8 bg-white/50 rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-gradient flex items-center justify-center">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h4 className="font-playfair text-xl font-semibold text-elegant-earth mb-4">
                Cerimônia Personalizada
              </h4>
              <p className="text-gray-600 leading-relaxed">
                Possibilidade de realizar uma cerimônia personalizada que honre 
                a memória do seu ente querido.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-4">
                Conheça Nossas Opções de Cremação
              </h3>
              <p className="text-gray-600 mb-6">
                Entre em contato conosco para conhecer mais sobre nossos serviços 
                de cremação e como podemos ajudar sua família.
              </p>
              <button 
                className="bg-gold-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-gold transition-all duration-300 transform hover:-translate-y-1"
                onClick={() => window.open('https://api.whatsapp.com/send?phone=5511976399424&text=Ol%C3%A1%2C%20vim%20atrav%C3%A9s%20do%20site%2C%20gostaria%20de%20conhecer%20mais%20sobre%20os%20servi%C3%A7os%20de%20crema%C3%A7%C3%A3o.', '_blank')}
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

export default Crematorio;
