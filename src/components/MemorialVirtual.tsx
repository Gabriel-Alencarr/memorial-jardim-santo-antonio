import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, MessageCircle, Flower2, Flame } from "lucide-react";

const MemorialVirtual = () => {
  const memorialCards = [
    {
      icon: Heart,
      title: "Mural de Condolências",
      description: "Deixe uma mensagem de apoio e carinho para as famílias",
      color: "text-rose-400",
      bgColor: "bg-rose-50/50"
    },
    {
      icon: Flower2,
      title: "Galeria de Homenagens",
      description: "Compartilhe fotos e momentos especiais de quem partiu",
      color: "text-primary-glow",
      bgColor: "bg-primary/5"
    },
    {
      icon: Flame,
      title: "Velas Virtuais",
      description: "Acenda uma vela virtual em memória de seu ente querido",
      color: "text-amber-400",
      bgColor: "bg-amber-50/50"
    },
    {
      icon: MessageCircle,
      title: "Orações e Reflexões",
      description: "Encontre palavras de conforto e mensagens inspiradoras",
      color: "text-blue-400",
      bgColor: "bg-blue-50/50"
    }
  ];

  return (
    <section id="memorial-virtual" className="py-20 bg-subtle-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
            Memorial Virtual
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Um espaço sagrado para honrar a memória de quem amamos, onde cada homenagem 
            se torna uma eterna lembrança de amor e carinho.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {memorialCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <Card 
                key={index}
                className="elegant-card hover-lift p-8 text-center border-0 relative overflow-hidden"
              >
                <div className={`absolute inset-0 ${card.bgColor} opacity-30`} />
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-card">
                    <IconComponent className={`w-8 h-8 ${card.color}`} />
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-3">
                    {card.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button variant="memorial" size="lg" className="group">
            <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Criar Homenagem
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MemorialVirtual;