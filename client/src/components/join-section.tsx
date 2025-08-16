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
            
            
            {/* Application Steps */}
            <div className="bg-gradient-to-br from-neon-green/20 via-neon-blue/20 to-neon-purple/20 border-2 border-neon-green/50 rounded-xl p-8 mb-8 shadow-2xl">
              <h4 className="font-orbitron font-bold text-2xl mb-6 neon-green text-center">HOW TO JOIN MIB</h4>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4 p-4 bg-darker-gray/80 rounded-lg border-2 border-neon-green/40 backdrop-blur-sm">
                  <div className="w-12 h-12 bg-neon-green text-black rounded-full flex items-center justify-center font-orbitron font-bold text-xl">
                    1
                  </div>
                  <div>
                    <h5 className="font-orbitron font-bold text-lg neon-green">JOIN DISCORD</h5>
                    <a 
                      href="https://discord.gg/BMG2ZpqVYc" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-neon-blue hover:text-white transition-colors font-mono"
                    >
                      discord.gg/BMG2ZpqVYc
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-darker-gray/80 rounded-lg border-2 border-neon-blue/40 backdrop-blur-sm">
                  <div className="w-12 h-12 bg-neon-blue text-black rounded-full flex items-center justify-center font-orbitron font-bold text-xl">
                    2
                  </div>
                  <div>
                    <h5 className="font-orbitron font-bold text-lg neon-blue">GO TO CLAN APP</h5>
                    <p className="text-gray-300">Find the clan application channel</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-darker-gray/80 rounded-lg border-2 border-neon-purple/40 backdrop-blur-sm">
                  <div className="w-12 h-12 bg-neon-purple text-black rounded-full flex items-center justify-center font-orbitron font-bold text-xl">
                    3
                  </div>
                  <div>
                    <h5 className="font-orbitron font-bold text-lg neon-purple">ANSWER THE QUESTIONS</h5>
                    <p className="text-gray-300">Complete the application form honestly</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-darker-gray/80 rounded-lg border-2 border-neon-gold/40 backdrop-blur-sm">
                  <div className="w-12 h-12 bg-neon-gold text-black rounded-full flex items-center justify-center font-orbitron font-bold text-xl">
                    4
                  </div>
                  <div>
                    <h5 className="font-orbitron font-bold text-lg neon-gold">GET SELECTED!</h5>
                    <p className="text-gray-300">Wait for approval and welcome to MIB!</p>
                  </div>
                </div>
              </div>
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
