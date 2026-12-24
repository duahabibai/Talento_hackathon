const courses=[
{t:"Agentic AI Foundations",c:"AI",l:"Beginner",d:"4 weeks",p:"PKR 15,000",m:"Dua Habib",s:"Build AI agents that answer, recommend and book — no prior AI experience needed.",seats:9},
{t:"Python for Beginners",c:"Development",l:"Beginner",d:"6 weeks",p:"PKR 12,000",m:"Ahmed Raza",s:"Programming from zero with real projects every week.",seats:14},
{t:"Modern Web Development",c:"Development",l:"Intermediate",d:"8 weeks",p:"PKR 25,000",m:"Sara Khan",s:"HTML, CSS, JavaScript and deploying live websites.",seats:11},
{t:"Data Analysis with Python",c:"Data",l:"Intermediate",d:"6 weeks",p:"PKR 20,000",m:"Bilal Ahmed",s:"Pandas, charts and dashboards from real datasets.",seats:8},
{t:"UI/UX Design Essentials",c:"Design",l:"Beginner",d:"5 weeks",p:"PKR 18,000",m:"Mahnoor Ali",s:"Figma, design systems and a portfolio-ready case study.",seats:12},
{t:"Machine Learning Basics",c:"AI",l:"Intermediate",d:"8 weeks",p:"PKR 30,000",m:"Usman Tariq",s:"Models, training and evaluation explained practically.",seats:7},
{t:"Cybersecurity Fundamentals",c:"Security",l:"Beginner",d:"6 weeks",p:"PKR 22,000",m:"Hassan Sheikh",s:"Networks, threats and ethical hacking basics.",seats:10},
{t:"Advanced LLM Applications",c:"AI",l:"Advanced",d:"6 weeks",p:"PKR 40,000",m:"Dua Habib",s:"RAG, tool calling, guardrails and production AI agents.",seats:6}];
const workshops=[
{t:"Agentic AI Bootcamp",when:"Saturday · 10 AM – 4 PM",p:"PKR 3,000",s:"Build your first working AI agent in one day."},
{t:"Portfolio & GitHub Workshop",when:"Sunday · 12 – 3 PM",p:"Free",s:"Turn your projects into a portfolio employers open."},
{t:"Figma to Live Website",when:"Next Friday · 6 – 9 PM",p:"PKR 2,000",s:"Design in Figma, ship it live the same evening."}];
const mentors=[["Dua Habib","Agentic AI Developer","AI agents, automation, chatbots"],["Sara Khan","Full-Stack Developer","Web apps and deployment"],["Ahmed Raza","Python Instructor","Programming foundations"],["Mahnoor Ali","Product Designer","UI/UX and design systems"],["Bilal Ahmed","Data Analyst","Python, SQL, dashboards"],["Usman Tariq","ML Engineer","Machine learning in production"],["Hassan Sheikh","Security Analyst","Cybersecurity fundamentals"],["Fatima Noor","Community Lead","Careers, hackathons, study circles"]];
const $=id=>document.getElementById(id);
function card(x){return `<article class="card"><span class="tag">${x.c} · ${x.l}</span><h3>${x.t}</h3><p class="meta">${x.s}</p><p class="meta">👩‍🏫 ${x.m}<br>⏱ ${x.d} · 🎟 ${x.seats} seats left</p><div class="price">${x.p}</div><button class="btn small" onclick="choose('${x.t}')">Register for this</button></article>`}
function render(){const q=$('search').value.toLowerCase(),c=$('cat').value,l=$('level').value;
const list=courses.filter(x=>(!c||x.c===c)&&(!l||x.l===l)&&(x.t+x.c+x.m+x.s).toLowerCase().includes(q));
$('grid').innerHTML=list.map(card).join('');$('empty').hidden=list.length>0;}
function choose(t){$('interest').value=t;document.getElementById('register').scrollIntoView({behavior:'smooth'});}
$('workshopGrid').innerHTML=workshops.map(w=>`<article class="card"><span class="tag">WORKSHOP</span><h3>${w.t}</h3><p class="meta">${w.s}</p><p class="meta">🗓 ${w.when}</p><div class="price">${w.p}</div><button class="btn small lime" onclick="choose('${w.t}')">Reserve seat</button></article>`).join('');
$('mentorGrid').innerHTML=mentors.map(m=>`<article class="card"><div class="avatar">${m[0].split(' ').map(x=>x[0]).join('')}</div><h3>${m[0]}</h3><p class="meta"><b>${m[1]}</b><br>${m[2]}</p><button class="btn small ghost" onclick="ask('Tell me about mentor ${m[0]}');openChat()">Ask AI about ${m[0].split(' ')[0]}</button></article>`).join('');
$('interest').innerHTML=[...courses.map(c=>c.t),...workshops.map(w=>w.t),"Community / Not sure yet"].map(t=>`<option>${t}</option>`).join('');
render();
$('regForm').addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));data.at=new Date().toISOString();
const all=JSON.parse(localStorage.getItem('talentoRegistrations')||'[]');all.push(data);localStorage.setItem('talentoRegistrations',JSON.stringify(all));
const s=$('success');s.hidden=false;s.textContent=`✅ Thank you, ${data.name}! Your seat request for “${data.interest}” is saved. Our team will contact you at ${data.phone} to confirm.`;e.target.reset();});
/* Talento AI assistant — answers only from Talento data above */
let greeted=false;
function toggleChat(){const ch=$('chat');ch.hidden=!ch.hidden;if(!ch.hidden){ch.classList.remove('opening');void ch.offsetWidth;ch.classList.add('opening');setTimeout(()=>$('chatInput').focus(),250);if(!greeted){greeted=true;botSay("Assalamualaikum! I am the Talento AI Assistant ✦\nAsk me about courses, fees, workshops, mentors or registration. I also live on WhatsApp, answering students 24/7 — try the live phone demo above!");}}}
function openChat(){if($('chat').hidden)toggleChat();}
function add(text,who){const d=document.createElement('div');d.className='msg '+who;d.textContent=text;$('chatBody').appendChild(d);$('chatBody').scrollTop=1e9;return d;}
function typingEl(cls){const d=document.createElement('div');d.className=cls+' typing';d.innerHTML='<i></i><i></i><i></i>';return d;}
const SUGGEST=[['Beginner AI','What beginner AI courses do you have?'],['Fees','What are the fees?'],['Workshops','Upcoming workshops'],['Register','How do I register?'],['Mentors','Who are the mentors?'],['WhatsApp AI','How does the WhatsApp AI Assistant work?'],['Certificate','Do I get a certificate?'],['Community','Tell me about the community']];
function setChips(el,items,fn){el.innerHTML='';items.forEach(([label,q])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>fn(q);el.appendChild(b);});}
function botSay(text){const st=$('chatStatus');st.textContent='● typing…';const t=typingEl('msg bot');$('chatBody').appendChild(t);$('chatBody').scrollTop=1e9;
setTimeout(()=>{t.remove();st.textContent='● Online · answers instantly';add(text,'bot');
const pool=SUGGEST.filter(s=>!text.toLowerCase().includes(s[0].toLowerCase().split(' ')[0])).sort(()=>Math.random()-.5).slice(0,4);
setChips($('quickChips'),pool,q=>ask(q));},650+Math.min(text.length,600));}
function reply(q){q=q.toLowerCase();
if(/whatsapp/.test(q))return "Our WhatsApp AI Assistant is Talento's innovative feature ✦\nStudents message on WhatsApp and get instant 24/7 answers about courses, fees and workshops, help with registration, and a reminder before their workshop.\nScroll to the WhatsApp AI section to see a demo conversation, or ask me a course question here — I answer the same way.";
const hit=courses.find(c=>q.includes(c.t.toLowerCase().split(' ')[0])&&q.length>3&&c.t.toLowerCase().split(' ').some(w=>w.length>4&&q.includes(w)));
if(/fee|price|cost|kitna|charges/.test(q))return "Our fees are kept affordable:\n"+courses.map(c=>`• ${c.t}: ${c.p}`).join('\n')+"\nWorkshops start from Free to PKR 3,000. Which course are you interested in?";
if(/workshop|bootcamp|event/.test(q))return "Upcoming workshops:\n"+workshops.map(w=>`• ${w.t} — ${w.when} (${w.p})`).join('\n')+"\nTap Register and choose the workshop to reserve your seat.";
if(/mentor|teacher|instructor/.test(q)){const m=mentors.find(m=>q.includes(m[0].split(' ')[0].toLowerCase()));if(m)return `${m[0]} is our ${m[1]}, specialising in ${m[2]}. You can request a short intro call through the registration form.`;
return "Meet our mentors:\n"+mentors.map(m=>`• ${m[0]} — ${m[1]}`).join('\n')+"\nAsk me about any mentor by name.";}
if(/register|admission|join|enroll|apply|seat/.test(q))return "Registration takes 60 seconds:\n1. Scroll to the Register section\n2. Enter name, email and phone\n3. Choose your course or workshop\n4. Submit — you get instant confirmation on screen.\nShall I take you there? Tap Register in the top menu.";
if(/beginner|start|new|zero/.test(q)&&/ai|agent|artificial/.test(q))return "Perfect starting point ✦\nI recommend Agentic AI Foundations (Beginner, 4 weeks, PKR 15,000, mentor Dua Habib), or the one-day Agentic AI Bootcamp workshop (PKR 3,000) if you want a quick start.\nWant me to guide you to registration?";
if(/ai|agent|llm|machine learning/.test(q))return "Our AI courses:\n"+courses.filter(c=>c.c==='AI').map(c=>`• ${c.t} (${c.l}, ${c.d}, ${c.p})`).join('\n');
if(/community|study|hackathon/.test(q))return "Our community includes weekly study circles, showcase days, mentor office hours and hackathon teams. Register and choose “Community / Not sure yet” to join.";
if(/certificate/.test(q))return "Yes, every course and the Agentic AI Bootcamp include a certificate on completion.";
if(/online|location|where|timing|time|schedule/.test(q))return "Courses run in live sessions with mentor feedback and weekly projects. Workshop timings are listed in the Workshops section. Register and our team confirms your exact batch timing.";
if(hit)return `${hit.t}\n${hit.s}\nLevel: ${hit.l} · Duration: ${hit.d} · Fee: ${hit.p}\nMentor: ${hit.m} · ${hit.seats} seats left.\nTap “Register for this” on its card to save your seat.`;
if(/hello|hi|salam|assalam/.test(q))return "Hello! Ask me about courses, fees, workshops, mentors, registration or our WhatsApp AI Assistant. For example: “What beginner AI courses do you have?”";
return "I can help with courses, fees, workshops, mentors and registration. Try asking:\n• “What beginner AI courses do you have?”\n• “What are the fees?”\n• “Upcoming workshops”\nFor anything else, register and our team will contact you.";}
function ask(q){openChat();add(q,'user');botSay(reply(q));}
$('chatForm').addEventListener('submit',e=>{e.preventDefault();const v=$('chatInput').value.trim();if(!v)return;$('chatInput').value='';ask(v);});

/* ===== LIVE WhatsApp demo ===== */
const waBody=$('waBody');
function nowTime(){return new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});}
function waAdd(text,who){const d=document.createElement('div');d.className='bubble '+who;
d.appendChild(document.createTextNode(text));
const s=document.createElement('small');s.innerHTML=nowTime()+(who==='student'?' <span class="ticks">✓✓</span>':'');
d.appendChild(s);waBody.appendChild(d);waBody.scrollTop=1e9;return d;}
function waBotSay(text){$('waStatus').textContent='typing…';const t=typingEl('bubble assistant');waBody.appendChild(t);waBody.scrollTop=1e9;
setTimeout(()=>{t.remove();$('waStatus').textContent='● online · AI Assistant';waAdd(text,'assistant');},750+Math.min(text.length,700));}
function waQuick(q){waAdd(q,'student');waBotSay(reply(q));}
setChips($('waChips'),[['Beginner AI course?','Assalamualaikum! I am a beginner, which AI course should I start with?'],['Fees?','What are the fees?'],['Weekend workshop?','Is there a workshop this weekend?'],['Mentors?','Who are the mentors?'],['How to register?','How do I register?']],waQuick);
$('waForm').addEventListener('submit',e=>{e.preventDefault();const v=$('waInput').value.trim();if(!v)return;$('waInput').value='';waQuick(v);});
let waStarted=false;
function waDemo(){if(waStarted)return;waStarted=true;
waAdd('Assalamualaikum! I am a beginner. Which AI course should I start with?','student');
setTimeout(()=>waBotSay('Wa alaikum assalam! ✦ Start with Agentic AI Foundations — Beginner, 4 weeks, PKR 15,000, mentor Dua Habib. Type below or tap a question, I reply live!'),700);}
/* scroll reveal + auto-start live demo */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.id==='whatsapp-assistant')waDemo();io.unobserve(e.target);}}),{threshold:.18});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
