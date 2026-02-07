export default function LandingPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-white overflow-x-hidden selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-panel border-b-0 border-b-white/5">
        <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:border-primary transition-colors">
              <span className="material-symbols-outlined text-primary text-xl">bar_chart</span>
            </div>
            <span className="text-xl font-bold tracking-widest">BASELINE</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors" href="#">
              Features
            </a>
            <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors" href="#">
              Analytics
            </a>
            <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors" href="#">
              Support
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a className="hidden sm:block text-sm font-medium text-gray-300 hover:text-white transition-colors" href="#">
              Log In
            </a>
            <button className="bg-primary hover:bg-primary/90 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-all shadow-[0_0_15px_rgba(50,17,212,0.4)] hover:shadow-[0_0_25px_rgba(50,17,212,0.6)] flex items-center gap-2">
              <span>Initialize</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#131022]/80 z-10 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131022] via-transparent to-[#131022]/40 z-10" />
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat transform scale-105 animate-[pulse_10s_ease-in-out_infinite]"
            data-alt="Futuristic modern university building architecture at night with blue lighting"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB7h0ZP9ssGo7neiN7ctZB4-AdljSgsl81ocU67RLebLjEkG92CTeWPL5XjjgfRyq8-c8yBz4EVWeYiFE3J4NB2dQBE12u8I_2khkrtYhBbgIH5-UCFjIpFs2boCpxfbhv5oDHt6lmzq9JdwQw9lsbsPZbP-XNEF-2Snrxhx8mW1DnxMrDPzCKTAN5jPcU_QhTolzIn_1WyDCN8A2v_uUNmXyYjxtTf246mpkhpFltJ94b1w62-dF-ZGo5OEOFqHjZPBVwj8SOCjWE')",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-20 w-full max-w-[1280px] px-6">
          <div className="max-w-3xl mx-auto">
            <div className="glass-panel p-8 md:p-12 rounded-2xl flex flex-col gap-8 text-center backdrop-blur-xl border border-white/10 shadow-2xl animate-[fadeInUp_1s_ease-out]">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="h-px w-8 bg-primary/50" />
                <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase">System Online</span>
                <span className="h-px w-8 bg-primary/50" />
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500">
                Don&apos;t Just Watch Your Grades. <br />
                <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Master Them.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-2xl mx-auto">
                The PWA Early Warning System designed for the future of Babcock University student success. Predictive
                insights at your fingertips.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button className="w-full sm:w-auto h-14 px-8 rounded-lg bg-primary hover:bg-primary/90 text-white font-bold text-base tracking-wide shadow-[0_0_20px_rgba(50,17,212,0.5)] transition-all flex items-center justify-center gap-2 group">
                  <span className="material-symbols-outlined group-hover:animate-pulse">bolt</span>
                  INITIALIZE SYSTEM
                </button>
                <button className="w-full sm:w-auto h-14 px-8 rounded-lg border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white font-medium text-base tracking-wide backdrop-blur-sm transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">play_circle</span>
                  Watch Demo
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-60 animate-bounce">
          <span className="text-[10px] uppercase tracking-widest text-white/70">Scroll to Explore</span>
          <span className="material-symbols-outlined text-white">keyboard_arrow_down</span>
        </div>
      </header>

      {/* Bento Grid Section */}
      <section className="relative py-20 px-6 bg-background-dark">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">System Modules</h2>
              <p className="text-gray-400 text-lg">
                Deploying advanced algorithms to monitor academic velocity and mitigate risk in real-time.
              </p>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <span className="material-symbols-outlined text-gray-400">chevron_left</span>
              </button>
              <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <span className="material-symbols-outlined text-white">chevron_right</span>
              </button>
            </div>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-rows-auto gap-4 md:h-[800px] lg:h-[600px]">
            {/* Main Featured Item */}
            <div className="group relative md:col-span-2 lg:col-span-2 lg:row-span-2 rounded-xl overflow-hidden bg-gray-900 border border-white/10 glass-card-hover transition-all duration-300">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                data-alt="Abstract blue data streams and server racks representing predictive analysis"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDQs5OgzyG_z8g8ORKrc1DFqmrR1WhqreJMnZgZR_-2r_ty8jpOB72lKfdVt5LrON-Ny2Q_e3V58x6F5eg7s0h-r9keiwiNJaol2IWsMqSq_rt3yNAJkL3lJcDTbK1R-vQP6N5xhk9zUgxeTl76PbgcKi1cOLJZNZ0mzwX7D-dyArD6yqJpZDdpS20IZfnRcFZK9SE07e2NwIu3Gx3QWpmKKjpAMo65LFNk8VI9jWGlMkj9v9gLSkMWbBFU4I-pXUhdLjJhxSW2iHs')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="flex items-center gap-3 mb-3">
                  <span className="p-2 rounded bg-primary text-white">
                    <span className="material-symbols-outlined text-xl">insights</span>
                  </span>
                  <span className="text-primary font-bold tracking-widest text-xs uppercase">Core Module</span>
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white mb-2">Predictive Analysis</h3>
                <p className="text-gray-300 line-clamp-2">
                  Our AI engine forecasts grade trajectories based on historical performance and current engagement
                  metrics.
                </p>
              </div>
            </div>

            {/* Secondary Item */}
            <div className="group relative md:col-span-2 lg:col-span-2 lg:row-span-1 rounded-xl overflow-hidden bg-gray-900 border border-white/10 glass-card-hover transition-all duration-300">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                data-alt="Group of diverse students collaborating around a laptop in a modern campus"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDktEcXTH1wrs8e09if0lxNhYCa99PCs0tKe_q8kj-r2EWi8m1xD4iqODzqWkH3R0PjPuCdgnGj7GYs5Zf-3_woG9ReMCzXlACOJnyVRVdliRpyq1gj0dcIAShaA-wWJqjDSDzCtenTKqxpC4LmEhZA2cdTNZI0LAH-VcMKzxRbvmoDQtwf6YQoXIJxaoKT2BjKgiRWEjksw8j1TNluCy3e9cCpiQ7yfMJ5Uh9cHusNby_ZSwz7AZP5fGqw3UFggl6_2tbvNXspGpU')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-gray-300 text-xs uppercase tracking-wider">Live Tracking</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white">Academic Velocity</h3>
                  </div>
                  <span className="material-symbols-outlined text-white/50 group-hover:text-white transition-colors text-3xl">
                    trending_up
                  </span>
                </div>
              </div>
            </div>

            {/* Tertiary Item */}
            <div className="group relative md:col-span-1 lg:col-span-1 lg:row-span-1 rounded-xl overflow-hidden bg-gray-900 border border-white/10 glass-card-hover transition-all duration-300">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                data-alt="Close up of digital financial graphs and risk charts on a screen"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBQWk5uhMdkKo2pNfpZuxs0BJ8xzZ2Y-DOP6pDelWoeyrY-ef_p3KA172x7JmvupryfOUHMSv0SLuo2MgDZowosrjqTrAYbWynb9MF6VCdjNkCoITPTloxT4YHfZlnmilV3Uj1EwuvSXhTDKvVgGZSPs0Ttbas_DeRsTZBOuPDF3_dhCBKDrd1jSoGU-SY052W-L77yexQs_5sNPLqkxZ07nwuG_TNBeWXWUOD2ERhmLyrex6l03sCM7HpDkxClFq2zz18Ioan9jcw')",
                }}
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-xl font-bold text-white mb-1">Risk Assessment</h3>
                <p className="text-gray-400 text-sm">Early detection of CGPA threats.</p>
              </div>
            </div>

            {/* Quaternary Item */}
            <div className="group relative md:col-span-1 lg:col-span-1 lg:row-span-1 rounded-xl overflow-hidden bg-gray-900 border border-white/10 glass-card-hover transition-all duration-300">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                data-alt="Modern clean office interior representing the intervention hub"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCFzwW0picaJ6RF60yjXF4B334AV8naWKrms4gnwf7utJR1m2dRzePzzZmu6v3sXBZarcz1b2btmwYaOUwX58BSC4V71OjqtBXzjZRwGVDPSA9n5elJbfTkG00_nVu-KDJQG2vkfCEVjSW41D_hvyvvnsuroqNj_c8xj3FJrZDtFA7hfqjSIIeXdZuX4z_Wv-LcpkGfx5BZm0R5T3TkX8dYqVc7jse3S4HrJpGz3K9-y7ofnLQCi-FGpVtSBQg0I6RS5oGoV9zz7Yc')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-xl font-bold text-white mb-1">Intervention Hub</h3>
                <p className="text-gray-400 text-sm">Direct line to advisors.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Trust Section */}
      <section className="py-12 border-y border-white/5 bg-[#131022]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col gap-1">
              <h4 className="text-3xl md:text-4xl font-bold text-white">98%</h4>
              <p className="text-gray-500 text-sm uppercase tracking-wider">Prediction Accuracy</p>
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-3xl md:text-4xl font-bold text-white">24/7</h4>
              <p className="text-gray-500 text-sm uppercase tracking-wider">System Uptime</p>
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-3xl md:text-4xl font-bold text-white">12k+</h4>
              <p className="text-gray-500 text-sm uppercase tracking-wider">Students Monitored</p>
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-3xl md:text-4xl font-bold text-white">&lt; 0.5s</h4>
              <p className="text-gray-500 text-sm uppercase tracking-wider">Latency</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-background-dark" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-[1280px] mx-auto text-center">
          <div className="glass-panel max-w-4xl mx-auto p-12 md:p-16 rounded-2xl border border-white/10 shadow-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              Secure Your Future
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Ready to Master Your Grades?
            </h2>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Join the next generation of student success tracking. The Baseline system is ready for deployment on your
              device.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all shadow-[0_0_15px_rgba(50,17,212,0.4)] flex items-center justify-center gap-2">
                <span>Launch System</span>
                <span className="material-symbols-outlined">rocket_launch</span>
              </button>
              <button className="w-full sm:w-auto px-8 h-12 bg-transparent hover:bg-white/5 text-white border border-white/20 rounded-lg transition-all font-medium">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0814] border-t border-white/5 py-12 px-6 text-sm">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-80">
            <span className="material-symbols-outlined text-primary">bar_chart</span>
            <span className="font-bold tracking-wider text-white">BASELINE</span>
          </div>
          <div className="flex gap-8 text-gray-500">
            <a className="hover:text-white transition-colors" href="#">
              Privacy Policy
            </a>
            <a className="hover:text-white transition-colors" href="#">
              Terms of Use
            </a>
            <a className="hover:text-white transition-colors" href="#">
              Babcock University
            </a>
          </div>
          <div className="text-gray-600">© 2024 Baseline Systems. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}
