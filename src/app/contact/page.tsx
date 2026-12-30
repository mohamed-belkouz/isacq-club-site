'use client';import {useState} from 'react';import {supabase} from '@/lib/supabase';
export default function P(){const [msg,setMsg]=useState('');async function s(e:any){e.preventDefault();const f=new FormData(e.target);
if(!supabase){setMsg('Mode démo.');return}const {error}=await supabase.from('messages').insert({nom:f.get('nom'),email:f.get('email'),sujet:f.get('sujet'),message:f.get('message')});
setMsg(error?error.message:'Message envoyé ✔');if(!error)e.target.reset()}
return <div className="grid md:grid-cols-2 gap-8"><div className="card"><h1 className="text-3xl font-bold">Contact</h1><p className="my-3">📍 FST Fès — Faculté des Sciences et Techniques de Fès</p><p>Instagram : @isacqclub</p></div>
<form onSubmit={s} className="card space-y-3"><label>Nom<input name="nom" required/></label><label>Email<input name="email" type="email" required/></label><label>Sujet<input name="sujet"/></label><label>Message<textarea name="message" required/></label><button className="btn w-full">Envoyer</button>{msg&&<p>{msg}</p>}</form></div>}
