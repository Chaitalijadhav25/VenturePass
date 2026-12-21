import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, CalendarDays, Compass, MapPin, Network, Search, Sparkles, Trophy, Users, Zap, Award, GraduationCap, ChevronRight, Code2, Cpu, Star, Monitor, Timer, BrainCircuit, Presentation, Wifi } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { mockCompetitions } from '../data/mockCompetitions';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: .18 },
  transition: { duration: .65, ease: 'easeOut' },
};

const workshops = [
  { title: 'Generative AI: Build What’s Next', instructor: 'Maya Kapoor', date: 'Apr 18, 2027', topic: 'Artificial Intelligence', price: 'Free' },
  { title: 'Product Design Sprint', instructor: 'Rohan Mehta', date: 'Apr 24, 2027', topic: 'Design', price: 'Paid' },
  { title: 'Modern Full-Stack Systems', instructor: 'Ananya Iyer', date: 'May 02, 2027', topic: 'Development', price: 'Free' },
];

function CountUp({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let frame;
    const started = performance.now();
    const duration = 900;
    const tick = (now) => {
      const progress = Math.min((now - started) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#0B1020] text-[#F8FAFC]">
      <Navbar />
      <main>
        <section className="hero-grid relative isolate min-h-[720px] border-b border-white/5">
          <div className="aurora absolute inset-0 -z-20"/>
          <div className="absolute left-[8%] top-28 -z-10 size-72 rounded-full bg-violet-600/10 blur-[90px]"/>
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:py-24">
            <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75}}>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-2 text-xs font-semibold text-violet-200">
                <Sparkles size={14}/> A launchpad for campus talent
              </div>
              <h1 className="heading max-w-3xl text-5xl font-bold leading-[.98] tracking-tight sm:text-6xl xl:text-[76px]">
                Discover. Compete.<br/><span className="text-violet-400">Learn. Grow.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#94A3B8]">A platform where college students discover competitions, develop skills and explore learning opportunities.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link to="/competitions" className="glow-button inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3.5 text-sm font-semibold">Explore Competitions <ArrowRight size={18}/></Link>
                <Link to="/workshops" className="inline-flex items-center rounded-xl border border-white/15 bg-white/[.04] px-5 py-3.5 text-sm font-semibold hover:border-violet-400/50">Explore Workshops</Link>
              </div>
            </motion.div>
            <motion.div initial={{opacity:0,scale:.94,y:30}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.85,delay:.2}} className="campus-universe relative mx-auto h-[500px] w-full max-w-[560px]" role="img" aria-label="Campus Innovation Universe with a student competition and workshop scene">
              <div className="absolute left-1/2 top-1/2 size-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[70px]"/>
              <motion.div animate={{rotate:[0,360]}} transition={{duration:48,ease:'linear',repeat:Infinity}} className="universe-orbit absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full">
                <span className="absolute left-[9%] top-[18%] size-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,.9)]"/>
                <span className="absolute bottom-[11%] right-[18%] size-1.5 rounded-full bg-violet-300 shadow-[0_0_14px_rgba(167,139,250,.9)]"/>
              </motion.div>

              <motion.div animate={{y:[0,-9,0]}} transition={{duration:7,repeat:Infinity,ease:'easeInOut'}} className="competition-platform absolute left-[2%] top-[12%] h-[250px] w-[330px]">
                <div className="scene-label"><Code2 size={13}/> COMPETITION</div>
                <div className="iso-floor competition-floor">
                  <div className="countdown"><Timer size={12}/><span>01:42:08</span></div>
                  <div className="desk desk-a"><Monitor size={26}/><div className="code-lines"><i/><i/><i/></div></div>
                  <div className="desk desk-b"><Monitor size={26}/><div className="code-lines"><i/><i/><i/></div></div>
                  <div className="student student-a"><b/><span/><em/></div><div className="student student-b"><b/><span/><em/></div>
                  <motion.div animate={{y:[0,-8,0],rotate:[-5,5,-5]}} transition={{duration:3.8,repeat:Infinity,ease:'easeInOut'}} className="scene-trophy"><Trophy size={34}/></motion.div>
                  <div className="team-link"><Wifi size={12}/>TEAM SYNC</div>
                </div>
              </motion.div>

              <motion.div animate={{y:[0,8,0]}} transition={{duration:7.8,repeat:Infinity,ease:'easeInOut'}} className="workshop-platform absolute bottom-[8%] right-[0%] h-[235px] w-[330px]">
                <div className="scene-label workshop-label"><Presentation size={13}/> WORKSHOP</div>
                <div className="iso-floor workshop-floor">
                  <div className="mentor"><b/><span/><em/></div>
                  <div className="presentation-board"><BrainCircuit size={25}/><i/><i/></div>
                  <div className="learner learner-a"><b/><span/><Monitor size={18}/></div>
                  <div className="learner learner-b"><b/><span/><Monitor size={18}/></div>
                  <div className="learner learner-c"><b/><span/><Monitor size={18}/></div>
                </div>
              </motion.div>

              {[{icon:Cpu,x:'8%',y:'5%'},{icon:BrainCircuit,x:'88%',y:'24%'},{icon:Code2,x:'52%',y:'2%'},{icon:Star,x:'91%',y:'68%'},{icon:Wifi,x:'18%',y:'91%'}].map(({icon:Icon,x,y},index)=>(
                <motion.div key={`${x}${y}`} animate={{y:[0,-12,0],rotate:[0,5,0],opacity:[.55,1,.55]}} transition={{duration:4.5,delay:index*.35,repeat:Infinity,ease:'easeInOut'}} className="universe-symbol" style={{left:x,top:y}}><Icon size={16}/></motion.div>
              ))}
              <motion.div animate={{scale:[.96,1.04,.96],opacity:[.7,1,.7]}} transition={{duration:3.2,repeat:Infinity,ease:'easeInOut'}} className="achievement-burst absolute bottom-[2%] left-[41%]"><Star size={13}/><span>ACHIEVEMENT</span></motion.div>
            </motion.div>
          </div>
        </section>

        <motion.section id="competitions" {...reveal} className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <SectionHeading eyebrow="Featured competitions" title="Find your next challenge" action="Explore All Competitions" to="/competitions"/>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {mockCompetitions.map((item) => (
              <motion.article key={item.id} whileHover={{y:-8}} className="tilt-card overflow-hidden rounded-3xl border border-white/10 bg-[#141B30]">
                <div className="h-52 overflow-hidden"><img src={item.banner} alt="" className="h-full w-full object-cover opacity-85 transition duration-500 hover:scale-105"/></div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-300">{item.category}</span><span className={`text-xs font-semibold ${item.status==='OPEN'?'text-cyan-300':'text-rose-300'}`}>{item.status==='OPEN'?'Registration open':'Registration closed'}</span></div>
                  <h3 className="heading mt-4 text-2xl font-bold">{item.name}</h3>
                  <div className="mt-5 grid gap-3 text-sm text-[#94A3B8] sm:grid-cols-2"><span className="flex items-center gap-2"><CalendarDays size={16} className="text-violet-400"/>{new Date(item.date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</span><span className="flex items-center gap-2"><MapPin size={16} className="text-violet-400"/>{item.venue}</span></div>
                  <Link to={`/competitions/${item.id}`} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-violet-300">View competition <ChevronRight size={16}/></Link>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section {...reveal} className="border-y border-white/5 bg-[#141B30]/35">
          <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
            <SectionHeading eyebrow="Featured workshops" title="Learn directly from practitioners" action="Explore All Workshops" to="/workshops"/>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {workshops.map((item,index) => (
                <motion.article key={item.title} whileHover={{y:-8}} className="tilt-card rounded-3xl border border-white/10 bg-[#141B30] p-6">
                  <div className={`grid size-12 place-items-center rounded-2xl ${index===1?'bg-cyan-300/15 text-cyan-300':'bg-violet-500/15 text-violet-300'}`}><GraduationCap/></div>
                  <p className="mt-6 text-xs font-semibold text-violet-300">{item.topic}</p>
                  <h3 className="heading mt-2 min-h-14 text-xl font-bold">{item.title}</h3>
                  <p className="mt-4 text-sm text-[#94A3B8]">Instructor · {item.instructor}</p>
                  <p className="mt-2 text-sm text-[#94A3B8]">{item.date}</p>
                  <div className="mt-6 flex items-center justify-between"><span className="rounded-full border border-white/10 px-3 py-1 text-xs">{item.price}</span><Link to="/workshops" aria-label={`Explore ${item.title}`}><ArrowRight size={18} className="text-violet-300"/></Link></div>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section id="about" {...reveal} className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <SectionHeading eyebrow="Why VenturePass" title="Built for the way student talent grows"/>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[[Compass,'Discover Opportunities','Find relevant events curated for college communities.'],[Trophy,'Showcase Your Skills','Turn curiosity and preparation into measurable experiences.'],[GraduationCap,'Learn from Workshops','Build practical capabilities with focused sessions.'],[Network,'Grow Your Network','Connect ideas, teams and ambitious student communities.']].map(([Icon,title,text]) => (
              <motion.div key={title} whileHover={{y:-6}} className="rounded-3xl border border-white/8 bg-white/[.025] p-6"><Icon className="text-violet-400"/><h3 className="heading mt-5 text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-6 text-[#94A3B8]">{text}</p></motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section {...reveal} className="border-y border-white/5 bg-[#141B30]/25">
          <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
            <SectionHeading eyebrow="How it works" title="From discovery to achievement"/>
            <div className="mt-12 grid gap-4 md:grid-cols-4">
              {[['Explore','Discover opportunities that fit your interests.',Search],['Register','Reserve your place individually or with a team.',Users],['Participate','Build, present, learn and collaborate.',Zap],['Achieve','Earn recognition and keep growing.',Award]].map(([title,text,Icon],index) => (
                <div key={title} className="relative"><div className="rounded-3xl border border-white/10 bg-[#141B30] p-6"><span className="text-xs font-bold text-violet-300">0{index+1}</span><Icon className="mt-5 text-cyan-300"/><h3 className="heading mt-5 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-6 text-[#94A3B8]">{text}</p></div>{index<3&&<ChevronRight className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-violet-400 md:block"/>}</div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section {...reveal} className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="grid gap-10 rounded-[2rem] border border-violet-400/15 bg-gradient-to-br from-violet-500/10 to-cyan-300/[.03] p-8 md:grid-cols-[1fr_2fr] md:p-12">
            <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-violet-300">Platform snapshot</p><h2 className="heading mt-3 text-3xl font-bold">Momentum, at a glance</h2></div>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
              {[[2,'Active modules'],[mockCompetitions.length,'Featured competitions'],[3,'Workshop topics']].map(([value,label]) => <div key={label}><p className="heading text-4xl font-bold text-white"><CountUp value={value}/></p><p className="mt-2 text-sm text-[#94A3B8]">{label}</p></div>)}
            </div>
          </div>
        </motion.section>
      </main>
      <Footer/>
    </div>
  );
}

function SectionHeading({eyebrow,title,action,to}) {
  return <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-violet-300">{eyebrow}</p><h2 className="heading mt-3 text-3xl font-bold sm:text-4xl">{title}</h2></div>{action&&<Link to={to} className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300">{action}<ArrowRight size={16}/></Link>}</div>
}
