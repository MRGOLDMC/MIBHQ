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
            
            {/* Discord Link Box */}
            <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-neon-purple/50 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-center space-x-4">
                <svg className="w-12 h-12 neon-purple animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/>
                </svg>
                <div className="text-center">
                  <h4 className="font-orbitron font-bold text-xl neon-purple mb-2">JOIN OUR DISCORD</h4>
                  <a 
                    href="https://discord.gg/BMG2ZpqVYc" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-neon-blue hover:text-white font-mono text-lg transition-colors break-all"
                  >
                    discord.gg/BMG2ZpqVYc
                  </a>
                </div>
              </div>
            </div>
            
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
