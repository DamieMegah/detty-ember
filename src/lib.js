import {createClient} from '@supabase/supabase-js';
export const sb=createClient(import.meta.env.VITE_SUPABASE_URL,import.meta.env.VITE_SUPABASE_ANON_KEY);
export async function ensureUser(){let {data:{session}}=await sb.auth.getSession();if(!session)({data:{session}}=await sb.auth.signInAnonymously());return session.user;}
const b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
export async function enablePush(){if(!('serviceWorker' in navigator)||!('PushManager' in window))return false;
 if(await Notification.requestPermission()!=='granted')return false;const reg=await navigator.serviceWorker.ready;
 const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(import.meta.env.VITE_VAPID_PUBLIC_KEY)});
 await sb.from('push_subs').upsert({sub:sub.toJSON()});return true;}
export const ping=(room,from,body)=>sb.functions.invoke('notify',{body:{room,from,body}});