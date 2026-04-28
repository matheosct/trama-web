import React, { useState, useRef } from 'react';
import { 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Figma, 
  ChevronRight, 
  ChevronLeft, 
  X,
  Layers,
  Palette,
  PenTool,
  Monitor,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  longDescription: string;
  externalLink?: string;
}

interface TimelineItem {
  id: number;
  period: string;
  title: string;
  institution: string;
  description: string;
}

// Data
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Brand Identity Design",
    category: "Graphic Design",
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bde7?auto=format&fit=crop&q=80&w=600",
    description: "Desenvolvimento de identidade visual minimalista para uma startup de tecnologia.",
    longDescription: "Este projeto envolveu a criação de um logotipo, paleta de cores e tipografia para uma empresa que busca simplicidade e inovação. O foco foi em formas geométricas puras e uma comunicação direta.",
    externalLink: "https://www.behance.net"
  },
  {
    id: 2,
    title: "App Interface Mobile",
    category: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=600",
    description: "Design de interface para aplicativo de gestão financeira pessoal.",
    longDescription: "O desafio era tornar dados financeiros complexos em algo fácil de digerir. Utilizei uma abordagem de hierarquia visual clara e interações suaves para melhorar a experiência do usuário.",
    externalLink: "https://www.behance.net"
  },
  {
    id: 3,
    title: "Editorial Design Magazine",
    category: "Layout",
    image: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?auto=format&fit=crop&q=80&w=600",
    description: "Projeto de diagramação para revista de arte e cultura contemporânea.",
    longDescription: "Exploração de espaços em branco e tipografia expressiva. O objetivo era criar um ritmo de leitura que fosse ao mesmo tempo dinâmico e confortável.",
    externalLink: "https://www.behance.net"
  },
  {
    id: 4,
    title: "Web Dashboard",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1551288049-bbda6465f74a?auto=format&fit=crop&q=80&w=600",
    description: "Sistema de monitoramento em tempo real para logística.",
    longDescription: "Dashboards precisam ser eficientes. Foquei em cores contrastantes para status críticos e uma estrutura modular que se adapta a diferentes tamanhos de tela.",
    externalLink: "https://www.behance.net"
  }
];

const EDUCATION: TimelineItem[] = [
  {
    id: 1,
    period: "2025 - Hoje",
    title: "Pós-Graduação em Análise de Dados e Inteligência Artificial",
    institution: "Faculdade IBMR",
    description: ""
  },
  {
    id: 2,
    period: "2014 - 2019",
    title: "Bacharel em Comunicação Visual Design",
    institution: "UFRJ - Universidade Federal do Rio de Janeiro",
    description: "Monitoria Voluntária em Análise da Imagem A (2019.1 e 2019.2)"
  },
  {
    id: 3,
    period: "2017 - 2019",
    title: "Tecnólogo em Design Gráfico",
    institution: "Faculdade de Tecnologia Senac Rio",
    description: "Monitoria Voluntária em Imagem Digital & Monitoria Voluntária em Construção de Páginas Web"
  }
];

const EXPERIENCE: TimelineItem[] = [
  {
    id: 1,
    period: "10/2025 - Presente",
    title: "Infografista",
    institution: "Draw the Law",
    description: "Elaboração e desenvolvimento de infográficos estáticos voltados para impressão na ferramenta Figma. Criação de infográficos e documentos interativos com foco em apresentações."
  },
  {
    id: 2,
    period: "06/2021 - Presente",
    title: "Designer Gráfico",
    institution: "Fiotec - Fundação de Apoio à Fiocruz",
    description: "Projeto de interfaces UX/UI para aplicativos web e mobile com foco em saúde pública. Criação de conteúdo visual institucional, incluindo infográficos e apresentações impactantes. Produção conteúdo para campanhas de mídia social com objetivos educacionais e informativos. Colaboração com equipes multidisciplinares, incluindo pesquisadores, desenvolvedores e gestores."
  },
  {
    id: 3,
    period: "02/2022 - 03/2023",
    title: "Social Media e Designer Gráfico",
    institution: "Monica Pondé",
    description: "Criação de conteúdo visual para mídias sociais e loja online relacionadas à moda. Edição de fotografias de produtos e modelos para e-commerce e campanhas. Criação de peças animadas com motion design para Instagram Stories e Reels. Gerenciamento de atualizações e manutenção da plataforma de e-commerce com foco em UX e branding."
  },
  {
    id: 4,
    period: "02/2021 - 06/2021",
    title: "Social Media e Designer Gráfico",
    institution: "SEINFRA - Secretaria de Infraestrutura do Rio de Janeiro",
    description: "Criação de recursos visuais institucionais para campanhas impressas e digitais. Reformulação da presença do departamento nas mídias sociais com identidade visual atualizada. Desenvolvimento e manutenção do site oficial do departamento para aprimorar a usabilidade. Suporte à comunicação interna e materiais visuais relacionados a eventos."
  },
  {
    id: 5,
    period: "05/2019 - 01/2021",
    title: "Designer de Produto",
    institution: "isFactory",
    description: "Desenvolvimento de UX/UI para dashboards, sites e landing pages para diversos clientes. Realização pesquisas com usuários e entrevistas com stakeholders para coletar requisitos. Criação de wireframes, protótipos interativos e sistemas de design escaláveis. Trabalho em estreita colaboração com as equipes de desenvolvimento para garantir a implementação precisa do design."
  }
];

const EXPERTISE = [
  { name: "Photoshop", icon: <Palette className="w-4 h-4" />, level: "Expert" },
  { name: "Illustrator", icon: <PenTool className="w-4 h-4" />, level: "Expert" },
  { name: "InDesign", icon: <Layers className="w-4 h-4" />, level: "Avançado" },
  { name: "Figma", icon: <Figma className="w-4 h-4" />, level: "Expert" }
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 320;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const theme = isDarkMode 
    ? { bg: "bg-zinc-950", text: "text-zinc-100", border: "border-zinc-900", sub: "text-zinc-500", headerBg: "bg-zinc-950" } 
    : { bg: "bg-white", text: "text-zinc-900", border: "border-zinc-200", sub: "text-zinc-400", headerBg: "bg-zinc-50/50" };

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} font-sans antialiased transition-colors duration-500 selection:bg-zinc-500 selection:text-white`}>
      {/* Dark Mode Toggle */}
      <button 
        onClick={() => setIsDarkMode(!isDarkMode)}
        className={`fixed top-8 right-8 z-50 p-4 rounded-full border transition-all duration-300 shadow-2xl ${
          isDarkMode ? 'bg-zinc-900 border-zinc-800 text-yellow-500 hover:bg-zinc-800' : 'bg-white border-zinc-200 text-zinc-900 hover:bg-zinc-50'
        }`}
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      {/* Main Layout Container */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        
        {/* Left Column */}
        <header className={`lg:w-1/4 lg:h-screen lg:sticky lg:top-0 border-b lg:border-b-0 lg:border-r p-8 lg:p-20 flex flex-col justify-between transition-colors duration-500 ${theme.border} ${theme.headerBg}`}>
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className={`text-6xl md:text-7xl font-sans tracking-tight mb-8 leading-[0.9] ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
                Portfolio<br />
                <span className="font-bold tracking-tighter">Design.</span>
              </h1>
              <div className={`w-12 h-1 mb-8 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
              <p className={`text-2xl font-sans max-w-sm leading-snug font-light ${theme.sub}`}>
                Transformando ideias complexas em experiências visuais <span className={`${isDarkMode ? 'text-white' : 'text-black'} font-medium`}>simples e impactantes</span>.
              </p>
            </motion.div>

            <nav className="flex flex-col space-y-4 font-sans pt-4">
              <SocialLink isDark={isDarkMode} href="https://www.linkedin.com/in/matheusct/" icon={<Linkedin size={18} strokeWidth={1.5} />} label="LinkedIn" />
              <SocialLink isDark={isDarkMode} href="https://www.behance.net/matheosct" icon={<Monitor size={18} strokeWidth={1.5} />} label="Behance" />
              <SocialLink isDark={isDarkMode} href="mailto:contato@exemplo.com" icon={<Mail size={18} strokeWidth={1.5} />} label="E-mail" />
            </nav>
          </div>

          <div className="hidden lg:block pt-12">
            <div className="flex flex-col space-y-1">
              <p className={`text-sm font-sans font-light ${isDarkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>Disponível para projetos · 2024</p>
            </div>
          </div>
        </header>

        {/* Right Column */}
        <main className={`lg:w-2/3 p-8 lg:p-24 space-y-32 lg:space-y-48 transition-colors duration-500`}>
          
          {/* About Me Section */}
          <section id="about" className="space-y-10">
            <SectionTitle isDark={isDarkMode} number="01" title="Sobre Mim" />
            <div className="grid grid-cols-1 gap-12 max-w-4xl">
              <p className={`text-3xl md:text-4xl leading-[1.2] font-light ${isDarkMode ? 'text-zinc-100' : 'text-zinc-800'}`}>
                Olá, sou um designer apaixonado por resolver problemas através do <span className={`${isDarkMode ? 'text-white' : 'text-black'} font-bold`}>processo criativo</span>. 
              </p>
              <div className={`grid grid-cols-1 pt-6 font-sans border-t mt-4 leading-relaxed text-lg ${isDarkMode ? 'border-zinc-900 text-zinc-400' : 'border-zinc-100 text-zinc-500'}`}>
                <p>
                  Acredito que o design não é apenas como as coisas parecem, mas como elas funcionam. Busco sempre o equilíbrio entre estética e funcionalidade, removendo o desnecessário para destacar o essencial.
                </p>
                <p>
                  Com mais de 5 anos de experiência, já trabalhei desde branding e editorial até interfaces digitais complexas. Meu processo é baseado em pesquisa, prototipagem e refinamento constante.
                </p>
              </div>
            </div>
          </section>

          {/* Expertise Section */}
          <section id="expertise" className="space-y-12">
            <div className="my-12">
              <SectionTitle isDark={isDarkMode} number="02" title="Expertises" />
            </div>
            <div className="flex flex-wrap gap-4 max-w-3xl">
              {EXPERTISE.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex items-center space-x-3 px-6 py-3 rounded-full border transition-all duration-300 font-sans group ${
                    isDarkMode 
                      ? 'border-zinc-800 bg-zinc-900/50 hover:bg-white hover:border-white' 
                      : 'border-zinc-200 bg-white hover:bg-black hover:border-black'
                  }`}
                >
                  <span className={`transition-colors duration-300 ${isDarkMode ? 'text-zinc-300 group-hover:text-black' : 'text-zinc-400 group-hover:text-white'}`}>
                    {skill.icon}
                  </span>
                  <div className="flex flex-col leading-none">
                    <span className={`text-sm font-bold transition-colors duration-300 ${isDarkMode ? 'text-white group-hover:text-black' : 'text-black group-hover:text-white'}`}>
                      {skill.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Projects Carousel Section */}
          <section id="projects" className="space-y-12 overflow-hidden">
            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
              <SectionTitle isDark={isDarkMode} number="03" title="Trabalhos" />
              <div className="flex items-center space-x-6 pb-2">
                <p className={`text-xs font-mono ${isDarkMode ? 'text-zinc-700' : 'text-zinc-400'}`}>Deslize para ver →</p>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => scrollCarousel('left')}
                    className={`p-4 border rounded-full transition-all duration-300 ${isDarkMode ? 'border-zinc-800 text-white hover:bg-white hover:text-black' : 'border-zinc-200 text-black hover:bg-black hover:text-white'}`}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button 
                    onClick={() => scrollCarousel('right')}
                    className={`p-4 border rounded-full transition-all duration-300 ${isDarkMode ? 'border-zinc-800 text-white hover:bg-white hover:text-black' : 'border-zinc-200 text-black hover:bg-black hover:text-white'}`}
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>

            <div 
              ref={carouselRef}
              className="flex space-x-8 overflow-x-auto scrollbar-hide pb-12 snap-x snap-mandatory"
              style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
            >
              {PROJECTS.map((project) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  isDark={isDarkMode}
                  onClick={() => setSelectedProject(project)} 
                />
              ))}
            </div>
          </section>

          {/* Education Timeline Section */}
          <section id="education" className="space-y-16">
            <div className="my-12">
              <SectionTitle isDark={isDarkMode} number="04" title="Educação" />
            </div>
            <div className={`space-y-0 relative border-l ml-6 ${isDarkMode ? 'border-zinc-900' : 'border-zinc-100'}`}>
              {EDUCATION.map((item, index) => (
                <TimelineItem 
                  key={item.id} 
                  item={item} 
                  isDark={isDarkMode}
                />
              ))}
            </div>
          </section>

          {/* Experience Timeline Section */}
          <section id="experience" className="space-y-16">
            <div className="my-12">
              <SectionTitle isDark={isDarkMode} number="05" title="Experiência" />
            </div>
            <div className={`space-y-0 relative border-l ml-6 ${isDarkMode ? 'border-zinc-900' : 'border-zinc-100'}`}>
              {EXPERIENCE.map((item, index) => (
                <TimelineItem 
                  key={item.id} 
                  item={item} 
                  isDark={isDarkMode}
                />
              ))}
            </div>
          </section>

          <footer className={`pt-24 pb-12 border-t font-sans flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest uppercase ${isDarkMode ? 'border-zinc-900 text-zinc-700' : 'border-zinc-100 text-zinc-400'}`}>
            <p>© 2024 Design Portfolio</p>
            <p className="mt-4 md:mt-0 italic">Clean & Minimal Aesthetic</p>
          </footer>
        </main>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl flex flex-col ${isDarkMode ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}`}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className={`absolute top-8 right-8 z-10 p-4 rounded-full shadow-lg transition-all duration-300 ${isDarkMode ? 'bg-zinc-800 text-white hover:bg-white hover:text-black' : 'bg-zinc-50 text-black hover:bg-black hover:text-white'}`}
              >
                <X size={24} />
              </button>

              <div className="aspect-video w-full overflow-hidden">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 lg:p-16 space-y-8">
                <div>
                  <span className={`text-[10px] font-mono uppercase tracking-[0.3em] mb-4 block ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    {selectedProject.category}
                  </span>
                  <h2 className="text-5xl font-bold tracking-tighter">{selectedProject.title}</h2>
                </div>
                
                <p className={`text-xl leading-relaxed italic font-light ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {selectedProject.description}
                </p>

                <div className={`h-px ${isDarkMode ? 'bg-zinc-800' : 'bg-zinc-100'}`} />

                <div className="prose prose-invert max-w-none">
                  <p className={`leading-relaxed text-lg font-sans font-light ${isDarkMode ? 'text-zinc-400' : 'text-zinc-300'}`}>
                    {selectedProject.longDescription}
                  </p>
                </div>

                <div className="pt-8">
                  {selectedProject.externalLink && (
                    <a 
                      href={selectedProject.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex px-10 py-5 rounded-full font-sans font-bold items-center space-x-3 transition-all duration-300 shadow-xl ${isDarkMode ? 'bg-white text-black hover:bg-zinc-200' : 'bg-black text-white hover:bg-zinc-800'}`}
                    >
                      <span>Visualizar Projeto</span>
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SectionTitle({ isDark, number, title }: { isDark: boolean; number: string; title: string }) {
  return (
    <div className="flex items-center space-x-4 mb-2">
      <span className={`text-sm font-mono ${isDark ? 'text-zinc-400' : 'text-zinc-400'}`}>{number}/</span>
      <h2 className={`text-xl font-bold tracking-tight uppercase ${isDark ? 'text-white' : 'text-black'}`}>{title}</h2>
    </div>
  );
}

function SocialLink({ href, icon, label, isDark }: { href: string; icon: React.ReactNode; label: string; isDark: boolean }) {
  return (
    <a 
      href={href} 
      className={`flex items-center space-x-3 transition-colors group ${isDark ? 'text-zinc-500 hover:text-white' : 'text-zinc-500 hover:text-black'}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className={`p-2.5 rounded-2xl transition-colors ${isDark ? 'bg-zinc-900 group-hover:bg-zinc-800' : 'bg-zinc-50 group-hover:bg-zinc-100'}`}>
        {icon}
      </span>
      <span className="font-medium font-sans text-sm">{label}</span>
    </a>
  );
}

function ProjectCard({ project, onClick, isDark }: { project: Project; onClick: () => void; isDark: boolean }) {
  return (
    <motion.div 
      whileHover={{ y: -10, scale: 1.01 }}
      className="min-w-[500px] md:min-w-[320px] snap-start group cursor-pointer"
      onClick={onClick}
    >
      <div className={`relative aspect-[16/10] overflow-hidden rounded-[2rem] transition-all duration-500 ease-in-out ${isDark ? 'bg-zinc-900' : 'bg-zinc-100'}`}>
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className={`px-8 py-4 rounded-full font-sans text-sm font-bold shadow-2xl ${isDark ? 'bg-white text-black' : 'bg-zinc-900 text-white'}`}>
            Ver Projeto
          </div>
        </div>
      </div>
      <div className="mt-8 space-y-2 font-sans">
        <p className={`text-[10px] font-mono uppercase tracking-[0.3em] ${isDark ? 'text-zinc-300' : 'text-zinc-400'}`}>
          {project.category}
        </p>
        <h3 className={`text-3xl font-bold tracking-tighter ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>
          {project.title}
        </h3>
      </div>
    </motion.div>
  );
}

function TimelineItem({ item, isDark }: { item: TimelineItem; isDark: boolean }) {
  return (
    <div className="flex group pl-12 md:pl-20 relative">
      <div className="absolute left-[-11px] top-3">
        <div className={`w-5 h-5 rounded-full border-[3px] transition-all duration-500 z-10 ${
          isDark 
            ? 'bg-zinc-950 border-zinc-800 group-hover:border-white' 
            : 'bg-white border-zinc-200 group-hover:border-black'
        }`} />
      </div>
      
      <div className="pb-24 space-y-4 flex-grow font-sans">
        <div className="flex flex-col md:items-baseline md:justify-between gap-2">
          <span className={`mb-6 text-[12px] font-mono border px-4 py-1 rounded-full tracking-[0.2em] uppercase whitespace-nowrap ${isDark ? 'border-zinc-400 text-zinc-400' : 'border-zinc-200 text-zinc-400'}`}>
            {item.period}
          </span>
          <h3 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>{item.title}</h3>
        </div>
        <p className={`text-xl font-medium italic ${isDark ? 'text-zinc-300' : 'text-zinc-400'}`}>{item.institution}</p>
        <p className={`leading-relaxed max-w-3xl font-light text-lg ${isDark ? 'text-zinc-300' : 'text-zinc-300'}`}>
          {item.description}
        </p>
      </div>
    </div>
  );
}
