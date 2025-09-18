import { Play, Heart, Users, Clock } from "lucide-react";

const VideoSection = () => {
  return (
    <section id="atendimento-personalizado" className="py-20 bg-gradient-to-b from-warm-cream to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Atendimento Personalizado
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Conheça nossos serviços exclusivos e o cuidado especial que dedicamos a cada família
            </p>
          </div>

          {/* Video Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            
            {/* Video */}
            <div className="relative group">
              <div className="relative rounded-2xl overflow-hidden shadow-elegant">
                <iframe
                  width="100%"
                  height="315"
                  src="https://www.youtube.com/embed/2ieRQwA2Bg4"
                  title="Memorial Jardim Santo André - Atendimento Personalizado"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-2xl"
                />
              </div>
              
              {/* Overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-2">
                      Cuidado Especializado
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Cada família recebe atenção personalizada, com profissionais dedicados 
                      que compreendem a importância de cada momento.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-2">
                      Equipe Qualificada
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Profissionais treinados e experientes, prontos para oferecer 
                      todo o suporte necessário durante este momento delicado.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-2">
                      Disponibilidade 24h
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Atendimento ininterrupto, porque sabemos que momentos difíceis 
                      não escolhem hora para acontecer.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-6">
                <button 
                  className="bg-gold-gradient text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-gold transition-all duration-300 transform hover:-translate-y-1"
                  onClick={() => window.open('https://api.whatsapp.com/send?phone=5511976399424&text=Ol%C3%A1%2C%20vim%20atrav%C3%A9s%20do%20site%2C%20gostaria%20de%20conhecer%20mais%20sobre%20o%20atendimento%20personalizado.', '_blank')}
                >
                  Conheça Nossos Planos
                </button>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-6 bg-white/50 rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-gradient flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                Humanização
              </h4>
              <p className="text-gray-600">
                Tratamento digno e respeitoso, priorizando sempre o bem-estar da família.
              </p>
            </div>

            <div className="text-center p-6 bg-white/50 rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-gradient flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                Concierges
              </h4>
              <p className="text-gray-600">
                Profissionais dedicados que acompanham toda a família durante todo o processo.
              </p>
            </div>

            <div className="text-center p-6 bg-white/50 rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-gradient flex items-center justify-center">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                Suporte Contínuo
              </h4>
              <p className="text-gray-600">
                Acompanhamento mesmo após a cerimônia, oferecendo suporte quando necessário.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
