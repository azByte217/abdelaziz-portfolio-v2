import { useEffect, useState, type ReactNode, type PointerEvent } from 'react'
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, AtSign, Briefcase, Code2, Mail, Menu, Plus, X } from 'lucide-react'
import Terminal from './Terminal'
import { contact, expertise, journey, projects } from './data'

const nav = ['About', 'Expertise', 'Projects', 'Journey', 'Terminal', 'Contact']

function Magnetic({ href, solid, children }: { href: string; solid?: boolean; children: ReactNode }) {
  const x = useSpring(0), y = useSpring(0), still = useReducedMotion()
  const move = (e: PointerEvent<HTMLElement>) => {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.x - r.width / 2) * .25); y.set((e.clientY - r.y - r.height / 2) * .35)
  }
  return <motion.a href={href} style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}
    className={`inline-flex items-center gap-2 border border-neon px-6 py-3 font-bold ${solid ? 'bg-neon text-ink' : 'text-neon'}`}>{children}</motion.a>
}

function Cursor() {
  const x = useMotionValue(-99), y = useMotionValue(-99)
  const sx = useSpring(x, { stiffness: 400, damping: 30 }), sy = useSpring(y, { stiffness: 400, damping: 30 })
  useEffect(() => {
    const f = (e: MouseEvent) => { x.set(e.clientX - 16); y.set(e.clientY - 16) }
    addEventListener('mousemove', f); return () => removeEventListener('mousemove', f)
  }, [x, y])
  return <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-50 hidden size-8 rounded-full border border-neon mix-blend-difference [@media(pointer:fine)]:block" />
}

function Portrait({ delay = 0 }: { delay?: number }) {
  const [missing, setMissing] = useState(!__PHOTO__)
  const rx = useSpring(0), ry = useSpring(0), still = useReducedMotion()
  const { scrollY } = useScroll()
  const drift = useTransform(scrollY, [0, 700], [0, still ? 0 : 60])
  return (
    <motion.div style={{ y: drift, rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={e => { if (still || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.x) / r.width - .5) * 10); rx.set(-((e.clientY - r.y) / r.height - .5) * 10) }}
      onPointerLeave={() => { rx.set(0); ry.set(0) }}
      className="mx-auto w-full max-w-sm drop-shadow-[0_0_45px_#b6ff0055]">
      <motion.div initial={{ opacity: 0, scale: 1.08 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay, duration: 1 }} className="cut bg-gradient-to-br from-neon via-coal to-neon p-[2px]">
        <div className="cut relative aspect-[4/5] bg-coal">
          {missing
            ? <div role="img" aria-label="Abdelaziz Ashraf monogram" className="grid h-full place-items-center font-display text-8xl text-neon">AA</div>
            : <img src={__PHOTO__} alt="Portrait of Abdelaziz Ashraf" onError={() => setMissing(true)} className="h-full w-full object-cover object-top" />}
          <div aria-hidden className="cut absolute inset-0 shadow-[inset_0_0_30px_#b6ff0033]" />
          <motion.div aria-hidden className="absolute inset-x-0 h-px bg-neon shadow-[0_0_18px_3px_#b6ff00]" initial={{ top: '0%', opacity: 0 }} whileInView={{ top: '100%', opacity: [0, 1, 0] }} viewport={{ once: true }} transition={{ delay: delay + .5, duration: 1.6 }} />
        </div>
      </motion.div>
    </motion.div>
  )
}

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="wrap py-20 md:py-28">
    <motion.h2 className="h2" initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true, amount: .1 }} transition={{ duration: .8 }}>{title}</motion.h2>
    {children}
  </section>
)

export default function App() {
  const [intro, setIntro] = useState(true)
  const [menu, setMenu] = useState(false)
  const [open, setOpen] = useState(0)
  useEffect(() => { const t = setTimeout(() => setIntro(false), 2200); return () => clearTimeout(t) }, [])
  const links = [
    ['Email', contact.email && `mailto:${contact.email}`, Mail], ['GitHub', contact.github, Code2],
    ['LinkedIn', contact.linkedin, Briefcase], ['Social media', contact.social, AtSign],
  ] as const

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <AnimatePresence>
        {intro && <motion.button aria-label="Skip intro" onClick={() => setIntro(false)} exit={{ y: '-100%' }} transition={{ duration: .7, ease: [.76, 0, .24, 1] }} className="fixed inset-0 z-40 grid place-content-center bg-ink">
          <span className="overflow-hidden"><motion.span className="block px-4 font-display text-[clamp(1.2rem,5vw,3.5rem)] font-semibold tracking-wide" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: .9 }}>ABDELAZIZ ASHRAF</motion.span></span>
          <motion.span className="mx-auto mt-5 h-px w-48 bg-neon" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: .5, duration: 1.3 }} />
        </motion.button>}
      </AnimatePresence>

      <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-ink/80 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between">
          <a href="#top" className="font-display text-sm">ABDELAZIZ ASHRAF</a>
          <nav aria-label="Main" className="hidden gap-7 text-sm lg:flex">{nav.map(n => <a key={n} href={'#' + n.toLowerCase()} className="hover:text-neon">{n}</a>)}</nav>
          <button className="lg:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
        <AnimatePresence>{menu && <motion.nav aria-label="Mobile" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden lg:hidden">
          {nav.map(n => <a key={n} href={'#' + n.toLowerCase()} onClick={() => setMenu(false)} className="wrap block py-3 font-display text-xl">{n}</a>)}
        </motion.nav>}</AnimatePresence>
      </header>

      <main id="top">
        <div className="relative overflow-hidden">
          <div aria-hidden className="grid-bg absolute inset-0" />
          {Array.from({ length: 18 }, (_, i) => <motion.span aria-hidden key={i} className="absolute size-1 rounded-full bg-neon" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }} animate={{ y: [0, -40, 0], opacity: [.1, .8, .1] }} transition={{ duration: 5 + i % 5, repeat: Infinity }} />)}
          <div className="wrap relative grid min-h-svh items-center gap-12 pb-16 pt-28 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <h1 className="font-display text-[clamp(2.2rem,10vw,5.5rem)] font-bold leading-[1.05] lg:text-[clamp(3rem,5.2vw,4.8rem)]">ABDELAZIZ<br />ASHRAF</h1>
              <p className="mt-6 font-display text-sm text-neon md:text-lg">DIGITAL MINDS. SECURE FUTURES.</p>
              <p className="mt-5 max-w-md text-lg text-white/70">Passionate about Information Technology, Cybersecurity, and exploring the digital world.</p>
              <p className="mt-3 text-sm text-white/60">IT Enthusiast, Cybersecurity Enthusiast, Aspiring Penetration Tester</p>
              <div className="mt-8 flex flex-wrap gap-4"><Magnetic href="#projects" solid>Explore My Work <ArrowDownRight size={18} /></Magnetic><Magnetic href="#contact">Contact Me</Magnetic></div>
            </div>
            <Portrait delay={2.3} />
          </div>
        </div>

        <Section id="about" title="Curious about how things work, and how they break.">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1.4fr]">
            <Portrait />
            <div className="space-y-6 text-lg leading-relaxed text-white/75">
            <p>I’m Abdelaziz Ashraf Ibrahim, and technology is where my curiosity goes. I like looking past the screen to see how operating systems, networks and programs actually behave. Linux is a favorite place to do that, because it lets you open things up and learn from them.</p>
            <p>Cybersecurity and ethical hacking draw me because they reward patience and careful thinking. I’m learning toward penetration testing and Red Team work, with one firm rule: test only what I have permission to test.</p>
            </div>
          </div>
        </Section>

        <Section id="expertise" title="What I’m exploring">
          <p className="-mt-6 mb-8 text-white/60">Interests and learning areas, not certified qualifications.</p>
          {expertise.map(([name, text, topics], i) => <div key={name} className="border-t border-white/15">
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-6 text-left font-display text-lg hover:text-neon md:text-2xl">{name}<motion.span animate={{ rotate: open === i ? 45 : 0 }}><Plus /></motion.span></button>
            <AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden"><p className="max-w-xl text-white/75">{text}</p><p className="pb-6 pt-2 text-neon">{topics}</p></motion.div>}</AnimatePresence>
          </div>)}
        </Section>

        <Section id="projects" title="Projects">
          <p className="-mt-6 mb-8 text-white/60">Placeholders for now. Real work is on the way.</p>
          <div className="grid gap-6 md:grid-cols-3">{projects.map(p => <motion.article key={p.title} whileHover={{ y: -8 }} className="group border border-white/10 bg-coal hover:border-neon/60">
            {p.image ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="aspect-video w-full object-cover" /> : <div className="grid-bg grid aspect-video place-items-center text-neon"><Code2 size={40} aria-hidden /></div>}
            <div className="p-5"><h3 className="font-display">{p.title}</h3><p className="my-3 text-white/70">{p.text}</p>
              <ul className="mb-4 flex flex-wrap gap-2 text-xs">{p.tags.map(t => <li key={t} className="border border-neon/30 px-2 py-1">{t}</li>)}</ul>
              {p.github ? <a href={p.github} target="_blank" rel="noreferrer" className="text-neon underline">View on GitHub</a> : <span className="text-sm text-white/50">GitHub link coming soon</span>}
            </div></motion.article>)}</div>
        </Section>

        <Section id="journey" title="Learning roadmap">
          <ol className="ml-2 border-l border-neon/30">{journey.map(([t, d]) => <motion.li key={t} initial={{ opacity: .2, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .7 }} className="relative pb-10 pl-8 last:pb-0">
            <span aria-hidden className="absolute -left-[7px] top-1.5 size-3 rotate-45 bg-neon" /><h3 className="font-display text-lg">{t}</h3><p className="mt-1 text-white/70">{d}</p></motion.li>)}</ol>
        </Section>

        <Section id="terminal" title="Try the terminal"><Terminal /></Section>

        <Section id="contact" title="Let’s talk.">
          <ul className="grid gap-4 sm:grid-cols-2">{links.map(([label, href, Icon]) => <li key={label}>
            {href ? <a href={href} target={label === 'Email' ? undefined : '_blank'} rel="noreferrer" className="flex items-center gap-4 border border-white/15 p-6 hover:border-neon hover:text-neon"><Icon />{label}</a>
              : <div className="flex items-center gap-4 border border-dashed border-white/15 p-6 text-white/55"><Icon />{label}: coming soon</div>}
          </li>)}</ul>
        </Section>
      </main>
      <footer className="wrap border-t border-white/10 py-8 text-sm text-white/50">© {new Date().getFullYear()} Abdelaziz Ashraf Ibrahim</footer>
    </MotionConfig>
  )
}
