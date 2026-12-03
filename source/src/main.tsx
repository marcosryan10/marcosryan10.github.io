import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, MotionConfig, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Github, Linkedin, Code2, Smartphone, Database, Workflow, GitBranch, Pause, Play, X, ExternalLink, Check } from 'lucide-react';
import './style.css';

const CONTACT = 'https://wa.me/5533988757877';
const LINKEDIN = 'https://www.linkedin.com/in/marcosryanl/';
const GITHUB = 'https://github.com/marcosryan10';
const ease = [0.25, 0.1, 0.25, 1] as const;

function FadeIn({ children, delay = 0, x = 0, y = 30, className = '' }: { children: ReactNode; delay?: number; x?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={{ opacity: 0, x: reduce ? 0 : x, y: reduce ? 0 : y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: reduce ? 0.2 : 0.7, delay: reduce ? 0 : delay, ease }}>{children}</motion.div>;
}

function ContactButton({ label = 'VAMOS CONVERSAR', className = '' }: { label?: string; className?: string }) {
  return <a className={`contact-button ${className}`} href={CONTACT} target="_blank" rel="noopener noreferrer"><span>{label}</span><ArrowUpRight size={18} aria-hidden="true" /></a>;
}

function Magnet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const springX = useSpring(x, { mass: 1, stiffness: 100, damping: 10 });
  const springY = useSpring(y, { mass: 1, stiffness: 100, damping: 10 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const active = Math.abs(dx) < r.width / 2 + 150 && Math.abs(dy) < r.height / 2 + 150;
      x.set(active ? dx / 3 : 0); y.set(active ? dy / 3 : 0);
    };
    const reset = () => { x.set(0); y.set(0); };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', reset);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('blur', reset); };
  }, [reduce, x, y]);
  return <div ref={ref} className="magnet-bounds"><motion.div style={{ x: springX, y: springY }}>{children}</motion.div></div>;
}

function HeroSection() {
  return <section id="inicio" className="hero relative flex min-h-screen flex-col overflow-x-clip">
    <FadeIn y={-20} className="relative z-30"><nav className="hero-nav flex justify-between px-6 pt-6 md:px-10 md:pt-8" aria-label="Navegação principal"><a href="#sobre">SOBRE</a><a href="#atuacao">O QUE FAÇO</a><a href="#projetos">PROJETOS</a><a href="#contato">CONTATO</a></nav></FadeIn>
    <div className="hero-title-wrap overflow-hidden"><FadeIn delay={0.15} y={40}><p className="hero-intro">OI, EU SOU</p><h1 className="hero-heading hero-title">MARCOS RYAN</h1></FadeIn></div>
    <div className="portrait-position"><FadeIn delay={0.6} y={30}><Magnet><img className="hero-portrait" src="./images/portrait.png" alt="Marcos Ryan Oliveira Porto" width="932" height="1652" /></Magnet></FadeIn></div>
    <div className="hero-bottom"><FadeIn delay={0.35} y={20}><p className="hero-description">DESENVOLVIMENTO WEB,<br />MOBILE E AUTOMAÇÃO.<br /><span>IDEIAS QUE VIRAM CÓDIGO.</span></p></FadeIn><FadeIn delay={0.5} y={20}><ContactButton /></FadeIn></div>
    <a href="#trabalhos" className="scroll-cue" aria-label="Veja os trabalhos abaixo"><ArrowDown size={16} /><span>DESLIZE PARA CONHECER</span></a>
    <div className="hero-caption"><span>ADS · IFNMG ALMENARA</span><span>PORTFÓLIO / 2026</span></div>
  </section>;
}

const gallery = [
  { src: './images/maccoloco.jpg', title: 'MACCOLOCO', type: 'WEB / COMUNIDADE', href: 'https://atletica-maccoloco.mro1.workers.dev/' },
  { src: './images/barba.png', title: 'BARBA & HORA', type: 'MOBILE / AGENDAMENTO', href: 'https://github.com/marcosryan10/barba-hora' },
  { src: './images/barba-agenda.png', title: 'AGENDA', type: 'BARBA & HORA', href: 'https://github.com/marcosryan10/barba-hora' },
  { src: './images/maccoloco-products.jpg', title: 'LOJA MACCO', type: 'WEB / PRODUTOS', href: 'https://atletica-maccoloco.mro1.workers.dev/produtos' },
  { src: './images/barba-confirmacao.png', title: 'AGENDAMENTOS', type: 'BARBA & HORA', href: 'https://github.com/marcosryan10/barba-hora' },
  { src: './images/maccoloco-atletas.jpg', title: 'ATLETAS', type: 'MACCOLOCO / INSCRIÇÕES', href: 'https://atletica-maccoloco.mro1.workers.dev/#atletas' },
];

function GalleryRow({ items, reverse, offset, still }: { items: typeof gallery; reverse?: boolean; offset: MotionValue<number>; still: boolean }) {
  const x = useTransform(offset, value => reverse ? -(value - 200) : value - 200);
  const tripled = [...items, ...items, ...items];
  return <motion.div className={`gallery-track ${reverse ? 'gallery-track-reverse' : ''}`} style={{ x: still ? 0 : x }}>
    {tripled.map((item, i) => <a key={`${item.title}-${i}`} href={item.href} tabIndex={i >= items.length ? -1 : 0} aria-hidden={i >= items.length || undefined} target="_blank" rel="noopener noreferrer" className="gallery-tile"><img src={item.src} alt={i < items.length ? `Tela do projeto ${item.title}` : ''} width="420" height="230" loading="lazy" /><div className="gallery-label"><span>{item.title}</span><span>{item.type}</span></div></a>)}
  </motion.div>;
}

function MarqueeSection({ paused, setPaused }: { paused: boolean; setPaused: (value: boolean) => void }) {
  const ref = useRef<HTMLElement>(null);
  const offset = useMotionValue(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (paused || reduce) return;
    let frame = 0;
    const update = () => { if (frame) return; frame = requestAnimationFrame(() => { const top = ref.current?.getBoundingClientRect().top ?? 0; offset.set((-top + innerHeight) * 0.3); frame = 0; }); };
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(frame); };
  }, [paused, reduce, offset]);
  return <section ref={ref} id="trabalhos" className="marquee-section"><div className="marquee-top"><span>UM POUCO DO QUE VENHO CONSTRUINDO</span><button className="motion-toggle" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={paused ? 'Ativar movimento da galeria' : 'Pausar movimento da galeria'}>{paused ? <Play size={13} /> : <Pause size={13} />}<span>{paused ? 'ATIVAR MOVIMENTO' : 'PAUSAR MOVIMENTO'}</span></button></div><div className="marquee-window"><GalleryRow items={gallery.slice(0, 3)} offset={offset} still={!!reduce} /><GalleryRow items={gallery.slice(3)} offset={offset} reverse still={!!reduce} /></div></section>;
}

function Character({ value, progress, index, total }: { value: string; progress: MotionValue<number>; index: number; total: number }) {
  const opacity = useTransform(progress, [index / total, (index + 1) / total], [0.2, 1]);
  return <motion.span style={{ opacity }}>{value}</motion.span>;
}

function AnimatedText() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  const reduce = useReducedMotion();
  const text = 'Sou estudante de Análise e Desenvolvimento de Sistemas no IFNMG, campus Almenara. Gosto de conectar interfaces, lógica e dados em projetos web e mobile. Aprendo construindo, testando e melhorando cada detalhe. Agora, busco uma oportunidade de estágio para dar o próximo passo.';
  let index = 0;
  return <p ref={ref} className="about-paragraph" aria-label={text}>{reduce ? text : text.split(' ').map((word, w) => <span className="word" aria-hidden="true" key={w}>{[...word].map((letter, c) => <Character key={c} value={letter} progress={scrollYProgress} index={index++} total={text.replaceAll(' ', '').length} />)}{' '}</span>)}</p>;
}

function AboutSection() {
  return <section id="sobre" className="about-section relative flex min-h-screen flex-col items-center justify-center px-5 py-20 sm:px-8 md:px-10">
    <FadeIn delay={0.1} x={-80} y={0} className="object object-moon"><img src="./images/moon.png" alt="" width="210" height="210" loading="lazy" /></FadeIn>
    <FadeIn delay={0.25} x={-80} y={0} className="object object-bottom-left"><img src="./images/object.png" alt="" width="180" height="180" loading="lazy" /></FadeIn>
    <FadeIn delay={0.15} x={80} y={0} className="object object-lego"><img src="./images/lego.png" alt="" width="210" height="210" loading="lazy" /></FadeIn>
    <FadeIn delay={0.3} x={80} y={0} className="object object-bottom-right"><img src="./images/group.png" alt="" width="220" height="220" loading="lazy" /></FadeIn>
    <FadeIn><p className="section-kicker">POR TRÁS DAS TELAS</p><h2 className="hero-heading section-heading">SOBRE MIM</h2></FadeIn><AnimatedText /><FadeIn><ContactButton label="VAMOS CRIAR JUNTOS" /></FadeIn>
  </section>;
}

const services = [
  { name: 'DESENVOLVIMENTO WEB', icon: Code2, description: 'Interfaces responsivas com HTML, CSS, JavaScript, TypeScript e React. Da apresentação de uma ideia aos fluxos que fazem uma aplicação funcionar.' },
  { name: 'APLICAÇÕES MOBILE', icon: Smartphone, description: 'Projetos com React Native e Expo, pensando na navegação e na experiência de quem usa o celular no dia a dia.' },
  { name: 'DADOS E INTEGRAÇÕES', icon: Database, description: 'SQL, Supabase e Cloudflare para conectar informações, autenticação e regras de negócio às interfaces.' },
  { name: 'AUTOMAÇÃO', icon: Workflow, description: 'JavaScript e Python para apoiar tarefas e processos. No PeriFlow, contribuí com verificação de laudos e automação de pagamentos.' },
  { name: 'CÓDIGO EM EVOLUÇÃO', icon: GitBranch, description: 'Git e GitHub para organizar as versões dos projetos. Java e estruturas de dados fazem parte da minha formação em ADS.' },
];

function ServicesSection() {
  return <section id="atuacao" className="services-section px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32"><FadeIn><p className="section-kicker">FERRAMENTAS EM PRÁTICA</p><h2 className="section-heading">O QUE FAÇO</h2></FadeIn><div className="service-list">{services.map((service, i) => <FadeIn key={service.name} delay={i * 0.08}><article className="service"><span className="service-number">0{i + 1}</span><div><h3><service.icon size={22} strokeWidth={1.25} aria-hidden="true" />{service.name}</h3><p>{service.description}</p></div></article></FadeIn>)}</div></section>;
}

type Project = { name: string; category: string; description: string; tags: string[]; images?: string[]; url: string; label: string; color: string };
const projects: Project[] = [
  { name: 'MACCOLOCO', category: 'WEB / COMUNIDADE', description: 'Um lugar para reunir notícias, inscrições de atletas, produtos e a rotina da direção da Atlética Maccoloco. Loja com pedidos por Pix ou dinheiro, área do cliente e acessos por integrante.', tags: ['React', 'TypeScript', 'Cloudflare D1', 'Supabase Auth'], images: ['./images/maccoloco-products.jpg', './images/maccoloco-atletas.jpg', './images/maccoloco.jpg'], url: 'https://atletica-maccoloco.mro1.workers.dev/', label: 'VISITAR SITE', color: '#f55b20' },
  { name: 'BARBA & HORA', category: 'MOBILE / AGENDAMENTO', description: 'Do serviço escolhido ao horário marcado. Um projeto de agendamento para barbearia, com interface mobile e organização da agenda.', tags: ['React Native', 'Expo', 'TypeScript', 'Supabase'], images: ['./images/barba-agenda.png', './images/barba-confirmacao.png', './images/barba.png'], url: 'https://github.com/marcosryan10/barba-hora', label: 'VER CÓDIGO', color: '#b9c9a4' },
  { name: 'PERIFLOW', category: 'HACKATHON / AUTOMAÇÃO', description: 'Projeto construído em equipe no Hackathon Inova JEF. Contribuí com uma extensão em JavaScript para verificação de laudos e uma automação em Python. A equipe conquistou o 2º lugar.', tags: ['JavaScript', 'Python', 'Trabalho em equipe'], url: 'https://www.linkedin.com/feed/update/urn:li:activity:7515419606505857024/', label: 'VER CONQUISTA', color: '#a38ce8' },
];

function PeriflowVisual() {
  return <div className="periflow-visual"><div className="periflow-main"><span className="periflow-label">HACKATHON INOVA JEF</span><p>Construído<br />em equipe.</p><div className="award"><strong>2º</strong><span>LUGAR</span></div></div><div className="periflow-flow"><span>MINHA CONTRIBUIÇÃO</span><div><Code2 size={24} /><p>Extensão em JavaScript<small>Verificação de laudos</small></p><Check size={18} /></div><div><Workflow size={24} /><p>Automação em Python<small>Apoio ao fluxo de pagamentos</small></p><Check size={18} /></div><span>DO PROBLEMA À SOLUÇÃO</span></div></div>;
}

function ProjectCard({ project, index, total, onOpen }: { project: Project; index: number; total: number; onOpen: (project: Project) => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (total - 1 - index) * 0.03]);
  const reduce = useReducedMotion();
  return <article ref={ref} className="project-stage" style={{ zIndex: index + 1, top: reduce ? 0 : 90 + index * 28 }}><motion.div className="project-card" style={{ scale: reduce ? 1 : scale, top: 0 }}><div className="project-header"><span className="project-number">0{index + 1}</span><div className="project-name"><span>{project.category}</span><h3>{project.name}</h3></div><a href={project.url} target="_blank" rel="noopener noreferrer" className="live-button">{project.label}<ArrowUpRight size={16} /></a></div><div className="project-meta"><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
    {project.images ? <div className="project-collage"><div className="project-left"><button onClick={() => onOpen(project)} aria-label={`Ampliar telas de ${project.name}`}><img src={project.images[0]} alt={`Tela complementar de ${project.name}`} width="600" height="400" loading="lazy" /><span><ExternalLink size={16} />AMPLIAR</span></button><button onClick={() => onOpen(project)} aria-label={`Ver galeria de ${project.name}`}><img src={project.images[1]} alt={`Fluxo do projeto ${project.name}`} width="600" height="400" loading="lazy" /></button></div><button className="project-main-image" onClick={() => onOpen(project)} aria-label={`Ampliar tela principal de ${project.name}`} style={{ backgroundColor: project.color }}><img src={project.images[2]} alt={`Tela principal de ${project.name}`} width="1000" height="800" loading="lazy" /><span>VER PROJETO EM DETALHES <ArrowUpRight size={17} /></span></button></div> : <PeriflowVisual />}
  </motion.div></article>;
}

function ProjectGallery({ project, close }: { project: Project | null; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (project && el && !el.open) el.showModal();
    if (!project && el?.open) el.close();
    if (project) { const previous = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = previous; }; }
  }, [project]);
  return <dialog ref={dialog} className="gallery-dialog" onCancel={close} onClick={e => { if (e.target === dialog.current) close(); }} aria-labelledby="gallery-title"><div className="gallery-dialog-head"><h2 id="gallery-title">{project?.name}</h2><button autoFocus onClick={close} aria-label="Fechar galeria"><X size={22} /></button></div><p>{project?.description}</p><div className="dialog-images">{project?.images?.map((src, i) => <img key={src} src={src} alt={`${project.name}: tela ${i + 1}`} />)}</div></dialog>;
}

function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  return <section id="projetos" className="projects-section"><FadeIn><p className="section-kicker">MENOS IDEIA NO PAPEL. MAIS PROJETO NO AR.</p><h2 className="hero-heading section-heading">PROJETOS</h2></FadeIn><div className="projects-list">{projects.map((project, i) => <ProjectCard key={project.name} project={project} index={i} total={projects.length} onOpen={setSelected} />)}</div><ProjectGallery project={selected} close={() => setSelected(null)} /></section>;
}

function ContactSection() {
  return <footer id="contato" className="contact-section"><p className="section-kicker">VAMOS CONVERSAR SOBRE O PRÓXIMO PASSO?</p><h2 className="hero-heading">BORA<br />CONSTRUIR.</h2><p>Buscando uma vaga de estágio<br />para desenvolver minhas habilidades.</p><ContactButton label="FALE COMIGO" /><div className="footer-links"><a href={GITHUB} target="_blank" rel="noopener noreferrer"><Github size={18} />GITHUB</a><a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><Linkedin size={18} />LINKEDIN</a><a href="#inicio">VOLTAR AO INÍCIO <ArrowUpRight size={16} /></a></div><div className="footer-bottom"><span>© Site desenvolvido por Marcos Ryan Oliveira Porto, 2026.</span><span>ALMENARA / MG</span></div></footer>;
}

function App() {
  const [paused, setPaused] = useState(false);
  return <MotionConfig reducedMotion="user"><a className="skip-link" href="#principal">Pular para o conteúdo</a><main id="principal" className="main-wrapper"><HeroSection /><MarqueeSection paused={paused} setPaused={setPaused} /><AboutSection /><ServicesSection /><ProjectsSection /><ContactSection /></main></MotionConfig>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
