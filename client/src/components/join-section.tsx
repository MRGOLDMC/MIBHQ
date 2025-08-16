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
          
          <div className="neon-border bg-darker-gray p-8 md:p-12 rounded-2xl mb-8">
            <div className="mb-8">
              {/* Gaming Recruitment */}
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                alt="Gaming recruitment poster with futuristic design elements" 
                className="w-full h-48 object-cover rounded-lg mb-6 opacity-80"
                data-testid="recruitment-image"
              />
            </div>
            
            <h3 className="font-orbitron font-bold text-3xl mb-6 neon-green glow-text" data-testid="recruitment-title">
              RECRUITMENT OPEN
            </h3>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed" data-testid="recruitment-description">
              Want to join MIB? We're looking for dedicated players who share our commitment to excellence. 
              Apply directly in our Discord server and prove you have what it takes to wear the black.
            </p>
            
            <div className="bg-dark-gray p-6 rounded-lg mb-8 border border-neon-blue/30" data-testid="requirements-section">
              <h4 className="font-orbitron font-bold text-xl mb-4 neon-blue">Requirements:</h4>
              <ul className="text-left text-gray-300 space-y-2">
                <li className="flex items-center space-x-3" data-testid="requirement-minecraft">
                  <Gamepad2 className="text-neon-green w-5 h-5" />
                  <span>Active Minecraft player on swiftsmp.net</span>
                </li>
                <li className="flex items-center space-x-3" data-testid="requirement-teamwork">
                  <Users className="text-neon-blue w-5 h-5" />
                  <span>Team-oriented mindset</span>
                </li>
                <li className="flex items-center space-x-3" data-testid="requirement-discord">
                  <Mic className="text-neon-purple w-5 h-5" />
                  <span>Discord with working microphone</span>
                </li>
                <li className="flex items-center space-x-3" data-testid="requirement-behavior">
                  <Shield className="text-neon-green w-5 h-5" />
                  <span>Mature and respectful behavior</span>
                </li>
              </ul>
            </div>
            
            <a 
              href="https://discord.gg/BMG2ZpqVYc" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-neon bg-gradient-to-r from-neon-green via-neon-blue to-neon-purple text-black font-bold py-6 px-12 rounded-xl text-xl inline-flex items-center transition-all hover:scale-105 animate-pulse-glow"
              data-testid="button-apply-now"
            >
              <UserPlus className="w-6 h-6 mr-3" />
              APPLY NOW ON DISCORD
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
