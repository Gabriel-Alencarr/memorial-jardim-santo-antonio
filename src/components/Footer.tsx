import { Heart, Phone, MapPin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-elegant-earth text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Link to="/">
                <img 
                  src="/logo-memorial-jardim.png" 
                  alt="Memorial Jardim Santo André" 
                  className="h-16 w-auto hover:opacity-90 transition-opacity duration-300"
                />
              </Link>
            </div>
            <p className="text-white/80 leading-relaxed">
              Cuidado e dignidade em todos os momentos. Um lugar de paz e serenidade 
              para você e sua família.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-playfair font-semibold text-lg">Contato</h4>
            <div className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-primary-glow" />
                  <span className="text-white/80">(11) 3775-4455</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-primary-glow" />
                  <span className="text-white/80">(11) 97639-9424</span>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-primary-glow mt-1" />
                <div className="text-white/80">
                  <p>Av. Queirós Filho, 1750</p>
                  <p>Vila Humaita, Santo André – SP</p>
                  <p>CEP: 09121-000</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary-glow" />
                <span className="text-white/80 text-sm">vendas@memorialjardim.com.br</span>
              </div>
            </div>
            
            <div className="mt-4">
              <Link 
                to="/fale-conosco" 
                className="inline-flex items-center px-4 py-2 bg-primary-glow text-white rounded-lg hover:bg-primary-glow/90 transition-colors duration-300 text-sm font-medium"
              >
                Fale Conosco
              </Link>
            </div>
          </div>

          {/* Services & Hours */}
          <div className="space-y-4">
            <h4 className="font-playfair font-semibold text-lg">Serviços</h4>
            <ul className="space-y-2 text-white/80 text-sm">
              <li>
                <Link to="/memorial" className="hover:text-primary-glow transition-colors duration-300">
                  • Memorial
                </Link>
              </li>
              <li>
                <Link to="/jazigos" className="hover:text-primary-glow transition-colors duration-300">
                  • Jazigos
                </Link>
              </li>
              <li>
                <Link to="/crematorio" className="hover:text-primary-glow transition-colors duration-300">
                  • Crematório
                </Link>
              </li>
              <li>
                <Link to="/velorio-diario" className="hover:text-primary-glow transition-colors duration-300">
                  • Velório Diário
                </Link>
              </li>
              <li>
                <Link to="/velorio-online" className="hover:text-primary-glow transition-colors duration-300">
                  • Velório Online
                </Link>
              </li>
              <li>
                <Link to="/floricultura" className="hover:text-primary-glow transition-colors duration-300">
                  • Floricultura
                </Link>
              </li>
              <li>
                <Link to="/cartas" className="hover:text-primary-glow transition-colors duration-300">
                  • Cartas
                </Link>
              </li>
            </ul>
            
            <div className="mt-6 pt-4 border-t border-white/20">
              <h4 className="font-playfair font-semibold text-lg mb-3">Horário</h4>
              <p className="text-white/80 text-sm">Atendimento 24 horas</p>
              <p className="text-white/80 text-sm">Todos os dias da semana</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-white/60">
              <Heart className="w-4 h-4" />
              <span className="text-sm">Atendimento 24 horas • Todos os dias da semana</span>
            </div>
            <p className="text-white/60 text-sm">
              © 2024 CEMITERIO SANTO ANDRE LTDA CNPJ: 50.189.794/0001-51
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;