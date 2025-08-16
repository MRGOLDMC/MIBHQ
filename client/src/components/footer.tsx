export default function Footer() {
  return (
    <footer className="py-12 bg-darker-gray border-t border-neon-green/30" data-testid="footer">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="font-orbitron font-bold text-2xl mb-4 neon-green" data-testid="footer-brand">MIB</h3>
            <p className="text-gray-400 mb-4" data-testid="footer-tagline">Elite Minecraft clan dominating swiftsmp.net</p>
            <div className="flex justify-center md:justify-start space-x-4">
              <a 
                href="https://discord.gg/BMG2ZpqVYc" 
                className="neon-purple hover:text-white text-2xl transition-colors"
                data-testid="footer-discord-link"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="neon-blue hover:text-white text-2xl transition-colors"
                data-testid="footer-youtube-link"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="neon-green hover:text-white text-2xl transition-colors"
                data-testid="footer-twitch-link"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-orbitron font-bold text-lg mb-4 neon-blue" data-testid="footer-links-title">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-neon-green transition-colors" data-testid="footer-link-about">About MIB</a></li>
              <li><a href="#discord" className="hover:text-neon-green transition-colors" data-testid="footer-link-discord">Discord</a></li>
              <li><a href="#join" className="hover:text-neon-green transition-colors" data-testid="footer-link-join">Join Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-orbitron font-bold text-lg mb-4 neon-purple" data-testid="footer-server-title">Server Info</h4>
            <div className="text-gray-400">
              <p className="mb-2">Server IP:</p>
              <p className="font-mono text-xl neon-green" data-testid="footer-server-ip">swiftsmp.net</p>
              <p className="mt-4 text-sm">Join our server and start your journey with MIB</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
          <p data-testid="footer-copyright">&copy; 2024 MIB - Men in Black. All rights reserved. | Dominating since day one.</p>
          <div className="mt-4">
            <a 
              href="/mrgoldmc" 
              className="neon-gold hover:text-white transition-all duration-300 text-lg font-orbitron font-bold glow-text hover:scale-105 inline-block"
              data-testid="website-credit"
            >
              Website by MRGOLDMC
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
