import { Check, Crown, Star } from "lucide-react";

export default function DiscordSection() {
  return (
    <section id="discord" className="py-20 relative" data-testid="discord-section">
      {/* Minecraft Gaming Background */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1556438064-2d7646166914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Minecraft gaming environment with blocks and landscape" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-orbitron font-bold text-4xl md:text-6xl mb-8 neon-purple glow-text" data-testid="discord-title">
            JOIN OUR DISCORD
          </h2>
          <p className="text-xl text-gray-300 mb-12" data-testid="discord-description">
            Connect with fellow clan members, coordinate strategies, and stay updated with the latest clan activities.
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              {/* Discord Widget Placeholder */}
              <div className="discord-widget bg-darker-gray p-6 rounded-xl border border-neon-purple/30" data-testid="discord-widget">
                <div className="flex items-center mb-4">
                  <svg className="w-8 h-8 mr-3 neon-purple" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/>
                  </svg>
                  <div>
                    <h3 className="font-bold text-xl text-white" data-testid="discord-server-name">MIB Official Discord</h3>
                    <p className="text-gray-400" data-testid="discord-online-count">🟢 45 members online</p>
                  </div>
                </div>
                
                {/* Simulated Discord Member List */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center space-x-3 text-sm" data-testid="member-leader">
                    <div className="w-8 h-8 bg-neon-green rounded-full flex items-center justify-center">
                      <Crown className="w-4 h-4 text-black" />
                    </div>
                    <span className="neon-green">Leader_MIB</span>
                    <span className="text-green-400">🟢</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm" data-testid="member-shadow">
                    <div className="w-8 h-8 bg-neon-blue rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-black" />
                    </div>
                    <span className="neon-blue">Agent_Shadow</span>
                    <span className="text-green-400">🟢</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm" data-testid="member-neo">
                    <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                    <span className="text-gray-300">Agent_Neo</span>
                    <span className="text-green-400">🟢</span>
                  </div>
                  <div className="text-gray-500 text-sm" data-testid="more-members">... and 42 more online</div>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2 text-left">
              <h3 className="font-orbitron font-bold text-2xl mb-6 neon-blue" data-testid="why-join-title">
                Why Join Our Discord?
              </h3>
              <ul className="space-y-4 text-gray-300 mb-8">
                <li className="flex items-start space-x-3" data-testid="benefit-communication">
                  <Check className="text-neon-green mt-1 w-5 h-5 flex-shrink-0" />
                  <span>Real-time communication with clan members</span>
                </li>
                <li className="flex items-start space-x-3" data-testid="benefit-coordination">
                  <Check className="text-neon-green mt-1 w-5 h-5 flex-shrink-0" />
                  <span>Coordinate raids and strategic operations</span>
                </li>
                <li className="flex items-start space-x-3" data-testid="benefit-sharing">
                  <Check className="text-neon-green mt-1 w-5 h-5 flex-shrink-0" />
                  <span>Share screenshots and achievements</span>
                </li>
                <li className="flex items-start space-x-3" data-testid="benefit-updates">
                  <Check className="text-neon-green mt-1 w-5 h-5 flex-shrink-0" />
                  <span>Get exclusive clan updates and announcements</span>
                </li>
                <li className="flex items-start space-x-3" data-testid="benefit-voice">
                  <Check className="text-neon-green mt-1 w-5 h-5 flex-shrink-0" />
                  <span>Access to voice channels for team gameplay</span>
                </li>
              </ul>
              
              <a 
                href="https://discord.gg/BMG2ZpqVYc" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-neon bg-gradient-to-r from-neon-purple to-neon-blue text-white font-bold py-4 px-8 rounded-lg text-lg inline-flex items-center transition-all hover:scale-105"
                data-testid="button-join-discord-server"
              >
                <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/>
                </svg>
                Join Discord Server
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
