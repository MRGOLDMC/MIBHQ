import { Home } from "lucide-react";

export default function MrGoldMC() {
  return (
    <div className="bg-black text-white font-sans min-h-screen">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-neon-gold rounded-full animate-pulse" data-testid="bg-dot-1"></div>
        <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-neon-green rounded-full animate-pulse" style={{animationDelay: '300ms'}} data-testid="bg-dot-2"></div>
        <div className="absolute bottom-1/4 left-1/2 w-1.5 h-1.5 bg-neon-blue rounded-full animate-pulse" style={{animationDelay: '500ms'}} data-testid="bg-dot-3"></div>
      </div>

      {/* Back to MIB Button */}
      <div className="absolute top-8 left-8 z-50">
        <a 
          href="/" 
          className="btn-neon border-2 border-neon-gold text-neon-gold font-bold py-2 px-4 rounded-lg transition-all hover:bg-neon-gold hover:text-black inline-flex items-center"
          data-testid="back-to-mib"
        >
          <Home className="w-4 h-4 mr-2" />
          Back to MIB
        </a>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center px-4">
          <h1 className="font-orbitron font-black text-6xl md:text-8xl mb-8 animate-glow neon-gold" data-testid="mrgoldmc-title">
            MRGOLDMC
          </h1>
          
          <div className="space-y-6 max-w-md mx-auto">
            {/* YouTube Button */}
            <a 
              href="https://www.youtube.com/@MRGOLDMC" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-neon w-full bg-gradient-to-r from-red-600 to-red-500 text-white font-bold py-6 px-8 rounded-xl text-xl transition-all hover:scale-105 inline-flex items-center justify-center group"
              data-testid="youtube-button"
            >
              <svg className="w-8 h-8 mr-4 group-hover:animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span className="text-2xl font-orbitron">YOUTUBE</span>
            </a>
            
            {/* Discord Button */}
            <a 
              href="https://discord.gg/5xsVAheCxk" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-neon w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-6 px-8 rounded-xl text-xl transition-all hover:scale-105 inline-flex items-center justify-center group"
              data-testid="discord-button"
            >
              <svg className="w-8 h-8 mr-4 group-hover:animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/>
              </svg>
              <span className="text-2xl font-orbitron">DISCORD</span>
            </a>
            
            {/* guns.lol Button */}
            <a 
              href="https://guns.lol/mrgoldmc" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-neon w-full bg-gradient-to-r from-neon-gold to-yellow-500 text-black font-bold py-6 px-8 rounded-xl text-xl transition-all hover:scale-105 inline-flex items-center justify-center group"
              data-testid="guns-button"
            >
              <svg className="w-8 h-8 mr-4 group-hover:animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 7H18L17 4H11L10 7H7C5.9 7 5 7.9 5 9V18C5 19.1 5.9 20 7 20H17C18.1 20 19 19.1 19 18V9C19 7.9 18.1 7 17 7ZM12 17C9.8 17 8 15.2 8 13S9.8 9 12 9S16 10.8 16 13S14.2 17 12 17ZM12 11C10.9 11 10 11.9 10 13S10.9 15 12 15S14 14.1 14 13S13.1 11 12 11Z"/>
              </svg>
              <span className="text-2xl font-orbitron">GUNS.LOL</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}