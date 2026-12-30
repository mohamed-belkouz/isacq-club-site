'use client';import {useEffect,useState} from 'react';import {supabase} from '@/lib/supabase';
export default function P(){const [user,setUser]=useState<any>(null);const [msg,setMsg]=useState('');
useEffect(()=>{if(supabase)supabase.auth.getUser().then(({data})=>setUser(data.user))},[]);
async function google(){if(supabase)await supabase.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/compte'}})}
async function email(e:any){e.preventDefault();if(!supabase)return;const f=new FormData(e.target);
let r:any=await supabase.auth.signInWithPassword({email:String(f.get('email')),password:String(f.get('password'))});
if(r.error){r=await supabase.auth.signUp({email:String(f.get('email')),password:String(f.get('password'))})}
setMsg(r.error?r.error.message:'Bienvenue ✔');setUser(r.data.user)}
if(user)return <div className="card"><h1 className="text-3xl font-bold">Mon compte</h1><p className="my-3">{user.email}</p><button className="btn" onClick={async()=>{await supabase?.auth.signOut();setUser(null)}}>Déconnexion</button></div>;
return <div className="card max-w-md mx-auto space-y-4"><h1 className="text-3xl font-bold">Mon compte</h1><button className="btn w-full" onClick={google}>Continuer avec Google</button>
<form onSubmit={email} className="space-y-3"><label>Email<input name="email" type="email" required/></label><label>Mot de passe<input name="password" type="password" required/></label><button className="btn2 w-full">Se connecter / S’inscrire</button></form>{msg&&<p>{msg}</p>}</div>}
