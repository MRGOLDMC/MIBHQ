import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-neon-green/30" data-testid="navigation">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="font-orbitron font-bold text-2xl neon-green glow-text" data-testid="logo">
            MIB
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            <a href="#home" className="hover:text-neon-green transition-colors" data-testid="nav-home">
              Home
            </a>
            <a href="#about" className="hover:text-neon-blue transition-colors" data-testid="nav-about">
              About
            </a>
            <a href="#discord" className="hover:text-neon-purple transition-colors" data-testid="nav-discord">
              Discord
            </a>
            <a href="#join" className="hover:text-neon-green transition-colors" data-testid="nav-join">
              Join
            </a>
            <a href="#leader" className="hover:text-neon-blue transition-colors" data-testid="nav-leader">
              Leader
            </a>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              className="text-neon-green hover:text-white transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-2 bg-darker-gray rounded-lg p-4" data-testid="mobile-menu">
            <a href="#home" className="block hover:text-neon-green transition-colors py-2" data-testid="mobile-nav-home">
              Home
            </a>
            <a href="#about" className="block hover:text-neon-blue transition-colors py-2" data-testid="mobile-nav-about">
              About
            </a>
            <a href="#discord" className="block hover:text-neon-purple transition-colors py-2" data-testid="mobile-nav-discord">
              Discord
            </a>
            <a href="#join" className="block hover:text-neon-green transition-colors py-2" data-testid="mobile-nav-join">
              Join
            </a>
            <a href="#leader" className="block hover:text-neon-blue transition-colors py-2" data-testid="mobile-nav-leader">
              Leader
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
