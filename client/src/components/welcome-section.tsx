export default function WelcomeSection() {
  return (
    <section id="about" className="py-20 relative" data-testid="welcome-section">
      {/* Gaming Setup Background */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Gaming setup with neon lights" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-orbitron font-bold text-4xl md:text-6xl mb-8 neon-green glow-text" data-testid="welcome-title">
            WELCOME TO MIB
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div className="text-left">
              <h3 className="font-orbitron font-bold text-2xl mb-6 neon-blue" data-testid="elite-gaming-title">
                Elite Gaming Community
              </h3>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed" data-testid="description-1">
                MIB (Men in Black) is a professional Minecraft clan operating on swiftsmp.net. We're not just players—we're legends in the making. Our brotherhood consists of skilled warriors, strategic masterminds, and dedicated gamers who dominate every server we touch.
              </p>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed" data-testid="description-2">
                Join our ranks and experience what it means to be part of an elite gaming organization. We pride ourselves on teamwork, skill development, and maintaining our reputation as one of the most formidable clans in the Minecraft community.
              </p>
              
              <div className="neon-border bg-dark-gray p-6 rounded-lg" data-testid="server-info">
                <h4 className="font-orbitron font-bold text-xl mb-3 neon-purple">Server Info</h4>
                <p className="text-2xl font-bold neon-green font-mono" data-testid="server-ip">swiftsmp.net</p>
                <p className="text-gray-400 mt-2">Our home server - where legends are born</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Professional Esports Team */}
              <img 
                src="https://images.unsplash.com/photo-1542751110-97427bbecf20?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Professional esports team in action" 
                className="rounded-xl shadow-2xl w-full h-auto animate-float"
                data-testid="esports-image"
              />
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-dark-gray p-4 rounded-lg neon-border" data-testid="stat-members">
                  <div className="text-3xl font-bold neon-green">50+</div>
                  <div className="text-gray-400">Members</div>
                </div>
                <div className="bg-dark-gray p-4 rounded-lg neon-border" data-testid="stat-active">
                  <div className="text-3xl font-bold neon-blue">24/7</div>
                  <div className="text-gray-400">Active</div>
                </div>
                <div className="bg-dark-gray p-4 rounded-lg neon-border" data-testid="stat-rank">
                  <div className="text-3xl font-bold neon-purple">#1</div>
                  <div className="text-gray-400">Clan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
