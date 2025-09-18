import { Check, Star, Crown, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const PlanosFunerarios = () => {
  const planos = [
    {
      nome: "Plano Essencial",
      icon: Shield,
      preco: "A partir de R$ 149",
      periodo: "/mês",
      descricao: "Para quem busca proteção básica com qualidade",
      beneficios: [
        "Velório completo",
        "Transporte fúnebre",
        "Documentação",
        "Atendimento 24h",
        "Flores básicas"
      ],
      destaque: false,
      cor: "border-border"
    },
    {
      nome: "Plano Premium",
      icon: Star,
      preco: "A partir de R$ 249",
      periodo: "/mês",
      descricao: "O mais completo para sua família",
      beneficios: [
        "Velório em sala especial",
        "Transporte executivo",
        "Toda documentação",
        "Atendimento especializado",
        "Floricultura premium",
        "Jazigo incluso",
        "Cerimônia personalizada"
      ],
      destaque: true,
      cor: "border-elegant-gold"
    },
    {
      nome: "Plano Familiar",
      icon: Crown,
      preco: "A partir de R$ 389",
      periodo: "/mês",
      descricao: "Proteção completa para toda família",
      beneficios: [
        "Cobertura familiar completa",
        "Salas VIP disponíveis",
        "Transporte premium",
        "Consultoria especializada",
        "Floricultura exclusiva",
        "Jazigos familiares",
        "Serviços personalizados",
        "Atendimento domiciliar"
      ],
      destaque: false,
      cor: "border-border"
    }
  ];

  return (
    <section className="py-20 bg-subtle-gradient">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
            Planos Funerários
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Proteção e tranquilidade para você e sua família em momentos difíceis
          </p>
        </div>

        {/* Planos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {planos.map((plano, index) => (
            <div 
              key={plano.nome}
              className={`elegant-card rounded-2xl overflow-hidden hover-lift relative ${
                plano.destaque ? 'ring-2 ring-elegant-gold ring-opacity-50 scale-105' : ''
              } ${
                index % 3 === 0 ? 'animate-fade-left' : 
                index % 3 === 1 ? 'animate-fade-up' : 'animate-fade-right'
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {plano.destaque && (
                <div className="absolute top-0 left-0 right-0 bg-elegant-gold text-white text-center py-2 text-sm font-semibold">
                  MAIS ESCOLHIDO
                </div>
              )}
              
              <div className={`p-8 ${plano.destaque ? 'pt-16' : ''}`}>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-gradient flex items-center justify-center">
                    <plano.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-elegant-earth mb-2">
                    {plano.nome}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {plano.descricao}
                  </p>
                  <div className="mb-6">
                    <span className="font-playfair text-3xl font-bold text-elegant-earth">
                      {plano.preco}
                    </span>
                    <span className="text-muted-foreground">{plano.periodo}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plano.beneficios.map((beneficio) => (
                    <li key={beneficio} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-elegant-gold flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{beneficio}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant={plano.destaque ? "hero" : "memorial"} 
                  size="lg" 
                  className="w-full"
                >
                  Contratar Plano
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Bottom */}
        <div className="text-center">
          <Button variant="outline" size="lg" className="mr-4">
            Comparar Todos os Planos
          </Button>
          <Button variant="whatsapp" size="lg">
            Falar com Consultor
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PlanosFunerarios;