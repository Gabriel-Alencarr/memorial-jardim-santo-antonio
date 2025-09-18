import { Card } from "@/components/ui/card";
import { Star, Quote, Heart } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      relation: "Filha",
      content: "Em um momento tão difícil, a equipe do Memorial Jardim nos acolheu com tanto carinho e profissionalismo. Cada detalhe foi cuidado com amor, tornando a despedida de minha mãe mais digna e serena.",
      rating: 5,
      location: "Santo André - SP"
    },
    {
      name: "João Santos",
      relation: "Esposo",
      content: "Não tenho palavras para agradecer o cuidado que tiveram com minha esposa e nossa família. O ambiente é realmente acolhedor e a equipe demonstrou uma sensibilidade única em todos os momentos.",
      rating: 5,
      location: "São Bernardo - SP"
    },
    {
      name: "Ana Oliveira",
      relation: "Neta",
      content: "O Memorial Jardim superou todas as expectativas. O atendimento humanizado e a atenção aos detalhes fizeram toda a diferença em um momento tão delicado. Recomendo de coração.",
      rating: 5,
      location: "Diadema - SP"
    }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <Star 
        key={index}
        className={`w-4 h-4 ${index < rating ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-subtle-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
            Experiências de Famílias
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            O cuidado e carinho que oferecemos se refletem nas palavras de gratidão 
            das famílias que confiaram em nossos serviços.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="elegant-card hover-lift p-8 border-0 relative"
            >
              <div className="absolute -top-4 left-8">
                <div className="w-8 h-8 bg-primary-glow rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-white" />
                </div>
              </div>
              
              <div className="pt-6">
                <div className="flex items-center mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>
                
                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-playfair font-semibold text-elegant-earth">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.relation}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-card">
            <Heart className="w-5 h-5 text-primary-glow" />
            <span className="text-elegant-earth font-medium">
              Mais de 2.000 famílias atendidas com excelência
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;