import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { mockCompetitions } from '../../data/mockCompetitions';
import { registrationService } from '../../services/registrationService';
import { useAuth } from '../../context/AuthContext';

const emptyMember = {name:'',email:'',phone:'',college:'',department:'',year:''};

export default function CompetitionRegister() {
 const {id}=useParams(); const c=mockCompetitions.find(item=>item.id===Number(id)); const navigate=useNavigate();
 const {user}=useAuth();
 const [mode,setMode]=useState(c?.registrationType==='individual'?'individual':'team');
 const [teamName,setTeamName]=useState('');
 const [leader,setLeader]=useState({...emptyMember,email:user?.email||''});
 const [members,setMembers]=useState([emptyMember]);
 const [step,setStep]=useState(1);
 const [error,setError]=useState('');
 if(!c) return <div className="min-h-screen bg-[#080d20] text-white"><Navbar/><p className="p-20 text-center">Competition not found</p></div>;
 const maxSlots=c.capacity-c.confirmedParticipants;
 const teamSize=c.teamMode==='exact'?c.teamSize:(c.teamMode==='range'?c.maxTeamSize:c.maxTeamSize);
 const memberCount=members.length;
 const totalMembers=mode==='individual'?1:1+memberCount;
 const totalFee=totalMembers*c.feePerParticipant;
 const setMember=(i,key,value)=>setMembers(old=>old.map((m,index)=>index===i?{...m,[key]:value}:m));
 const next=()=>{
  setError('');
  if(mode==='individual' && (!leader.name||!leader.email||!leader.phone||!leader.college||!leader.department||!leader.year)) return setError('Complete all individual participant fields.');
  if(mode==='team' && (!teamName||!leader.name||!leader.email||!leader.phone||!leader.college||!leader.department||!leader.year)) return setError('Complete the team and leader fields.');
  if(mode==='team'){
   if(c.teamMode==='exact' && totalMembers!==c.teamSize) return setError(`This competition requires exactly ${c.teamSize} members.`);
   if(c.teamMode==='range' && (totalMembers<c.minTeamSize||totalMembers>c.maxTeamSize)) return setError(`Team size must be ${c.minTeamSize}–${c.maxTeamSize} members.`);
   if(members.some(m=>!m.name||!m.email||!m.phone||!m.college||!m.department||!m.year)) return setError('Complete every teammate field.');
  }
  if(totalMembers>maxSlots) return setError('Not enough participant slots remain for this registration.');
  setStep(2);
 };
 const submit=()=>{
  const reservationId=`VP-PENDING-${Date.now()}`;
  registrationService.reserveSlots(reservationId,totalMembers);
  navigate(`/competitions/${c.id}/confirmation`,{state:{competition:c,type:mode,teamName,leader,members,totalFee,registrationId:`VP-COMP-${Date.now().toString().slice(-6)}`}});
 };
 return <div className="min-h-screen bg-[#080d20] text-white"><Navbar/><main className="mx-auto max-w-4xl px-5 py-12"><p className="text-sm font-semibold text-violet-300">Registration</p><h1 className="mt-2 text-3xl font-bold">{c.name}</h1>{c.registrationType==='both'&&<div className="mt-6 flex gap-2">{['individual','team'].map(type=><button key={type} onClick={()=>setMode(type)} className={`rounded-xl border px-4 py-2.5 text-sm capitalize ${mode===type?'border-violet-400 bg-violet-500/20':'border-white/10 text-slate-400'}`}>{type}</button>)}</div>}<div className="mt-8 rounded-2xl border border-white/10 bg-white/[.035] p-6">{step===1?<><h2 className="text-xl font-bold">{mode==='team'?'Team details':'Participant details'}</h2>{mode==='team'&&<input value={teamName} onChange={e=>setTeamName(e.target.value)} placeholder="Team name" className="mt-5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none"/>}<MemberFields title={mode==='team'?'Team leader':'Your details'} member={leader} setMember={(key,value)=>setLeader({...leader,[key]:value})}/>{mode==='team'&&<><div className="mt-6 flex items-center justify-between"><h3 className="font-semibold">Teammates ({memberCount})</h3>{memberCount<teamSize-1&&<button onClick={()=>setMembers([...members,emptyMember])} className="text-sm text-violet-300">+ Add teammate</button>}</div>{members.map((m,i)=><div key={i} className="mt-4 rounded-xl border border-white/8 p-4"><div className="flex justify-end">{memberCount>1&&<button onClick={()=>setMembers(members.filter((_,index)=>index!==i))} className="text-xs text-rose-300">Remove</button>}</div><MemberFields title={`Teammate ${i+1}`} member={m} setMember={(key,value)=>setMember(i,key,value)}/></div>)}</>}<Fee c={c} totalMembers={totalMembers}/>{error&&<p className="mt-4 text-sm text-rose-400">{error}</p>}<button onClick={next} className="mt-6 w-full rounded-xl bg-violet-500 py-3 font-semibold">Review registration</button></>:<><h2 className="text-xl font-bold">Review and payment</h2><p className="mt-3 text-slate-400">{mode==='team'?`Team ${teamName}`:'Individual registration'} • {totalMembers} participant(s)</p><Fee c={c} totalMembers={totalMembers}/><div className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-200">Payment integration placeholder. No payment is processed. In production, confirm payment only after gateway verification.</div><div className="mt-6 flex gap-3"><button onClick={()=>setStep(1)} className="rounded-xl border border-white/10 px-5 py-3">Edit</button><button onClick={submit} className="rounded-xl bg-violet-500 px-5 py-3 font-semibold">Confirm demo reservation</button></div></>}</div></main></div>
}

function MemberFields({title,member,setMember}){return <div className="mt-4"><h3 className="font-semibold">{title}</h3><div className="mt-3 grid gap-3 sm:grid-cols-2">{[['name','Full name'],['email','Email address'],['phone','Phone number'],['college','College name'],['department','Department/Branch'],['year','Year of Study']].map(([key,label])=> <input key={key} value={member[key] || ''} onChange={e=>setMember(key,e.target.value)} placeholder={label} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none"/>)}</div></div>}
function Fee({c,totalMembers}){return <div className="mt-6 rounded-xl border border-white/8 p-4 text-sm"><p className="flex justify-between text-slate-400"><span>₹{c.feePerParticipant} × {totalMembers} participant(s)</span><strong className="text-white">₹{c.feePerParticipant*totalMembers}</strong></p></div>}
