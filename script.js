/* ===== EDIT HERE ===== */
const CONFIG = {
  github: "https://github.com/pravinkumar8624pk/",
  linkedin: "https://www.linkedin.com/in/pravinkumar-s-ba157530a",
  email: "spk08062004@gmail.com",
  projectRepos: ["", "", "", ""] // GitHub repo URL for each project, in order
};
const SKILLS = {
  "☁️ AWS Cloud":["EC2","VPC","S3","IAM","RDS","DynamoDB","Lambda","CloudWatch","Route 53","Elastic Load Balancer","Auto Scaling"],
  "⚙️ DevOps Tools":["Jenkins","Maven","CI/CD Pipeline"],
  "📦 Containerization":["Docker","Docker Compose","Docker Swarm","Kubernetes"],
  "🏗️ Infrastructure as Code":["Terraform","Ansible","YAML"],
  "🔀 Version Control":["Git","GitHub"],
  "🐧 Operating Systems":["Linux","Ubuntu"],
  "🌐 Networking":["TCP/IP","DNS","SSH","HTTP/HTTPS","Security Groups","Subnets"],
  "📈 Monitoring":["AWS CloudWatch"],
  "💻 Web Technologies":["HTML","CSS","JavaScript","MySQL"]
};
const PROJECTS = [
 {t:"Hospital Appointment Booking System using AWS",
  d:"Implemented a cloud-based Hospital Appointment Booking System using AWS services. Configured a VPC with public and private subnets, deployed an Apache/PHP web application on an EC2 instance, integrated Amazon RDS MySQL for database management, configured IAM permissions and security groups, and monitored infrastructure using Amazon CloudWatch.",
  tech:["AWS EC2","AWS VPC","Public/Private Subnets","Internet Gateway","NAT Gateway","Security Groups","Amazon RDS MySQL","IAM","CloudWatch","Apache","PHP","MySQL"],
  arch:["Internet","IGW","Public Subnet: EC2 (Apache/PHP)","Private Subnet: RDS MySQL"],
  steps:["Created and configured AWS VPC.","Configured public and private subnets.","Deployed web application on EC2.","Integrated Amazon RDS MySQL.","Configured secure database connectivity.","Implemented CloudWatch monitoring and alarms."],
  s:"Successfully implemented and tested."},
 {t:"Java CI/CD Pipeline using Jenkins",
  d:"Created a Jenkins CI/CD pipeline to automate the build and packaging process of a Java application using Maven and GitHub.",
  tech:["Jenkins","Git","GitHub","Maven","Java","Linux","AWS EC2"],
  arch:["GitHub","Jenkins (EC2)","Maven Build","Artifacts"],
  steps:["Installed and configured Jenkins on Ubuntu EC2.","Integrated GitHub repository.","Configured Maven build automation.","Created Jenkins pipeline stages.","Executed automated build and testing.","Archived generated build artifacts.","Practiced application deployment workflows."],
  s:"Successfully tested."},
 {t:"AWS Infrastructure Automation using Terraform and Ansible",
  d:"Practiced AWS infrastructure provisioning and configuration management using Terraform and Ansible.",
  tech:["AWS","Terraform","Ansible","Linux","Ubuntu","YAML"],
  arch:["Terraform","VPC + EC2","Ansible Inventory","Apache Playbook"],
  steps:["Created AWS infrastructure using Terraform.","Configured VPC and networking resources.","Provisioned EC2 instances.","Practiced Terraform plan and apply commands.","Configured Ansible inventory.","Automated Apache installation and configuration using Ansible playbooks."],
  s:"Hands-on implementation and testing completed."},
 {t:"Public Bus Live Tracking System (Academic Project)",
  d:"Developed a system to track public buses in real time and display their live locations to passengers. Designed to help users identify bus locations, track routes, and reduce waiting times through real-time tracking information.",
  tech:["Real-time tracking","Route tracking"],
  arch:["Bus","Tracking data","Live location display"],
  steps:[],s:"Academic project listed in my resume."}
];
const JOURNEY = ["AWS EC2 Instance Creation and Configuration","VPC and Public/Private Subnet Configuration","Security Group and Route Table Configuration","EC2 and RDS Database Integration","AWS CloudWatch Monitoring and Alarms","Jenkins CI/CD Pipeline Creation","Docker Image Building and Docker Hub Push","Kubernetes Pod Deployment","Terraform Infrastructure Provisioning","Ansible Configuration Management","Linux Command-Line Administration","Git and GitHub Version Control"];
const STRENGTHS = [["🚀","Quick Learning"],["🧩","Problem Solving"],["🔄","Adaptability"],["📚","Continuous Learning"],["🤝","Team Collaboration"],["🛠️","Technical Troubleshooting"]];
/* ===== END EDIT ===== */

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const li=arr=>arr.map(x=>`<li>${esc(x)}</li>`).join("");

// Render content
$("#skillGrid").innerHTML=Object.entries(SKILLS).map(([k,v])=>`<div class="card rv"><h3>${k}</h3><ul class="tags">${li(v)}</ul></div>`).join("");
$("#projectGrid").innerHTML=PROJECTS.map((p,i)=>{const g=CONFIG.projectRepos[i];return `<article class="card proj rv" data-tilt>
 <div class="shot"><img src="assets/projects/project${i+1}.png" alt="${esc(p.t)} architecture diagram" loading="lazy" onerror="this.onerror=null;this.src='assets/projects/arch${i+1}.svg'"></div>

 <h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>
 <div class="arch" aria-label="Architecture">${p.arch.map(a=>`<b>${esc(a)}</b>`).join("→")}</div>
 <ul class="tags">${li(p.tech)}</ul>
 ${p.steps.length?`<details><summary>View Details</summary><ol>${li(p.steps)}</ol></details>`:""}
 <p class="status"><strong>Status:</strong> ${esc(p.s)}</p>
 ${g?`<div class="pbtns"><a class="btn small" href="${g}" target="_blank" rel="noopener">GitHub Repository</a></div>`:""}</article>`}).join("");
$("#timeline").innerHTML=JOURNEY.map(x=>`<li class="rv">${esc(x)}</li>`).join("");
$("#strengths").innerHTML=STRENGTHS.map(([i,t])=>`<div class="card rv"><span>${i}</span>${t}</div>`).join("");

// Social icons
const IC={github:"M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.800 0c2.200-1.500 3.200-1.200 3.200-1.200.6 1.600.2 2.800.1 3.100.7.8 1.200 1.800 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.4.4.8 1.100.8 2.200v3.300c0 .3.2.7.800.6A11.500 11.500 0 0 0 12 .5z",
 linkedin:"M4.980 3.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM3 9.500h4V21H3zM9.500 9.500h3.800v1.600c.6-1 1.900-1.900 3.900-1.900 4 0 4.800 2.600 4.800 6V21h-4v-5.200c0-1.300 0-2.900-1.800-2.900s-2.100 1.400-2.100 2.800V21h-4z",
 mail:"M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7L4 7.500V8l8 5 8-5v-.5z"};
const icon=(k,href,label)=>href?`<a href="${href}" ${href.startsWith("http")?'target="_blank" rel="noopener"':""} aria-label="${label}"><svg viewBox="0 0 24 24"><path d="${IC[k]}"/></svg></a>`:`<a aria-label="${label} (add URL in script.js)" aria-disabled="true" style="opacity:.4;pointer-events:none"><svg viewBox="0 0 24 24"><path d="${IC[k]}"/></svg></a>`;
$$("[data-social]").forEach(e=>e.innerHTML=icon("github",CONFIG.github,"GitHub")+icon("linkedin",CONFIG.linkedin,"LinkedIn")+icon("mail","mailto:"+CONFIG.email,"Email"));
if(CONFIG.github)$("[data-gh-text]").innerHTML=`<a href="${CONFIG.github}" target="_blank" rel="noopener">${CONFIG.github.replace("https://","")}</a>`;


// Typing
const words=["AWS & DevOps Engineer","Cloud Enthusiast","Infrastructure Automation"];
if(reduce)$("#typed").textContent=words[0];else{let w=0,c=0,del=false;(function t(){const s=words[w];$("#typed").textContent=s.slice(0,c);
 if(!del&&c===s.length){del=true;return setTimeout(t,1400)}
 if(del&&c===0){del=false;w=(w+1)%words.length}
 c+=del?-1:1;setTimeout(t,del?35:70)})()}

// Nav, progress, back-to-top
const nav=$("#nav"),menu=$("#menu"),burger=$("#burger");
burger.onclick=()=>{const o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)};
menu.addEventListener("click",e=>{if(e.target.tagName==="A"){menu.classList.remove("open");burger.setAttribute("aria-expanded",false)}});
addEventListener("scroll",()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 $("#progress").style.width=(y/h*100)+"%";nav.classList.toggle("scrolled",y>30);$("#top").classList.toggle("show",y>600);
 const r=$("#timeline").getBoundingClientRect();$("#timeline").style.setProperty("--tl",Math.max(0,Math.min(100,(innerHeight*.6-r.top)/r.height*100))+"%")},{passive:true});
const links=$$("#menu a[href^='#']"),secs=links.map(a=>$(a.getAttribute("href")));
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"}).observe&&secs.forEach(s=>s&&new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+s.id))}),{rootMargin:"-45% 0px -50% 0px"}).observe(s));

// Scroll reveal (staggered)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$(".rv, .sec>h2, .info .card, .lead").forEach((el,i)=>{el.classList.add("rv");el.style.transitionDelay=(i%6)*70+"ms";io.observe(el)});

// Tilt + magnetic (desktop, pointer devices only)
if(matchMedia("(hover:hover) and (min-width:1001px)").matches&&!reduce){
 $$("[data-tilt]").forEach(c=>{c.addEventListener("mousemove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`});c.addEventListener("mouseleave",()=>c.style.transform="")});
 $$(".mag").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener("mouseleave",()=>b.style.transform="")});
 const f=$("#frame");addEventListener("mousemove",e=>{f.parentElement.style.transform=`translate(${(e.clientX/innerWidth-.5)*10}px,${(e.clientY/innerHeight-.5)*10}px)`},{passive:true});
}

// Particle network background
(function(){const cv=$("#bg"),x=cv.getContext("2d");if(reduce)return;let W,H,P=[],m={x:-999,y:-999};
 const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:innerWidth<700?22:innerWidth<1100?45:80},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()*1.6+.6}))};
 size();addEventListener("resize",size);addEventListener("mousemove",e=>{m.x=e.clientX;m.y=e.clientY},{passive:true});
 (function draw(){x.clearRect(0,0,W,H);for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
  const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<110){p.x+=dx/d*.8;p.y+=dy/d*.8}
  x.fillStyle="rgba(16,185,129,.75)";x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill()}
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);if(d<120){x.strokeStyle=`rgba(16,185,129,${.18*(1-d/120)})`;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[j].x,P[j].y);x.stroke()}}
  requestAnimationFrame(draw)})()})();

// Contact form: validation + mailto (no backend, so nothing is sent automatically)
$("#form").addEventListener("submit",e=>{e.preventDefault();const f=e.target,msg=$("#formMsg");let ok=true;
 [...f.elements].forEach(i=>{if(i.name){const bad=!i.checkValidity();i.classList.toggle("bad",bad);if(bad)ok=false}});
 if(!ok){msg.style.color="#f87171";msg.textContent="Please fill every field correctly (valid email, message of at least 10 characters).";return}
 const d=new FormData(f),btn=f.querySelector("button");btn.disabled=true;msg.style.color="var(--silver)";msg.textContent="Sending...";
 fetch("https://formsubmit.co/ajax/"+CONFIG.email,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
  body:JSON.stringify({name:d.get("name"),email:d.get("email"),_replyto:d.get("email"),_subject:"Portfolio: "+d.get("subject"),message:d.get("message"),_captcha:"false",_template:"table"})})
 .then(r=>r.json()).then(r=>{if(r.success==="true"||r.success===true){msg.style.color="var(--mint)";msg.textContent="Thank you! Your message has been sent.";f.reset()}else throw 0})
 .catch(()=>{msg.style.color="#f87171";msg.innerHTML="Could not send right now. Please email me directly at <a href=\"mailto:"+CONFIG.email+"\">"+CONFIG.email+"</a>."})
 .finally(()=>btn.disabled=false)});

addEventListener("load",()=>setTimeout(()=>$("#loader").classList.add("done"),400));
