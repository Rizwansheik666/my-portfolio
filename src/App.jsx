
import { useState, useEffect, useRef } from "react";
import PHOTO from "./Rizwan_photo.png";
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeUp({ children, delay = 0, style = {} }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(44px)",
      transition: `opacity 0.65s ease ${delay}s, transform 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      ...style
    }}>{children}</div>
  );
}

function SlideIn({ children, delay = 0, from = "left" }) {
  const [ref, visible] = useReveal();
  const tx = from === "left" ? "-60px" : "60px";
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateX(0)" : `translateX(${tx})`,
      transition: `opacity 0.7s ease ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`
    }}>{children}</div>
  );
}

function Pop({ children, delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "scale(1)" : "scale(0.85)",
      transition: `opacity 0.5s ease ${delay}s, transform 0.6s cubic-bezier(0.34,1.56,0.64,1) ${delay}s`
    }}>{children}</div>
  );
}

function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useReveal();
  useEffect(() => {
    if (!visible) return;
    let cur = 0;
    const step = target / 50;
    const iv = setInterval(() => {
      cur += step;
      if (cur >= target) { setCount(target); clearInterval(iv); }
      else setCount(Math.floor(cur));
    }, 18);
    return () => clearInterval(iv);
  }, [visible, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

function Nav({ scrolled }) {
  return (
    <nav style={{
      position:"fixed",top:0,left:0,right:0,zIndex:200,
      display:"flex",justifyContent:"space-between",alignItems:"center",
      padding:"16px 6vw",
      background: scrolled ? "rgba(8,10,18,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
      transition:"all 0.4s"
    }}>
      <span style={{fontFamily:"monospace",fontSize:"0.9rem",fontWeight:700,color:"#6ee7f7",letterSpacing:"0.06em"}}>&lt;rizwan /&gt;</span>
      <div style={{display:"flex",gap:28}}>
        {["Skills","Projects","Achievements","Contact"].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} style={{textDecoration:"none",fontSize:"0.85rem",fontWeight:500,color:"rgba(255,255,255,0.6)",transition:"color 0.2s"}}
            onMouseEnter={e=>e.target.style.color="#6ee7f7"}
            onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.6)"}
          >{l}</a>
        ))}
      </div>
    </nav>
  );
}

const skills = [
  { icon:"⚙️", cat:"Languages", tags:[{l:"Java",a:1},{l:"JavaScript",a:1},{l:"C++"},{l:"Python"},{l:"C"}] },
  { icon:"🖥️", cat:"Frontend", tags:[{l:"React.js",a:1},{l:"Next.js",a:1},{l:"HTML5"},{l:"CSS3"},{l:"Bootstrap"}] },
  { icon:"🗄️", cat:"Backend & DB", tags:[{l:"Node.js",a:1},{l:"Spring Boot",a:1},{l:"MongoDB"},{l:"MySQL"}] },
  { icon:"🔧", cat:"Tools", tags:[{l:"Git/GitHub"},{l:"Socket.io"},{l:"DSA"},{l:"OOP"},{l:"REST APIs"},{l:"Maven"}] },
];

const projects = [
  { n:"01", title:"Talky — Real-time Chat", desc:"WhatsApp-like chat app with WebSocket architecture, user auth, avatars, emoji messaging, full-stack deployment on Render + Vercel.", stack:[{l:"React",a:1},{l:"Node.js",a:1},{l:"Socket.io",a:1},{l:"MongoDB"},{l:"Express"}] },
  { n:"02", title:"E-Commerce Platform", desc:"Responsive shopping platform with real-time billing updates, React state management, form validation, and smooth UX.", stack:[{l:"React",a:1},{l:"JavaScript"},{l:"HTML5"},{l:"CSS3"}] },
  { n:"03", title:"Heart Disease Prediction", desc:"Logistic Regression ML model integrated into a Django web app with Pandas processing and Matplotlib visualizations.", stack:[{l:"Python",a:1},{l:"Django",a:1},{l:"Pandas"},{l:"Matplotlib"}] },
  { n:"04", title:"Product Listing Page", desc:"Next.js 14 SSR product listing with CSS Modules and Fake Store API — clean component architecture and responsive design.", stack:[{l:"Next.js 14",a:1},{l:"CSS Modules"},{l:"SSR"},{l:"REST API"}] },
];

const achievements = [
  { icon:"🟡", title:"500+ Problems Solved", desc:"LeetCode & GeeksforGeeks" },
  { icon:"⭐", title:"5-Star HackerRank", desc:"C++, Python & Problem Solving badges" },
  { icon:"🟠", title:"2-Star CodeChef", desc:"Active competitive programming" },
  { icon:"☕", title:"Java Interview Ready", desc:"OOP, Multithreading, Java 8 features" },
];

const certs = [
  { icon:"☁️", name:"Oracle Cloud Infrastructure", issuer:"Oracle" },
  { icon:"🐍", name:"Python Certification", issuer:"Kaggle" },
  { icon:"🌐", name:"HTML & CSS Specialist", issuer:"Pearson VUE" },
  { icon:"🔒", name:"Cybersecurity & Data Science", issuer:"Cisco Networking Academy" },
];

const links = [
  { icon:"📧", label:"Email", val:"rizwan79271@gmail.com", href:"mailto:rizwan79271@gmail.com" },
  { icon:"💼", label:"LinkedIn", val:"sheik-rizwan-dev6", href:"https://www.linkedin.com/in/sheik-rizwan-dev6/" },
  { icon:"🐙", label:"GitHub", val:"Rizwansheik666", href:"https://github.com/Rizwansheik666" },
  { icon:"🧠", label:"LeetCode", val:"rizzu_984 · 500+ solved", href:"https://leetcode.com/u/rizzu_984/" },
  { icon:"🍴", label:"CodeChef", val:"rizzu_984 · 2-star", href:"https://www.codechef.com/users/rizzu_984" },
  { icon:"📱", label:"Phone", val:"+91 7095455984", href:"tel:7095455984" },
];

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [mouse, setMouse] = useState({x:0,y:0});
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onMouse = e => setMouse({x:e.clientX,y:e.clientY});
    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMouse);
    return () => { window.removeEventListener("scroll",onScroll); window.removeEventListener("mousemove",onMouse); };
  }, []);

  const C = "#6ee7f7"; // accent cyan
  const C2 = "#818cf8"; // accent indigo

  return (
    <div style={{background:"#080a12",color:"#e2e4ed",fontFamily:"'Space Grotesk',sans-serif",minHeight:"100vh",overflowX:"hidden"}}>
      {/* cursor glow */}
      <div style={{position:"fixed",pointerEvents:"none",zIndex:0,width:600,height:600,borderRadius:"50%",
        background:"radial-gradient(circle,rgba(110,231,247,0.045) 0%,transparent 70%)",
        left:mouse.x-300,top:mouse.y-300,transition:"left 0.12s,top 0.12s"}}/>

      <Nav scrolled={scrolled}/>

      {/* ── HERO ── */}
      <section style={{minHeight:"100vh",display:"grid",gridTemplateColumns:"1fr 1fr",alignItems:"center",
        padding:"120px 7vw 60px",gap:60,maxWidth:1300,margin:"0 auto",position:"relative",zIndex:1}}>
        <div>
          <SlideIn delay={0.1}>
            <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(110,231,247,0.08)",
              color:C,padding:"6px 16px",borderRadius:100,fontSize:"0.74rem",fontWeight:600,
              letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:28,border:`1px solid rgba(110,231,247,0.2)`}}>
              <span style={{width:7,height:7,borderRadius:"50%",background:C,display:"inline-block",
                animation:"pulse 2s infinite"}}/>
              Open to Work
            </div>
          </SlideIn>
          <SlideIn delay={0.2}>
            <h1 style={{fontSize:"clamp(2.6rem,5vw,4.2rem)",fontWeight:700,lineHeight:1.08,
              letterSpacing:"-0.03em",marginBottom:16}}>
              Sheik<br/>
              <span style={{background:`linear-gradient(135deg,${C},${C2})`,
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Rizwan</span>
            </h1>
          </SlideIn>
          <SlideIn delay={0.3}>
            <p style={{fontSize:"1rem",color:"rgba(255,255,255,0.55)",marginBottom:32,maxWidth:440,lineHeight:1.7}}>
              B.Tech CS Graduate · Java Developer · Full Stack Engineer building scalable software with clean code and sharp DSA foundations.
            </p>
          </SlideIn>
          <SlideIn delay={0.4}>
            <div style={{display:"flex",gap:40,marginBottom:40}}>
              {[{n:500,s:"+",l:"Problems Solved"},{n:5,s:"★",l:"HackerRank"},{n:4,s:"",l:"Certifications"}].map(st=>(
                <div key={st.l}>
                  <div style={{fontFamily:"monospace",fontSize:"1.8rem",fontWeight:700,color:"#fff",lineHeight:1}}>
                    <Counter target={st.n} suffix={st.s}/>
                  </div>
                  <div style={{fontSize:"0.7rem",color:"rgba(255,255,255,0.35)",textTransform:"uppercase",
                    letterSpacing:"0.07em",marginTop:4}}>{st.l}</div>
                </div>
              ))}
            </div>
          </SlideIn>
          <SlideIn delay={0.5}>
            <div style={{display:"flex",gap:12}}>
              <a href="#contact" style={{padding:"12px 26px",borderRadius:8,
                background:`linear-gradient(135deg,${C},${C2})`,
                color:"#080a12",fontWeight:700,fontSize:"0.9rem",textDecoration:"none"}}>Get in Touch</a>
              <a href="#projects" style={{padding:"12px 26px",borderRadius:8,
                border:"1px solid rgba(255,255,255,0.15)",
                color:"rgba(255,255,255,0.75)",fontWeight:600,fontSize:"0.9rem",textDecoration:"none"}}>View Projects</a>
            </div>
          </SlideIn>
        </div>
        <SlideIn delay={0.3} from="right">
          <div style={{display:"flex",justifyContent:"center"}}>
            <div style={{position:"relative",width:320,height:380}}>
              <div style={{position:"absolute",top:20,right:-20,width:"100%",height:"100%",
                border:`1.5px solid rgba(110,231,247,0.35)`,borderRadius:18,zIndex:0}}/>
              <img src={PHOTO} alt="Sheik Rizwan" style={{position:"relative",zIndex:1,width:"100%",
                height:"100%",objectFit:"cover",objectPosition:"top",borderRadius:18,filter:"brightness(0.95)"}}/>
              <div style={{position:"absolute",zIndex:2,bottom:-16,left:-16,background:"#0d1117",
                border:"1px solid rgba(110,231,247,0.2)",color:C,padding:"10px 16px",borderRadius:8,
                fontFamily:"monospace",fontSize:"0.72rem",lineHeight:1.6}}>
                const role =<br/>"SoftwareEngineer";
              </div>
            </div>
          </div>
        </SlideIn>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{padding:"80px 7vw",maxWidth:1300,margin:"0 auto",position:"relative",zIndex:1}}>
        <FadeUp><div style={{fontFamily:"monospace",fontSize:"0.72rem",color:C,letterSpacing:"0.1em",
          textTransform:"uppercase",marginBottom:8}}>Technical Stack</div>
          <h2 style={{fontSize:"clamp(1.6rem,3vw,2.4rem)",fontWeight:700,letterSpacing:"-0.02em",marginBottom:48}}>What I Build With</h2>
        </FadeUp>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:18}}>
          {skills.map((s,i)=>(
            <Pop key={s.cat} delay={i*0.1}>
              <SkillCard {...s} C={C}/>
            </Pop>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{margin:"0 5vw",padding:"60px 48px",
        background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",
        borderRadius:24,position:"relative",zIndex:1}}>
        <FadeUp><div style={{fontFamily:"monospace",fontSize:"0.72rem",color:C,letterSpacing:"0.1em",
          textTransform:"uppercase",marginBottom:8}}>Portfolio</div>
          <h2 style={{fontSize:"clamp(1.6rem,3vw,2.4rem)",fontWeight:700,letterSpacing:"-0.02em",marginBottom:48}}>Projects</h2>
        </FadeUp>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:22}}>
          {projects.map((p,i)=>(
            <FadeUp key={p.n} delay={i*0.12}>
              <ProjectCard {...p} C={C} C2={C2}/>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section id="achievements" style={{padding:"80px 7vw",maxWidth:1300,margin:"0 auto",position:"relative",zIndex:1}}>
        <FadeUp><div style={{fontFamily:"monospace",fontSize:"0.72rem",color:C,letterSpacing:"0.1em",
          textTransform:"uppercase",marginBottom:8}}>Track Record</div>
          <h2 style={{fontSize:"clamp(1.6rem,3vw,2.4rem)",fontWeight:700,letterSpacing:"-0.02em",marginBottom:48}}>Achievements</h2>
        </FadeUp>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:14,marginBottom:60}}>
          {achievements.map((a,i)=>(
            <FadeUp key={a.title} delay={i*0.1}>
              <div style={{display:"flex",alignItems:"flex-start",gap:14,background:"rgba(255,255,255,0.03)",
                border:"1px solid rgba(255,255,255,0.07)",borderRadius:12,padding:"18px 20px"}}>
                <span style={{fontSize:"1.5rem",flexShrink:0}}>{a.icon}</span>
                <div>
                  <div style={{fontWeight:600,fontSize:"0.9rem",color:"#fff",marginBottom:4}}>{a.title}</div>
                  <div style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.45)"}}>{a.desc}</div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp delay={0.1}><div style={{fontFamily:"monospace",fontSize:"0.72rem",color:C,letterSpacing:"0.1em",
          textTransform:"uppercase",marginBottom:8}}>Credentials</div>
          <h2 style={{fontSize:"clamp(1.4rem,2.5vw,2rem)",fontWeight:700,letterSpacing:"-0.02em",marginBottom:28}}>Certifications</h2>
        </FadeUp>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}}>
          {certs.map((c,i)=>(
            <Pop key={c.name} delay={i*0.08}>
              <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",
                borderRadius:10,padding:"16px 18px",display:"flex",alignItems:"center",gap:12}}>
                <span style={{fontSize:"1.4rem"}}>{c.icon}</span>
                <div>
                  <div style={{fontSize:"0.84rem",fontWeight:600,color:"#fff",lineHeight:1.4}}>{c.name}</div>
                  <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.35)",marginTop:2}}>{c.issuer}</div>
                </div>
              </div>
            </Pop>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{padding:"40px 5vw 80px",maxWidth:1300,margin:"0 auto",position:"relative",zIndex:1}}>
        <FadeUp>
          <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.07)",
            borderRadius:24,padding:"56px 48px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:48,alignItems:"center"}}>
            <div>
              <div style={{fontFamily:"monospace",fontSize:"0.72rem",color:C,letterSpacing:"0.1em",
                textTransform:"uppercase",marginBottom:8}}>{"Let's Connect"}</div>
              <h2 style={{fontSize:"clamp(1.6rem,3vw,2.4rem)",fontWeight:700,letterSpacing:"-0.02em",
                marginBottom:16,color:"#fff"}}>Open for Opportunities</h2>
              <p style={{fontSize:"0.95rem",color:"rgba(255,255,255,0.45)",lineHeight:1.7,marginBottom:28}}>
                Actively seeking entry-level roles in Software Engineering, Java Development, and Full Stack Development. Hyderabad, Bengaluru, or remote.
              </p>
              <a href="mailto:rizwan79271@gmail.com" style={{display:"inline-flex",padding:"12px 26px",borderRadius:8,
                background:`linear-gradient(135deg,${C},${C2})`,color:"#080a12",fontWeight:700,fontSize:"0.9rem",textDecoration:"none"}}>
                Email Me
              </a>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {links.map((l,i)=>(
                <FadeUp key={l.label} delay={i*0.07}>
                  <a href={l.href} target="_blank" rel="noreferrer"
                    style={{display:"flex",alignItems:"center",gap:12,textDecoration:"none",
                      color:"rgba(255,255,255,0.6)",padding:"12px 16px",borderRadius:10,
                      border:"1px solid rgba(255,255,255,0.07)",fontSize:"0.86rem",fontWeight:500,
                      background:"rgba(255,255,255,0.02)",transition:"all 0.2s"}}
                    onMouseEnter={e=>{e.currentTarget.style.background="rgba(110,231,247,0.06)";e.currentTarget.style.borderColor="rgba(110,231,247,0.25)";e.currentTarget.style.color="#fff";}}
                    onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.02)";e.currentTarget.style.borderColor="rgba(255,255,255,0.07)";e.currentTarget.style.color="rgba(255,255,255,0.6)";}}>
                    <span style={{fontSize:"1rem"}}>{l.icon}</span>
                    <span>
                      <span style={{fontWeight:600,color:"#fff",display:"block",fontSize:"0.84rem"}}>{l.label}</span>
                      <span style={{fontFamily:"monospace",fontSize:"0.72rem",opacity:0.5}}>{l.val}</span>
                    </span>
                  </a>
                </FadeUp>
              ))}
            </div>
          </div>
        </FadeUp>
      </section>

      <footer style={{textAlign:"center",padding:"32px",fontSize:"0.78rem",
        color:"rgba(255,255,255,0.2)",borderTop:"1px solid rgba(255,255,255,0.05)",position:"relative",zIndex:1}}>
        Sheik Rizwan · B.Tech CSE, Aditya College of Engineering · 2025
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Space Grotesk', sans-serif; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @media(max-width:760px){
          section[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important}
        }
      `}</style>
    </div>
  );
}

function SkillCard({ icon, cat, tags, C }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
      style={{background:hovered?"rgba(110,231,247,0.05)":"rgba(255,255,255,0.03)",
        border:`1px solid ${hovered?"rgba(110,231,247,0.3)":"rgba(255,255,255,0.08)"}`,
        borderRadius:14,padding:24,transition:"all 0.3s",
        transform:hovered?"translateY(-4px)":"translateY(0)",
        boxShadow:hovered?"0 12px 40px rgba(110,231,247,0.08)":"none"}}>
      <div style={{fontSize:"1.8rem",marginBottom:12}}>{icon}</div>
      <div style={{fontSize:"0.72rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.1em",
        color:"rgba(255,255,255,0.4)",marginBottom:12}}>{cat}</div>
      <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
        {tags.map(t=>(
          <span key={t.l} style={{background:t.a?"rgba(110,231,247,0.12)":"rgba(255,255,255,0.06)",
            color:t.a?C:"rgba(255,255,255,0.65)",padding:"4px 10px",borderRadius:6,fontSize:"0.78rem",fontWeight:500}}>{t.l}</span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ n, title, desc, stack, C, C2 }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
      style={{background:"rgba(255,255,255,0.03)",
        border:`1px solid ${hovered?"rgba(110,231,247,0.28)":"rgba(255,255,255,0.07)"}`,
        borderRadius:16,padding:28,position:"relative",overflow:"hidden",transition:"all 0.3s",
        transform:hovered?"translateY(-6px)":"translateY(0)",
        boxShadow:hovered?"0 20px 60px rgba(0,0,0,0.4)":"none"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:2,
        background:`linear-gradient(90deg,${C},${C2})`,
        transform:hovered?"scaleX(1)":"scaleX(0)",transformOrigin:"left",transition:"transform 0.4s"}}/>
      <div style={{fontFamily:"monospace",fontSize:"0.7rem",color:"rgba(255,255,255,0.3)",marginBottom:12}}>{n}</div>
      <h3 style={{fontSize:"1.1rem",fontWeight:700,marginBottom:10,color:"#fff"}}>{title}</h3>
      <p style={{fontSize:"0.86rem",color:"rgba(255,255,255,0.55)",lineHeight:1.65,marginBottom:20}}>{desc}</p>
      <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
        {stack.map(s=>(
          <span key={s.l} style={{background:s.a?"rgba(110,231,247,0.1)":"rgba(255,255,255,0.06)",
            color:s.a?C:"rgba(255,255,255,0.5)",padding:"3px 10px",borderRadius:6,fontSize:"0.76rem",fontWeight:500}}>{s.l}</span>
        ))}
      </div>
    </div>
  );
}
