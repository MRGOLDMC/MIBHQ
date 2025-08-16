import { Crown, Star, User } from "lucide-react";

export default function LeaderSection() {
  return (
    <section id="leader" className="py-20 relative" data-testid="leader-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-orbitron font-bold text-4xl md:text-6xl mb-8 neon-blue glow-text" data-testid="leader-title">
            OUR LEADER
          </h2>
          
          <div className="neon-border bg-darker-gray p-8 md:p-12 rounded-2xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1 text-left">
                <h3 className="font-orbitron font-bold text-3xl mb-4 neon-green" data-testid="leader-name">
                  [Leader Name]
                </h3>
                <div className="neon-purple font-bold text-xl mb-6" data-testid="leader-title-role">
                  Founder & Commander
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6" data-testid="leader-description">
                  Our fearless leader has been dominating Minecraft servers for over 5 years. With unmatched strategic thinking and leadership skills, they've built MIB from the ground up into the elite organization it is today. Their vision of excellence and brotherhood drives every member to reach their full potential.
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-dark-gray p-4 rounded-lg border border-neon-green/30" data-testid="stat-years">
                    <div className="text-2xl font-bold neon-green">5+</div>
                    <div className="text-gray-400 text-sm">Years Leading</div>
                  </div>
                  <div className="bg-dark-gray p-4 rounded-lg border border-neon-blue/30" data-testid="stat-victories">
                    <div className="text-2xl font-bold neon-blue">100+</div>
                    <div className="text-gray-400 text-sm">Victories</div>
                  </div>
                </div>
                
                <div className="flex space-x-4" data-testid="leader-social-links">
                  <button className="neon-green hover:text-white text-2xl transition-colors" data-testid="link-discord">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/>
                    </svg>
                  </button>
                  <button className="neon-blue hover:text-white text-2xl transition-colors" data-testid="link-youtube">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </button>
                  <button className="neon-purple hover:text-white text-2xl transition-colors" data-testid="link-twitch">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="order-1 md:order-2">
                <div className="relative">
                  {/* Leader Image Placeholder */}
                  <div className="w-64 h-64 mx-auto bg-gradient-to-br from-neon-green via-neon-blue to-neon-purple rounded-full p-1" data-testid="leader-image-frame">
                    <div className="w-full h-full bg-darker-gray rounded-full flex items-center justify-center">
                      <div className="text-center">
                        <User className="w-16 h-16 text-gray-500 mb-4 mx-auto" />
                        <p className="text-gray-500 text-sm" data-testid="image-placeholder-text">Leader Photo</p>
                        <p className="text-gray-600 text-xs">[Upload here]</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Achievement Badges */}
                  <div className="absolute -top-2 -right-2 bg-neon-green text-black rounded-full w-12 h-12 flex items-center justify-center animate-float" data-testid="achievement-crown">
                    <Crown className="w-6 h-6" />
                  </div>
                  <div 
                    className="absolute -bottom-2 -left-2 bg-neon-purple text-white rounded-full w-10 h-10 flex items-center justify-center animate-float" 
                    style={{animationDelay: '2s'}}
                    data-testid="achievement-star"
                  >
                    <Star className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
