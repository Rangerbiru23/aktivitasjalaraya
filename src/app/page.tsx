'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Instagram, Linkedin, Twitter, Dribbble } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [statsAnimated, setStatsAnimated] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !statsAnimated) {
            setStatsAnimated(true)
            animateStats()
          }
        })
      },
      { threshold: 0.5 }
    )

    const statsSection = document.querySelector('.stats')
    if (statsSection) {
      observer.observe(statsSection)
    }

    return () => {
      if (statsSection) {
        observer.unobserve(statsSection)
      }
    }
  }, [statsAnimated])

  const animateStats = () => {
    const stats = document.querySelectorAll('.stat-number')
    stats.forEach((stat) => {
      const text = stat.textContent || ''
      const match = text.match(/(\d+)/)
      if (match) {
        const target = parseInt(match[1])
        const suffix = text.replace(match[1], '')
        let current = 0
        const increment = target / 50
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            current = target
            clearInterval(timer)
          }
          stat.innerHTML = Math.floor(current) + suffix
        }, 30)
      }
    })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Pesan terkirim! Kami akan segera menghubungi Anda.')
    e.currentTarget.reset()
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 bg-black border-b-4 border-white transition-all duration-300 ${scrolled ? 'bg-opacity-95' : ''}`}>
        <div className="container mx-auto px-5">
          <div className="flex justify-between items-center py-5">
            <a href="#" className="text-2xl font-black uppercase tracking-tight font-['Archivo_Black']">
              JALA KARYA<span className="text-red-500">.</span>
            </a>
            <ul className={`hidden md:flex gap-10 list-none ${isMenuOpen ? 'active' : ''}`}>
              <li><a href="#about" className="font-bold text-sm uppercase tracking-widest py-2.5 border-b-3 border-transparent hover:text-red-500 hover:border-red-500 transition-all duration-200" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>Tentang</a></li>
              <li><a href="#services" className="font-bold text-sm uppercase tracking-widest py-2.5 border-b-3 border-transparent hover:text-red-500 hover:border-red-500 transition-all duration-200" onClick={(e) => { e.preventDefault(); scrollToSection('services') }}>Layanan</a></li>
              <li><a href="#portfolio" className="font-bold text-sm uppercase tracking-widest py-2.5 border-b-3 border-transparent hover:text-red-500 hover:border-red-500 transition-all duration-200" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio') }}>Portfolio</a></li>
              <li><a href="#testimonials" className="font-bold text-sm uppercase tracking-widest py-2.5 border-b-3 border-transparent hover:text-red-500 hover:border-red-500 transition-all duration-200" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials') }}>Klien</a></li>
              <li><a href="#contact" className="font-bold text-sm uppercase tracking-widest py-2.5 border-b-3 border-transparent hover:text-red-500 hover:border-red-500 transition-all duration-200" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Kontak</a></li>
            </ul>
            <div className="md:hidden flex flex-col gap-1.5 cursor-pointer p-2.5" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span className={`w-7.5 h-1 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-7.5 h-1 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-7.5 h-1 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </div>
          <ul className={`md:hidden fixed top-20 left-0 right-0 bg-black flex-col p-10 gap-5 border-b-4 border-white transform transition-transform duration-300 ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`} style={{ display: isMenuOpen ? 'flex' : 'none' }}>
            <li><a href="#about" className="font-bold text-sm uppercase tracking-widest py-2.5 block" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>Tentang</a></li>
            <li><a href="#services" className="font-bold text-sm uppercase tracking-widest py-2.5 block" onClick={(e) => { e.preventDefault(); scrollToSection('services') }}>Layanan</a></li>
            <li><a href="#portfolio" className="font-bold text-sm uppercase tracking-widest py-2.5 block" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio') }}>Portfolio</a></li>
            <li><a href="#testimonials" className="font-bold text-sm uppercase tracking-widest py-2.5 block" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials') }}>Klien</a></li>
            <li><a href="#contact" className="font-bold text-sm uppercase tracking-widest py-2.5 block" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Kontak</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-25 relative overflow-hidden">
        <div className="container mx-auto px-5">
          <div className="relative z-2">
            <span className="inline-block bg-red-500 text-black font-bold uppercase py-2 px-5 text-sm tracking-widest mb-7.5">Blockchain Technology Development</span>
            <h1 className="text-[clamp(4rem,15vw,12rem)] leading-[0.85] mb-10 font-['Archivo_Black'] uppercase tracking-tight">
              KAMI<br />
              <span className="[-webkit-text-stroke:3px_white] [-webkit-text-fill-color:transparent]">MEMBANGUN</span><br />
              <span className="text-red-500">MASA DEPAN</span>
            </h1>
            <p className="text-2xl max-w-[600px] mb-12.5 font-normal border-l-6 border-red-500 pl-7.5 leading-relaxed">
              Inovasi blockchain meets implementasi brutal. Kami tidak mengikuti tren - kami menciptakan teknologi masa depan. Bisnis Anda layak mendapatkan solusi yang revolusioner.
            </p>
            <div className="flex gap-5 flex-col sm:flex-row">
              <a href="#contact" className="inline-block py-5 px-10 font-bold uppercase tracking-widest text-sm border-4 border-white bg-red-500 text-white hover:bg-white hover:text-black transition-all duration-200 text-center" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Mulai Proyek</a>
              <a href="#portfolio" className="inline-block py-5 px-10 font-bold uppercase tracking-widest text-sm border-4 border-white bg-transparent text-white hover:bg-white hover:text-black transition-all duration-200 text-center" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio') }}>Lihat Karya</a>
            </div>
          </div>
        </div>
        <div className="absolute right-[-100px] top-1/2 transform -translate-y-1/2 rotate-[-90deg] font-['Archivo_Black'] text-[15rem] opacity-[0.03] whitespace-nowrap pointer-events-none select-none">BLOCKCHAIN</div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2.5 text-xs uppercase tracking-[0.2em]">
          <span>Scroll</span>
          <div className="w-0.5 h-15 bg-white animate-pulse"></div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-[150px] relative" id="about">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <span className="text-xs uppercase tracking-[0.2em] text-red-500 mb-5 font-bold block">Siapa Kami</span>
              <h2 className="text-[clamp(3rem,6vw,5rem)] leading-[0.95] mb-10 font-['Archivo_Black'] uppercase tracking-tight">
                BUKAN<br />
                <span className="[-webkit-text-stroke:2px_white] [-webkit-text-fill-color:transparent]">PERUSAHAAN</span><br />
                BIASA
              </h2>
            </div>
            <div className="relative pl-15 border-l-6 border-red-500">
              <p className="text-xl mb-7.5 leading-relaxed">
                Kami menolak yang biasa. Di JALA KARYA, kami membangun solusi blockchain yang menembus kebisingan dengan kreativitas mentah dan tanpa kompromi. Tidak ada template. Tidak ada batasan. Hanya ide-ide brilian yang dieksekusi dengan presisi bedah.
              </p>
              <p className="text-xl mb-7.5 leading-relaxed">
                Berbasis di Palabuhanratu, kami bermitra dengan bisnis berani yang siap menantang konvensi dan mendominasi pasar mereka dengan teknologi blockchain.
              </p>
              <div className="grid gap-5 mt-10">
                <div className="flex items-center gap-5 p-5 border-3 border-[#333] hover:border-red-500 hover:bg-[#1a1a1a] transition-all duration-200">
                  <div className="w-12.5 h-12.5 bg-red-500 flex items-center justify-center text-2xl flex-shrink-0">{"//"}</div>
                  <span className="font-bold uppercase tracking-widest">Desain Tanpa Kompromi</span>
                </div>
                <div className="flex items-center gap-5 p-5 border-3 border-[#333] hover:border-red-500 hover:bg-[#1a1a1a] transition-all duration-200">
                  <div className="w-12.5 h-12.5 bg-red-500 flex items-center justify-center text-2xl flex-shrink-0">{"//"}</div>
                  <span className="font-bold uppercase tracking-widest">Pendekatan Blockchain-First</span>
                </div>
                <div className="flex items-center gap-5 p-5 border-3 border-[#333] hover:border-red-500 hover:bg-[#1a1a1a] transition-all duration-200">
                  <div className="w-12.5 h-12.5 bg-red-500 flex items-center justify-center text-2xl flex-shrink-0">{"//"}</div>
                  <span className="font-bold uppercase tracking-widest">Hasil yang Revolusioner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-[100px] bg-white text-black stats">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
            <div className="py-15 px-10 border-r-4 border-black text-center relative hover:before:scale-x-100 transition-all duration-300 before:absolute before:top-0 before:left-0 before:right-0 before:h-1.5 before:bg-red-500 before:scale-x-0 before:transition-transform before:duration-300">
              <span className="stat-number block font-['Archivo_Black'] text-[clamp(4rem,8vw,7rem)] leading-none mb-2.5">50<span>+</span></span>
              <span className="text-sm uppercase tracking-[0.15em] font-bold">Proyek Blockchain</span>
            </div>
            <div className="py-15 px-10 border-r-4 border-black text-center relative hover:before:scale-x-100 transition-all duration-300 before:absolute before:top-0 before:left-0 before:right-0 before:h-1.5 before:bg-red-500 before:scale-x-0 before:transition-transform before:duration-300 lg:border-b-4 lg:border-black">
              <span className="stat-number block font-['Archivo_Black'] text-[clamp(4rem,8vw,7rem)] leading-none mb-2.5">95<span>%</span></span>
              <span className="text-sm uppercase tracking-[0.15em] font-bold">Retensi Klien</span>
            </div>
            <div className="py-15 px-10 border-r-4 border-black text-center relative hover:before:scale-x-100 transition-all duration-300 before:absolute before:top-0 before:left-0 before:right-0 before:h-1.5 before:bg-red-500 before:scale-x-0 before:transition-transform before:duration-300">
              <span className="stat-number block font-['Archivo_Black'] text-[clamp(4rem,8vw,7rem)] leading-none mb-2.5">8<span>+</span></span>
              <span className="text-sm uppercase tracking-[0.15em] font-bold">Penghargaan Teknologi</span>
            </div>
            <div className="py-15 px-10 text-center relative hover:before:scale-x-100 transition-all duration-300 before:absolute before:top-0 before:left-0 before:right-0 before:h-1.5 before:bg-red-500 before:scale-x-0 before:transition-transform before:duration-300 lg:border-b-4 lg:border-black">
              <span className="stat-number block font-['Archivo_Black'] text-[clamp(4rem,8vw,7rem)] leading-none mb-2.5">3<span>Y</span></span>
              <span className="text-sm uppercase tracking-[0.15em] font-bold">Tahun Inovatif</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-[150px] relative" id="services">
        <div className="container mx-auto px-5">
          <div className="mb-20">
            <span className="text-xs uppercase tracking-[0.2em] text-red-500 mb-5 font-bold block">Apa Yang Kami Lakukan</span>
            <h2 className="text-[clamp(3rem,6vw,5rem)] leading-[0.95] font-['Archivo_Black'] uppercase tracking-tight">LAYANAN</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7.5">
            <div className="group border-4 border-white p-12.5 relative overflow-hidden transition-all duration-300 hover:border-red-500">
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-red-500 transform translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-0"></div>
              <div className="relative z-1">
                <div className="service-number text-5xl leading-none text-[#333] mb-7.5 transition-colors duration-300 group-hover:text-white/30">01</div>
                <h3 className="text-[1.8rem] mb-5">BLOCKCHAIN DEVELOPMENT</h3>
                <p className="text-base leading-relaxed text-white/70 transition-colors duration-300 group-hover:text-white">
                  Kami membangun solusi blockchain yang menuntut perhatian. Dari smart contract hingga DApps yang membuat pesaing Anda gugup.
                </p>
                <div className="mt-7.5 text-3xl opacity-0 transform -translate-x-5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">→</div>
              </div>
            </div>
            <div className="group border-4 border-white p-12.5 relative overflow-hidden transition-all duration-300 hover:border-red-500">
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-red-500 transform translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-0"></div>
              <div className="relative z-1">
                <div className="service-number text-5xl leading-none text-[#333] mb-7.5 transition-colors duration-300 group-hover:text-white/30">02</div>
                <h3 className="text-[1.8rem] mb-5">CRYPTO INTEGRATION</h3>
                <p className="text-base leading-relaxed text-white/70 transition-colors duration-300 group-hover:text-white">
                  Integrasi cryptocurrency yang cepat, berani, dan dibangun untuk mendominasi hasil pencarian dan perhatian pengguna.
                </p>
                <div className="mt-7.5 text-3xl opacity-0 transform -translate-x-5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">→</div>
              </div>
            </div>
            <div className="group border-4 border-white p-12.5 relative overflow-hidden transition-all duration-300 hover:border-red-500">
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-red-500 transform translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-0"></div>
              <div className="relative z-1">
                <div className="service-number text-5xl leading-none text-[#333] mb-7.5 transition-colors duration-300 group-hover:text-white/30">03</div>
                <h3 className="text-[1.8rem] mb-5">WEB3 SOLUTIONS</h3>
                <p className="text-base leading-relaxed text-white/70 transition-colors duration-300 group-hover:text-white">
                  Kampanye Web3 yang memotong kebisingan. Kami tidak melakukan hal yang halus - kami melakukan hasil yang menggerakkan bottom line Anda.
                </p>
                <div className="mt-7.5 text-3xl opacity-0 transform -translate-x-5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">→</div>
              </div>
            </div>
            <div className="group border-4 border-white p-12.5 relative overflow-hidden transition-all duration-300 hover:border-red-500">
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-red-500 transform translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-0"></div>
              <div className="relative z-1">
                <div className="service-number text-5xl leading-none text-[#333] mb-7.5 transition-colors duration-300 group-hover:text-white/30">04</div>
                <h3 className="text-[1.8rem] mb-5">SMART CONTRACTS</h3>
                <p className="text-base leading-relaxed text-white/70 transition-colors duration-300 group-hover:text-white">
                  Smart contract yang menghentikan scroll dan memulai percakapan. Cerita Anda, diperkuat dengan kode yang tak bisa diubah.
                </p>
                <div className="mt-7.5 text-3xl opacity-0 transform -translate-x-5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">→</div>
              </div>
            </div>
            <div className="group border-4 border-white p-12.5 relative overflow-hidden transition-all duration-300 hover:border-red-500">
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-red-500 transform translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-0"></div>
              <div className="relative z-1">
                <div className="service-number text-5xl leading-none text-[#333] mb-7.5 transition-colors duration-300 group-hover:text-white/30">05</div>
                <h3 className="text-[1.8rem] mb-5">DECENTRALIZED APPS</h3>
                <p className="text-base leading-relaxed text-white/70 transition-colors duration-300 group-hover:text-white">
                  Pengalaman pengguna DApps yang terasa mudah tetapi bekerja tanpa henti. Setiap piksel dengan tujuan, setiap interaksi disengaja.
                </p>
                <div className="mt-7.5 text-3xl opacity-0 transform -translate-x-5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">→</div>
              </div>
            </div>
            <div className="group border-4 border-white p-12.5 relative overflow-hidden transition-all duration-300 hover:border-red-500">
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-red-500 transform translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-0"></div>
              <div className="relative z-1">
                <div className="service-number text-5xl leading-none text-[#333] mb-7.5 transition-colors duration-300 group-hover:text-white/30">06</div>
                <h3 className="text-[1.8rem] mb-5">BLOCKCHAIN CONSULTING</h3>
                <p className="text-base leading-relaxed text-white/70 transition-colors duration-300 group-hover:text-white">
                  Membangun ekosistem, bukan hanya pengikut. Strategi blockchain yang mengubah platform menjadi pusat keuntungan.
                </p>
                <div className="mt-7.5 text-3xl opacity-0 transform -translate-x-5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">→</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-[150px] bg-[#1a1a1a]" id="portfolio">
        <div className="container mx-auto px-5">
          <div className="mb-15">
            <span className="text-xs uppercase tracking-[0.2em] text-red-500 mb-5 font-bold block">Karya Terpilih</span>
            <h2 className="text-[clamp(3rem,6vw,5rem)] leading-[0.95] font-['Archivo_Black'] uppercase tracking-tight">PORTFOLIO</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7.5 mt-15">
            <div className="lg:col-span-7 lg:row-span-2 relative overflow-hidden border-4 border-white group">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800" alt="Blockchain DeFi Project" className="w-full h-full object-cover filter grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110" />
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-t from-black to-transparent p-10 flex flex-col justify-end opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="bg-red-500 text-white py-1.5 px-4 text-xs uppercase tracking-widest font-bold inline-block mb-4 w-fit">DeFi Platform</span>
                <h3 className="text-2xl mb-2.5">NEXUS DEFI</h3>
                <p className="text-sm text-white/70">Platform DeFi lengkap untuk startup fintech yang mengganggu ruang crypto.</p>
              </div>
              <a href="#" className="absolute top-5 right-5 w-15 h-15 bg-red-500 flex items-center justify-center text-2xl transform translate-x-[100px] -translate-y-[100px] transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0">→</a>
            </div>
            <div className="lg:col-span-5 relative overflow-hidden border-4 border-white group">
              <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800" alt="NFT Marketplace" className="w-full h-full object-cover filter grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110" />
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-t from-black to-transparent p-10 flex flex-col justify-end opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="bg-red-500 text-white py-1.5 px-4 text-xs uppercase tracking-widest font-bold inline-block mb-4 w-fit">NFT Marketplace</span>
                <h3 className="text-2xl mb-2.5">VERTEX NFT</h3>
                <p className="text-sm text-white/70">Marketplace NFT dengan peningkatan konversi 340%.</p>
              </div>
              <a href="#" className="absolute top-5 right-5 w-15 h-15 bg-red-500 flex items-center justify-center text-2xl transform translate-x-[100px] -translate-y-[100px] transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0">→</a>
            </div>
            <div className="lg:col-span-5 relative overflow-hidden border-4 border-white group">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800" alt="Blockchain Dashboard" className="w-full h-full object-cover filter grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110" />
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-t from-black to-transparent p-10 flex flex-col justify-end opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="bg-red-500 text-white py-1.5 px-4 text-xs uppercase tracking-widest font-bold inline-block mb-4 w-fit">Blockchain Analytics</span>
                <h3 className="text-2xl mb-2.5">PULSE CHAIN</h3>
                <p className="text-sm text-white/70">Kampanye viral mencapai 2M+ impresi organik.</p>
              </div>
              <a href="#" className="absolute top-5 right-5 w-15 h-15 bg-red-500 flex items-center justify-center text-2xl transform translate-x-[100px] -translate-y-[100px] transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0">→</a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-[150px] relative overflow-hidden" id="testimonials">
        <div className="container mx-auto px-5">
          <div className="mb-20">
            <span className="text-xs uppercase tracking-[0.2em] text-red-500 mb-5 font-bold block">Kata Klien</span>
            <h2 className="text-[clamp(3rem,6vw,5rem)] leading-[0.95] font-['Archivo_Black'] uppercase tracking-tight">TESTIMONI</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 relative z-1">
            <div className="py-15 px-15 border-4 border-white relative">
              <div className="absolute top-[-30px] left-7.5 font-['Archivo_Black'] text-[10rem] text-red-500 leading-none opacity-50">"</div>
              <p className="text-[1.4rem] leading-relaxed mb-10 relative z-1">
                JALA KARYA tidak hanya merancang sistem blockchain kami - mereka memberi kami identitas baru yang benar-benar berarti. Engagement kami tiga kali lipat dalam beberapa bulan. Orang-orang ini benar-benar mengerti teknologi.
              </p>
              <div className="flex items-center gap-5">
                <div className="w-17.5 h-17.5 bg-red-500 flex items-center justify-center font-['Archivo_Black'] text-2xl">AR</div>
                <div>
                  <h4 className="text-xl mb-1.5">ANDHIKA RAHMAN</h4>
                  <span className="text-sm text-white/60">CEO, TechVenture Indonesia</span>
                </div>
              </div>
            </div>
            <div className="py-15 px-15 border-4 border-white relative">
              <div className="absolute top-[-30px] left-7.5 font-['Archivo_Black'] text-[10rem] text-red-500 leading-none opacity-50">"</div>
              <p className="text-[1.4rem] leading-relaxed mb-10 relative z-1">
                Berani, tanpa rasa takut, dan obsesif detail-orientated. Mereka mendorong kami keluar dari zona nyaman dan hasilnya berbicara sendiri. Pertumbuhan pendapatan 200%.
              </p>
              <div className="flex items-center gap-5">
                <div className="w-17.5 h-17.5 bg-red-500 flex items-center justify-center font-['Archivo_Black'] text-2xl">SW</div>
                <div>
                  <h4 className="text-xl mb-1.5">SARAH WIJAYA</h4>
                  <span className="text-sm text-white/60">Founder, Elevated Brands</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-1/2 left-[-50px] font-['Archivo_Black'] text-[25rem] text-[#1a1a1a] opacity-30 transform -translate-y-1/2 pointer-events-none select-none">"</div>
      </section>

      {/* Clients Marquee */}
      <section className="py-20 bg-red-500 overflow-hidden">
        <p className="text-center text-xs uppercase tracking-[0.3em] mb-10 text-black font-bold">Dipercaya oleh Pemimpin Industri</p>
        <div className="relative overflow-hidden">
          <div className="absolute top-0 bottom-0 w-25 z-2 bg-gradient-to-r from-red-500 to-transparent"></div>
          <div className="absolute top-0 bottom-0 w-25 z-2 right-0 bg-gradient-to-l from-red-500 to-transparent"></div>
          <div className="flex animate-marquee">
            <div className="flex flex-shrink-0">
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">TECHVENTURE</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">ELEVATED</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">NEXUS</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">VERTEX</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">PULSE</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">ORBIT</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">QUANTUM</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">APEX</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
            </div>
            <div className="flex flex-shrink-0">
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">TECHVENTURE</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">ELEVATED</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">NEXUS</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">VERTEX</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">PULSE</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">ORBIT</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">QUANTUM</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">APEX</span>
              <span className="px-15 font-['Archivo_Black'] text-2xl text-black whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity duration-300">{"//"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-[150px] bg-white text-black" id="contact">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-25">
            <div className="pr-15">
              <h2 className="text-[clamp(3rem,5vw,4rem)] leading-[0.95] mb-10 font-['Archivo_Black'] uppercase tracking-tight">
                MARI<br />
                MEMBANGUN<br />
                <span className="text-red-500">REVOLUSI</span>
              </h2>
              <p className="text-xl mb-12.5 leading-relaxed">
                Siap memecah mold? Kami mencari bisnis dengan nyali dan ambisi. Jika itu Anda, mari berbicara tentang solusi blockchain untuk masa depan Anda.
              </p>
              <div className="grid gap-7.5">
                <div className="flex gap-5 items-start">
                  <div className="w-12.5 h-12.5 bg-black text-white flex items-center justify-center text-xl flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest mb-2 text-red-500 font-bold">Telepon</h4>
                    <p className="text-base leading-relaxed">
                      <a href="tel:085285703582" className="text-black hover:text-red-500 transition-colors duration-200">0852-8570-3582</a>
                    </p>
                  </div>
                </div>
                <div className="flex gap-5 items-start">
                  <div className="w-12.5 h-12.5 bg-black text-white flex items-center justify-center text-xl flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest mb-2 text-red-500 font-bold">Kunjungi Kami</h4>
                    <p className="text-base leading-relaxed">
                      Jalan Raya Bhayangkara, No 38<br />
                      Desa/Kelurahan Palabuhanratu<br />
                      Kec. Palabuhanratu, Kab. Sukabumi<br />
                      Provinsi Jawa Barat
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-black p-15">
              <form onSubmit={handleSubmit}>
                <div className="mb-7.5">
                  <label className="block text-xs uppercase tracking-widest mb-2.5 text-white font-bold">Nama Anda</label>
                  <input type="text" className="w-full p-5 bg-transparent border-3 border-[#333] text-white text-base font-sans transition-colors duration-200 focus:outline-none focus:border-red-500 placeholder-white/40" placeholder="John Doe" required />
                </div>
                <div className="mb-7.5">
                  <label className="block text-xs uppercase tracking-widest mb-2.5 text-white font-bold">Email</label>
                  <input type="email" className="w-full p-5 bg-transparent border-3 border-[#333] text-white text-base font-sans transition-colors duration-200 focus:outline-none focus:border-red-500 placeholder-white/40" placeholder="john@perusahaan.com" required />
                </div>
                <div className="mb-7.5">
                  <label className="block text-xs uppercase tracking-widest mb-2.5 text-white font-bold">Jenis Proyek</label>
                  <input type="text" className="w-full p-5 bg-transparent border-3 border-[#333] text-white text-base font-sans transition-colors duration-200 focus:outline-none focus:border-red-500 placeholder-white/40" placeholder="Blockchain / DeFi / NFT" />
                </div>
                <div className="mb-7.5">
                  <label className="block text-xs uppercase tracking-widest mb-2.5 text-white font-bold">Ceritakan Lebih Lanjut</label>
                  <textarea className="w-full p-5 bg-transparent border-3 border-[#333] text-white text-base font-sans transition-colors duration-200 focus:outline-none focus:border-red-500 placeholder-white/40 min-h-[150px] resize-y" placeholder="Jelaskan proyek dan tujuan Anda..."></textarea>
                </div>
                <button type="submit" className="w-full py-6 bg-red-500 border-none text-white font-['Archivo_Black'] text-xl uppercase tracking-widest cursor-pointer transition-all duration-200 hover:bg-white hover:text-black">
                  KIRIM PESAN →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-20 pb-10 border-t-6 border-white">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-15 mb-20">
            <div className="lg:col-span-2 max-w-[350px]">
              <div className="font-['Archivo_Black'] text-2xl uppercase mb-5">
                JALA KARYA<span className="text-red-500">.</span>
              </div>
              <p className="text-base leading-relaxed text-white/60 mb-7.5">
                CV AKTIVITAS JALA KARYA. Ide-ide blockchain. Eksekusi brutal. Kami tidak melakukan hal yang membosankan.
              </p>
              <p className="text-sm leading-relaxed text-white/60 mb-7.5">
                Aktivitas Pengembangan Teknologi Blockchain
              </p>
              <div className="flex gap-3.5">
                <a href="#" className="w-12.5 h-12.5 border-3 border-white flex items-center justify-center text-xl transition-all duration-200 hover:bg-red-500 hover:border-red-500" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12.5 h-12.5 border-3 border-white flex items-center justify-center text-xl transition-all duration-200 hover:bg-red-500 hover:border-red-500" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="w-12.5 h-12.5 border-3 border-white flex items-center justify-center text-xl transition-all duration-200 hover:bg-red-500 hover:border-red-500" aria-label="Twitter">
                  <Twitter size={20} />
                </a>
                <a href="#" className="w-12.5 h-12.5 border-3 border-white flex items-center justify-center text-xl transition-all duration-200 hover:bg-red-500 hover:border-red-500" aria-label="Dribbble">
                  <Dribbble size={20} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-base uppercase tracking-widest mb-6 text-red-500 font-bold">Navigasi</h4>
              <ul className="list-none grid gap-3.5">
                <li><a href="#about" className="text-white/60 transition-all duration-200 hover:text-white hover:translate-x-2.5 inline-block" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>Tentang</a></li>
                <li><a href="#services" className="text-white/60 transition-all duration-200 hover:text-white hover:translate-x-2.5 inline-block" onClick={(e) => { e.preventDefault(); scrollToSection('services') }}>Layanan</a></li>
                <li><a href="#portfolio" className="text-white/60 transition-all duration-200 hover:text-white hover:translate-x-2.5 inline-block" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio') }}>Portfolio</a></li>
                <li><a href="#contact" className="text-white/60 transition-all duration-200 hover:text-white hover:translate-x-2.5 inline-block" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Kontak</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-base uppercase tracking-widest mb-6 text-red-500 font-bold">Layanan</h4>
              <ul className="list-none grid gap-3.5">
                <li><a href="#" className="text-white/60 transition-all duration-200 hover:text-white hover:translate-x-2.5 inline-block">Blockchain</a></li>
                <li><a href="#" className="text-white/60 transition-all duration-200 hover:text-white hover:translate-x-2.5 inline-block">DeFi</a></li>
                <li><a href="#" className="text-white/60 transition-all duration-200 hover:text-white hover:translate-x-2.5 inline-block">NFT</a></li>
                <li><a href="#" className="text-white/60 transition-all duration-200 hover:text-white hover:translate-x-2.5 inline-block">Web3</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row justify-between items-center pt-10 border-t-2 border-[#333] gap-5">
            <p className="text-sm text-white/60 text-center lg:text-left">
              &copy; 2024 CV AKTIVITAS JALA KARYA. Semua hak dilindungi.
            </p>
            <div className="flex gap-7.5 text-sm">
              <a href="#" className="text-white/60 transition-colors duration-200 hover:text-red-500">Kebijakan Privasi</a>
              <a href="#" className="text-white/60 transition-colors duration-200 hover:text-red-500">Syarat & Ketentuan</a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-7.5 right-7.5 z-[999]">
        <div className="absolute top-0 left-0 right-0 bottom-0 border-4 border-green-500 animate-pulse"></div>
        <a href="https://wa.me/6285285703582?text=Halo%20JALA%20KARYA%2C%20saya%20ingin%20mendiskusikan%20proyek%20blockchain" className="w-[70px] h-[70px] bg-green-500 border-4 border-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-white block" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-[35px] h-[35px]">
            <path fill="white" className="hover:fill-green-500 transition-colors duration-300" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  )
}