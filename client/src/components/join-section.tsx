import { Gamepad2, Users, Mic, Shield, UserPlus } from "lucide-react";

export default function JoinSection() {
  return (
    <section id="join" className="py-20 relative" data-testid="join-section">
      {/* Gaming Background */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Intense gaming session with multiple monitors and neon lighting" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-orbitron font-bold text-4xl md:text-6xl mb-8" data-testid="join-title">
            <span className="neon-green">READY TO</span>{" "}
            <span className="text-white">JOIN</span>{" "}
            <span className="neon-blue">MIB?</span>
          </h2>
          
        </div>
      </div>
    </section>
  );
}
