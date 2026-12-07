// supabase functions deploy notify ; secrets: VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT
import {createClient} from 'npm:@supabase/supabase-js@2';import webpush from 'npm:web-push@3';
webpush.setVapidDetails(Deno.env.get('VAPID_SUBJECT')!,Deno.env.get('VAPID_PUBLIC')!,Deno.env.get('VAPID_PRIVATE')!);
Deno.serve(async req=>{
 const {room,from}=await req.json();
 const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
 const {data:ps}=await db.from('players').select('user_id').eq('room',room).neq('user_id',from);
 const {data:subs}=await db.from('push_subs').select('sub').in('user_id',(ps||[]).map(p=>p.user_id));
 await Promise.allSettled((subs||[]).map(s=>webpush.sendNotification(s.sub,JSON.stringify({title:'Ember',body:'It is your turn.'}))));
 return new Response('ok');});
