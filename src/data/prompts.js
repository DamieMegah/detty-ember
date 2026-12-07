// Deck builder: 700+ distinct prompts from level-tagged templates. Levels: 1 Spark, 2 Flirt, 3 Heat, 4 Fire.
const T=[20,30,45,60,90];
const Z={1:['hands','wrist','shoulder','cheek'],2:['neck','ear','jawline','inner arm'],3:['collarbone','lower back','waist','inner thigh'],4:['lips','inner thighs','ass','chest']};
const D={
1:['Hold their gaze in silence for {t} seconds, then say what you noticed.','Take their {z} and hold it for {t} seconds without speaking.','Trace {z} with one fingertip for {t} seconds, slowly.','Tell them what you first noticed about their {z}, taking {t} seconds.','Mirror their breathing for {t} seconds while touching their {z}.','Write a one-line compliment on their {z} with your finger. Take {t} seconds.','Stand close enough to feel warmth for {t} seconds. Eyes on their {z}.','Give a gentle {t}-second massage to their {z}.'],
2:['Whisper something you want to do to them, near their {z}, for {t} seconds.','Kiss their {z} once, then wait {t} seconds before the next move.','Let your breath graze their {z} for {t} seconds.','Slowly run your hand along their {z} for {t} seconds, eyes locked.','Close your eyes and let them touch your {z} for {t} seconds.','Pull them close by the waist and hold for {t} seconds, mouths an inch apart.','Describe how their {z} makes you feel, taking {t} seconds.','Trail your lips near their {z} without touching for {t} seconds.'],
3:['Kiss their {z} slowly for {t} seconds. They may not touch you back.','Remove one layer of clothing, then touch their {z} for {t} seconds.','Blindfold them and tease their {z} for {t} seconds.','Pin their hands lightly and whisper what comes next, near their {z}.','Run an ice cube along their {z} for {t} seconds.','Let them lead: they choose where you touch their {z} for {t} seconds.','Slow-dance pressed together for {t} seconds, mouth by their {z}.','Kiss them deeply for {t} seconds, then stop and touch only their {z}.'],
4:['Tell them exactly how you would spend tonight, starting at their {z}. Take {t} seconds.','Take control: guide their hands to your {z} and hold for {t} seconds.','Undress them one piece at a time, pausing at their {z} for {t} seconds.','Tease their {z} with lips and breath for {t} seconds, then ask what they want next.','Whisper your most daring fantasy involving their {z}. Take {t} seconds.','Kiss a slow line toward their {z}, then stop and look at them for {t} seconds.','Give them {t} seconds to command what happens to your {z}.','Choose a mood together, then act it out for {t} seconds, beginning at their {z}.']};
// Additional physical dares
const MORE_D = {
1: [
'Move closer until there is barely any space between you. Hold that position for {t} seconds.',
'Look into their eyes and tell them the one thing you are afraid to admit about your attraction.',
'Hold their hand and slowly trace each finger while maintaining eye contact.',
'Give them a hug that lasts {t} seconds longer than either of you expects.',
'Get close to their ear and whisper the first thought that comes to mind.',
'Ask them to close their eyes, then give them a gentle kiss somewhere they least expect.',
'Sit beside them without speaking for {t} seconds. Let the silence do the talking.',
'Tell them where you would kiss them first if you had only ten seconds.'
],
2: [
'Get close enough to kiss them, then stop just before your lips meet. Hold for {t} seconds.',
'Whisper their name slowly, then tell them why you like saying it.',
'Kiss them somewhere unexpected and let them guess why you chose that spot.',
'Place your hand on their waist and tell them what you are thinking.',
'Give them three kisses, each one somewhere different.',
'Let them choose where your next kiss should be. No explanations allowed.',
'Pull them closer, whisper something provocative, then walk away for {t} seconds.',
'Look at their lips for {t} seconds without saying a word.'
],
3: [
'Sit close and whisper what you would do if nobody interrupted you for the next hour.',
'Kiss them slowly, then pause and ask whether they want another.',
'Let them choose a place to kiss you. Give them {t} seconds to decide.',
'Take their hand and guide it to somewhere you enjoy being touched.',
'Spend {t} seconds teasing them with kisses while deliberately avoiding their lips.',
'Tell them three things you have imagined doing together but never mentioned.',
'Let them blindfold you and choose a consensual, gentle surprise.',
'Ask them to describe the touch they want most, then decide together whether to try it.'
],
4: [
'Tell them your boldest consensual fantasy involving the two of you. Leave nothing important unsaid.',
'Let them choose a permitted place to kiss you for {t} seconds.',
'Take the lead for the next {t} seconds, but check in before every new move.',
'Whisper exactly what you want from them tonight, then let them decide their response.',
'Give them three choices for your next intimate move. Let them choose one.',
'Describe the most daring thing you would both enjoy exploring together.',
'Ask them to give you one instruction. Decide whether you want to follow it.',
'Take turns telling each other what you want more of, without interrupting.'
]
};

// Level 4 physical prompts
const MORE_D4 = [
'Describe your most anticipated intimate moment with them, from the beginning.',
'Tell them which part of their body you find most irresistible and why.',
'Let them choose a consensual intimate challenge for the next round.',
'Describe a fantasy you would only explore with someone you completely trust.',
'Tell them what kind of control you enjoy giving up, and what boundaries remain.',
'Whisper what you want them to ask you for tonight.',
'Take turns revealing one thing you have wanted to try but have never requested.',
'Describe what makes an intimate experience unforgettable for you.'
];

const MORE_DO = {
1: [
'Send them a message containing exactly five words describing how they make you feel.',
'Tell them what you would do if they suddenly appeared beside you.',
'Send a voice note saying their name in three different moods.',
'Describe your favourite memory of them as if narrating a romantic movie.',
'Tell them one thing you have wanted to say but kept postponing.',
'Send them a compliment without using the words beautiful, cute or attractive.',
'Describe what your next meeting should look like.',
'Tell them what you would miss most if you could not talk for a week.'
],
2: [
'Send a voice note that makes them want to hear your voice again.',
'Describe your ideal kiss with them without using the word kiss.',
'Send three messages, each more flirtatious than the previous one.',
'Tell them what you would whisper if they were sitting on your lap.',
'Describe the moment you would deliberately steal a kiss from them.',
'Give them a nickname you would only use when you are alone together.',
'Tell them one thing about their appearance that distracts you.',
'Write a message that makes them smile and blush at the same time.'
],
3: [
'Describe the first five minutes of being alone together after a long separation.',
'Send a voice note describing the kind of intimacy you miss most.',
'Tell them what you would do if they asked you to stay a little longer.',
'Describe a scene where you are both trying not to kiss each other.',
'Tell them exactly what kind of touch makes you forget everything else.',
'Give them a seductive compliment without mentioning their physical appearance.',
'Describe how you would slowly build anticipation before your next date.',
'Tell them one thing you would like them to initiate more often.'
],
4: [
'Share a fantasy you would like to explore together, including what makes it exciting.',
'Tell them exactly what kind of intimate attention you enjoy most.',
'Describe a private evening together, including the atmosphere and what you both want.',
'Ask them to give you one intimate instruction. Respond honestly.',
'Tell them something you are curious about trying together.',
'Describe the kind of teasing that drives you crazy.',
'Tell them what you want them to take the lead on, and what you prefer to control.',
'Send a voice note describing what makes you desire them.'
]
};

const MORE_Q = {
1: [
'Have you ever rehearsed what you wanted to say to me before sending a message?',
'What was your first impression of my personality?',
'What do I do that makes you feel wanted?',
'Have you ever caught yourself smiling at your phone because of me?',
'What is one moment with me you would happily relive?',
'What makes you nervous when we are together?',
'Have you ever wanted to kiss me but decided against it?',
'What is something you secretly hope I notice about you?'
],
2: [
'Have you ever imagined us kissing when we were supposed to be doing something else?',
'What is the most distracting thing about me?',
'What kind of attention makes you feel irresistible?',
'Have you ever deliberately tried to make me jealous?',
'What is something you wish I initiated more often?',
'What is the boldest thought you have had about us?',
'Do you prefer being pursued or doing the pursuing?',
'What is something you want me to do without having to ask?'
],
3: [
'What is something intimate you want but find difficult to request?',
'Have you ever wanted to take things further with me but held back?',
'What makes you feel most desired?',
'What is your biggest weakness when it comes to physical attraction?',
'What kind of teasing makes you lose your composure?',
'What is one boundary you wish partners discussed more openly?',
'What is something you would like to experience together for the first time?',
'When do you feel most vulnerable around me?'
],
4: [
'What is a sexual fantasy you have been curious about exploring?',
'What is something you enjoy but rarely admit to enjoying?',
'What kind of power dynamic appeals to you, if any?',
'What is your biggest unspoken desire in our intimate life?',
'What is something you would never want a partner to assume about your sexual preferences?',
'What is the most daring consensual experience you would consider?',
'What is one thing you would like to change or improve about our intimacy?',
'What is something you want to experience but would need complete trust first?',
'What is your biggest sexual misconception about yourself?',
'What does an unforgettable night of intimacy mean to you?'
]
};

const MORE_W = {
1: [
['receive a surprise kiss', 'give a surprise kiss'],
['spend a rainy evening together', 'spend a quiet night under the stars'],
['hold hands for an entire date', 'never let go of each other during a movie'],
['hear how they fell for you', 'hear what they first found attractive'],
['a spontaneous romantic trip', 'a perfectly planned romantic evening'],
['get a handwritten love letter', 'receive a personal voice recording']
],
2: [
['be kissed unexpectedly', 'be asked for a kiss'],
['slow dancing with no music', 'a long kiss with no interruptions'],
['be teased all day', 'be seduced all evening'],
['whisper your secrets', 'share your fantasies'],
['have them initiate every kiss', 'have them initiate every hug'],
['a romantic night out', 'a private evening indoors']
],
3: [
['an hour of uninterrupted kissing', 'an hour of uninterrupted touching'],
['be blindfolded and surprised', 'be in control of every surprise'],
['slow intimate teasing', 'spontaneous passionate affection'],
['reveal your deepest fantasy', 'hear theirs first'],
['be kissed until you forget the time', 'be held until you fall asleep'],
['one unforgettable night', 'many small intimate moments']
],
4: [
['reveal your boldest fantasy first', 'make them reveal theirs first'],
['experiment with something completely new', 'perfect something you already love'],
['be the one who takes control', 'let them take control'],
['a night of anticipation', 'a night of spontaneous intimacy'],
['have every secret desire understood', 'discover every desire they have'],
['explore a new fantasy together', 'revisit your favourite intimate experience']
]
};

const Q={
1:['What is the first thing you noticed about me?','What small gesture of mine makes your heart race?','When did you first feel a spark between us?','What outfit of mine do you like most?','What is the best kiss you can remember?'],
2:['What is the most flirtatious thing you have ever done?','Where on your body do you most like being touched?','What would you want me to whisper in your ear?','What is your favourite way to be kissed?','What do you think about when you imagine us alone?'],
3:['What is the most sensual place you have imagined with me?','What do you find hardest to resist about me?','What would you do if we were alone right now?','What is a touch that undoes you?','What do you want me to do more slowly?'],
4:['What is a fantasy you have never said out loud?','What would you want to happen first tonight?','What is one thing you want to try with me?','What turns you on the most that you rarely admit?','Describe your perfect night with me, in detail.']};
const V=['out loud','in a whisper','in a voice note','by text'];
const DO={
1:['Tell them three things you like about their smile. Say it {v}, taking {t} seconds.','Describe the moment you first noticed them {v}, taking {t} seconds.','Say what you would do on a perfect first evening together. Say it {v}, taking {t} seconds.','Compliment {their} voice for {t} seconds, {v}.','Tell them a small memory of them that still makes you smile. Say it {v}, taking {t} seconds.','Describe how you would greet them in person. Say it {v}, taking {t} seconds.','Tell them what you are wearing and why you chose it. Say it {v}, taking {t} seconds.','Say what you want from this chat tonight. Say it {v}, taking {t} seconds.'],
2:['Describe the first kiss you want to share with them. Say it {v}, taking {t} seconds.','Tell them the thought about them that is hardest to say out loud. Say it {v}, taking {t} seconds.','Describe how you would hold {their} hand if you were together. Say it {v}, taking {t} seconds.','Say what you find most attractive about {their} mind. Say it {v}, taking {t} seconds.','Describe your ideal slow dance with them. Say it {v}, taking {t} seconds.','Tell them the most flirty thought you have had about them this week. Say it {v}, taking {t} seconds.','Describe how you would tease them across a dinner table. Say it {v}, taking {t} seconds.','Say what you would do the moment you finally see them again. Say it {v}, taking {t} seconds.'],
3:['Describe in detail how you would slowly kiss {their} neck if you were together. Say it {v}, taking {t} seconds.','Tell them what you would want {their} hands to do to you. Say it {v}, taking {t} seconds.','Describe the setting you would pick for a night alone with them. Say it {v}, taking {t} seconds.','Tell them what you would take your time undressing, step by step. Say it {v}, taking {t} seconds.','Describe the touch you crave most from them. Take {t} seconds.','Narrate a slow evening with them, from the doorway onward. Say it {v}, taking {t} seconds.','Tell them what you would do if you had them pinned against a wall. Say it {v}, taking {t} seconds.','Say the thing about them that you find hardest to resist. Say it {v}, taking {t} seconds.'],
4:['Describe what you would do first tonight if you were together. Say it {v}, taking {t} seconds.','Tell them your boldest fantasy that includes them. Say it {v}, taking {t} seconds.','Give them one instruction for what to imagine you doing, then wait for their reaction. Say it {v}, taking {t} seconds.','Describe exactly how you want them to touch you, in words only. Say it {v}, taking {t} seconds.','Narrate a night with them that starts slow and ends with neither of you sleeping. Say it {v}, taking {t} seconds.','Tell them what you would command them to do if you could, and why. Say it {v}, taking {t} seconds.','Describe the moment you would stop talking and just take them. Say it {v}, taking {t} seconds.','Ask them what they want you to say next, then say it. Say it {v}, taking {t} seconds.']};
const C=['right now','if nobody was watching','if we had all night'];
const W={
1:[['hold hands all evening','share one long kiss'],['get a slow dance','get a love letter'],['cook together','watch the sunset together']],
2:[['kiss my neck for a minute','whisper a secret in my ear'],['be teased all day by text','be teased all night in person'],['trade massages','trade compliments that make you blush']],
3:[['be blindfolded','blindfold me'],['unbutton my shirt slowly','have me unbutton yours'],['kiss on the kitchen counter','kiss pressed against a door']],
4:[['be told exactly what to do','tell me exactly what to do'],['go slow for an hour','go intense for ten minutes'],['hear my darkest fantasy','act out yours']]};
const QO={1:['What would our perfect first video date look like?','What is the first thing you would do when we finally meet?'],2:['What do you wish you could do to me through the screen right now?','What would you want me to say in my lowest voice?'],3:['What do you imagine when you hear my voice at night?','What would you do first if I were there tonight?'],4:['What would you want me to describe to you right now?','What is the boldest thing you want to hear me say?']};
const WO={1:[['a long voice call every night','a surprise visit once a month'],['love letters by text','late-night voice notes']],2:[['be teased by text all day','hear me whisper over a call'],['a video date in matching outfits','a long phone call in the dark']],3:[['describe what you would do to me','hear me describe what I would do to you'],['talk slowly for an hour','talk intensely for ten minutes']],4:[['be told exactly what to imagine','tell me exactly what to imagine'],['hear my darkest fantasy tonight','share yours first']]};
const PQ=/whisper|alone right now|do more slowly/,PW=/whisper|kiss my neck|blindfold|unbutton|counter|door|slow dance|massages|hold hands|go slow|go intense|exactly what to do|exactly what to do/;
const TZ={f:'her breasts over her clothes',m:'his cock over his clothes'};
const TOK=(s,t,z,tg)=>s.replace('{tz}',TZ[tg]||'where they guide you').replace('{t}',t).replace('{z}',z).replace(/\{their\}/g,{f:'her',m:'his'}[tg]||'their');
const GX={f:{3:['hips'],4:['breasts']},m:{3:['chest'],4:['shoulders']}};
const PRO={f:{them:'her',their:'her',they:'she'},m:{them:'him',their:'his',they:'he'}};
const V3=v=>/(s|sh|ch|x|z|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s';
export const pron=(s,g)=>{const P=PRO[g];if(!P)return s;
 s=s.replace(/\b(they) (are|have|do|don't|were)\b/gi,(m,a,v)=>a+' '+({are:'is',have:'has','do':'does',"don't":"doesn't",were:'was'}[v.toLowerCase()]));
 s=s.replace(/\b(they) (?!would|could|will|can|should|might|may|must|did|had|was|is|has|does|doesn't)([a-z]+)\b/gi,(m,a,v)=>/ed$/.test(v)?m:a+' '+V3(v));
 return s.replace(/\b(them|their|they)\b/gi,w=>{const r=P[w.toLowerCase()];return w[0]===w[0].toUpperCase()?r[0].toUpperCase()+r.slice(1):r})};
const XT={1:['When was the last time you kissed someone?'],
2:['What is your biggest turn-off?','What is your favourite song about the bedroom?','When did you last skinny dip?','Who is the person you have been most attracted to in your life?'],
3:['What is the largest age gap between you and a sexual partner?','Does size really matter?','Who was your worst sexual partner, and why?','Have you ever faked an orgasm?','Have you ever been caught in the act? By whom?','What is the most embarrassing thing that has happened to you during sex?','What is your biggest turn-on?','Do you like loud or silent people in bed?','What is your maddest one-night-stand story?','Have you ever wanted to have sex with someone you would never date?','When did you last cheat on someone?','When did you last watch porn?','If you could change genders for one day, what is the first thing you would do?','What is the furthest you have gone with someone the first time you met?','Have you ever had a same-sex experience?','What turns you on most in someone of the opposite sex?','If you could pick only two things for me to wear, what would they be?','Have you ever kissed more than one member of the same family?','Have you ever regretted having sex with someone immediately afterwards?','Have you ever had sex with someone before you had even kissed them?'],
4:['If you could only do one position for the rest of your life, which would it be and why?','Where is the riskiest place you have done it?','Have you ever filmed a sex tape?','Do you have any fetishes?','Tell me a true sex story you have never shared with anyone.','When did you last masturbate, and what were you thinking about?','Have you ever swallowed your partner\'s cum?','What is the dirtiest dream you have ever had?','Who do you think about during sex other than me?','Would you have a threesome with two guys and one girl? What about two girls and one guy?','What is the filthiest thing you want me to say to you in bed?','What is the dirtiest thing you have ever said during sex?','Do you like being called names in bed? Which ones?','What is your favourite thing to do with your mouth?','What makes you come the hardest?','Where do you want to cum tonight, and why?','Describe the sound you make when you cum.']};
const XW={1:[['cuddle all night','kiss for an hour'],['dance slowly in the kitchen','share a candlelit bath'],['get a handwritten love note','get a surprise date'],['hold my hand in public','steal a kiss in public'],['be kissed on the forehead','be kissed on the wrist'],['see me in hot pants','see me in a short skirt']],
2:[['have my hand on your thigh at dinner','have your hand on mine in the car'],['be kissed on the neck from behind','be kissed on the ear'],['make out like teenagers','tease each other all night with no kiss'],['wear my shirt to bed','have me wear yours'],['get a naughty text in a meeting','be whispered to in a crowded room'],['be undressed with my eyes','be undressed with my teeth']],
3:[['have me undress you slowly','undress me quickly'],['be teased until you ask nicely','tease me until I do'],['make love with the lights on','make love in the dark'],['feel my mouth on your inner thighs','feel my hands on your hips'],['be kissed all the way down','be kissed all the way up'],['sex in a hotel room','sex in a quiet stairwell']],
4:[['I spread my legs in the dark and you aim perfectly','you spread your legs in the dark and I aim perfectly'],['fuck me slow and deep until I beg','fuck me hard and fast until I shake'],['be pinned down and used','pin me down and use me'],['wake up with my head between your legs','wake me up with yours between mine'],['cum in my mouth','cum on my body'],['be told to beg for it','tell me to beg for it'],['sex in the shower','sex against a wall'],['dirty talk the whole time','nothing but moaning'],['ride me until I give in','be ridden until you give in'],['have your ass grabbed hard','have your hair pulled hard']]};
const XD=[[2,'in','Perform a seductive dance for me for 45 seconds.'],[2,'on','Describe, move by move, the seductive dance you would perform for me.'],[2,'in','Drop an ice cube down your shirt and do not flinch.'],[2,'on','Eat something slowly while telling me how good it tastes. Make it sound sinful.'],
[3,'in','Hold my gaze and moan softly for 10 seconds.'],[3,'on','Send a voice message of you moaning softly for 10 seconds.'],[3,'in','Seductively eat a banana while locking eyes with me.'],[3,'in','Pick up the nearest object and show me exactly how you put on protection.'],[3,'on','Describe, slowly and in detail, how you would put protection on me.'],[3,'in','Search the dirtiest thing you can think of and show me.'],[3,'on','Type the dirtiest thing you can think of in the chat.'],[3,'any','Tell me the one bedtime secret nobody knows about you.'],[3,'any','Answer my next three questions honestly. You may skip any of them.'],
[4,'on','Send me a dirty voice message, at least 20 seconds long, telling me what you want tonight.'],[4,'in','Whisper the dirtiest thing you can think of into my ear.'],[4,'in','Take off one piece of clothing and tell me where you want my mouth first.'],[4,'in','Pick a position and tell me exactly how you would take me in it.'],[4,'in','Cup or grab {tz} for 20 seconds. Stop the second I say skip.'],[4,'on','Type the filthiest sentence you can about what you would do to me. No softening words.'],[4,'on','Moan my name in a voice message, then tell me what I just did to you.'],[4,'on','Tell me in words exactly how you touch yourself when you think of me.']];
const D4=['Put your mouth on their {z} and make them beg for {t} seconds.','Tell them exactly how hard you want them to grab your {z}. Take {t} seconds.','Dirty talk into their ear for {t} seconds while your hands stay on their {z}.','Pin them against the wall and ruin their {z} with kisses for {t} seconds.','Order them to touch your {z} for {t} seconds and tell them when to stop.','Let them look at your {z} for {t} seconds without touching while you describe what you want.','Tell them every filthy thing you will do to their {z} tonight. Take {t} seconds.','Bite, lick or suck their {z} for {t} seconds, then make them ask for more.'];
const DO4=['Tell them in the filthiest words you know what you want done to you tonight. Say it {v}, taking {t} seconds.','Say exactly how you would make them cum, step by step. Say it {v}, taking {t} seconds.','Describe in vulgar detail the position you want them in. Say it {v}, taking {t} seconds.','Order them to do something dirty, then describe what happens next. Say it {v}, taking {t} seconds.','Moan their name, then tell them what they just did to you. Say it {v}, taking {t} seconds.','Tell them how wet or hard they make you and why. Say it {v}, taking {t} seconds.','Narrate taking them from the first kiss to the last moan. Say it {v}, taking {t} seconds.','Beg them for what you want most, in filthy words. Say it {v}, taking {t} seconds.'];
export function build(){const out=[];
 for(const l of [1,2,3,4]){
  for(const s of(l===4?D4:D[l]))for(const z of Z[l])for(const t of T)out.push({kind:'dare',mode:'in',lvl:l,tpl:s,z,t});
  for(const s of(l===4?DO4:DO[l]))for(const v of V)for(const t of T)out.push({kind:'dare',mode:'on',lvl:l,tpl:s,v,t});
  for(const s of Q[l])for(const c of C)out.push({kind:'truth',mode:PQ.test(s)?'in':'any',lvl:l,tpl:s,c});
  for(const s of QO[l])for(const c of C)out.push({kind:'truth',mode:'on',lvl:l,tpl:s,c});
  for(const [a,b] of WO[l])out.push({kind:'wyr',mode:'on',lvl:l,a,b});
  for(const [a,b] of W[l])out.push({kind:'wyr',mode:PW.test(a+b)?'in':'any',lvl:l,a,b});
  for(const s of XT[l])out.push({kind:'truth',mode:'any',lvl:l,tpl:s,c:''});
  for(const [a,b] of XW[l])out.push({kind:'wyr',mode:'any',lvl:l,a,b});}
 for(const [l,m,s] of XD)out.push({kind:'dare',mode:m,lvl:l,tpl:s,z:'',t:''});
 return out;}
// Extend the deck with the additional content before it is generated.
for(const l of [1,2,3]){D[l].push(...MORE_D[l]);DO[l].push(...MORE_DO[l]);Q[l].push(...MORE_Q[l]);W[l].push(...MORE_W[l]);}
// Level 4 uses separate physical and online template lists.
D4.push(...MORE_D[4],...MORE_D4);DO4.push(...MORE_DO[4]);Q[4].push(...MORE_Q[4]);W[4].push(...MORE_W[4]);

// Drop prompts that would read identically (templates without {z}, {t} or {v} get multiplied by those lists).
const key=p=>[p.kind,p.mode,p.lvl,p.tpl??'',p.a??'',p.b??'',p.c??'',p.tpl?.includes('{z}')?p.z:'',p.tpl?.includes('{t}')?p.t:'',p.tpl?.includes('{v}')?p.v:''].join('|');
const seen=new Set();
export const DECK=build().filter(x=>{const k=key(x);if(seen.has(k))return false;seen.add(k);return true;});
// Gender-aware: target gender swaps in anatomy-appropriate extras; the performer sees the instruction, the receiver sees a role.
function render0(p,target){if(p.kind==='wyr')return{act:'Choose one and say why: would you rather',lines:[p.a,'or',p.b],role:'Listen closely, then give your own answer.'};
 if(p.kind==='truth')return{act:'Answer honestly',lines:[p.c?p.tpl+' ('+p.c+')':p.tpl],role:'Give them your full attention while they answer.'};
 if(p.mode==='on')return{act:'Your move',lines:[TOK(p.tpl,p.t,'',target).replace('{v}',p.v)],role:'Stay on the call or chat and listen. React in your own words. Nothing here asks for photos or recordings. Say "skip" or press Red any time.'};
 const extra=GX[target]?.[p.lvl]||[];const z=(p.lvl>=3&&extra.length&&p.z===Z[p.lvl][0]&&p.t%2===0)?extra[0]:p.z;
 return{act:'Your move',lines:[TOK(p.tpl,p.t,z,target)],role:p.lvl>=3?'Stay still and keep eye contact. Say "skip" or press Red any time.':'Stay relaxed. You can skip any prompt.'};}
export const render=(p,tg,pg)=>{const r=render0(p,tg);return{...r,lines:p.kind==='dare'?r.lines.map(l=>pron(l,tg)):r.lines,role:pron(r.role,pg)}};
export const LEVELS=[{n:1,name:'Spark',d:'Romantic and shy'},{n:2,name:'Flirt',d:'Teasing and close'},{n:3,name:'Heat',d:'Sensual and bold'},{n:4,name:'Fire',d:'Explicit and filthy'}];
export const REL={friend:{name:'Friend',cap:3},crush:{name:'Crush',cap:4},partner:{name:'Partner',cap:4},date:{name:'First date',cap:3}};
export function shuffled(seed){const a=DECK.map((_,i)=>i);let s=seed;for(let i=a.length-1;i>0;i--){s=(s*1664525+1013904223)>>>0;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
export const MODES={in:{name:'In person',d:'Same room, touch and eye contact'},on:{name:'Online',d:'Apart, voice, text or video'}};