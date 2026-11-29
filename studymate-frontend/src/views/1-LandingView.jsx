import React, { useEffect, useRef, useState } from 'react';
import { Brain, Code2, FileText, Network, Trophy, MessageSquare, ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import './landing.css';

const FEATURES = [
  { icon: MessageSquare, title: 'AI Tutor', text: 'Ask anything and get clear, step-by-step answers like a patient mentor.', color: '#C9B8F5' },
  { icon: Brain, title: 'Topic Explainer', text: 'Turn any confusing topic into simple explanations with examples.', color: '#8FD6B0' },
  { icon: Code2, title: 'Code Explainer', text: 'Paste code and understand every line, bug and complexity.', color: '#F5D876' },
  { icon: Network, title: 'Visualizer', text: 'See concepts as interactive diagrams you can walk through.', color: '#F5A868' },
  { icon: Trophy, title: 'Smart Quizzes', text: 'Test yourself, track scores and find weak spots fast.', color: '#C9B8F5' },
  { icon: FileText, title: 'Notes & Progress', text: 'Keep revision notes and watch your learning streak grow.', color: '#8FD6B0' },
];

const STEPS = [
  { n: '01', title: 'Ask', text: 'Type a question, a topic or paste your code.' },
  { n: '02', title: 'Understand', text: 'Get explanations and diagrams built for how you learn.' },
  { n: '03', title: 'Practice', text: 'Take quizzes generated from what you just studied.' },
  { n: '04', title: 'Improve', text: 'Track progress and revise from saved notes.' },
];

const STATS = [['6', 'Study tools'], ['24/7', 'AI help'], ['100%', 'Focused on you']];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.lp-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lp-in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function LandingView({ onGetStarted }) {
  const rootRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useReveal();

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? el.scrollTop / max : 0);
      setScrolled(el.scrollTop > 30);
      el.style.setProperty('--sy', String(el.scrollTop));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="lp-root" ref={rootRef}>
      <div className="lp-progress" style={{ transform: `scaleX(${progress})` }} />
      <nav className={`lp-nav neo-shadow ${scrolled ? 'lp-nav-solid' : ''}`}>
        <span className="lp-logo">STUDYMATE AI</span>
        <button className="neo-shadow-sm lp-btn lp-btn-orange lp-btn-sm" onClick={onGetStarted}>Login</button>
      </nav>

      <header className="lp-hero">
        <div className="lp-blob lp-b1" /><div className="lp-blob lp-b2" /><div className="lp-blob lp-b3" />
        <div className="lp-hero-inner">
          <span className="lp-pill lp-fade" style={{ animationDelay: '0.05s' }}><Sparkles size={14} /> Your AI study partner</span>
          <h1 className="lp-title">
            {['Study', 'smarter,', 'not', 'harder.'].map((w, i) => (
              <span key={w} className={`lp-word ${i === 3 ? 'lp-hl' : ''}`} style={{ animationDelay: `${0.15 + i * 0.12}s` }}>{w}&nbsp;</span>
            ))}
          </h1>
          <p className="lp-sub lp-fade" style={{ animationDelay: '0.7s' }}>
            Explanations, code walkthroughs, diagrams, quizzes and notes. One place that learns with you.
          </p>
          <div className="lp-cta lp-fade" style={{ animationDelay: '0.9s' }}>
            <button className="neo-shadow-sm lp-btn lp-btn-orange" onClick={onGetStarted}>Get Started <ArrowRight size={18} /></button>
            <a className="neo-shadow-sm lp-btn lp-btn-white" href="#lp-features" onClick={(e) => { e.preventDefault(); document.getElementById('lp-features')?.scrollIntoView({ behavior: 'smooth' }); }}>See features</a>
          </div>
          <div className="lp-float-cards" aria-hidden="true">
            <div className="lp-fc lp-fc1 neo-shadow-sm">What is a deadlock?</div>
            <div className="lp-fc lp-fc2 neo-shadow-sm">Quiz score: 9/10</div>
            <div className="lp-fc lp-fc3 neo-shadow-sm">{'O(n log n)'}</div>
          </div>
        </div>
        <ChevronDown className="lp-scroll-hint" size={28} />
      </header>

      <div className="lp-marquee" aria-hidden="true">
        <div className="lp-marquee-track">
          {Array.from({ length: 2 }).flatMap((_, k) => ['AI TUTOR', 'QUIZZES', 'VISUALIZER', 'CODE HELP', 'NOTES', 'PROGRESS'].map(t => <span key={`${k}-${t}`}>{t} ★</span>))}
        </div>
      </div>

      <section id="lp-features" className="lp-section">
        <h2 className="lp-h2 lp-reveal">Everything you need to learn</h2>
        <p className="lp-lead lp-reveal">Six tools, one calm workspace.</p>
        <div className="lp-grid">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="lp-card neo-shadow lp-reveal" style={{ background: f.color, transitionDelay: `${(i % 3) * 0.1}s` }}>
              <div className="lp-icon"><f.icon size={26} /></div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-section lp-dark">
        <h2 className="lp-h2 lp-reveal" style={{ color: '#fff' }}>How it works</h2>
        <div className="lp-steps">
          {STEPS.map((s, i) => (
            <div key={s.n} className="lp-step lp-reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
              <span className="lp-step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-stats">
          {STATS.map(([a, b], i) => (
            <div key={b} className="lp-stat neo-shadow lp-reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
              <strong>{a}</strong><span>{b}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-final lp-reveal">
        <h2 className="lp-h2">Ready to ace it?</h2>
        <p className="lp-lead">Log in and start your first session.</p>
        <button className="neo-shadow-sm lp-btn lp-btn-orange lp-btn-lg" onClick={onGetStarted}>Get Started <ArrowRight size={20} /></button>
      </section>
      <footer className="lp-footer">StudyMate AI</footer>
    </div>
  );
}
