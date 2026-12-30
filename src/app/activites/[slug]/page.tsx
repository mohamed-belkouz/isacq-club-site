'use client';import {useEffect,useState} from 'react';import {useParams} from 'next/navigation';import {supabase} from '@/lib/supabase';import {seedEvents} from '@/lib/data';
export default function P(){const {slug}=useParams();const [ev,setEv]=useState<any>(seedEvents.find(e=>e.slug===slug));const [msg,setMsg]=useState('');
useEffect(()=>{if(supabase)supabase.from('events').select('*').eq('slug',slug).maybeSingle().then(({data})=>{if(data)setEv(data)})},[slug]);
async function submit(e:any){e.preventDefault();const f=new FormData(e.target);const row={event_slug:String(slug),event_title:ev?.title||String(slug),nom:f.get('nom'),email:f.get('email'),telephone:f.get('telephone'),filiere:f.get('filiere'),message:f.get('message')};
if(!supabase){setMsg('Mode démo : configurez Supabase pour enregistrer.');return}
const {data:{user}}=await supabase.auth.getUser();const {error}=await supabase.from('inscriptions').insert({...row,user_id:user?.id||null});
setMsg(error?('Erreur : '+error.message):'Inscription enregistrée ✔ Merci !');if(!error)e.target.reset()}
if(!ev)return <p>Événement introuvable.</p>;
return <div className="grid md:grid-cols-2 gap-8"><article className="card">{ev.image_url&&<img src={ev.image_url} className="rounded-xl mb-4 w-full" alt=""/>}<h1 className="text-3xl font-bold">{ev.title}</h1><p className="my-3">{ev.description}</p><p>📅 {ev.date}</p><p>📍 {ev.lieu}</p></article>
<form onSubmit={submit} className="card space-y-3"><h2 className="text-2xl font-bold">Inscription</h2>
<label>Nom complet<input name="nom" required/></label><label>Email<input name="email" type="email" required/></label>
<label>Téléphone<input name="telephone"/></label><label>Filière / niveau<input name="filiere" placeholder="ISACQ S3…"/></label>
<label>Message<textarea name="message"/></label><button className="btn w-full">S’inscrire</button>{msg&&<p className="font-bold text-purple-800">{msg}</p>}</form></div>}
