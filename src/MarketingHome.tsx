import { ArrowRight, Bot, Check, CheckCircle2, Clock, Globe, MessageCircle, ShieldAlert, Sparkles, SprayCan, Star, TrendingUp, WandSparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function MarketingHome(){
 const navigate=useNavigate();

 return <div style={{background:'#ffffff',color:'#0f172a',fontFamily:'Inter, system-ui, sans-serif',minHeight:'100vh',display:'flex',flexDirection:'column'}}>
  {/* NAVBAR */}
  <header style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'20px 48px',borderBottom:'1px solid #f1f5f9',position:'sticky',top:0,background:'#ffffff',zIndex:100}}>
   <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
    <div style={{width:'36px',height:'36px',background:'#ef4444',color:'#fff',borderRadius:'10px',display:'flex',alignItems:'center',justifyContent:'center'}}><Sparkles size={20}/></div>
    <div><b style={{fontSize:'16px',display:'block',letterSpacing:'-0.3px'}}>FrontDesk AI</b><small style={{fontSize:'11px',color:'#64748b'}}>Autonomous Property Ops</small></div>
   </div>
   <div style={{display:'flex',alignItems:'center',gap:'16px'}}>
    <button onClick={()=>navigate('/dashboard')} style={{background:'transparent',border:'none',fontSize:'14px',fontWeight:500,color:'#475569',cursor:'pointer'}}>Features</button>
    <button onClick={()=>navigate('/dashboard')} style={{background:'transparent',border:'none',fontSize:'14px',fontWeight:500,color:'#475569',cursor:'pointer'}}>Pricing</button>
    <button onClick={()=>navigate('/dashboard')} style={{padding:'10px 18px',background:'#f1f5f9',border:'none',borderRadius:'8px',fontSize:'14px',fontWeight:600,color:'#0f172a',cursor:'pointer'}}>Sign in</button>
    <button onClick={()=>navigate('/dashboard')} style={{padding:'10px 18px',background:'#ef4444',border:'none',borderRadius:'8px',fontSize:'14px',fontWeight:600,color:'#fff',cursor:'pointer',display:'flex',alignItems:'center',gap:'6px'}}>Open Live Demo <ArrowRight size={15}/></button>
   </div>
  </header>

  {/* HERO SECTION */}
  <section style={{maxWidth:'1200px',margin:'0 auto',padding:'80px 24px 60px',textAlign:'center'}}>
   <div style={{display:'inline-flex',alignItems:'center',gap:'8px',padding:'6px 14px',background:'#fef2f2',color:'#dc2626',borderRadius:'20px',fontSize:'13px',fontWeight:600,marginBottom:'24px',border:'1px solid #fee2e2'}}>
    <Sparkles size={14}/> Autonomous AI Operations for Short-Term Rentals
   </div>
   <h1 style={{fontSize:'56px',lineHeight:1.15,fontWeight:800,letterSpacing:'-1.5px',marginBottom:'24px',color:'#0f172a'}}>
    Smarter hosting.<br/><span style={{color:'#ef4444'}}>Zero busywork.</span>
   </h1>
   <p style={{fontSize:'18px',color:'#475569',lineHeight:1.6,maxWidth:'680px',margin:'0 auto 40px'}}>
    FrontDesk AI handles routine guest inquiries and automated turnover dispatches on autopilot—while keeping you firmly in control of every important operational decision.
   </p>
   <div style={{display:'flex',justifyContent:'center',gap:'16px',marginBottom:'48px'}}>
    <button onClick={()=>navigate('/dashboard')} style={{padding:'16px 28px',background:'#ef4444',color:'#fff',border:'none',borderRadius:'12px',fontSize:'16px',fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:'8px',boxShadow:'0 10px 20px -5px rgba(239,68,68,0.4)'}}>
     <WandSparkles size={18}/> Explore the live demo
    </button>
    <button onClick={()=>document.getElementById('features')?.scrollIntoView({behavior:'smooth'})} style={{padding:'16px 28px',background:'#ffffff',color:'#0f172a',border:'1px solid #cbd5e1',borderRadius:'12px',fontSize:'16px',fontWeight:600,cursor:'pointer'}}>
     See how it works
    </button>
   </div>
   <div style={{display:'flex',justifyContent:'center',gap:'32px',fontSize:'14px',color:'#64748b',fontWeight:500}}>
    <span><Check size={16} style={{display:'inline',color:'#16a34a',marginRight:'6px'}}/> No integrations required</span>
    <span><Check size={16} style={{display:'inline',color:'#16a34a',marginRight:'6px'}}/> Realistic simulated data</span>
    <span><Check size={16} style={{display:'inline',color:'#16a34a',marginRight:'6px'}}/> Host-controlled guardrails</span>
   </div>
  </section>

  {/* APP PREVIEW CARD */}
  <section style={{maxWidth:'1000px',margin:'0 auto 80px',padding:'0 24px'}}>
   <div style={{background:'#ffffff',border:'1px solid #e2e8f0',borderRadius:'20px',boxShadow:'0 25px 50px -12px rgba(0,0,0,0.12)',overflow:'hidden'}}>
    <div style={{background:'#f8fafc',padding:'14px 20px',borderBottom:'1px solid #e2e8f0',display:'flex',alignItems:'center',gap:'8px'}}>
     <span style={{width:'12px',height:'12px',background:'#ef4444',borderRadius:'50%',display:'inline-block'}}/>
     <span style={{width:'12px',height:'12px',background:'#f59e0b',borderRadius:'50%',display:'inline-block'}}/>
     <span style={{width:'12px',height:'12px',background:'#10b981',borderRadius:'50%',display:'inline-block'}}/>
     <small style={{marginLeft:'auto',color:'#64748b',fontSize:'12px',fontWeight:600}}>frontdesk-ai.app/dashboard</small>
    </div>
    <div style={{padding:'32px',background:'#f8f9fc',display:'grid',gridTemplateColumns:'repeat(3, 1fr)',gap:'20px',textAlign:'left'}}>
     <div style={{background:'#fff',padding:'20px',borderRadius:'12px',border:'1px solid #e2e8f0'}}>
      <small style={{color:'#64748b',fontSize:'12px',fontWeight:600}}>ACTIVE PROPERTIES</small>
      <h3 style={{fontSize:'28px',fontWeight:800,marginTop:'4px',color:'#0f172a'}}>5</h3>
      <p style={{fontSize:'12px',color:'#16a34a',marginTop:'4px'}}>All automated & synced</p>
     </div>
     <div style={{background:'#fff',padding:'20px',borderRadius:'12px',border:'1px solid #e2e8f0'}}>
      <small style={{color:'#64748b',fontSize:'12px',fontWeight:600}}>GUEST INBOX STATUS</small>
      <h3 style={{fontSize:'28px',fontWeight:800,marginTop:'4px',color:'#7c3aed'}}>Autonomous</h3>
      <p style={{fontSize:'12px',color:'#64748b',marginTop:'4px'}}>Routine Q&A handled instantly</p>
     </div>
     <div style={{background:'#fff',padding:'20px',borderRadius:'12px',border:'1px solid #e2e8f0'}}>
      <small style={{color:'#64748b',fontSize:'12px',fontWeight:600}}>TURNOVER QUEUE</small>
      <h3 style={{fontSize:'28px',fontWeight:800,marginTop:'4px',color:'#e11d48'}}>1 Overdue</h3>
      <p style={{fontSize:'12px',color:'#e11d48',marginTop:'4px'}}>Auto-pings & escalation active</p>
     </div>
    </div>
   </div>
  </section>

  {/* FEATURES GRID SECTION */}
  <section id="features" style={{maxWidth:'1200px',margin:'0 auto 100px',padding:'0 24px'}}>
   <div style={{textAlign:'center',marginBottom:'60px'}}>
    <span style={{color:'#ef4444',fontSize:'13px',fontWeight:700,textTransform:'uppercase',letterSpacing:'1px',marginBottom:'8px',display:'block'}}>CORE CAPABILITIES</span>
    <h2 style={{fontSize:'36px',fontWeight:800,color:'#0f172a',letterSpacing:'-0.5px'}}>Built for hosts who value their time</h2>
    <p style={{color:'#64748b',fontSize:'16px',marginTop:'12px',maxWidth:'600px',margin:'12px auto 0'}}>Everything you need to automate guest communication and turnover operations without ever losing control.</p>
   </div>

   <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(350px, 1fr))',gap:'32px'}}>
    <div style={{background:'#ffffff',border:'1px solid #e2e8f0',padding:'36px',borderRadius:'16px',boxShadow:'0 4px 6px -1px rgba(0,0,0,0.02)'}}>
     <div style={{width:'48px',height:'48px',background:'#eff6ff',color:'#1d4ed8',borderRadius:'12px',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'24px'}}><MessageCircle size={24}/></div>
     <h3 style={{fontSize:'20px',fontWeight:700,color:'#0f172a',marginBottom:'12px'}}>AI Guest Concierge</h3>
     <p style={{color:'#64748b',fontSize:'15px',lineHeight:1.6}}>Reads verified property manuals and custom FAQs to answer guest questions instantly. Operates in fully autonomous mode or quiet suggestion review.</p>
    </div>

    <div style={{background:'#ffffff',border:'1px solid #e2e8f0',padding:'36px',borderRadius:'16px',boxShadow:'0 4px 6px -1px rgba(0,0,0,0.02)'}}>
     <div style={{width:'48px',height:'48px',background:'#f3e8ff',color:'#6b21a8',borderRadius:'12px',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'24px'}}><SprayCan size={24}/></div>
     <h3 style={{fontSize:'20px',fontWeight:700,color:'#0f172a',marginBottom:'12px'}}>Autonomous Cleaner Dispatch</h3>
     <p style={{color:'#64748b',fontSize:'15px',lineHeight:1.6}}>Detects checkouts and early departures, texts cleaners with exact deadlines and door codes, and auto-pings delayed turnovers.</p>
    </div>

    <div style={{background:'#ffffff',border:'1px solid #e2e8f0',padding:'36px',borderRadius:'16px',boxShadow:'0 4px 6px -1px rgba(0,0,0,0.02)'}}>
     <div style={{width:'48px',height:'48px',background:'#fff1f2',color:'#be123c',borderRadius:'12px',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'24px'}}><ShieldAlert size={24}/></div>
     <h3 style={{fontSize:'20px',fontWeight:700,color:'#0f172a',marginBottom:'12px'}}>Exception Escalation</h3>
     <p style={{color:'#64748b',fontSize:'15px',lineHeight:1.6}}>Refund requests, emergency maintenance, and unacknowledged cleaner delays are immediately escalated to your dashboard so a person makes the final call.</p>
    </div>
   </div>
  </section>

  {/* FOOTER */}
  <footer style={{marginTop:'auto',background:'#0f172a',color:'#94a3b8',padding:'60px 48px',borderTop:'1px solid #1e293b'}}>
   <div style={{maxWidth:'1200px',margin:'0 auto',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
    <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
     <div style={{width:'32px',height:'32px',background:'#ef4444',color:'#fff',borderRadius:'8px',display:'flex',alignItems:'center',justifyContent:'center'}}><Sparkles size={18}/></div>
     <b style={{color:'#fff',fontSize:'15px'}}>FrontDesk AI</b>
    </div>
    <p style={{fontSize:'13px'}}>© 2026 FrontDesk AI, Inc. All simulated rights reserved.</p>
   </div>
  </footer>
 </div>
}