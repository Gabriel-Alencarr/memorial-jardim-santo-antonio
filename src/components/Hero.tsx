import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Heart } from "lucide-react";
import heroImage from "@/assets/hero-memorial.jpg";

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Background overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/40" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          
          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary-glow/30 rounded-full animate-pulse" />
            <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-primary-glow/20 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
          </div>

          {/* Main heading */}
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-up relative">
            Memorial Jardim
            <span className="block text-3xl md:text-4xl text-primary-glow font-normal mt-2 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Cuidado e Dignidade em Todos os Momentos
            </span>
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-primary-glow to-transparent opacity-60 animate-fade-up" style={{ animationDelay: '0.4s' }} />
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.6s' }}>
            Um lugar de paz e serenidade, onde cada momento é tratado com o respeito e carinho que sua família merece.
            <span className="block text-lg mt-2 text-white/70 italic">
              "Honramos a vida através do amor e da memória"
            </span>
          </p>

          {/* Location */}
          <div className="flex items-center justify-center space-x-2 mb-12 text-white/80 animate-fade-up">
            <Heart className="w-5 h-5 text-primary-glow" />
            <span className="text-lg">Av. Queirós Filho, 1750 – Vila Humaita, Santo André – SP</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in" style={{ animationDelay: '0.8s' }}>
            <Button 
              variant="whatsapp" 
              size="xl"
              className="group relative overflow-hidden"
              onClick={() => window.open('https://api.whatsapp.com/send?phone=5511947510007&text=Ol%C3%A1%2C%20vim%20atrav%C3%A9s%20do%20site%2C%20preciso%20de%20ajuda%20em%20um%20momento%20dif%C3%ADcil.', '_blank')}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform relative z-10" />
              <span className="relative z-10">Preciso de Ajuda</span>
            </Button>
            
            <Button 
              variant="hero" 
              size="xl"
              className="group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-elegant-gold to-primary-glow opacity-0 group-hover:opacity-100 transition-opacity" />
              <Heart className="w-5 h-5 group-hover:scale-110 transition-transform relative z-10" />
              <span className="relative z-10">Quero Homenagear</span>
            </Button>
          </div>

          {/* Additional info */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center animate-fade-up">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Phone className="w-8 h-8 text-primary-glow" />
              </div>
              <h3 className="text-white font-semibold mb-2">Atendimento 24h</h3>
              <p className="text-white/70">Sempre disponíveis para você</p>
            </div>
            
            <div className="text-center animate-fade-up">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Heart className="w-8 h-8 text-primary-glow" />
              </div>
              <h3 className="text-white font-semibold mb-2">Cuidado Especial</h3>
              <p className="text-white/70">Tratamento digno e respeitoso</p>
            </div>
            
            <div className="text-center animate-fade-up">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-primary-glow" />
              </div>
              <h3 className="text-white font-semibold mb-2">Suporte Completo</h3>
              <p className="text-white/70">Orientação em todos os processos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;