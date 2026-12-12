import { useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, ArrowLeft, Bell, Building2, CalendarDays, Check, CheckCircle2, ChevronRight, CircleDollarSign, Clock3, CreditCard, Edit3, Home, House, Info, LayoutDashboard, Loader2, Menu, MessageCircle, MoreHorizontal, Plus, Search, Send, Settings, ShieldAlert, Sparkles, SprayCan, Star, TrendingDown, TrendingUp, WandSparkles, Wifi, X, Bot } from 'lucide-react'
import { conversations as seedConversations, properties as seedProperties, tasks as seedTasks } from './data'
import type { CleanerMsg, CleaningTask, Conversation, Property, TaskStatus } from './types'
import MarketingHome from './MarketingHome'
import { askCleanerAgent, askPropertyAgent } from './ai'

const money = (n:number) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)
const cleaners = ['Maya Chen','Elena Ruiz','Marcus Lee']

type AppState={
 properties:Property[];
 tasks:CleaningTask[];
 conversations:Conversation[];
 approvedRates:Record<number,number>;
 settings:{autoReply:boolean;autoCleaning:boolean;requirePricingApproval:boolean;signOff:string;hostName:string};
}

const initial:AppState={
 properties:seedProperties,
 tasks:seedTasks,
 conversations:seedConversations,
 approvedRates:{},
 settings:{autoReply:true,autoCleaning:true,requirePricingApproval:true,signOff:'Best, Alex',hostName:'Alex Morgan'}
}

function usePersistentState(){
 const [state,setState]=useState<AppState>(()=>{
  try{
   const parsed=JSON.parse(localStorage.getItem('frontdesk-state')||'null');
   if(!parsed)return initial;
   return {...initial,...parsed,settings:{...initial.settings,...(parsed.settings||{})}};
  }catch{return initial}
 })
 useEffect(()=>localStorage.setItem('frontdesk-state',JSON.stringify(state)),[state])
 return [state,setState] as const
}

function App(){
 const [state,setState]=usePersistentState(); const [toast,setToast]=useState(''); const [mobile,setMobile]=useState(false)
 const notify=(s:string)=>{setToast(s);window.setTimeout(()=>setToast(''),3000)}
 return <Routes>
  <Route path="/" element={<MarketingHome/>}/>
  <Route path="/*" element={<div className="app-shell">
   <Sidebar open={mobile} close={()=>setMobile(false)} state={state}/>
   <main className="main"><Topbar open={()=>setMobile(true)} state={state}/><div className="page-wrap">
    <Routes>
    <Route path="/dashboard" element={<Dashboard state={state} notify={notify}/>}/>
    <Route path="/properties" element={<Properties properties={state.properties}/>}/>
    <Route path="/properties/:id" element={<PropertyDetail state={state} setState={setState} notify={notify}/>}/>
    <Route path="/messages" element={<Messages state={state} setState={setState} notify={notify}/>}/>
    <Route path="/cleaning" element={<Cleaning state={state} setState={setState} notify={notify}/>}/>
    <Route path="/pricing" element={<Pricing state={state} setState={setState} notify={notify}/>}/>
    <Route path="/billing" element={<Billing state={state} notify={notify}/>}/>
    <Route path="/settings" element={<SettingsPage state={state} setState={setState} notify={notify}/>}/>
    <Route path="*" element={<Dashboard state={state} notify={notify}/>}/>
    </Routes>
   </div></main>{toast&&<div className="toast"><CheckCircle2 size={19}/>{toast}</div>}
  </div>}/>
 </Routes>
}

const nav=[['/dashboard','Dashboard',LayoutDashboard],['/properties','Properties',Building2],['/messages','Guest Messages',MessageCircle],['/cleaning','Cleaning Tasks',SprayCan],['/pricing','Smart Pricing',CircleDollarSign],['/billing','Billing & Plan',CreditCard],['/settings','Settings',Settings]] as const

function Sidebar({open,close,state}:{open:boolean;close:()=>void;state:AppState}){
 const aiReviewCount = state.conversations.filter(c => c.unread && !c.escalated).length;
 const msgEscalatedCount = state.conversations.filter(c => c.escalated).length;
 const cleaningEscalatedCount = state.tasks.filter(t => t.escalated).length;

 return <><div className={'scrim '+(open?'show':'')} onClick={close}/><aside className={'sidebar '+(open?'open':'')} style={{width:'245px',flexShrink:0}}>
 <div className="brand"><div className="brand-mark"><Sparkles size={20}/></div><div><b>FrontDesk AI</b><span>Smarter Hosting, Less Work.</span></div><button className="icon-btn mobile-only" onClick={close}><X/></button></div>
 <nav style={{whiteSpace:'nowrap'}}>{nav.map(([to,label,Icon])=><NavLink key={to} to={to} onClick={close} className={({isActive})=>isActive?'active':''} style={{display:'flex',alignItems:'center',gap:'10px',padding:'10px 12px'}}>
  <Icon size={19} style={{flexShrink:0}}/>
  <span style={{fontSize:'14px',fontWeight:500,letterSpacing:'-0.01em'}}>{label}</span>
  {label==='Guest Messages' && (aiReviewCount > 0 || msgEscalatedCount > 0) && (
   <div style={{marginLeft:'auto',display:'flex',gap:'4px',alignItems:'center',flexShrink:0}}>
    {aiReviewCount > 0 && <span style={{display:'inline-flex',alignItems:'center',justifyContent:'center',minWidth:'18px',height:'18px',padding:'0 5px',borderRadius:'9px',background:'#ef4444',color:'#fff',fontSize:'11px',fontWeight:600}} title="AI replies or drafts to review">{aiReviewCount}</span>}
    {msgEscalatedCount > 0 && <span style={{display:'inline-flex',alignItems:'center',justifyContent:'center',minWidth:'18px',height:'18px',padding:'0 5px',borderRadius:'9px',background:'#7c3aed',color:'#fff',fontSize:'11px',fontWeight:600}} title="Escalated to host">{msgEscalatedCount}</span>}
   </div>
  )}
  {label==='Cleaning Tasks' && cleaningEscalatedCount > 0 && (
   <span style={{marginLeft:'auto',display:'inline-flex',alignItems:'center',justifyContent:'center',minWidth:'18px',height:'18px',padding:'0 5px',borderRadius:'9px',background:'#7c3aed',color:'#fff',fontSize:'11px',fontWeight:600,flexShrink:0}} title="Cleaner escalation needs host">{cleaningEscalatedCount}</span>
  )}
 </NavLink>)}</nav>
 <div className="sidebar-demo"><Sparkles size={18}/><b>Demo workspace</b><span>All data is simulated and stays in this browser.</span></div>
 <div className="profile"><div className="avatar coral">AM</div><div><b>{state.settings.hostName}</b><span>Portfolio host</span></div><MoreHorizontal size={20}/></div>
 </aside></>
}

function Topbar({open,state}:{open:()=>void;state:AppState}){const [q,setQ]=useState('');const n=useNavigate();const results=useMemo(()=>{if(!q.trim())return[];const x=q.toLowerCase();return [
 ...state.properties.filter(p=>(p.name+p.location).toLowerCase().includes(x)).map(p=>({title:p.name,sub:p.location,path:'/properties/'+p.id,icon:Building2})),
 ...state.conversations.filter(c=>c.guest.toLowerCase().includes(x)).map(c=>({title:c.guest,sub:'Guest conversation',path:'/messages',icon:MessageCircle})),
 ...state.tasks.filter(t=>{const p=state.properties.find(p=>p.id===t.propertyId);return (p?.name+t.cleaner+t.status).toLowerCase().includes(x)}).slice(0,4).map(t=>({title:state.properties.find(p=>p.id===t.propertyId)?.short||'Cleaning task',sub:`${t.cleaner} · ${t.status}`,path:'/cleaning',icon:SprayCan}))
 ].slice(0,7)},[q,state]);const go=(path:string)=>{n(path);setQ('')};return <header className="topbar"><button className="icon-btn menu-btn" onClick={open}><Menu/></button><div className="top-search working"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&results[0])go(results[0].path)}} placeholder="Search properties, guests, tasks…"/>{q&&<button className="search-clear" onClick={()=>setQ('')}><X/></button>}{q&&<div className="global-results">{results.length?results.map((r,i)=>{const Icon=r.icon;return <button key={r.title+i} onClick={()=>go(r.path)}><span><Icon/></span><p><b>{r.title}</b><small>{r.sub}</small></p><ChevronRight/></button>}):<div className="no-results"><Search/>No matches for “{q}”</div>}</div>}</div><div className="top-actions"><NavLink to="/" className="site-link">View website</NavLink><span className="demo-pill"><span/>Live demo</span><button className="icon-btn has-dot" onClick={()=>n('/dashboard')}><Bell size={20}/></button><div className="avatar small">AM</div></div></header>}

function PageHead({eyebrow,title,desc,actions}:{eyebrow?:string;title:string;desc:string;actions?:React.ReactNode}){return <div className="page-head"><div>{eyebrow&&<span className="eyebrow">{eyebrow}</span>}<h1>{title}</h1><p>{desc}</p></div>{actions&&<div className="head-actions">{actions}</div>}</div>}
function Badge({children,tone='gray'}:{children:React.ReactNode;tone?:string}){return <span className={'badge '+tone}>{children}</span>}
function Empty({icon:Icon=CheckCircle2,title,text}:{icon?:typeof CheckCircle2;title:string;text:string}){return <div className="empty"><div><Icon/></div><b>{title}</b><span>{text}</span></div>}

const tours=[
 {title:'Your portfolio at a glance',text:'See bookings, arrivals, messages, and operational risks across every property from one calm workspace.',icon:Building2,path:'/properties'},
 {title:'AI-assisted guest communication',text:'Answer routine questions instantly using accurate information stored for each property—while you stay in control.',icon:MessageCircle,path:'/messages'},
 {title:'Cleaning coordination on autopilot',text:'A checkout can create and assign the next turnover task in seconds, eliminating manual follow-up.',icon:SprayCan,path:'/cleaning'},
 {title:'Exceptions rise to the top',text:'Refunds, unusual requests, and overdue turns are escalated clearly so a person can make the right call.',icon:ShieldAlert,path:'/'},
 {title:'Transparent pricing guidance',text:'Simple, explainable rules suggest rate changes. Nothing goes live until the host approves.',icon:TrendingUp,path:'/pricing'}
]
function DemoTour({close}:{close:()=>void}){const [i,setI]=useState(0);const n=useNavigate();const t=tours[i];const Icon=t.icon;return <div className="modal-back"><div className="tour-modal"><div className="tour-top"><span>Investor demo tour</span><button className="icon-btn" onClick={close}><X/></button></div><div className="tour-progress">{tours.map((_,x)=><i key={x} className={x<=i?'on':''}/>)}</div><div className="tour-visual"><Icon size={34}/><span>Step {i+1} of {tours.length}</span></div><h2>{t.title}</h2><p>{t.text}</p><div className="tour-benefit"><Sparkles size={17}/><span><b>The value:</b> Automate routine tasks. Keep hosts in control.</span></div><div className="modal-actions"><button className="btn secondary" disabled={!i} onClick={()=>setI(i-1)}>Back</button><button className="btn primary" onClick={()=>{if(i===tours.length-1){close();n(t.path)}else{n(t.path);setI(i+1)}}}>{i===tours.length-1?'Finish tour':'Explore & continue'}</button></div></div></div>}

function Dashboard({state,notify}:{state:AppState;notify:(s:string)=>void}){const [tour,setTour]=useState(false);const n=useNavigate(); const overdue=state.tasks.filter(t=>t.status==='Overdue'); const attention=state.conversations.filter(c=>c.escalated||c.unread&&!c.resolved)
 const stats=[['Total properties','5','Across California',Building2,'rose','/properties'],['Active bookings','7','3 arrivals this week',CalendarDays,'blue','/properties'],['Pending cleaning',String(state.tasks.filter(t=>t.status!=='Completed').length),`${overdue.length} overdue`,SprayCan,'amber','/cleaning'],['Messages to review',String(attention.length),'Live inbox status',MessageCircle,'violet','/messages']] as const
 return <><PageHead eyebrow="MONDAY, NOVEMBER 23" title={`Good morning, ${state.settings.hostName.split(' ')[0]}`} desc="Here’s what’s happening across your portfolio today." actions={<button className="btn primary" onClick={()=>setTour(true)}><WandSparkles size={18}/> Start demo tour</button>}/>
  <div className="stats-grid">{stats.map(([a,b,c,I,t,path])=><button className="stat-card" key={a} onClick={()=>n(path)}><div className={'stat-icon '+t}><I/></div><span>{a}</span><strong>{b}</strong><small>{c}</small><ChevronRight size={18}/></button>)}</div>
  <section className="attention">
   <div className="section-title">
    <div><span className="alert-icon"><AlertCircle/></span><div><h2>Needs your attention</h2><p>Exceptions FrontDesk AI won’t handle without you.</p></div></div>
    <Badge tone="rose">{overdue.length+attention.length} open exceptions</Badge>
   </div>
   <div className="attention-list">
    <button onClick={()=>n('/cleaning')}><span className="issue-icon overdue"><Clock3/></span><div><b>Cleaning is 38 minutes overdue</b><span>San Diego Coastal Loft · Automated delay ping sent to Maya Chen</span></div><span style={{width:'8px',height:'8px',borderRadius:'50%',backgroundColor:'#ef4444',flexShrink:0}}/><ChevronRight/></button>
    <button onClick={()=>n('/messages')}><span className="issue-icon"><MessageCircle/></span><div><b>Guest requested a refund</b><span>Ava at San Diego Coastal Loft · Host decision required</span></div><span style={{width:'8px',height:'8px',borderRadius:'50%',backgroundColor:'#f59e0b',flexShrink:0}}/><ChevronRight/></button>
    <button onClick={()=>n('/cleaning')}><span className="issue-icon special"><SprayCan/></span><div><b>Cleaner Unresponsive</b><span>Coastal Loft · Automated ping unacknowledged by cleaner</span></div><span style={{width:'8px',height:'8px',borderRadius:'50%',backgroundColor:'#7c3aed',flexShrink:0}}/><ChevronRight/></button>
   </div>
  </section>
  <div className="dashboard-grid"><section className="panel span2"><div className="section-title"><div><div><h2>Today’s arrivals & departures</h2><p>A smooth handoff, hour by hour.</p></div></div><button className="text-btn" onClick={()=>n('/properties')}>View stays</button></div><div className="timeline">
    <div><time>11:00<span>AM</span></time><i className="out"/><img src={state.properties[1].image}/><p><b>Guest checkout</b><span>San Diego Coastal Loft · Daniel & 2 guests</span></p><Badge>Departing</Badge></div>
    <div><time>2:30<span>PM</span></time><i className="clean"/><div className="task-mini"><SprayCan/></div><p><b>Cleaning deadline</b><span>San Diego Coastal Loft · Maya Chen</span></p><Badge tone="rose">Overdue</Badge></div>
    <div><time>3:00<span>PM</span></time><i className="in"/><img src={state.properties[0].image}/><p><b>Guest check-in</b><span>Oceanview Retreat · Sophia & 3 guests</span></p><Badge tone="green">On track</Badge></div>
   </div></section>
   <section className="panel"><div className="section-title"><div><div><h2>Cleaning progress</h2><p>Today’s turnovers</p></div></div><button className="text-btn" onClick={()=>n('/cleaning')}>Manage</button></div><div className="donut-row"><div className="donut"><span>75%<small>ready</small></span></div><div className="legend"><p><i className="green"/>Completed <b>{state.tasks.filter(t=>t.status==='Completed').length}</b></p><p><i className="blue"/>In progress <b>{state.tasks.filter(t=>t.status==='In Progress').length}</b></p><p><i className="rose"/>Overdue <b>{overdue.length}</b></p></div></div><button className="btn secondary full" onClick={()=>n('/messages')}><MessageCircle size={17}/> Simulate guest checkout</button></section>
  </div>
  <section className="panel property-strip"><div className="section-title"><div><div><h2>Your properties</h2><p>Performance and next steps at a glance.</p></div></div><button className="text-btn" onClick={()=>n('/properties')}>View all properties</button></div><div className="mini-properties">{state.properties.slice(0,4).map(p=><button key={p.id} onClick={()=>n('/properties/'+p.id)}><div className="image-wrap"><img src={p.image}/><Badge tone={p.status==='Occupied'?'rose':'green'}>{p.status}</Badge></div><div><b>{p.short}</b><span>{p.location.split(',')[0]} · {p.occupancy}% occupied</span><strong>{money(p.rate)}<small>/ night</small></strong></div></button>)}</div></section>
  {tour&&<DemoTour close={()=>{setTour(false);notify('Demo tour completed')}}/>}</>}

function Properties({properties}:{properties:Property[]}){const [q,setQ]=useState('');const [filter,setFilter]=useState('All');const n=useNavigate();const shown=properties.filter(p=>(filter==='All'||p.status===filter)&&(p.name+p.location).toLowerCase().includes(q.toLowerCase()))
 return <><PageHead eyebrow="PORTFOLIO" title="Properties" desc="Manage every detail your guests and operations team need." actions={<button className="btn primary" onClick={()=>alert('The MVP ships with five polished demo properties.')}><Plus size={18}/> Add property</button>}/><div className="toolbar"><div className="search-box"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by name or location"/></div><div className="segments">{['All','Occupied','Available'].map(x=><button className={filter===x?'on':''} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div></div>
 <div className="properties-grid">{shown.map(p=><article className="property-card" key={p.id} onClick={()=>n('/properties/'+p.id)}><div className="property-image"><img src={p.image}/><Badge tone={p.status==='Occupied'?'rose':'green'}>{p.status}</Badge><button className="round-btn"><MoreHorizontal/></button></div><div className="property-body"><div><h3>{p.name}</h3><p>{p.location}</p></div><strong>{money(p.rate)}<span> / night</span></strong><div className="occupancy"><span><i style={{width:p.occupancy+'%'}}/> </span><b>{p.occupancy}% occupancy</b></div><div className="property-meta"><p><span>Next check-in</span><b>{p.nextCheckIn}</b></p><p><span>Cleaning</span><Badge tone={p.cleaning==='Due today'?'rose':p.cleaning==='Ready'?'green':'blue'}>{p.cleaning}</Badge></p></div></div></article>)}</div>{!shown.length&&<Empty icon={Search} title="No properties found" text="Try changing your search or status filter."/>}</>}

function PropertyDetail({state,setState,notify}:{state:AppState;setState:React.Dispatch<React.SetStateAction<AppState>>;notify:(s:string)=>void}){const {id}=useParams();const n=useNavigate();const p=state.properties.find(x=>x.id===Number(id))||state.properties[0];const [edit,setEdit]=useState(false);const [draft,setDraft]=useState(p)
 const save=()=>{setState(s=>({...s,properties:s.properties.map(x=>x.id===p.id?draft:x)}));setEdit(false);notify('Property details saved locally')}
 return <><button className="back-btn" onClick={()=>n('/properties')}><ArrowLeft/> Back to properties</button><div className="detail-hero"><img src={p.image}/><div className="detail-overlay"><Badge tone="green">{p.status}</Badge><h1>{p.name}</h1><p>{p.location}</p></div><button className="btn white" onClick={()=>setEdit(true)}><Edit3/> Edit property</button></div>
 <div className="detail-grid"><div className="detail-main"><section className="panel"><div className="section-title"><div><div><h2>Property overview</h2><p>{p.guests} guests · {p.beds} beds · {p.baths} baths</p></div></div><strong className="big-rate">{money(p.rate)}<small>/ night</small></strong></div><p className="description">{p.description}</p><div className="amenities">{p.amenities.map((a,i)=><span key={a}>{i===5?<Wifi/>:<Check/>}{a}</span>)}</div></section>
 <section className="panel info-sections"><h2>Guest essentials</h2>
  <div><span className="info-icon" style={{display:'flex',alignItems:'center',justifyContent:'center'}}><Wifi size={20}/></span><p><b>Wi-Fi network</b><span>{p.wifi}</span><small>Password: {p.wifiPassword}</small></p></div>
  <div><span className="info-icon" style={{display:'flex',alignItems:'center',justifyContent:'center'}}><House size={20}/></span><p><b>Check-in & smart lock</b><span>{p.checkIn}</span><small>{p.lock}</small></p></div>
  <div><span className="info-icon" style={{display:'flex',alignItems:'center',justifyContent:'center'}}><Building2 size={20}/></span><p><b>Parking</b><span>{p.parking}</span></p></div>
  <div><span className="info-icon" style={{display:'flex',alignItems:'center',justifyContent:'center'}}><Info size={20}/></span><p><b>House rules</b><span>{p.rules}</span></p></div>
 </section></div>
 <aside><section className="panel booking-card"><h2>Upcoming stay</h2><div className="guest-card"><div className="avatar blue">ST</div><p><b>Sophia Turner</b><span>4 guests · 3 nights</span></p></div><div className="date-pair"><p><span>CHECK-IN</span><b>{p.nextCheckIn}</b></p><p><span>CHECK-OUT</span><b>{p.nextCheckOut}</b></p></div><hr/><p className="price-row"><span>Booking total</span><b>{money(p.rate*3+190)}</b></p></section><section className="panel"><h2>Turnover notes</h2><p className="description">{p.cleaningInstructions}</p><Badge tone={p.cleaning==='Due today'?'rose':'blue'}>{p.cleaning}</Badge></section></aside></div>
 {edit&&<div className="modal-back"><div className="modal wide"><div className="modal-head"><div><h2>Edit property</h2><p>Changes are saved in this browser.</p></div><button className="icon-btn" onClick={()=>setEdit(false)}><X/></button></div><div className="form-grid"><label>Property name<input value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})}/></label><label>Nightly rate<input type="number" value={draft.rate} onChange={e=>setDraft({...draft,rate:+e.target.value})}/></label><label>Wi-Fi network<input value={draft.wifi} onChange={e=>setDraft({...draft,wifi:e.target.value})}/></label><label>Wi-Fi password<input value={draft.wifiPassword} onChange={e=>setDraft({...draft,wifiPassword:e.target.value})}/></label><label className="full-field">Parking instructions<textarea value={draft.parking} onChange={e=>setDraft({...draft,parking:e.target.value})}/></label><label className="full-field">Check-in instructions<textarea value={draft.checkIn} onChange={e=>setDraft({...draft,checkIn:e.target.value})}/></label><label className="full-field">Custom Host Notes & FAQs (Read by AI)<textarea value={draft.customNotes || ''} onChange={e=>setDraft({...draft,customNotes:e.target.value})} placeholder="Add custom FAQs like trash instructions, pool rules, etc." rows={3}/></label></div><div className="modal-actions"><button className="btn secondary" onClick={()=>setEdit(false)}>Cancel</button><button className="btn primary" onClick={save}>Save changes</button></div></div></div>}</>}

function Messages({state,setState,notify}:{state:AppState;setState:React.Dispatch<React.SetStateAction<AppState>>;notify:(s:string)=>void}){
 const [selected,setSelected]=useState(state.conversations[0].id);
 const [filterTab,setFilterTab]=useState<'All'|'Unread'|'Escalated'>('All');
 const [draft,setDraft]=useState('');
 const [guestSimInput,setGuestSimInput]=useState('');
 const [aiThinking,setAiThinking]=useState(false);
 const [query,setQuery]=useState('');

 const isAutoMode = state.settings.autoReply;
 const hostSignOff = state.settings.signOff;
 const c=state.conversations.find(x=>x.id===selected) || state.conversations[0];
 const p=state.properties.find(x=>x.id===c.propertyId)!;

 const updateConv=(convId:number,patch:Partial<Conversation>)=>
  setState(s=>({...s,conversations:s.conversations.map(x=>x.id===convId?{...x,...patch}:x)}));

 const handleGuestMessage=async()=>{
  if(!guestSimInput.trim()||aiThinking)return;
  const text=guestSimInput.trim();
  setGuestSimInput('');

  const guestMsg={id:Date.now(),from:'guest' as const,text,time:'Just now'};
  const updatedMessages=[...c.messages,guestMsg];

  updateConv(c.id,{messages:updatedMessages,unread:true,suggestedDraft:undefined});
  setAiThinking(true);

  try{
   const aiResult=await askPropertyAgent({...c, messages:updatedMessages},p,hostSignOff);
   const replyText=aiResult.replyText || `I've noted your request and will get back to you shortly.\n\n${hostSignOff}`;

   if(aiResult.isEarlyCheckout){
    const assignedCleaner=cleaners[p.id % cleaners.length];
    const deadline='Today, 3:00 PM';
    const smsText=`Hi ${assignedCleaner.split(' ')[0]}, guest at ${p.short} just checked out early! Turnover due by ${deadline}. Door code: ${p.lock}. Please reply when you arrive at the property.`;
    const newTask:CleaningTask={
     id:Date.now()+2,
     propertyId:p.id,
     cleaner:assignedCleaner,
     checkout:'Early Checkout (Guest SMS)',
     deadline,
     instructions:p.cleaningInstructions,
     status:'Pending',
     autoMessageSent:smsText,
     smsThread:[{id:Date.now()+3,from:'ai',text:smsText,time:'Just now'}],
     unread:true
    };

    if(isAutoMode){
     const aiMsg={id:Date.now()+1,from:'ai' as const,text:replyText,time:'Just now'};
     setState((s: AppState)=>({
      ...s,
      tasks:[newTask,...s.tasks],
      conversations:s.conversations.map((x): Conversation=>x.id===c.id?{...x,messages:[...updatedMessages,aiMsg],unread:true,aiHandled:true,escalated:false}:x)
     }));
    }else{
     setState((s: AppState)=>({
      ...s,
      tasks:[newTask,...s.tasks],
      conversations:s.conversations.map((x): Conversation=>x.id===c.id?{...x,messages:updatedMessages,unread:true,suggestedDraft:replyText}:x)
     }));
     notify('Push notification: AI drafted reply for approval');
    }
    return;
   }

   if(aiResult.canAnswerFromGuide && aiResult.replyText){
    if(isAutoMode){
     const aiMsg={id:Date.now()+1,from:'ai' as const,text:replyText,time:'Just now'};
     updateConv(c.id,{
      messages:[...updatedMessages,aiMsg],
      unread:true,
      aiHandled:true,
      escalated:false,
      suggestedDraft:undefined
     });
    }else{
     updateConv(c.id,{
      messages:updatedMessages,
      unread:true,
      aiHandled:false,
      escalated:false,
      suggestedDraft:replyText
     });
     notify('Push notification: AI drafted reply waiting for host approval');
    }
   }else{
    if(isAutoMode){
     const aiMsg={id:Date.now()+1,from:'ai' as const,text:replyText,time:'Just now'};
     updateConv(c.id,{
      messages:[...updatedMessages,aiMsg],
      unread:true,
      aiHandled:true,
      escalated:true,
      suggestedDraft:undefined
     });
    }else{
     updateConv(c.id,{
      messages:updatedMessages,
      unread:true,
      aiHandled:false,
      escalated:true,
      suggestedDraft:replyText
     });
     notify('Push notification: AI drafted escalation reply for approval');
    }
    notify(`Escalated to host: ${aiResult.escalationReason||'Needs human review'}`);
   }
  }catch(err){
   notify('AI error: Check your API key and restart server');
  }finally{
   setAiThinking(false);
  }
 };

 const approveDraft=()=>{
  if(!c.suggestedDraft)return;
  const approvedMsg={id:Date.now(),from:'host' as const,text:c.suggestedDraft,time:'Just now'};
  updateConv(c.id,{
   messages:[...c.messages,approvedMsg],
   unread:false,
   escalated:false,
   resolved:true,
   suggestedDraft:undefined
  });
  notify('Suggested reply approved & sent');
 };

 const sendHostReply=()=>{
  if(!draft.trim())return;
  const cleanDraft = draft.trim();
  const finalHostText = hostSignOff ? `${cleanDraft}\n\n${hostSignOff}` : cleanDraft;
  updateConv(c.id,{unread:false,escalated:false,resolved:true,suggestedDraft:undefined,messages:[...c.messages,{id:Date.now(),from:'host',text:finalHostText,time:'Just now'}]});
  setDraft('');
  notify('Host reply sent & thread resolved');
 };

 const filteredConversations = state.conversations.filter(x => {
  const matchesQuery = x.guest.toLowerCase().includes(query.toLowerCase());
  if (!matchesQuery) return false;
  if (filterTab === 'Unread') return x.unread && !x.escalated;
  if (filterTab === 'Escalated') return x.escalated;
  return true;
 });

 return <>
  <PageHead eyebrow="AI GUEST CONCIERGE" title="Guest messages" desc={isAutoMode ? "Autonomous mode active: AI answers routine questions automatically and leaves threads unread for quiet review." : "Quiet suggestion mode active: AI drafts replies for your approval before sending."}/>
  <div className="inbox">
   <aside className="conversation-list">
    <div className="inbox-search"><Search/><input placeholder="Search conversations" value={query} onChange={e=>setQuery(e.target.value)}/></div>
    <div className="conversation-filter">
     {(['All','Unread','Escalated'] as const).map(tab => (
      <button key={tab} className={filterTab===tab?'on':''} onClick={()=>setFilterTab(tab)}>{tab}</button>
     ))}
    </div>
    {filteredConversations.map(x=>{
     const pr=state.properties.find(y=>y.id===x.propertyId)!;
     return <button key={x.id} className={x.id===c.id?'selected':''} onClick={()=>{setSelected(x.id);setDraft('')}}>
      <div className="avatar">{x.avatar}</div>
      <div>
       <p><b>{x.guest}</b><time>{x.messages.at(-1)?.time}</time></p>
       <span>{pr.short} {x.aiHandled&&'· 🤖 AI Sent'} {x.suggestedDraft&&'· 📝 Draft Ready'}</span>
       <small>{x.messages.at(-1)?.text}</small>
      </div>
      {x.escalated ? (
       <i style={{background:'#7c3aed'}} title="Escalated — needs host reply"/>
      ) : x.unread ? (
       <i style={{background:'#ef4444'}} title="Unread for host review"/>
      ) : null}
     </button>
    })}
   </aside>

   <section className="chat">
    <header style={{minHeight:'68px',alignItems:'center'}}>
     <div className="avatar">{c.avatar}</div>
     <div style={{minWidth:0,flex:1}}>
      <b style={{display:'block',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{c.guest}</b>
      <span style={{display:'block',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>
       {p.short} · {c.escalated ? 'Needs Host Review' : c.suggestedDraft ? 'Draft Ready for Approval' : c.unread ? 'Unread AI Reply' : 'Reviewed'}
      </span>
     </div>
     <div className="chat-actions" style={{flexShrink:0}}>
      {c.aiHandled&&<Badge tone="violet"><Bot size={13}/> AI Replied</Badge>}
      {c.escalated&&<Badge tone="rose">Escalated</Badge>}
      {(c.unread || c.escalated)&&<button className="btn secondary small-btn" onClick={()=>{updateConv(c.id,{unread:false,escalated:false,resolved:true});notify('Marked as reviewed')}}><Check/> Mark reviewed</button>}
     </div>
    </header>

    <div className="messages" style={{overflowY:'auto',maxHeight:'55vh',flexGrow:1}}>
     <div className="date-divider"><span>Today</span></div>
     {c.messages.map(m=><div className={'bubble-row '+(m.from==='guest'?'guest':'host')} key={m.id}>
      {m.from==='guest'&&<div className="avatar tiny">{c.avatar}</div>}
      <div className="bubble" style={m.from==='ai'?{background:'#6c3ce9'}:{}}>
       {m.from==='ai'&&<small style={{display:'block',fontSize:'8px',opacity:0.85,marginBottom:'4px'}}>✨ FrontDesk AI (Sent Automatically)</small>}
       <p style={{whiteSpace:'pre-wrap'}}>{m.text}</p>
       <time>{m.time}</time>
      </div>
     </div>)}
     {aiThinking&&<div className="generating"><Loader2/> FrontDesk AI is reading {p.short}'s guide & checking intent…</div>}
     {c.escalated&&<div className="escalation"><ShieldAlert/><p><b>Needs Host Attention</b><span>This topic isn't in the property guide or requires host approval.</span></p></div>}
     {c.suggestedDraft&&(
      <div className="ai-card" style={{marginTop:'12px',background:'#faf5ff',borderColor:'#d8b4fe'}}>
       <div className="ai-card-head">
        <span style={{color:'#7c3aed'}}><Sparkles/> AI Suggested Draft (Quiet Suggestion Mode)</span>
        <small>Not sent yet — review & approve</small>
       </div>
       <textarea value={c.suggestedDraft} onChange={e=>updateConv(c.id,{suggestedDraft:e.target.value})} rows={2}/>
       <div className="ai-actions">
        <button className="btn secondary small-btn" onClick={()=>updateConv(c.id,{suggestedDraft:undefined})}>Dismiss</button>
        <button className="btn primary small-btn" onClick={approveDraft}><Send size={13}/> Approve & Send</button>
       </div>
      </div>
     )}
    </div>

    <div className="composer">
     <div className="ai-card" style={{background:'#f0f7ff',borderColor:'#b8daff'}}>
      <div className="ai-card-head">
       <span style={{color:'#1a56db'}}><MessageCircle/> Simulate Incoming Guest Text</span>
       <small>Try: "We just checked out early!" or ask a property question</small>
      </div>
      <div className="send-row" style={{marginTop:'8px'}}>
       <input value={guestSimInput} onChange={e=>setGuestSimInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleGuestMessage()} placeholder={`Type as ${c.guest.split(' ')[0]}...`}/>
       <button className="btn primary small-btn" onClick={handleGuestMessage} disabled={!guestSimInput.trim()||aiThinking}>Send as Guest</button>
      </div>
     </div>

     <div className="send-row">
      <input value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>e.key==='Enter'&&sendHostReply()} placeholder={`Manual host reply (appends "${hostSignOff}")…`}/>
      <button className="send-btn" onClick={sendHostReply} disabled={!draft.trim()}><Send/></button>
     </div>
    </div>
   </section>

   <aside className="guest-context">
    <h3>Stay details</h3><img src={p.image}/><b>{p.short}</b><span>{p.location}</span>
    <div><p><small>CHECK-IN</small><b>{p.nextCheckIn}</b></p><p><small>CHECK-OUT</small><b>{p.nextCheckOut}</b></p></div>
    <hr/><h3>AI Knowledge Base</h3>
    <p className="fact"><Wifi/><span><small>Wi-Fi</small><b>{p.wifi} ({p.wifiPassword})</b></span></p>
    <p className="fact"><Home/><span><small>Custom FAQs</small><b>{p.customNotes ? 'Custom rules loaded' : 'Standard guide'}</b></span></p>
   </aside>
  </div>
 </>;
}

function Cleaning({state,setState,notify}:{state:AppState;setState:React.Dispatch<React.SetStateAction<AppState>>;notify:(s:string)=>void}){
 const [status,setStatus]=useState('All');
 const [selectedTaskId,setSelectedTaskId]=useState<number|null>(null);
 const [cleanerSimInput,setCleanerSimInput]=useState('');
 const [hostReplyDraft,setHostReplyDraft]=useState('');
 const [cleanerThinking,setCleanerThinking]=useState(false);

 const selectedTask = state.tasks.find(t=>t.id===selectedTaskId) || null;
 const filtered=state.tasks.filter(t=>status==='All'||t.status===status);
 const counts=(s:TaskStatus)=>state.tasks.filter(t=>t.status===s).length;

 const getThread = (t: CleaningTask): CleanerMsg[] => {
  if (t.smsThread && t.smsThread.length > 0) return t.smsThread;
  const p = state.properties.find(x=>x.id===t.propertyId)!;
  const initialMsg = t.autoMessageSent || `Hi ${t.cleaner.split(' ')[0]}, turnover for ${p.short} is due by ${t.deadline}. Door code: ${p.lock}. Please reply when you arrive at the property.`;
  return [{id: t.id, from: 'ai', text: initialMsg, time: '11:00 AM'}];
 };

 useEffect(() => {
  state.tasks.forEach(t => {
   if (t.status === 'Overdue' && !t.escalated && !t.autoMessageSent?.includes('overdue')) {
    const p = state.properties.find(x => x.id === t.propertyId);
    if (!p) return;
    const followUp = `Hi ${t.cleaner.split(' ')[0]}, cleaning for ${p.short} was due by ${t.deadline} and is now overdue. What's going on with the delay?`;
    const thread = getThread(t);
    setState(s => ({
     ...s,
     tasks: s.tasks.map(x =>
      x.id === t.id
       ? {
          ...x,
          escalated: true,
          unread: true,
          autoMessageSent: followUp,
          smsThread: [...thread, { id: Date.now() + x.id, from: 'ai', text: followUp, time: 'Just now' }]
         }
       : x
     )
    }));
   }
  });
 }, []);

 const handleCleanerMessage=async()=>{
  if(!selectedTask||!cleanerSimInput.trim()||cleanerThinking)return;
  const text=cleanerSimInput.trim();
  setCleanerSimInput('');
  const prop=state.properties.find(p=>p.id===selectedTask.propertyId)!;
  const currentThread=getThread(selectedTask);
  const cleanerMsg:CleanerMsg={id:Date.now(),from:'cleaner',text,time:'Just now'};
  const updatedThread=[...currentThread,cleanerMsg];

  setState(s=>({...s,tasks:s.tasks.map(t=>t.id===selectedTask.id?{...t,smsThread:updatedThread,unread:true}:t)}));
  setCleanerThinking(true);

  try{
   const result=await askCleanerAgent(selectedTask,prop,updatedThread);
   if(result.action==='arrived'){
    const aiReply:CleanerMsg={id:Date.now()+1,from:'ai',text:result.replyText,time:'Just now'};
    setState(s=>({...s,tasks:s.tasks.map(t=>t.id===selectedTask.id?{...t,status:'In Progress',escalated:false,unread:true,autoMessageSent:result.replyText,smsThread:[...updatedThread,aiReply]}:t)}));
    notify(`${selectedTask.cleaner} arrived — status set to In Progress`);
   }else if(result.action==='completed'){
    const aiReply:CleanerMsg={id:Date.now()+1,from:'ai',text:result.replyText,time:'Just now'};
    setState(s=>({...s,tasks:s.tasks.map(t=>t.id===selectedTask.id?{...t,status:'Completed',escalated:false,unread:true,autoMessageSent:result.replyText,smsThread:[...updatedThread,aiReply]}:t)}));
    notify(`${selectedTask.cleaner} finished — marked Completed`);
   }else{
    setState(s=>({...s,tasks:s.tasks.map(t=>t.id===selectedTask.id?{...t,escalated:true,unread:true,smsThread:updatedThread}:t)}));
    notify(`Escalated to host: ${result.escalationReason||'Cleaner issue needs attention'}`);
   }
  }catch{
   notify('AI error: Check API key');
  }finally{
   setCleanerThinking(false);
  }
 };

 const sendHostCleanerMsg=()=>{
  if(!selectedTask||!hostReplyDraft.trim())return;
  const thread=getThread(selectedTask);
  const msg:CleanerMsg={id:Date.now(),from:'host',text:hostReplyDraft.trim(),time:'Just now'};
  setState(s=>({...s,tasks:s.tasks.map(t=>t.id===selectedTask.id?{...t,escalated:false,unread:false,smsThread:[...thread,msg]}:t)}));
  setHostReplyDraft('');
  notify(`Host message sent to ${selectedTask.cleaner} (Escalation resolved)`);
 };

 const updateStatus=(id:number,s:TaskStatus)=>{
  setState(x=>({...x,tasks:x.tasks.map(t=>t.id===id?{...t,status:s}:t)}));
  notify('Task status updated to '+s);
 };

 const clearCompletedTask=(id:number)=>{
  setState(s=>({...s,tasks:s.tasks.filter(t=>t.id!==id)}));
  if(selectedTaskId===id)setSelectedTaskId(null);
  notify('Completed turnover cleared from active list');
 };

 return <>
  <PageHead eyebrow="AUTONOMOUS CLEANER DISPATCH" title="Cleaning tasks" desc="AI texts cleaners with deadlines, tracks arrival & completion automatically, and auto-pings & escalates overdue turns."/>
  <div className="status-cards">{([['Pending','amber'],['In Progress','blue'],['Completed','green'],['Overdue','rose']] as const).map(([s,t])=><button className={status===s?'selected':''} onClick={()=>setStatus(status===s?'All':s)} key={s}><i className={t}/><span>{s}</span><b>{counts(s)}</b></button>)}</div>

  <section className="panel table-panel">
   <div className="table-head"><div><h2>Turnovers & Cleaner SMS Threads</h2><p>Click "SMS Log" on any row to simulate texting as the cleaner or review autonomous AI updates.</p></div></div>
   <div className="task-table">
    <div className="tr header"><span>Property & Latest SMS</span><span>Trigger & Due</span><span>Cleaner</span><span>Status</span><span>Action</span></div>
    {filtered.map(t=>{
     const p=state.properties.find(x=>x.id===t.propertyId)!;
     const latestMsg=getThread(t).at(-1);
     return <div className="tr" key={t.id} style={t.escalated?{background:'#faf5ff'}:t.unread?{background:'#f8fafc'}:{}}>
      <div className="task-property">
       <img src={p.image}/>
       <p>
        <b>
         {p.short}{' '}
         {t.escalated && <Badge tone="violet">Escalated to Host</Badge>}
         {!t.escalated && t.unread && <Badge tone="blue">Unread Update</Badge>}
        </b>
        <span>{latestMsg ? `${latestMsg.from==='ai'?'🤖 AI':latestMsg.from==='cleaner'?'🧹 Cleaner':'👤 Host'}: "${latestMsg.text}"` : t.instructions}</span>
       </p>
      </div>
      <div><p><b>{t.checkout}</b><span>Due {t.deadline}</span></p></div>
      <div><div className="cleaner"><div className="avatar tiny blue">{t.cleaner.split(' ').map(x=>x[0]).join('')}</div><b>{t.cleaner}</b></div></div>
      <div><Badge tone={t.status==='Overdue'?'rose':t.status==='Completed'?'green':t.status==='In Progress'?'blue':'amber'}>{t.status}</Badge></div>
      <div className="task-actions" style={{display:'flex',alignItems:'center',gap:'8px',justifyContent:'flex-end'}}>
       <button className="btn secondary small-btn" onClick={()=>{setSelectedTaskId(t.id);setState(s=>({...s,tasks:s.tasks.map(x=>x.id===t.id?{...x,unread:false}:x)}))}}><MessageCircle size={13}/> SMS Log</button>
       <select value={t.status} onChange={e=>updateStatus(t.id,e.target.value as TaskStatus)}><option>Pending</option><option>In Progress</option><option>Completed</option><option>Overdue</option></select>
       {t.status==='Completed' ? (
        <button className="icon-btn" style={{width:'32px',height:'32px',border:'1px solid #e2e8f0',borderRadius:'6px',display:'flex',alignItems:'center',justifyContent:'center',background:'#fff',color:'#64748b',flexShrink:0}} onClick={()=>clearCompletedTask(t.id)} title="Clear completed task"><X size={15}/></button>
       ) : (
        <div style={{width:'32px',flexShrink:0}}/>
       )}
      </div>
     </div>
    })}
   </div>
  </section>

  {selectedTask&&<div className="modal-back"><div className="modal wide">
   <div className="modal-head">
    <div>
     <span className="modal-icon"><MessageCircle/></span>
     <h2>Cleaner SMS Thread — {selectedTask.cleaner}</h2>
     <p>Status: <b>{selectedTask.status}</b> · Due {selectedTask.deadline}</p>
    </div>
    <button className="icon-btn" onClick={()=>setSelectedTaskId(null)}><X/></button>
   </div>

   <div style={{background:'#f8f9fc',padding:'14px',borderRadius:'10px',margin:'12px 0',maxHeight:'240px',overflowY:'auto',display:'flex',flexDirection:'column',gap:'8px'}}>
    {getThread(selectedTask).map(m=>(
     <div key={m.id} style={{
      alignSelf:m.from==='cleaner'?'flex-start':'flex-end',
      background:m.from==='cleaner'?'#fff':m.from==='ai'?'#6c3ce9':'#1e293b',
      color:m.from==='cleaner'?'#111':'#fff',
      border:m.from==='cleaner'?'1px solid #e2e8f0':'none',
      padding:'9px 12px',
      borderRadius:'10px',
      maxWidth:'80%',
      fontSize:'11px'
     }}>
      <small style={{display:'block',fontSize:'8px',opacity:0.8,marginBottom:'3px'}}>
       {m.from==='cleaner'?`🧹 ${selectedTask.cleaner}`:m.from==='ai'?'✨ FrontDesk AI':'👤 Host'} · {m.time}
      </small>
      <span>{m.text}</span>
     </div>
    ))}
    {cleanerThinking&&<div className="generating"><Loader2/> FrontDesk AI is reading cleaner reply & updating task…</div>}
   </div>

   <div className="ai-card" style={{background:'#f0f7ff',borderColor:'#b8daff',marginBottom:'10px'}}>
    <div className="ai-card-head">
     <span style={{color:'#1a56db'}}><SprayCan/> Simulate Incoming Text from {selectedTask.cleaner.split(' ')[0]}</span>
     <small>Try: "I'm at the property", "All done!", or "Pipe is leaking"</small>
    </div>
    <div className="send-row" style={{marginTop:'8px'}}>
     <input value={cleanerSimInput} onChange={e=>setCleanerSimInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleCleanerMessage()} placeholder={`Reply as ${selectedTask.cleaner.split(' ')[0]}...`}/>
     <button className="btn primary small-btn" onClick={handleCleanerMessage} disabled={!cleanerSimInput.trim()||cleanerThinking}>Send as Cleaner</button>
    </div>
   </div>

   <div className="send-row">
    <input value={hostReplyDraft} onChange={e=>setHostReplyDraft(e.target.value)} onKeyDown={e=>e.key==='Enter'&&sendHostCleanerMsg()} placeholder={`Manual host message to ${selectedTask.cleaner} (resolves escalation)…`}/>
    <button className="btn secondary small-btn" onClick={sendHostCleanerMsg} disabled={!hostReplyDraft.trim()}>Send</button>
   </div>
  </div></div>}
 </>
}

function Pricing({state,setState,notify}:{state:AppState;setState:React.Dispatch<React.SetStateAction<AppState>>;notify:(s:string)=>void}){const [season,setSeason]=useState<'high'|'normal'|'low'>('high');const factor=season==='high'?1.18:season==='low'?.9:1;return <><PageHead eyebrow="REVENUE" title="Smart pricing" desc="Explainable suggestions you review and approve—never a black box." actions={<Badge tone="violet"><Sparkles size={14}/> Demo pricing suggestions</Badge>}/><div className="pricing-hero"><div><span>Pricing signal</span><h2>{season==='high'?'High-demand weekend ahead':season==='low'?'Softer midweek demand':'Typical local demand'}</h2><p>Choose a demand scenario to preview how transparent rules affect your rates.</p></div><div className="segments dark">{(['high','normal','low'] as const).map(x=><button className={season===x?'on':''} onClick={()=>setSeason(x)} key={x}>{x[0].toUpperCase()+x.slice(1)} demand</button>)}</div></div><div className="pricing-grid">{state.properties.map(p=>{const suggested=Math.max(p.minRate,Math.round(p.rate*factor));const delta=Math.round((suggested/p.rate-1)*100);const approved=state.approvedRates[p.id];return <article className="price-card" key={p.id}><div className="price-property"><img src={p.image}/><p><b>{p.short}</b><span>{p.location}</span></p><Badge tone="green">{p.occupancy}% occupied</Badge></div><div className="rates"><p><span>Current rate</span><b>{money(p.rate)}</b></p><ChevronRight/><p className="recommend"><span>Suggested rate</span><b>{money(suggested)}</b></p></div><div className={'pricing-reason '+(delta>=0?'up':'down')}>{delta>=0?<TrendingUp/>:<TrendingDown/>}<p><b>{Math.abs(delta)}% {delta>=0?'increase':'decrease'}</b><span>{season==='high'?'Weekend demand + high occupancy':season==='low'?'Midweek demand adjustment':'Rate holds near current demand'}</span></p></div><div className="minimum"><span>Host minimum</span><b>{money(p.minRate)}</b><Check/>Never prices below minimum</div><button className={'btn full '+(approved===suggested?'approved':'primary')} onClick={()=>{setState(s=>({...s,approvedRates:{...s.approvedRates,[p.id]:suggested}}));notify(`Approved ${money(suggested)} for ${p.short}`)}}>{approved===suggested?<><Check/> Recommendation approved</>:<>Approve {money(suggested)} rate</>}</button></article>})}</div><div className="disclaimer"><Info/><p><b>How this demo works</b><span>Recommendations use preset demand scenarios and each property’s occupancy. They are not connected to live market data or distribution channels.</span></p></div></>}

function Billing({state,notify}:{state:AppState;notify:(s:string)=>void}){
 const [autoPay,setAutoPay]=useState(true);
 const [modal,setModal]=useState(false);
 const propCount=state.properties.length;
 const monthlyTotal = 25 + Math.max(0, propCount - 1) * 10;

 return <><PageHead eyebrow="SUBSCRIPTION & PAYMENTS" title="Billing & Plan" desc="Manage your monthly subscription, payment methods, and property-based pricing." actions={<Badge tone="blue">Active Plan</Badge>}/>
 <div className="settings-grid">
  <section className="panel">
   <h2>Professional Portfolio Plan</h2>
   <p className="muted">Scales automatically with your active property count ($25 base for 1st property + $10/mo per additional property).</p>
   <div style={{background:'#f8f9fc',padding:'16px',borderRadius:'10px',margin:'15px 0'}}>
    <p style={{display:'flex',justifyContent:'space-between',marginBottom:'8px'}}><span>Base Plan (1st Property):</span><b>$25.00</b></p>
    <p style={{display:'flex',justifyContent:'space-between',marginBottom:'8px'}}><span>Additional Properties ({propCount - 1} × $10):</span><b>${Math.max(0, propCount - 1) * 10}.00</b></p>
    <hr style={{margin:'10px 0',border:'none',borderTop:'1px solid #ddd'}}/>
    <p style={{display:'flex',justifyContent:'space-between',fontSize:'15px'}}><b>Total Monthly Due:</b><b style={{color:'#1a56db'}}>${monthlyTotal}.00 / mo</b></p>
   </div>
   <p style={{fontSize:'12px',color:'#666'}}><Info size={14} style={{display:'inline',marginRight:'4px'}}/> Next billing date: <b>December 23, 2026</b></p>
   <button className="btn primary" style={{marginTop:'15px'}} onClick={()=>setModal(true)}>Update Plan / Add Properties</button>
  </section>

  <section className="panel">
   <h2>Payment Method (Mock Card)</h2>
   <p className="muted">Securely connected via Stripe Test Mode.</p>
   <div style={{display:'flex',alignItems:'center',gap:'12px',background:'#fff',border:'1px solid #e2e8f0',padding:'14px',borderRadius:'10px',margin:'15px 0'}}>
    <CreditCard size={28} color="#1a56db"/>
    <div><b style={{display:'block'}}>Visa ending in •••• 4242</b><small style={{color:'#666'}}>Expires 08/28 · Default</small></div>
    <div style={{marginLeft:'auto'}}><Badge tone="green">Verified</Badge></div>
   </div>
   <label className="toggle-row" style={{marginTop:'20px'}}>
    <div><b>Auto-Pay Active</b><span>Automatically charge card on the 23rd of every month</span></div>
    <input type="checkbox" style={{width:'18px',height:'18px',flexShrink:0}} checked={autoPay} onChange={e=>{setAutoPay(e.target.checked);notify('Auto-pay setting updated')}}/>
   </label>
  </section>

  <section className="panel danger-zone">
   <h2>Cancel Subscription</h2>
   <p className="muted">Cancel your recurring billing and downgrade your workspace.</p>
   <button className="btn secondary" style={{marginTop:'10px'}} onClick={()=>{if(confirm('Are you sure you want to cancel your FrontDesk AI subscription?'))notify('Subscription cancellation requested')}}>Cancel Subscription</button>
  </section>
 </div>

 {modal&&<div className="modal-back"><div className="modal">
  <div className="modal-head"><div><h2>Update Subscription Tier</h2><p>Professional Portfolio tier is active.</p></div><button className="icon-btn" onClick={()=>setModal(false)}><X/></button></div>
  <div style={{padding:'10px 0'}}>
   <p style={{fontSize:'13px',lineHeight:'1.5',marginBottom:'15px'}}>Your subscription automatically scales with your active property count. To add properties, visit the <b>Properties</b> tab.</p>
   <div style={{background:'#f0fdf4',border:'1px solid #bbf7d0',padding:'12px',borderRadius:'8px',color:'#166534',fontSize:'12px'}}>
    <b>Active Tier:</b> Professional Portfolio (${monthlyTotal}/mo for {propCount} properties)
   </div>
  </div>
  <div className="modal-actions"><button className="btn primary" onClick={()=>setModal(false)}>Close</button></div>
 </div></div>}
</>;
}

function SettingsPage({state,setState,notify}:{state:AppState;setState:React.Dispatch<React.SetStateAction<AppState>>;notify:(s:string)=>void}){
 const [name,setName]=useState(state.settings.hostName);
 const [signOff,setSignOff]=useState(state.settings.signOff);
 const {autoReply,autoCleaning,requirePricingApproval}=state.settings;

 const toggleSetting=(key: keyof AppState['settings'], val: boolean, label: string)=>{
  setState(s=>({...s,settings:{...s.settings,[key]:val}}));
  notify(`${label} ${val?'enabled':'disabled'}`);
 };

 const saveProfile=()=>{
  setState(s=>({...s,settings:{...s.settings,hostName:name,signOff}}));
  notify('Profile settings saved');
 };

 return <><PageHead eyebrow="PREFERENCES" title="Settings" desc="Set the guardrails for your simulated FrontDesk AI workspace."/>
  <div className="settings-grid">
   <section className="panel"><h2>Host profile</h2><p className="muted">Used in guest replies and cleaner notifications.</p><label>Display name<input value={name} onChange={e=>setName(e.target.value)}/></label><label>Reply sign-off<input value={signOff} onChange={e=>setSignOff(e.target.value)}/></label><button className="btn primary" onClick={saveProfile}>Save profile</button></section>
   <section className="panel"><h2>Automation guardrails</h2><p className="muted">Routine actions only. Exceptions always require you.</p>
    <label className="toggle-row">
     <div style={{paddingRight:'12px'}}>
      <b>Autonomous AI guest replies</b>
      <span>When enabled, routine questions are answered automatically. When disabled, the AI operates in "quiet suggestion" mode, sending push notification drafts for your review before dispatch.</span>
     </div>
     <input type="checkbox" style={{width:'18px',height:'18px',flexShrink:0}} checked={autoReply} onChange={e=>toggleSetting('autoReply',e.target.checked,'Autonomous AI replies')}/>
    </label>
    <label className="toggle-row">
     <div style={{paddingRight:'12px'}}><b>Auto-create cleaning tasks</b><span>Prepare a turnover when checkout is detected</span></div>
     <input type="checkbox" style={{width:'18px',height:'18px',flexShrink:0}} checked={autoCleaning} onChange={e=>toggleSetting('autoCleaning',e.target.checked,'Auto-create cleaning tasks')}/>
    </label>
    <label className="toggle-row">
     <div style={{paddingRight:'12px'}}><b>Require pricing approval</b><span>Never change a nightly rate without review</span></div>
     <input type="checkbox" style={{width:'18px',height:'18px',flexShrink:0}} checked={requirePricingApproval} onChange={e=>toggleSetting('requirePricingApproval',e.target.checked,'Require pricing approval')}/>
    </label>
   </section>
   <section className="panel danger-zone"><h2>Demo data</h2><p className="muted">Reset all edits, messages, tasks, and pricing approvals.</p><button className="btn secondary" onClick={()=>{if(confirm('Reset all FrontDesk AI demo data?')){localStorage.removeItem('frontdesk-state');location.reload()}}}>Reset demo workspace</button></section>
  </div>
 </>;
}

export default App
