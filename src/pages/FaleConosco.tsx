import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Phone, 
  MessageCircle, 
  Mail, 
  MapPin, 
  Clock, 
  Heart,
  Send,
  User,
  Calendar
} from "lucide-react";

const FaleConosco = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone 24h",
      info: "(11) 94751-0007",
      description: "Atendimento imediato a qualquer hora",
      action: () => window.open('tel:+5511947510007')
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      info: "(11) 94751-0007",
      description: "Resposta rápida via mensagem",
      action: () => window.open('https://api.whatsapp.com/send?phone=5511947510007&text=Ol%C3%A1%2C%20vim%20atrav%C3%A9s%20do%20site%2C%20gostaria%20de%20conversar.', '_blank')
    },
    {
      icon: Mail,
      title: "E-mail",
      info: "contato@memorialjardimsantoandre.com.br",
      description: "Para informações detalhadas",
      action: () => window.open('mailto:contato@memorialjardimsantoandre.com.br')
    },
    {
      icon: MapPin,
      title: "Endereço",
      info: "Av. Queirós Filho, 1750",
      description: "Vila Humaitá, Santo André - SP",
      action: () => window.open('https://maps.google.com/?q=Av.+Queirós+Filho,+1750,+Vila+Humaitá,+Santo+André', '_blank')
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-hero-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-elegant-earth mb-6">
              Fale Conosco
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Estamos aqui para apoiar você e sua família em todos os momentos. 
              Nossa equipe especializada oferece atendimento humanizado 24 horas por dia.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((contact, index) => {
              const IconComponent = contact.icon;
              return (
                <Card 
                  key={index}
                  className={`elegant-card hover-slide p-6 text-center cursor-pointer border-0 ${
                    index % 2 === 0 ? 'animate-fade-left' : 'animate-fade-right'
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                  onClick={contact.action}
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-glow/10 flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-primary-glow" />
                  </div>
                  <h3 className="font-playfair text-lg font-semibold text-elegant-earth mb-2">
                    {contact.title}
                  </h3>
                  <p className="font-medium text-elegant-earth mb-1">
                    {contact.info}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {contact.description}
                  </p>
                </Card>
              );
            })}
          </div>

          {/* Contact Form and Additional Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="elegant-card p-8 border-0">
              <h2 className="font-playfair text-3xl font-bold text-elegant-earth mb-6">
                Envie sua Mensagem
              </h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nome" className="text-elegant-earth font-medium">
                      Nome Completo *
                    </Label>
                    <Input 
                      id="nome" 
                      placeholder="Seu nome completo"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="telefone" className="text-elegant-earth font-medium">
                      Telefone *
                    </Label>
                    <Input 
                      id="telefone" 
                      placeholder="(11) 99999-9999"
                      className="mt-2"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email" className="text-elegant-earth font-medium">
                    E-mail
                  </Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="seu.email@exemplo.com"
                    className="mt-2"
                  />
                </div>
                
                <div>
                  <Label htmlFor="assunto" className="text-elegant-earth font-medium">
                    Assunto *
                  </Label>
                  <Input 
                    id="assunto" 
                    placeholder="Como podemos ajudar?"
                    className="mt-2"
                  />
                </div>
                
                <div>
                  <Label htmlFor="mensagem" className="text-elegant-earth font-medium">
                    Mensagem *
                  </Label>
                  <Textarea 
                    id="mensagem" 
                    placeholder="Descreva como podemos ajudá-lo..."
                    rows={5}
                    className="mt-2"
                  />
                </div>
                
                <Button variant="hero" size="lg" className="w-full group">
                  <Send className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Enviar Mensagem
                </Button>
              </form>
            </Card>

            {/* Additional Information */}
            <div className="space-y-8">
              {/* Operating Hours */}
              <Card className="elegant-card p-8 border-0">
                <div className="flex items-center mb-6">
                  <Clock className="w-8 h-8 text-primary-glow mr-3" />
                  <h3 className="font-playfair text-2xl font-bold text-elegant-earth">
                    Horário de Atendimento
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-elegant-earth font-medium">Atendimento Telefônico</span>
                    <span className="text-primary-glow font-semibold">24 horas</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-elegant-earth font-medium">WhatsApp</span>
                    <span className="text-primary-glow font-semibold">24 horas</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-elegant-earth font-medium">Atendimento Presencial</span>
                    <span className="text-muted-foreground">24 horas</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-elegant-earth font-medium">E-mail</span>
                    <span className="text-muted-foreground">Resposta em até 2h</span>
                  </div>
                </div>
              </Card>

              {/* Emergency Contact */}
              <Card className="elegant-card p-8 border-0 bg-rose-50/30">
                <div className="flex items-center mb-4">
                  <Heart className="w-8 h-8 text-rose-400 mr-3" />
                  <h3 className="font-playfair text-2xl font-bold text-elegant-earth">
                    Atendimento de Emergência
                  </h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Para situações que requerem atendimento imediato, 
                  nossa equipe está sempre disponível.
                </p>
                <div className="space-y-3">
                  <Button 
                    variant="whatsapp" 
                    size="lg"
                    className="w-full group"
                    onClick={() => window.open('https://api.whatsapp.com/send?phone=5511947510007&text=EMERGÊNCIA%3A%20Preciso%20de%20atendimento%20imediato.', '_blank')}
                  >
                    <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    WhatsApp - Emergência
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="w-full group"
                    onClick={() => window.open('tel:+5511947510007')}
                  >
                    <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Ligar Agora
                  </Button>
                </div>
              </Card>

              {/* Schedule Visit */}
              <Card className="elegant-card p-8 border-0 bg-primary/5">
                <div className="flex items-center mb-4">
                  <Calendar className="w-8 h-8 text-primary-glow mr-3" />
                  <h3 className="font-playfair text-2xl font-bold text-elegant-earth">
                    Agendar Visita
                  </h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Conheça nossas instalações e converse pessoalmente 
                  com nossa equipe especializada.
                </p>
                <Button variant="memorial" size="lg" className="w-full group">
                  <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Agendar Visita Presencial
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FaleConosco;