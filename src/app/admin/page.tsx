'use client';import {useEffect,useState} from 'react';import {supabase} from '@/lib/supabase';
const TABLES:any={events:['title','slug','description','date','lieu','categorie'],news:['title','slug','excerpt','content'],members:['name','role','cellule']};
export default function P(){const [state,setState]=useState('loading');const [tab,setTab]=useState('events');const [rows,setRows]=useState<any[]>([]);const [ins,setIns]=useState<any[]>([]);const [msgs,setMsgs]=useState<any[]>([]);const [msg,setMsg]=useState('');const [file,setFile]=useState<File|null>(null);
async function load(){if(!supabase){setState('demo');return}const {data:{user}}=await supabase.auth.getUser();if(!user){setState('guest');return}
const {data:adm}=await supabase.rpc('is_admin');if(!adm){setState('denied:'+user.email);return}setState('admin');
const {data}=await supabase.from(tab).select('*').order('created_at',{ascending:false});setRows(data||[]);
const {data:i}=await supabase.from('inscriptions').select('*').order('created_at',{ascending:false});setIns(i||[]);const {data:m}=await supabase.from('messages').select('*').order('created_at',{ascending:false});setMsgs(m||[])}
useEffect(()=>{load()},[tab]);
async function save(e:any){e.preventDefault();if(!supabase)return;const f=new FormData(e.target);const row:any={};TABLES[tab].forEach((k:string)=>row[k]=f.get(k)||null);
if(file){const path=Date.now()+'-'+file.name;const {error}=await supabase.storage.from('club-images').upload(path,file);if(error){setMsg(error.message);return}
row.image_url=supabase.storage.from('club-images').getPublicUrl(path).data.publicUrl}
const {error}=await supabase.from(tab).insert(row);setMsg(error?error.message:'Enregistré ✔');if(!error){e.target.reset();setFile(null);load()}}
async function del(id:string){if(supabase&&confirm('Supprimer ?')){await supabase.from(tab).delete().eq('id',id);load()}}
if(state==='loading')return <p>Chargement…</p>;
if(state!=='admin')return <div className="card"><h1 className="text-3xl font-bold">Admin ISACQ Club</h1><p className="my-3">{state==='demo'?'Configurez Supabase.':state==='guest'?'Connectez-vous via Mon compte avec le compte admin.':'Accès réservé — '+state}</p><a className="btn" href="/compte">Mon compte</a></div>;
return <div><h1 className="text-4xl font-bold mb-4">Admin ISACQ Club</h1>
<div className="flex gap-2 flex-wrap mb-5">{Object.keys(TABLES).map(t=><button key={t} onClick={()=>setTab(t)} className={tab===t?'btn':'btn2'}>{t}</button>)}</div>
<form onSubmit={save} className="card grid md:grid-cols-2 gap-3">{TABLES[tab].map((k:string)=><label key={k}>{k}{k==='description'||k==='content'||k==='excerpt'?<textarea name={k}/>:<input name={k} type={k==='date'?'date':'text'}/>}</label>)}
<label>📷 Image<input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)}/></label>
<button className="btn">Enregistrer</button>{msg&&<p>{msg}</p>}</form>
<div className="card mt-5"><h2 className="font-bold text-xl mb-3">{tab} ({rows.length})</h2>{rows.map(r=><div key={r.id} className="flex justify-between border-b py-2"><span>{r.title||r.name}</span><button className="text-red-600 font-bold" onClick={()=>del(r.id)}>Supprimer</button></div>)}</div>
<div className="card mt-5"><h2 className="font-bold text-xl mb-3">📬 Messages contact ({msgs.length})</h2>{msgs.length===0&&<p>Aucun message pour le moment.</p>}{msgs.map((r:any)=><div key={r.id} className="border-b py-3"><b>{r.nom}</b> · <a className="underline text-purple-800" href={"mailto:"+r.email}>{r.email}</a> · {r.created_at?new Date(r.created_at).toLocaleString("fr-FR"):""}<p className="font-semibold">{r.sujet||""}</p><p>{r.message}</p></div>)}</div>
<div className="card mt-5"><h2 className="font-bold text-xl mb-3">Inscriptions ({ins.length})</h2>{ins.map((r:any)=><div key={r.id} className="border-b py-2"><b>{r.nom}</b> — {r.event_title} · {r.email} · {r.telephone||''} · {r.filiere||''}</div>)}</div></div>}
