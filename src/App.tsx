/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  MessageCircle, 
  ChevronRight, 
  Menu, 
  X, 
  Stethoscope, 
  ShieldCheck, 
  Activity, 
  HeartPulse,
  Send,
  Sparkles,
  Bot
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

// --- Types & Constants ---

const CLINIC_NAME = "Clinique Dentaire AL AMINE";
const PHONE = "+221 77 840 44 27";
const ADDRESS = "Sacré-Cœur 2, Villa N°8605 B, Dakar, Sénégal";
const RATING = 4.8;
const REVIEWS_COUNT = 38;

const SERVICES = [
  {
    id: 'detartrage',
    title: 'Détartrage',
    description: 'Nettoyage en profondeur pour un sourire éclatant et des gencives saines.',
    icon: <Activity className="w-8 h-8 text-brand-blue" />,
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: 'caries',
    title: 'Soins des caries',
    description: 'Traitements indolores pour restaurer vos dents et prévenir les complications.',
    icon: <ShieldCheck className="w-8 h-8 text-brand-blue" />,
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: 'urgences',
    title: 'Urgences dentaires',
    description: 'Prise en charge rapide pour soulager vos douleurs immédiatement.',
    icon: <HeartPulse className="w-8 h-8 text-brand-blue" />,
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: 'protheses',
    title: 'Prothèses dentaires',
    description: 'Solutions esthétiques et durables pour retrouver une dentition complète.',
    icon: <Stethoscope className="w-8 h-8 text-brand-blue" />,
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600&h=400"
  },
];

const TESTIMONIALS = [
  {
    name: "Moussa Diop",
    text: "Personnel très professionnel et à l'écoute. Je recommande vivement la clinique pour la qualité des soins.",
    rating: 5,
    image: "https://picsum.photos/seed/moussa/100/100"
  },
  {
    name: "Fatou Sow",
    text: "Accueil chaleureux et propreté irréprochable. Le Dr Diaw Ndiaye est d'une grande douceur.",
    rating: 5,
    image: "https://picsum.photos/seed/fatou/100/100"
  },
  {
    name: "Abdoulaye Kane",
    text: "Prise en charge rapide pour une urgence. Très satisfait du résultat et du suivi post-opératoire.",
    rating: 4,
    image: "https://picsum.photos/seed/abdou/100/100"
  }
];

const GALLERY = [
  {
    url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE-dectCITGxXE6Xp4uFRcYpE3RsvZxWL4boDJVczMBWYmGv_2IoF1C2cMuJW3ME05DW_b38ZbFp0G3V2PolZGTslHKRavm6iv_CPOigggZ0F0cX8WkgwRVqeCi5DJ2kU7Y8X33FA=s1600",
    title: "Équipement de pointe"
  },
  {
    url: "https://lh3.googleusercontent.com/p/AF1QipN9TKdNbtf_WQVk95bTFTasaS9esAOnL81DNB03=s1600",
    title: "Accueil chaleureux"
  },
  {
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    title: "Salles de soins modernes"
  },
  {
    url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    title: "Hygiène irréprochable"
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center text-white font-bold text-xl">A</div>
          <span className={`font-serif text-xl font-bold ${isScrolled ? 'text-brand-blue' : 'text-brand-blue'}`}>AL AMINE</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Accueil', 'Services', 'À propos', 'Galerie', 'Témoignages', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              className="text-sm font-medium text-gray-700 hover:text-brand-blue transition-colors"
            >
              {item}
            </a>
          ))}
          <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="btn-primary py-2 px-6 text-sm">
            Appeler
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-blue" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            {['Accueil', 'Services', 'À propos', 'Galerie', 'Témoignages', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-lg font-medium text-gray-800"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="btn-primary text-center">
              Appeler maintenant
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const AISAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Bonjour ! Je suis l'assistant intelligent de la Clinique AL AMINE. Comment puis-je vous aider aujourd'hui ?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: "user", parts: [{ text: `Tu es l'assistant de la Clinique Dentaire AL AMINE à Dakar. 
          Informations: 
          - Lieu: Sacré-Cœur 2, Villa N°8605 B, Dakar.
          - Tél: +221 77 840 44 27.
          - Médecins: Dr Amadou Diaw Ndiaye, Dr Amy Niang.
          - Services: Détartrage, Caries, Urgences, Prothèses.
          Réponds de manière professionnelle, chaleureuse et concise en français.
          
          Question du patient: ${userMsg}` }] }
        ],
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "Désolé, je rencontre une petite difficulté. Pouvez-vous reformuler ?" }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "Désolé, je ne peux pas répondre pour le moment. Veuillez nous appeler directement." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-16 right-0 w-[350px] h-[450px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100"
          >
            <div className="bg-brand-blue p-4 text-white flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={18} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Sourire AI</h4>
                <p className="text-[10px] opacity-80">En ligne pour vous aider</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="ml-auto opacity-70 hover:opacity-100">
                <X size={18} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-brand-blue text-white rounded-tr-none' 
                      : 'bg-white text-gray-800 shadow-sm rounded-tl-none border border-gray-100'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Posez votre question..."
                className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="w-10 h-10 bg-brand-blue text-white rounded-full flex items-center justify-center hover:bg-brand-blue/90 transition-colors disabled:opacity-50"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-brand-blue text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform relative group"
      >
        <Sparkles className="group-hover:animate-pulse" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full"></span>
      </button>
    </div>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="min-h-screen selection:bg-brand-blue/10 selection:text-brand-blue">
      <Navbar />
      
      {/* Hero Section */}
      <section id="accueil" className="relative h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/p/AF1QipN9TKdNbtf_WQVk95bTFTasaS9esAOnL81DNB03=s1600" 
            alt="Clinique AL AMINE" 
            className="w-full h-full object-cover brightness-75"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-light/90 via-brand-light/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full mb-6 border border-brand-blue/10">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < 4 ? "currentColor" : "none"} />)}
              </div>
              <span className="text-xs font-bold text-brand-blue">{RATING}/5 ({REVIEWS_COUNT} avis)</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] mb-6 text-brand-blue">
              Votre sourire entre de <span className="italic font-light">bonnes mains</span>
            </h1>
            
            <p className="text-xl text-gray-700 mb-10 max-w-lg leading-relaxed">
              Clinique dentaire moderne à Dakar – soins professionnels, rapides et personnalisés pour toute la famille.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary flex items-center gap-2">
                Prendre rendez-vous <ChevronRight size={18} />
              </a>
              <a 
                href={`https://wa.me/${PHONE.replace(/\+/g, '').replace(/\s/g, '')}`} 
                target="_blank" 
                rel="noreferrer"
                className="btn-secondary flex items-center gap-2"
              >
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          style={{ opacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brand-blue/40"
        >
          <span className="text-[10px] uppercase tracking-widest font-bold">Découvrir</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-blue/40 to-transparent"></div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-brand-blue">Nos Services Experts</h2>
            <p className="text-gray-600 text-lg">
              Nous utilisons les dernières technologies pour vous garantir des soins dentaires de haute qualité dans un environnement confortable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-premium group overflow-hidden !p-0"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 p-3 bg-white/90 backdrop-blur rounded-xl text-brand-blue shadow-sm">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-brand-blue">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="à-propos" className="py-24 bg-brand-light overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAE-dectCITGxXE6Xp4uFRcYpE3RsvZxWL4boDJVczMBWYmGv_2IoF1C2cMuJW3ME05DW_b38ZbFp0G3V2PolZGTslHKRavm6iv_CPOigggZ0F0cX8WkgwRVqeCi5DJ2kU7Y8X33FA=s1600" 
                  alt="Notre Clinique AL AMINE" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-blue rounded-3xl -z-0 hidden md:block"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/30 rounded-full blur-3xl -z-10"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-blue font-bold tracking-widest uppercase text-xs mb-4 block">À propos de nous</span>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 text-brand-blue leading-tight">
                Une équipe dévouée à votre <span className="italic font-light">bien-être</span>
              </h2>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                Située au cœur de Dakar, la Clinique Dentaire AL AMINE est un espace moderne conçu pour offrir une expérience patient exceptionnelle. Notre mission est de transformer la perception des soins dentaires grâce à une approche humaine et technologique.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                    <Star className="text-yellow-500" fill="currentColor" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue">Dr Amadou Diaw Ndiaye</h4>
                    <p className="text-sm text-gray-600">Spécialiste en chirurgie dentaire et esthétique.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                    <Star className="text-yellow-500" fill="currentColor" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue">Dr Amy Niang</h4>
                    <p className="text-sm text-gray-600">Experte en orthodontie et soins pédiatriques.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 py-8 border-t border-gray-200">
                <div>
                  <div className="text-4xl font-bold text-brand-blue mb-1">10+</div>
                  <div className="text-xs uppercase tracking-wider text-gray-500 font-bold">Années d'expérience</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-brand-blue mb-1">5k+</div>
                  <div className="text-xs uppercase tracking-wider text-gray-500 font-bold">Patients satisfaits</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galerie" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-brand-blue">Notre Clinique en Images</h2>
            <p className="text-gray-600 text-lg">
              Découvrez notre environnement moderne et nos installations de pointe conçues pour votre confort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {GALLERY.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group h-80 rounded-3xl overflow-hidden shadow-lg"
              >
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white font-bold text-lg">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="témoignages" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-brand-blue">Ce que disent nos patients</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-brand-light border border-gray-100 relative"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center text-white shadow-lg">
                  <MessageCircle size={20} />
                </div>
                <div className="flex justify-center gap-1 mb-6 mt-4">
                  {[...Array(5)].map((_, starI) => (
                    <Star key={starI} size={16} fill={starI < t.rating ? "#eab308" : "none"} className={starI < t.rating ? "text-yellow-500" : "text-gray-300"} />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center justify-center gap-3">
                  <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <span className="font-bold text-brand-blue">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-blue rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Prenez rendez-vous dès aujourd’hui</h2>
              <p className="text-white/70 text-xl mb-12">
                N'attendez plus pour prendre soin de votre santé bucco-dentaire. Notre équipe est prête à vous accueillir.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <a 
                  href={`https://wa.me/${PHONE.replace(/\+/g, '').replace(/\s/g, '')}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-10 py-5 bg-white text-brand-blue rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center gap-3"
                >
                  <MessageCircle /> Contacter sur WhatsApp
                </a>
                <a href="tel:+221778404427" className="px-10 py-5 border border-white/30 rounded-full font-bold text-lg hover:bg-white/10 transition-colors flex items-center gap-3">
                  <Phone /> +221 77 840 44 27
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-brand-blue">Contactez-nous</h2>
              <p className="text-gray-600 text-lg mb-12">
                Une question ? Un besoin particulier ? Remplissez le formulaire ou utilisez nos coordonnées directes.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center text-brand-blue">
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue">Adresse</h4>
                    <p className="text-gray-600">{ADDRESS}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center text-brand-blue">
                    <Phone />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue">Téléphone</h4>
                    <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="text-gray-600 hover:text-brand-blue transition-colors">{PHONE}</a>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center text-brand-blue">
                    <Clock />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue">Horaires</h4>
                    <p className="text-gray-600">Lun - Sam: 09:00 - 19:00</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl overflow-hidden h-64 shadow-lg border border-gray-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3859.123456789!2d-17.4682!3d14.7166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec1733db450472d%3A0x753a3685f65e0495!2sClinique%20Dentaire%20AL%20AMINE%20-%20Sacr%C3%A9%20C%C5%93ur%202!5e0!3m2!1sfr!2ssn!4v1712950000000!5m2!1sfr!2ssn" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div className="bg-brand-light p-10 rounded-[2.5rem] border border-gray-100">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-blue ml-1">Nom complet</label>
                    <input type="text" placeholder="Ex: Jean Diop" className="w-full bg-white rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 border border-gray-100" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-blue ml-1">Téléphone</label>
                    <input type="tel" placeholder="+221 ..." className="w-full bg-white rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 border border-gray-100" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-blue ml-1">Service souhaité</label>
                  <select className="w-full bg-white rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 border border-gray-100 appearance-none">
                    <option>Détartrage</option>
                    <option>Soins des caries</option>
                    <option>Urgences</option>
                    <option>Prothèses</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-blue ml-1">Message</label>
                  <textarea rows={4} placeholder="Comment pouvons-nous vous aider ?" className="w-full bg-white rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 border border-gray-100 resize-none"></textarea>
                </div>
                <button type="submit" className="w-full btn-primary py-5 text-lg">
                  Envoyer la demande
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand-blue font-bold text-xl">A</div>
                <span className="font-serif text-2xl font-bold">AL AMINE</span>
              </div>
              <p className="text-white/60 max-w-sm leading-relaxed mb-8">
                Votre partenaire de confiance pour une santé bucco-dentaire optimale à Dakar. Excellence, modernité et douceur.
              </p>
              <div className="flex gap-4">
                {['facebook', 'instagram', 'linkedin'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <span className="sr-only">{social}</span>
                    <div className="w-5 h-5 bg-white/40 rounded-sm"></div>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-lg">Navigation</h4>
              <ul className="space-y-4 text-white/60">
                <li><a href="#accueil" className="hover:text-white transition-colors">Accueil</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#à-propos" className="hover:text-white transition-colors">À propos</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-lg">Légal</h4>
              <ul className="space-y-4 text-white/60">
                <li><a href="#" className="hover:text-white transition-colors">Mentions légales</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Confidentialité</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
            <p>© 2024 {CLINIC_NAME}. Tous droits réservés.</p>
            <p>Conçu avec passion à Dakar.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={`https://wa.me/${PHONE.replace(/\+/g, '').replace(/\s/g, '')}`} 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-50"
      >
        <MessageCircle size={28} />
      </a>

      {/* AI Assistant */}
      <AISAssistant />
    </div>
  );
}

