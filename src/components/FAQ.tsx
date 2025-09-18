import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { HelpCircle, MessageCircle, FileText } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      question: "Quais documentos são necessários para os procedimentos?",
      answer: "Para iniciar os procedimentos, são necessários: RG e CPF do falecido, certidão de nascimento ou casamento, comprovante de residência atual, atestado de óbito (fornecido pelo hospital ou médico). Nossa equipe auxiliará você em todo o processo de documentação."
    },
    {
      question: "Como funciona o atendimento 24 horas?",
      answer: "Nosso atendimento funciona ininterruptamente, 24 horas por dia, 7 dias por semana. Temos uma equipe de plantão pronta para atendê-lo a qualquer momento, seja para remoção, orientações ou apoio emocional."
    },
    {
      question: "Vocês oferecem planos antecipados?",
      answer: "Sim, oferecemos planos antecipados que permitem organizar todos os detalhes com antecedência, garantindo tranquilidade para você e sua família. Entre em contato para conhecer nossas opções e condições especiais."
    },
    {
      question: "Qual é o prazo para realização dos serviços?",
      answer: "Respeitamos os prazos legais e familiares. Geralmente, o velório pode durar até 24 horas, mas podemos adequar conforme a necessidade da família e questões burocráticas. Nossa equipe orienta sobre todos os prazos."
    },
    {
      question: "Vocês atendem outras cidades da região?",
      answer: "Sim, atendemos Santo André e toda a região do ABC Paulista, incluindo São Bernardo do Campo, São Caetano do Sul e Diadema. Para outras localidades, consulte nossa equipe sobre disponibilidade."
    },
    {
      question: "Como funciona o pagamento dos serviços?",
      answer: "Oferecemos diversas formas de pagamento para facilitar em um momento delicado: à vista, parcelamento no cartão, boleto bancário e financiamento próprio. Nossa equipe esclarece todas as opções disponíveis."
    },
    {
      question: "Vocês fornecem transporte para familiares?",
      answer: "Sim, oferecemos transporte adequado para familiares durante os procedimentos. Temos veículos confortáveis e dignos para acompanhar a família nos momentos necessários."
    },
    {
      question: "É possível personalizar os serviços?",
      answer: "Absolutamente. Entendemos que cada família tem suas particularidades e tradições. Trabalhamos para personalizar todos os detalhes conforme os desejos da família e as características do ente querido."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Esclarecemos as dúvidas mais comuns para ajudar você em momentos importantes. 
            Nossa equipe está sempre disponível para orientá-lo.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="elegant-card border-0 p-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="border-border"
                >
                  <AccordionTrigger className="text-left hover:text-primary-glow font-playfair text-lg font-medium">
                    <div className="flex items-center space-x-3">
                      <HelpCircle className="w-5 h-5 text-primary-glow flex-shrink-0" />
                      <span>{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pt-4 pl-8">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-card-gradient rounded-2xl p-8 max-w-2xl mx-auto shadow-card">
            <h3 className="font-playfair text-2xl font-semibold text-elegant-earth mb-4">
              Ainda tem dúvidas?
            </h3>
            <p className="text-muted-foreground mb-6">
              Nossa equipe especializada está pronta para esclarecer qualquer questão 
              e oferecer o suporte necessário.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="whatsapp" 
                size="lg"
                className="group"
                onClick={() => window.open('https://api.whatsapp.com/send?phone=5511947510007&text=Ol%C3%A1%2C%20tenho%20algumas%20d%C3%BAvidas%20sobre%20os%20servi%C3%A7os.', '_blank')}
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Falar no WhatsApp
              </Button>
              <Button variant="outline" size="lg" className="group">
                <FileText className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Baixar Guia Completo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;