import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, MapPin, Clock, Mail } from "lucide-react";

const Contact = () => {
  return (
    <section id="contato" className="py-20 bg-hero-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
              Entre em Contato
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Estamos aqui para ajudar você em todos os momentos. Nossa equipe está sempre disponível.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="elegant-card p-8 rounded-2xl hover-lift">
                <h3 className="font-playfair text-3xl font-semibold text-elegant-earth mb-8">
                  Como podemos te ajudar?
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-elegant-earth mb-2">Telefone</h4>
                      <p className="text-muted-foreground mb-2">(11) 94751-0007</p>
                      <p className="text-sm text-muted-foreground">Atendimento 24 horas</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-elegant-earth mb-2">Endereço</h4>
                      <p className="text-muted-foreground mb-2">
                        Av. Queirós Filho, 1750<br />
                        Vila Humaita, Santo André – SP<br />
                        CEP: 09121-000
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-elegant-earth mb-2">Horário</h4>
                      <p className="text-muted-foreground">
                        Atendimento 24 horas<br />
                        Todos os dias da semana
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-elegant-earth mb-2">Email</h4>
                      <p className="text-muted-foreground">contato@memorialjardimsantoandre.com.br</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="space-y-8">
              <div className="elegant-card p-8 rounded-2xl hover-lift">
                <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-6 text-center">
                  Precisa de Atendimento Imediato?
                </h3>
                
                <div className="space-y-4">
                  <Button 
                    variant="whatsapp" 
                    size="xl" 
                    className="w-full group"
                    onClick={() => window.open('https://api.whatsapp.com/send?phone=5511947510007&text=Ol%C3%A1%2C%20vim%20atrav%C3%A9s%20do%20site%2C%20gostaria%20de%20saber%20mais%20informa%C3%A7%C3%B5es.', '_blank')}
                  >
                    <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    Perdi um ente querido
                  </Button>
                  
                  <Button 
                    variant="hero" 
                    size="xl" 
                    className="w-full group"
                  >
                    <Phone className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    Quero Homenagear
                  </Button>
                </div>

                <div className="mt-8 p-6 bg-elegant-gold/5 rounded-xl border border-elegant-gold/20">
                  <p className="text-center text-muted-foreground text-sm leading-relaxed">
                    Nossa equipe especializada está pronta para orientar você com todo carinho e 
                    profissionalismo que este momento requer.
                  </p>
                </div>
              </div>

              {/* Location Map Placeholder */}
              <div className="elegant-card rounded-2xl overflow-hidden hover-lift">
                <div className="h-64 bg-gradient-to-br from-elegant-gold/10 to-elegant-bronze/10 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-elegant-gold mx-auto mb-4" />
                    <h4 className="font-semibold text-elegant-earth mb-2">Localização Privilegiada</h4>
                    <p className="text-muted-foreground text-sm">
                      Fácil acesso e estacionamento amplo
                    </p>
                    <Button 
                      variant="memorial" 
                      size="sm" 
                      className="mt-4"
                      onClick={() => window.open('https://www.google.com.br/maps/place/Cemit%C3%A9rio+Santo+Andr%C3%A9/@-23.67487,-46.482296,10926m/data=!3m1!1e3!4m5!3m4!1s0x94ce5c6e36625fa9:0x6087ede911431eb3!8m2!3d-23.6782382!4d-46.5011623?hl=pt-BR', '_blank')}
                    >
                      Ver no Mapa
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;