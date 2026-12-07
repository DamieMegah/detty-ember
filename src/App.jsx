import {useEffect,useMemo,useRef,useState} from 'react';import {motion,AnimatePresence} from 'framer-motion';import {createPortal} from 'react-dom';
import {Flame,Heart,Shuffle,Dices,MessageCircleQuestion,Bell,Octagon,SkipForward,Check,Users,Copy,ShieldCheck,Video,AlertCircle,Sparkles,ArrowLeft,MessageCircle,Mic,Square,Image as ImageIcon,Send,X,Share2,Link as LinkIcon} from 'lucide-react';
import {sb,ensureUser,enablePush,ping} from './lib.js';import {DECK,render,shuffled,LEVELS,REL,MODES} from './data/prompts.js';
const code=()=>Math.random().toString(36).slice(2,6).toUpperCase();
const fade={initial:{opacity:0,y:14},animate:{opacity:1,y:0},exit:{opacity:0,y:-14},transition:{duration:.35}};

const PK='Detty Ember.profile';
const loadP=()=>{try{return JSON.parse(localStorage.getItem(PK))||{}}catch{return{}}};
const saveP=p=>{try{localStorage.setItem(PK,JSON.stringify(p))}catch{}};

function Info({back}){const [msg,setMsg]=useState('');
 const S=[['Adults only','Detty Ember is for people aged 18 or older. By entering you confirm you are an adult. The Fire level contains explicit, vulgar language.'],
 ['Consent comes first','Only play with someone who has agreed. Every prompt can be skipped without a reason. The Red button stops the session instantly for both of you. Never pressure anyone to continue or to send anything.'],
 ['Your privacy','Your name, age and gender are saved only in this browser so forms fill themselves in. They are shared with the other player in your room and nowhere else. When a session ends, the room, players, messages, voice notes and photos are deleted from the database. Detty Ember does not sell or share your data.'],
 ['Photos are view once','A photo is deleted from storage the moment the other player opens it. Detty Ember cannot stop screenshots, screen recordings or a camera pointed at a screen, so only send what you are comfortable having kept. Never send images of anyone who has not agreed.'],
 ['Stakes','Loser pays is a promise between the two of you. Detty Ember only counts points. It does not hold, collect or enforce money and is not responsible for any dispute. Rules about wagering differ by place, so check yours.'],
 ['Safety and health','Prompts are ideas for consenting adults, not instructions. Use protection, respect each other\'s limits and stop if anything feels wrong. Detty Ember is not medical, legal or relationship advice.'],
 ['Notifications','Alerts only reach you if you turn them on. On iPhone, add Detty Ember to your Home Screen first.']];
 return <motion.section {...fade} className="card info"><button className="back" onClick={back}><ArrowLeft size={16}/> Back</button><h2>About and disclaimer</h2>
  {S.map(([h,t])=><div key={h}><h3>{h}</h3><p className="sub">{t}</p></div>)}
  <button onClick={()=>{try{localStorage.removeItem(PK)}catch{}setMsg('Saved details removed from this browser.')}}>Forget my saved details</button>{msg&&<p className="sub">{msg}</p>}</motion.section>}

function Pulse({level=2}){return <div className="pulse" style={{'--s':`${3.2-level*.6}s`}}><i/><i/><i/><b/></div>}

const INTRO_KEY='Detty Ember.intro';
const INTRO_LINES=['Two people.','One room.','Truth, dares and heat.','Your pace. Your rules.','Adults only. Consent first.'];
const inviteCode=()=>{try{const r=new URLSearchParams(location.search).get('room');return r?r.trim().toUpperCase().slice(0,4):''}catch{return ''}};
const siteUrl=()=>(import.meta.env.VITE_SITE_URL||location.origin).replace(/\/$/,'');
const inviteLink=c=>`${siteUrl()}/?room=${c}`;
const challenge=c=>`You're challenged to a Detty Ember session on Detty Ember. Two people, one room. Join me: ${inviteLink(c)}`;

function Intro({done}){const [i,setI]=useState(0);
 useEffect(()=>{const last=i>=INTRO_LINES.length;const t=setTimeout(()=>last?done():setI(x=>x+1),last?1100:600);return()=>clearTimeout(t)},[i]);
 return <motion.div className="intro" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.5}} onClick={done} role="dialog" aria-label="Welcome to Detty Ember">
  <Pulse level={3}/><h1>Detty Ember</h1>
  <div className="introLines">{INTRO_LINES.slice(0,i).map(l=><motion.p key={l} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.4}}>{l}</motion.p>)}</div>
  <button className="back" onClick={e=>{e.stopPropagation();done()}}>Skip</button></motion.div>}

function Invite({c}){const link=inviteLink(c),msg=challenge(c),[note,setNote]=useState('');
 const say=t=>{setNote(t);setTimeout(()=>setNote(''),2200)};
 const copy=async(t,label)=>{try{await navigator.clipboard.writeText(t);say(label+' copied')}catch{say('Could not copy. Select the text instead.')}};
 const open=url=>window.open(url,'_blank','noopener');
 return <div className="invite"><h3>Challenge your partner</h3>
  <p className="sub">Send the link and they land straight in your room. Code {c}.</p>
  <div className="linkbox"><LinkIcon size={15}/><span>{link}</span></div>
  <div className="seg">
   <button onClick={()=>open(`https://wa.me/?text=${encodeURIComponent(msg)}`)}><MessageCircle size={15}/> WhatsApp</button>
   <button onClick={()=>open(`https://x.com/intent/post?text=${encodeURIComponent(msg)}`)}><Send size={15}/> X</button>
   <button onClick={()=>{open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`);copy(msg,'Challenge text')}}><Users size={15}/> Facebook</button>
   <button onClick={()=>copy(link,'Link')}><Copy size={15}/> Copy link</button>
   {typeof navigator!=='undefined'&&navigator.share&&<button onClick={()=>navigator.share({title:'Detty Ember',text:msg,url:link}).catch(()=>{})}><Share2 size={15}/> More</button>}
  </div>
  {note&&<small className="flash">{note}</small>}</div>}

function Gate({ok,onInfo}){const [a,setA]=useState(false),[b,setB]=useState(false);
 return <motion.section {...fade} className="card"><Pulse level={3}/><h1>Detty Ember</h1><p className="sub">Adults-only games for two people who want the same thing.</p>
 <label><input type="checkbox" checked={a} onChange={e=>setA(e.target.checked)}/> I am 18 or older.</label>
 <label><input type="checkbox" checked={b} onChange={e=>setB(e.target.checked)}/> I will only play with someone who has agreed, and I will stop the moment they say so.</label>
 <button className="go" disabled={!(a&&b)} onClick={ok}>Enter</button><button className="back" onClick={onInfo}>Read the disclaimer</button></motion.section>}

function Toast({m,clear}){useEffect(()=>{if(!m)return;const t=setTimeout(clear,3800);return()=>clearTimeout(t)},[m]);
 return createPortal(<AnimatePresence>{m&&<motion.div role="alert" className="toast" initial={{y:-70,opacity:0}} animate={{y:0,opacity:1}} exit={{y:-70,opacity:0}}><AlertCircle size={18}/>{m}</motion.div>}</AnimatePresence>,document.body)}

function Home({enter,onInfo,invite}){const P=useMemo(loadP,[]),[step,setStep]=useState(invite?'join':'welcome'),[name,setName]=useState(P.name||''),[age,setAge]=useState(P.age||''),[gender,setGender]=useState(P.gender||''),[rel,setRel]=useState(P.rel||'partner'),[lvl,setLvl]=useState(P.lvl||2),[mode,setMode]=useState(P.mode||'in'),[join,setJoin]=useState(invite||''),[pay,setPay]=useState(false),[stake,setStake]=useState(''),[err,setErr]=useState('');
 const bad=()=>!name.trim()?'Please fill in your name.':!age?'Please enter your age.':+age<18?'You must be 18 or older to play.':!gender?'Please select your gender.':'';
 const creating=step==='create',cap=creating?REL[rel].cap:4;
 const me=()=>({name:name.trim(),gender,max_level:Math.min(lvl,cap)});
 async function create(){const m=bad()||(pay&&!stake.trim()?'Enter what the loser pays.':'');if(m)return setErr(m);const c=code(),seed=Math.floor(Math.random()*2**31);
  const e1=(await sb.from('rooms').insert({code:c,relation:rel,seed,level:lvl,mode,stake:pay?stake.trim():''})).error;if(e1)return setErr(e1.message);
  const e2=(await sb.from('players').insert({room:c,seat:0,...me()})).error;if(e2)return setErr(e2.message);saveP({name:name.trim(),age,gender,rel,lvl,mode});enter(c)}
 async function joinRoom(){const m=bad()||(join.trim().length<4?'Enter the 4-letter room code.':'');if(m)return setErr(m);const c=join.trim().toUpperCase();
  const {data:rm}=await sb.from('rooms').select('stake').eq('code',c).maybeSingle();if(rm?.stake&&!window.confirm('This room is playing for stakes: the loser pays '+rm.stake+'. Join anyway?'))return;
  const e=(await sb.from('players').insert({room:c,seat:1,...me()})).error;
  if(e)return setErr(e.code==='23503'?'That room code does not exist.':e.code==='23505'?'That room is already full.':e.message);saveP({name:name.trim(),age,gender,rel,lvl,mode});enter(c)}
 if(step==='welcome')return <motion.section {...fade} className="card"><Pulse level={3}/><h1>Welcome to Detty Ember</h1>
  <p className="sub">One private room for two. Start a game and send your partner the code, or join the room someone invited you to.</p>
  <button className="go big" onClick={()=>setStep('create')}><Sparkles size={20}/> Start a game</button>
  <button className="big" onClick={()=>setStep('join')}><Users size={20}/> Join a room</button><button className="back" onClick={onInfo}>About and disclaimer</button></motion.section>;
 return <motion.section {...fade} className="card"><Toast m={err} clear={()=>setErr('')}/>
 <button className="back" onClick={()=>setStep('welcome')}><ArrowLeft size={16}/> Back</button>
 <h2>{creating?'Set the mood':'Join your partner'}</h2>{invite&&!creating&&<p className="sub">Your partner invited you. Add your details and join.</p>}
 <input placeholder="Your name" value={name} onChange={e=>setName(e.target.value)}/>
 <input type="number" inputMode="numeric" min="18" placeholder="Your age (18 or older)" value={age} onChange={e=>setAge(e.target.value)}/>
 <div className="seg">{[['f','Woman'],['m','Man'],['x','Other']].map(([k,l])=><button key={k} className={gender===k?'on':''} onClick={()=>setGender(k)}>{l}</button>)}</div>
 {creating&&<><h3>How are you playing</h3>
 <div className="seg">{Object.entries(MODES).map(([k,v])=><button key={k} className={mode===k?'on':''} onClick={()=>setMode(k)}>{k==='on'?<Video size={16}/>:<Users size={16}/>}{v.name}</button>)}</div>
 <p className="sub">{MODES[mode].d}</p>
 <h3>You are playing with</h3>
 <div className="seg">{Object.entries(REL).map(([k,v])=><button key={k} className={rel===k?'on':''} onClick={()=>{setRel(k);setLvl(l=>Math.min(l,v.cap))}}>{v.name}</button>)}</div></>}
 {creating&&<><h3>What is at stake</h3><div className="seg"><button className={!pay?'on':''} onClick={()=>setPay(false)}>For fun</button><button className={pay?'on':''} onClick={()=>setPay(true)}>Loser pays</button></div>{pay&&<input placeholder="Amount, e.g. $50" value={stake} onChange={e=>setStake(e.target.value)}/>}</>}
 <h3>Your limit</h3>
 <div className="levels">{LEVELS.map(l=><button key={l.n} disabled={l.n>cap} className={lvl===l.n?'on':''} onClick={()=>setLvl(l.n)}><Flame size={16}/><span>{l.name}</span><small>{l.d}</small></button>)}</div>
 <p className="sub">The game only uses the lower of your two limits.</p>
 {creating?<button className="go big" onClick={create}><Heart size={18}/> Start the game</button>
 :<><input className="code" placeholder="Room code" value={join} onChange={e=>setJoin(e.target.value)}/><button className="go big" onClick={joinRoom}><Users size={18}/> Join the room</button></>}</motion.section>}

const BANDS=[[0,'Warming up',['Slow start. Somebody needs to stop being shy.','Barely a spark yet. Somebody is holding back.']],[3,'Getting warm',['The tension is real. Somebody is thinking about kissing somebody.','Things are getting interesting in here.']],[8,'Hot',['Clothes are starting to feel like a bad idea.','Somebody is definitely getting kissed tonight.']],[15,'Steaming',['Somebody is getting laid tonight.','Cancel your plans. Nobody here is sleeping early.']],[25,'On fire',['You two are heading for cloud nine. Lock the door.','This is not a game anymore. Go. Now.']]];

function Media({m}){const [u,setU]=useState();useEffect(()=>{sb.storage.from('chat').createSignedUrl(m.path,3600).then(r=>setU(r.data?.signedUrl))},[m.path]);
 if(!u)return <small>Loading</small>;return m.kind==='image'?<img src={u} alt="Shared" className="pic"/>:<audio controls src={u}/>}

function Chat({c,user,open,close,onNew}){const [ms,setMs]=useState([]),[t,setT]=useState(''),[rec,setRec]=useState(null),[err,setErr]=useState(''),[viewer,setViewer]=useState(null),end=useRef();
 const add=m=>setMs(x=>x.some(y=>y.id===m.id)?x:[...x,m]);
 useEffect(()=>{sb.from('messages').select().eq('room',c).order('created_at').then(r=>{if(r.error)setErr(r.error.message);else setMs(r.data||[])});
  const ch=sb.channel('m'+c).on('postgres_changes',{event:'INSERT',schema:'public',table:'messages',filter:`room=eq.${c}`},p=>{add(p.new);if(p.new.user_id!==user.id)onNew(p.new)}).on('postgres_changes',{event:'UPDATE',schema:'public',table:'messages',filter:`room=eq.${c}`},p=>setMs(x=>x.map(m=>m.id===p.new.id?p.new:m))).subscribe();return()=>sb.removeChannel(ch)},[c]);
 useEffect(()=>{if(open)end.current?.scrollIntoView()},[ms,open]);
 const send=async o=>{const {data,error}=await sb.from('messages').insert({room:c,...o}).select().single();if(error)return setErr(error.message);add(data);ping(c,user.id,'New message')};
 const up=async(blob,kind,ext)=>{setErr('');const path=`${c}/${crypto.randomUUID()}.${ext}`;const {error}=await sb.storage.from('chat').upload(path,blob,{contentType:blob.type||undefined});if(error)return setErr('Upload failed: '+error.message);send({kind,path})};
 async function view(m){setErr('');const {data,error}=await sb.storage.from('chat').createSignedUrl(m.path,60);if(error)return setErr('This photo is gone.');
  try{const blob=await(await fetch(data.signedUrl)).blob(),url=URL.createObjectURL(blob);await sb.storage.from('chat').remove([m.path]);await sb.from('messages').update({viewed:true,path:null}).eq('id',m.id);
   setMs(x=>x.map(y=>y.id===m.id?{...y,viewed:true,path:null}:y));setViewer(url)}catch{setErr('Could not open the photo.')}}
 const closeV=()=>{URL.revokeObjectURL(viewer);setViewer(null)};
 const text=async()=>{if(!t.trim())return;const b=t.trim();setT('');await send({kind:'text',body:b})};
 const pick=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>8e6)return setErr('Image must be under 8 MB.');up(f,'image',(f.type.split('/')[1]||'jpg').replace('jpeg','jpg'))};
 async function mic(){if(rec){rec.stop();return}setErr('');
  if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined')return setErr('Voice recording needs HTTPS and a supported browser.');
  try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),mt=['audio/webm','audio/mp4'].find(x=>MediaRecorder.isTypeSupported(x))||'',r=new MediaRecorder(s,mt?{mimeType:mt}:undefined),ch=[];
   r.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
   r.onstop=()=>{s.getTracks().forEach(k=>k.stop());setRec(null);const type=(r.mimeType||mt||'audio/webm').split(';')[0];if(ch.length)up(new Blob(ch,{type}),'voice',type.includes('mp4')?'m4a':'webm')};
   r.start();setRec(r)}catch(e){setErr(e.name==='NotAllowedError'?'Microphone blocked. Allow it in your browser settings.':'Could not start recording: '+e.message)}}
 return createPortal(<><AnimatePresence>{open&&<motion.div className="scrim" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}/>}</AnimatePresence>
  <motion.div className="chat" initial={false} animate={open?{y:0,visibility:'visible'}:{y:'110%',transitionEnd:{visibility:'hidden'}}} transition={{type:'spring',damping:28,stiffness:260}}>
  <header><b>Chat</b><button className="ic" onClick={close} title="Close chat"><X size={18}/></button></header>
  <div className="msgs">{ms.map(m=><div key={m.id} className={'msg'+(m.user_id===user.id?' me':'')}>{m.kind==='text'?m.body:m.kind==='voice'?<Media m={m}/>:m.viewed?<em className="gone">Photo opened and deleted</em>:m.user_id===user.id?<em className="gone">Photo sent. Not opened yet.</em>:<button className="viewbtn" onClick={()=>view(m)}><ImageIcon size={16}/> View photo once</button>}</div>)}<div ref={end}/></div>
  {err?<small className="hint err">{err}</small>:<small className="hint">Only send images the other person has agreed to receive.</small>}
  <div className="compose"><input placeholder="Type a message" value={t} onChange={e=>setT(e.target.value)} onKeyDown={e=>e.key==='Enter'&&text()}/>
   <label className="ic" title="Send image"><ImageIcon size={18}/><input type="file" accept="image/*" hidden onChange={pick}/></label>
   <button className={'ic'+(rec?' rec':'')} title={rec?'Stop and send':'Record voice message'} onClick={mic}>{rec?<Square size={18}/>:<Mic size={18}/>}</button>
   <button className="ic go" title="Send" onClick={text}><Send size={18}/></button></div></motion.div>{viewer&&<div className="viewer"><img src={viewer} alt="One-time photo"/><button className="go" onClick={closeV}>Close. This photo is now gone.</button></div>}</>,document.body)}

function Room({c,user,leave}){const [room,setRoom]=useState(),[ps,setPs]=useState([]),[pushOn,setPushOn]=useState(false),[chat,setChat]=useState(false),[unread,setUnread]=useState(0),[sure,setSure]=useState(false),[now,setNow]=useState(Date.now()),[note,setNote]=useState(null),openRef=useRef(false),psRef=useRef([]),[shareOpen,setShareOpen]=useState(false);
 useEffect(()=>{openRef.current=chat;if(chat)setUnread(0)},[chat]);
 useEffect(()=>{psRef.current=ps},[ps]);
 useEffect(()=>{if(!note)return;const t=setTimeout(()=>setNote(null),5000);return()=>clearTimeout(t)},[note]);
 const endAll=async reason=>{try{const {data}=await sb.storage.from('chat').list(c);if(data?.length)await sb.storage.from('chat').remove(data.map(f=>`${c}/${f.name}`));await sb.rpc('purge_room',{room_code:c,keep_room:true})}catch{}await sb.from('rooms').update({stopped:true,reason}).eq('code',c)};
 const bye=async()=>{try{await sb.rpc('purge_room',{room_code:c,keep_room:false});await sb.from('push_subs').delete().eq('user_id',user.id)}catch{}leave()};
 useEffect(()=>{const i=setInterval(()=>setNow(Date.now()),20000);return()=>clearInterval(i)},[]);
 useEffect(()=>{const load=async()=>{const r=(await sb.from('rooms').select().eq('code',c).single()).data;if(r)setRoom(r);const p=(await sb.from('players').select().eq('room',c).order('seat')).data;if(p?.length)setPs(p)};load();
  const ch=sb.channel('r'+c).on('postgres_changes',{event:'*',schema:'public',table:'rooms',filter:`code=eq.${c}`},p=>{if(p.new?.code)setRoom(p.new)})
   .on('postgres_changes',{event:'*',schema:'public',table:'players',filter:`room=eq.${c}`},load).subscribe();return()=>sb.removeChannel(ch)},[c]);
 const lvl=useMemo(()=>room&&ps.length?Math.min(REL[room.relation].cap,room.level,...ps.map(p=>p.max_level)):2,[room,ps]);
 const perf=ps.find(p=>p.seat===room?.performer),pgen=perf?.gender;
 const prompt=useMemo(()=>{if(!room?.kind)return null;const lo=lvl===4?4:Math.max(1,lvl-1);
  const pool=shuffled(room.seed).filter(i=>{const d=DECK[i];return d.kind===room.kind&&(d.mode==='any'||d.mode===(room.mode||'in'))&&d.lvl<=lvl&&d.lvl>=lo&&(d.g==null||d.g===pgen)});
  return pool.length?DECK[pool[room.draw%pool.length]]:null},[room,lvl,pgen]);
 if(!room)return <section className="card"><p className="sub">Loading room. If this stays, the room does not exist.</p><button onClick={leave}>Back</button></section>;
 if(room.stopped){const [a,b]=ps,sc=x=>x?.score||0,pay=room.reason==='end'&&room.stake&&ps.length===2;let res=room.reason==='red'?'Someone pressed Red. That is always okay. Check in with each other.':'Played for fun.';
  if(pay)res=sc(a)===sc(b)?'Tie. Nobody pays.':(()=>{const lo=sc(a)<sc(b)?a:b,hi=lo===a?b:a;return `${lo.name} lost and owes ${hi.name} ${room.stake}.`})();
  return <motion.section {...fade} className="card"><ShieldCheck size={40}/><h2>Session ended</h2>
   {room.reason!=='red'&&ps.map(p=><p key={p.id} className="line sm">{p.name}: {sc(p)} done</p>)}<p className="sub">{res}</p>
   {pay&&<p className="sub">Detty Ember only keeps score. Settle up between you.</p>}<button className="go" onClick={bye}>Leave and delete everything</button></motion.section>}
 const meP=ps.find(p=>p.user_id===user.id),other=ps.find(p=>p.user_id!==user.id),mine=meP?.seat===room.performer;
 const upd=async v=>{await sb.from('rooms').update(v).eq('code',c);ping(c,user.id)};
 const next=async done=>{const ok=done&&prompt;if(ok)await sb.from('players').update({score:(meP.score||0)+1}).eq('id',meP.id);
  upd({kind:null,draw:room.draw+1,performer:1-room.performer,log:ok?[...(room.log||[]).slice(-40),{t:Date.now(),l:prompt.lvl}]:(room.log||[])})};
 const r=prompt&&render(prompt,(mine?other:meP)?.gender,(mine?meP:other)?.gender);
 const log=room.log||[],heat=log.filter(e=>now-e.t<600000).reduce((s,e)=>s+e.l,0),bd=[...BANDS].reverse().find(b=>heat>=b[0]);
 return <motion.section {...fade} className="card play"><header><Pulse level={lvl}/><div><b>{LEVELS[lvl-1].name}</b><small>Room {c}, {room.mode==='on'?'Online':'In person'}</small></div>
  <button className={'ic'+(shareOpen?' on':'')} title="Invite a partner" onClick={()=>setShareOpen(s=>!s)}><Share2 size={18}/></button>
  <button className={'ic'+(pushOn?' on':'')} title="Turn on notifications" onClick={async()=>setPushOn(await enablePush())}><Bell size={18}/></button>
  <button className="ic" title="Chat" onClick={()=>setChat(true)}><MessageCircle size={18}/>{unread>0&&<em className="dot">{unread}</em>}</button>
  <button className="ic red" title="Red: stop immediately" onClick={()=>endAll('red')}><Octagon size={18}/></button></header>
  {shareOpen&&other&&<Invite c={c}/>}
  {other&&<div className="heat"><div className="bar"><i style={{width:Math.min(100,heat*4)+'%'}}/></div><small><b>{bd[1]}.</b> {bd[2][log.length%2]}</small>
   <small className="score">{ps.map(p=>`${p.name} ${p.score||0}`).join('  vs  ')}{room.stake?`  |  Loser pays ${room.stake}`:''}</small></div>}
  {!other?<><p className="wait">Waiting for your partner to join with code <strong>{c}</strong></p><Invite c={c}/></>:
  <AnimatePresence mode="wait"><motion.div key={room.kind+'-'+room.draw+'-'+room.performer} {...fade} className="stage">
   {!room.kind?(mine?<><h2>Your turn, {meP.name}</h2><div className="picks">
     {[['truth','Truth',MessageCircleQuestion],['dare','Dare',Flame],['wyr','Would you rather',Shuffle]].map(([k,l,I])=><button key={k} onClick={()=>upd({kind:k})}><I size={22}/>{l}</button>)}
     <button onClick={()=>upd({kind:['truth','dare','wyr'][Math.floor(Math.random()*3)]})}><Dices size={22}/>Surprise me</button></div></>
     :<p className="wait">{other.name} is choosing. Look at {other.gender==='f'?'her':other.gender==='m'?'him':'them'}.</p>)
    :!r?<><p className="wait">No prompts left for this pick.</p>{mine&&<button onClick={()=>upd({kind:null})}>Pick again</button>}</>
    :<><p className="act">{mine?r.act:`${perf?.name||'Your partner'} is responding to`}</p>
     {r.lines.map((l,i)=><p key={i} className="line">{l}</p>)}{!mine&&<p className="sub">{r.role}</p>}
     {mine&&<div className="row"><button className="go" onClick={()=>next(true)}><Check size={18}/> Done</button><button onClick={()=>next(false)}><SkipForward size={18}/> Skip</button></div>}</>}
  </motion.div></AnimatePresence>}
  {!sure?<button className="endb" onClick={()=>setSure(true)}>End session</button>
  :<div className="confirm"><p>End the session for both of you?</p><div className="row"><button className="red" onClick={()=>endAll('end')}>Yes, end it</button><button onClick={()=>setSure(false)}>Keep playing</button></div></div>}
  {createPortal(<AnimatePresence>{note&&<motion.button key={note.id} className="notice" initial={{y:-80,opacity:0}} animate={{y:0,opacity:1}} exit={{y:-80,opacity:0}} onClick={()=>{setChat(true);setNote(null)}}><MessageCircle size={18}/><span><b>{note.who}</b><small>{note.txt}</small></span></motion.button>}</AnimatePresence>,document.body)}
  <Chat c={c} user={user} open={chat} close={()=>setChat(false)} onNew={m=>{if(openRef.current)return;setUnread(u=>u+1);setNote({id:m.id,who:psRef.current.find(p=>p.user_id===m.user_id)?.name||'Your partner',txt:m.kind==='text'?(m.body.length>70?m.body.slice(0,70)+'...':m.body):m.kind==='image'?'Sent you a photo':'Sent you a voice note'})}}/></motion.section>}

export default function App(){const [info,setInfo]=useState(false),[ok,setOk]=useState(()=>localStorage.getItem('ok18')==='1'),[user,setUser]=useState(),[invite]=useState(inviteCode),[c,setC]=useState(()=>inviteCode()?'':localStorage.getItem('room')||''),[intro,setIntro]=useState(()=>localStorage.getItem(INTRO_KEY)!=='1');
 useEffect(()=>{if(ok)ensureUser().then(setUser)},[ok]);
 useEffect(()=>{if(invite){try{history.replaceState(null,'',location.pathname)}catch{}}},[]);
 const finishIntro=()=>{try{localStorage.setItem(INTRO_KEY,'1')}catch{}setIntro(false)};
 const enter=x=>{localStorage.setItem('room',x);setC(x)},leave=()=>{localStorage.removeItem('room');setC('')};
 return <><AnimatePresence>{intro&&<Intro key="intro" done={finishIntro}/>}</AnimatePresence><main>{info?<Info back={()=>setInfo(false)}/>:!ok?<Gate onInfo={()=>setInfo(true)} ok={()=>{localStorage.setItem('ok18','1');setOk(true)}}/>:!user?null:c?<Room c={c} user={user} leave={leave}/>:<Home onInfo={()=>setInfo(true)} enter={enter} invite={invite}/>}</main></>}