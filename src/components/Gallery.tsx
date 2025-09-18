import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, Play, MapPin, Eye } from "lucide-react";
import memorialGarden from "@/assets/memorial-garden.jpg";
import memorialInterior from "@/assets/memorial-interior.jpg";
import velorio from "@/assets/velorio-hall.jpg";
import flowerArrangements from "@/assets/flower-arrangements.jpg";

const Gallery = () => {
  const galleryItems = [
    {
      image: memorialGarden,
      title: "Jardim Memorial",
      description: "Espaço sereno para reflexão e paz",
      category: "Externo"
    },
    {
      image: memorialInterior,
      title: "Salão Principal",
      description: "Ambiente acolhedor e dignificado",
      category: "Interior"
    },
    {
      image: velorio,
      title: "Sala de Velório",
      description: "Conforto em momentos especiais",
      category: "Velório"
    },
    {
      image: flowerArrangements,
      title: "Arranjos Florais",
      description: "Beleza em cada homenagem",
      category: "Floricultura"
    }
  ];

  return (
    <section id="floricultura" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-elegant-earth mb-6">
            Nossos Ambientes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça nossos espaços cuidadosamente preparados para oferecer conforto, 
            dignidade e paz em todos os momentos importantes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {galleryItems.map((item, index) => (
            <Card 
              key={index}
              className="elegant-card hover-lift border-0 overflow-hidden group cursor-pointer"
            >
              <div className="relative">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4">
                  <span className="bg-elegant-gold/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                    {item.category}
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-playfair text-lg font-semibold text-elegant-earth mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="lg" className="group">
              <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Tour Virtual 360°
            </Button>
            <Button variant="outline" size="lg" className="group">
              <MapPin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Como Chegar
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Agende uma visita para conhecer pessoalmente nossos espaços
          </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;