import { Clock, MapPin, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const VelorioDiario = () => {
  const velorios = [
    {
      nome: "José Silva Santos",
      idade: "72 anos",
      sala: "Sala Esperança",
      horario: "08:00 às 18:00",
      sepultamento: "Hoje às 16:00",
      local: "Cemitério São Pedro",
      familia: "Família Santos"
    },
    {
      nome: "Maria Oliveira Costa", 
      idade: "84 anos",
      sala: "Sala Serenidade",
      horario: "09:00 às 17:00", 
      sepultamento: "Amanhã às 10:00",
      local: "Cemitério Parque das Flores",
      familia: "Família Costa"
    },
    {
      nome: "Antônio Ferreira Lima",
      idade: "67 anos", 
      sala: "Sala Paz",
      horario: "10:00 às 16:00",
      sepultamento: "Hoje às 15:30",
      local: "Cemitério Municipal",
      familia: "Família Lima"
    }
  ];

  return (
    <section id="velorio-diario" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
            Velórios do Dia
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Informações sobre os velórios em andamento hoje
          </p>
        </div>

        {/* Velorios Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {velorios.map((velorio, index) => (
            <div 
              key={index}
              className={`elegant-card p-6 rounded-2xl hover-lift ${
                index % 3 === 0 ? 'animate-fade-left' : 
                index % 3 === 1 ? 'animate-fade-up' : 'animate-fade-right'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="border-l-4 border-elegant-gold pl-4 mb-4">
                <h3 className="font-playfair text-xl font-semibold text-elegant-earth mb-1">
                  {velorio.nome}
                </h3>
                <p className="text-muted-foreground text-sm">{velorio.idade}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-elegant-gold" />
                  <span className="text-sm font-medium text-elegant-earth">{velorio.sala}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-elegant-gold" />
                  <span className="text-sm text-muted-foreground">{velorio.horario}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-elegant-gold" />
                  <span className="text-sm text-muted-foreground">{velorio.sepultamento}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Users className="w-4 h-4 text-elegant-gold" />
                  <span className="text-sm text-muted-foreground">{velorio.familia}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Sepultamento:</p>
                <p className="text-sm font-medium text-elegant-earth">{velorio.local}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="memorial" size="lg">
            Consultar Outros Velórios
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VelorioDiario;