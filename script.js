(function(){
"use strict";

/* ---------- content ---------- */
var OWNER = "Mani Keeble";
var ROLE = "Owner of this portfolio";
var JOB = "Student at the University Of York.";
var CV_FILE = "INSERT_FILE_HERE";
var DESCRIPTION = "I build software and take photographs. This desktop collects what I have made: code projects, photo sets and experiments. Double-click an icon to open it.";
function isSet(v){return !!v && String(v).indexOf("INSERT_")<0;}
var PROJECTS = [
  {name:"This Website!", type:"Web app", stack:"JavaScript, HTML, CSS", desc:"This is a personal portfolio website, that I created with the help of claude code", url:"https://github.com/ManiKeeble/Manikeeble.github.io"},
  {name:"Another Example", type:"Type", stack:"Language(s)", desc:"Description", url:"INSERT_URL_HERE"},
];
/* Photos: image files in a "photos" folder next to index.html,
   Entries left as INSERT_FILE_HERE show a stand-in picture.*/
var PHOTOS = [
    {title:"Example Of Generated Photo", file:"photos/INSERT_FILE_HERE", kind:"mountain", hue:210},
    {title:"Airplane Parts", file:"photos/Airplane-Parts.jpg", kind:"mountain", hue:210},
    {title:"Abstract Building", file:"photos/Building.jpg", kind:"city", hue:260},
    {title:"Cloud Front", file:"photos/Cloud-Front.jpg", kind:"sky", hue:260},
    {title:"Colourful Sheep", file:"photos/Colourful-Sheep.jpg", kind:"mountain", hue:260},
    {title:"Kaliber Escort", file:"photos/Kaliber-Escort.jpg", kind:"city", hue:210},
    {title:"Vegetation", file:"photos/Vegetation.jpg", kind:"mountain", hue:210},
];
/* Message shown when the Photography window opens. */
var PHOTO_NOTICE = "The photos here are shown at a lower quality to keep this page fast. Full-resolution versions are available on my Flickr profile (linked in the contact section).";
/* Profile picture, shown in About Me (a square image works best). */
var AVATAR = "INSERT_FILE_HERE";
/* The logo on the Start button (a small square PNG, SVG or GIF, about 16 to 32 px). */
var START_LOGO = "INSERT_FILE_HERE";
var CONTACT = [
  {id:"c-mail", label:"Email", value:"manikeeble@gmail.com"},
  {id:"c-git", label:"GitHub", value:"https://github.com/ManiKeeble"},
  {id:"c-flickr", label:"Flickr", value:"https://www.flickr.com/people/202542362@N08/"},
];

/* ---------- helpers ---------- */
function $(s,r){return (r||document).querySelector(s);}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function mobile(){return window.matchMedia("(max-width:700px)").matches;}
function coarse(){return window.matchMedia("(pointer:coarse)").matches;}

/* ---------- icons ---------- */
function svg(s){return '<svg viewBox="0 0 32 32" aria-hidden="true" shape-rendering="crispEdges">'+s+'</svg>';}
var I = {
  folder:svg('<path d="M2.5 8.5h10l2 3h15v16h-27z" fill="#f2cf5b" stroke="#000"/><path d="M3 13.5h26" stroke="#fff6c8"/>'),
  monitor:svg('<rect x="3.5" y="4.5" width="25" height="18" fill="#c0c0c0" stroke="#000"/><rect x="6.5" y="7.5" width="19" height="12" fill="#008080" stroke="#555"/><path d="M9 11h8M9 14h5" stroke="#fff"/><rect x="11.5" y="23.5" width="9" height="3" fill="#c0c0c0" stroke="#000"/><rect x="7.5" y="26.5" width="17" height="2" fill="#c0c0c0" stroke="#000"/>'),
  camera:svg('<rect x="2.5" y="10.5" width="27" height="17" fill="#808080" stroke="#000"/><rect x="11.5" y="6.5" width="9" height="4" fill="#808080" stroke="#000"/><circle cx="16" cy="19" r="6.5" fill="#c0c0c0" stroke="#000"/><circle cx="16" cy="19" r="3.5" fill="#000080" stroke="#000"/><rect x="5" y="12" width="4" height="2" fill="#f33"/>'),
  term:svg('<rect x="2.5" y="4.5" width="27" height="23" fill="#000" stroke="#000"/><rect x="2.5" y="4.5" width="27" height="4" fill="#000080"/><path d="M6 13l4 3-4 3M12 20h6" stroke="#c0c0c0" stroke-width="1.5" fill="none"/>'),
  mail:svg('<rect x="2.5" y="7.5" width="27" height="18" fill="#fff" stroke="#000"/><path d="M3 8l13 10L29 8" fill="none" stroke="#000"/><path d="M3 25l9-8M29 25l-9-8" stroke="#808080" fill="none"/>'),
  bin:svg('<rect x="7.5" y="9.5" width="17" height="19" fill="#c0c0c0" stroke="#000"/><rect x="5.5" y="6.5" width="21" height="3" fill="#dfdfdf" stroke="#000"/><path d="M12 12v13M16 12v13M20 12v13" stroke="#808080"/><rect x="13" y="4" width="6" height="2" fill="#808080" stroke="#000"/>'),
  doc:svg('<path d="M7.5 3.5h13l5 5v20h-18z" fill="#fff" stroke="#000"/><path d="M20.5 3.5v5h5" fill="#dfdfdf" stroke="#000"/><path d="M11 13h10M11 17h10M11 21h7" stroke="#808080"/>'),
  flag:svg('<rect x="3" y="4" width="12" height="11" fill="#e8402f"/><rect x="17" y="4" width="12" height="11" fill="#3aa845"/><rect x="3" y="17" width="12" height="11" fill="#2a63d4"/><rect x="17" y="17" width="12" height="11" fill="#f2c200"/>'),
  user:svg('<circle cx="16" cy="11" r="6" fill="#f2cf5b" stroke="#000"/><path d="M4.5 29c0-8 5-11 11.500-11s11.500 3 11.500 11z" fill="#000080" stroke="#000"/>')
};

/* ---------- generated placeholder photos ---------- */
function photoSrc(kind,h){
  var sky="hsl("+h+",60%,68%)", sky2="hsl("+((h+30)%360)+",70%,86%)";
  var g1="hsl("+h+",35%,30%)", g2="hsl("+h+",30%,18%)", sun="hsl("+((h+50)%360)+",95%,90%)";
  var s="";
  //mountains
  if(kind==="mountain"){
    s='<circle cx="230" cy="52" r="22" fill="'+sun+'"/><polygon points="0,200 0,130 60,70 110,125 160,90 230,160 300,110 300,200" fill="'+g1+'"/><polygon points="0,200 0,165 70,130 140,170 210,140 300,175 300,200" fill="'+g2+'"/>';
  }
  //city skyline 
  else if(kind==="city"){
    var b=[[10,34,90],[48,26,120],[78,40,70],[122,30,140],[156,36,100],[196,28,125],[228,38,80],[270,30,110]];
    s='<circle cx="60" cy="48" r="20" fill="'+sun+'"/>';
    b.forEach(function(r,i){s+='<rect x="'+r[0]+'" y="'+(200-r[2])+'" width="'+r[1]+'" height="'+r[2]+'" fill="'+(i%2?g1:g2)+'"/>';});
  } 
  //default: flat ground
  else {
    s='<circle cx="150" cy="112" r="34" fill="'+sun+'"/><rect y="118" width="300" height="82" fill="'+g1+'"/><path d="M0 134h300M0 150h300M0 168h300M0 188h300" stroke="'+sky2+'" stroke-opacity=".5" stroke-width="2"/>';
  }
  var x='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+sky+'"/><stop offset="1" stop-color="'+sky2+'"/></linearGradient></defs><rect width="300" height="200" fill="url(#g)"/>'+s+'</svg>';
  return "data:image/svg+xml,"+encodeURIComponent(x);
}

function imgSrc(p){return isSet(p.file)?p.file:photoSrc(p.kind,p.hue);}
function avatarHTML(){return isSet(AVATAR)?'<img src="'+esc(AVATAR)+'" alt="" style="width:100%;height:100%;object-fit:cover">':I.user;}

/* ---------- window manager ---------- */
var desk=$("#desktop"), tasks=$("#tasks");
var wins=new Map(), active=null, z=10, cascade=0;

function setActive(w){
  active=w;
  wins.forEach(function(x){
    var on=(x===w)&&!x.min;
    x.node.classList.toggle("active",on);
    x.btn.classList.toggle("on",on);
    x.btn.setAttribute("aria-pressed",on?"true":"false");
  });
}
function focusWin(w){
  if(w.min){w.min=false;w.node.classList.remove("min");}
  z+=1;w.node.style.zIndex=z;setActive(w);
}
function minimize(w){
  w.min=true;w.node.classList.add("min");
  if(active===w){
    var next=null;
    wins.forEach(function(x){if(!x.min&&(!next||+x.node.style.zIndex>+next.node.style.zIndex))next=x;});
    if(next)focusWin(next);else setActive(null);
  } else setActive(active);
}
function toggleMax(w){
  w.node.classList.toggle("max");
  focusWin(w);
}
function closeWin(w){
  w.node.remove();w.btn.remove();wins.delete(w.id);
  if(active===w){
    var next=null;
    wins.forEach(function(x){if(!x.min&&(!next||+x.node.style.zIndex>+next.node.style.zIndex))next=x;});
    if(next)focusWin(next);else setActive(null);
  }
}

function openWindow(o){
  var ex=wins.get(o.id);
  if(ex){focusWin(ex);return ex;}
  var node=el("div","win");
  node.setAttribute("role","dialog");node.setAttribute("aria-label",o.title);
  var tb=el("div","titlebar");
  tb.innerHTML='<span class="ico16">'+o.icon+'</span><span class="ttl"></span><span class="tbtns">'+
    '<button class="tb" data-a="min" aria-label="Minimize"><i class="g-min"></i></button>'+
    '<button class="tb" data-a="max" aria-label="Maximize"><i class="g-max"></i></button>'+
    '<button class="tb" data-a="close" aria-label="Close">&#215;</button></span>';
  $(".ttl",tb).textContent=o.title;
  var content=el("div","content");
  var grip=el("div","grip");
  node.append(tb,content,grip);
  desk.append(node);

  var dw=desk.clientWidth, dh=desk.clientHeight;
  var w0=Math.min(o.w,dw-12), h0=Math.min(o.h,dh-12);
  node.style.width=w0+"px";node.style.height=h0+"px";
  var off=cascade*26;cascade=(cascade+1)%6;
  node.style.left=Math.max(4,Math.min(dw-w0-4,96+off))+"px";
  node.style.top=Math.max(4,Math.min(dh-h0-4,18+off))+"px";

  var btn=el("button","task");
  btn.innerHTML='<span class="ico16">'+o.icon+'</span><span class="lbl"></span>';
  $(".lbl",btn).textContent=o.title;
  btn.title=o.title;
  tasks.append(btn);

  var w={id:o.id,node:node,btn:btn,min:false,api:null,content:content};
  wins.set(o.id,w);
  if(o.build)o.build(content,w);

  node.addEventListener("pointerdown",function(){if(active!==w||w.min)focusWin(w);});
  tb.addEventListener("click",function(e){
    var b=e.target.closest(".tb");if(!b)return;
    var a=b.getAttribute("data-a");
    if(a==="min")minimize(w);else if(a==="max")toggleMax(w);else closeWin(w);
  });
  tb.addEventListener("dblclick",function(e){if(!e.target.closest(".tb")&&!mobile())toggleMax(w);});
  btn.addEventListener("click",function(){
    if(w.min)focusWin(w);
    else if(active===w)minimize(w);
    else focusWin(w);
  });

  /* drag */
  tb.addEventListener("pointerdown",function(e){
    if(e.target.closest(".tb")||e.button>0)return;
    if(node.classList.contains("max")||mobile())return;
    var r=node.getBoundingClientRect(), dr=desk.getBoundingClientRect();
    var ox=e.clientX-r.left, oy=e.clientY-r.top;
    try{tb.setPointerCapture(e.pointerId);}catch(_){}
    function mv(ev){
      var x=ev.clientX-dr.left-ox, y=ev.clientY-dr.top-oy;
      x=Math.max(-r.width+90,Math.min(dr.width-90,x));
      y=Math.max(0,Math.min(dr.height-24,y));
      node.style.left=x+"px";node.style.top=y+"px";
    }
    function up(){tb.removeEventListener("pointermove",mv);tb.removeEventListener("pointerup",up);tb.removeEventListener("pointercancel",up);}
    tb.addEventListener("pointermove",mv);tb.addEventListener("pointerup",up);tb.addEventListener("pointercancel",up);
  });
  /* resize */
  grip.addEventListener("pointerdown",function(e){
    if(mobile())return;
    e.preventDefault();
    var r=node.getBoundingClientRect(), dr=desk.getBoundingClientRect();
    var sx=e.clientX, sy=e.clientY;
    try{grip.setPointerCapture(e.pointerId);}catch(_){}
    function mv(ev){
      var nw=Math.max(260,Math.min(dr.right-r.left,r.width+ev.clientX-sx));
      var nh=Math.max(170,Math.min(dr.bottom-r.top,r.height+ev.clientY-sy));
      node.style.width=nw+"px";node.style.height=nh+"px";
    }
    function up(){grip.removeEventListener("pointermove",mv);grip.removeEventListener("pointerup",up);grip.removeEventListener("pointercancel",up);}
    grip.addEventListener("pointermove",mv);grip.addEventListener("pointerup",up);grip.addEventListener("pointercancel",up);
  });

  focusWin(w);
  return w;
}

/* ---------- small UI builders ---------- */
function statusBar(parts){
  var s=el("div","status");
  parts.forEach(function(p){var sp=el("span");sp.textContent=p;s.append(sp);});
  return s;
}
function addrBar(path){
  var a=el("div","addr");
  a.innerHTML='<span>Address</span><div class="sunk"></div>';
  $(".sunk",a).textContent=path;
  return a;
}
function tabs(c,items){
  var strip=el("div","tabstrip"), panel=el("div","tabpanel");
  strip.setAttribute("role","tablist");
  items.forEach(function(it,i){
    var b=el("button","tab");b.textContent=it.name;b.setAttribute("role","tab");
    b.addEventListener("click",function(){sel(i);});
    strip.append(b);
  });
  function sel(i){
    Array.prototype.forEach.call(strip.children,function(b,j){b.classList.toggle("on",i===j);b.setAttribute("aria-selected",i===j?"true":"false");});
    panel.innerHTML="";items[i].render(panel);
  }
  c.style.padding="6px";c.append(strip,panel);sel(0);
}

/* ---------- apps ---------- */
function buildAbout(c){
  tabs(c,[
    {name:"General",render:function(p){
      p.innerHTML='<div class="about-head"><div class="avatar">'+avatarHTML()+'</div><div><h2></h2><p></p></div></div>'+
        '<div class="rule"></div>'+
        '<p style="margin:0 0 12px;max-width:56ch">'+ DESCRIPTION + '</p>'+
        '<dl class="kv"><dt>Occupation</dt><dd></dd><dt>Projects</dt><dd></dd><dt>Photos</dt><dd></dd></dl>';
      $("h2",p).textContent=OWNER;
      $(".about-head p",p).textContent=ROLE;
      var dds=p.querySelectorAll("dd");
	  dds[0].textContent=JOB
      dds[1].textContent=PROJECTS.length+" on the Projects icon";
      dds[2].textContent=PHOTOS.length+" in the Photography icon";
    }},
    {name:"CV",render:function(p){
      p.innerHTML='<p style="margin:0 0 12px;max-width:52ch">See my CV! Opens as a pdf...</p><div class="act"></div>';
      var act=$(".act",p);act.style.cssText="display:flex;align-items:center;gap:10px;flex-wrap:wrap";
      if(isSet(CV_FILE)){
        var a=el("a","btn");
		a.href=CV_FILE;
		a.target="_blank";
		a.textContent="Open CV...";act.append(a);
      } else {
        var d=el("button","btn");
		d.disabled=true;d.textContent="Open CV...";
		act.append(d);
        var t=el("span","tag");
		t.textContent="No CV file added yet";
		act.append(t);
      }
    }},
    {name:"Links",render:function(p){
      p.innerHTML='<p style="margin:0 0 10px">Find me online through the Contact icon on the desktop.</p><button class="btn" id="goContact">Open Contact</button>';
      $("#goContact",p).addEventListener("click",function(){openApp("contact");});
    }}
  ]);
}

function buildProjects(c){
  c.style.padding="4px";
  c.append(addrBar("C:\\Portfolio\\Projects"));
  var list=el("div","sunk list");
  var head=el("div","cols head");head.innerHTML="<span>Name</span><span>Type</span><span>Made with</span>";
  list.append(head);
  var det=el("div","sunk detail");
  var rows=[];
  PROJECTS.forEach(function(p,i){
    var r=el("button","row");
    r.innerHTML='<div class="cols"><span><span class="ico16">'+I.doc+'</span><span class="nm"></span></span><span class="ty"></span><span class="st"></span></div>';
    $(".nm",r).textContent=p.name;$(".ty",r).textContent=p.type;$(".st",r).textContent=p.stack;
    r.addEventListener("click",function(){select(i);});
    list.append(r);rows.push(r);
  });
  function select(i){
    rows.forEach(function(r,j){r.classList.toggle("sel",i===j);});
    var p=PROJECTS[i];
    det.innerHTML='<h3></h3><p></p><div class="meta"></div><div class="act"></div>';
    $("h3",det).textContent=p.name;
    $("p",det).textContent=p.desc;
    $(".meta",det).textContent=p.type+" \u2022 "+p.stack;
    var act=$(".act",det);
    if(isSet(p.url)){
      var a=el("a","btn");a.href=p.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent="Open project";act.append(a);
    } else {
      var b=el("button","btn");b.disabled=true;b.textContent="Open project";act.append(b);
      var t=el("span","tag");t.textContent="No link added yet";act.append(t);
    }
    st.children[0].textContent=PROJECTS.length+" object(s)";
  }
  var st=statusBar([PROJECTS.length+" object(s)","I'd Love to add more projects here!"]);
  c.append(list,det,st);
  select(0);
}

function showNotice(c,title,text){
  var win=c.parentNode;
  var back=el("div","msg-back");
  back.innerHTML='<div class="msg" role="alertdialog" aria-modal="true">'+
    '<div class="titlebar"><span class="ttl"></span><span class="tbtns"><button class="tb" aria-label="Close">&#215;</button></span></div>'+
    '<div class="msg-body"><svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#fff" stroke="#000080" stroke-width="2"/><rect x="14" y="13" width="4" height="10" fill="#000080"/><rect x="14" y="8" width="4" height="3" fill="#000080"/></svg><p></p></div>'+
    '<div class="msg-actions"><button class="btn">OK</button></div></div>';
  $(".ttl",back).textContent=title;
  $("p",back).textContent=text;
  function close(){back.remove();}
  $(".tb",back).addEventListener("click",close);
  var ok=$(".btn",back);
  ok.addEventListener("click",close);
  back.addEventListener("keydown",function(e){if(e.key==="Escape")close();});
  win.append(back);
  ok.focus();
}

function buildPhotos(c){
  c.style.padding="4px";
  c.append(addrBar("C:\\Portfolio\\Photography"));
  var g=el("div","sunk thumbs");
  PHOTOS.forEach(function(p,i){
    var b=el("button","thumb");
    b.innerHTML='<img alt="" width="150" height="100"><span></span>';
    $("img",b).src=imgSrc(p);
    $("img",b).alt=p.title;
    $("span",b).textContent=p.title;
    b.addEventListener("click",function(){openPhoto(i);});
    g.append(b);
  });
    c.append(g,statusBar([PHOTOS.length+" picture(s)",""]));
    showNotice(c,"Photography",PHOTO_NOTICE);
}
function openPhoto(i){
  var w=openWindow({id:"photo",title:"Photo Viewer",icon:I.camera,w:520,h:420,build:function(c,win){
    var idx=0;
    c.style.padding="4px";
    var bar=el("div","vbar");
    var prev=el("button","btn");prev.textContent="< Back";prev.style.minWidth="60px";
    var next=el("button","btn");next.textContent="Next >";next.style.minWidth="60px";
    var cnt=el("span","count");
    bar.append(prev,next,cnt);
    var v=el("div","viewer");var img=el("img");v.append(img);
    var st=statusBar(["",""]);
    c.append(bar,v,st);
    function show(n){
      idx=(n+PHOTOS.length)%PHOTOS.length;
      var p=PHOTOS[idx];
      img.src=imgSrc(p);img.alt=p.title;
      cnt.textContent=(idx+1)+" of "+PHOTOS.length;
      st.children[0].textContent=p.title;st.children[1].textContent=isSet(p.file)?"":"Stand-in image";
    }
    prev.addEventListener("click",function(){show(idx-1);});
    next.addEventListener("click",function(){show(idx+1);});
    win.api={show:show};
  }});
  if(w.api)w.api.show(i);
}

function buildTerminal(c,w){
  c.classList.add("term");
  var out=el("div","tout"), row=el("div","trow"), pr=el("span","tprompt"), inp=el("input","tin");
  pr.textContent="C:\\PORTFOLIO>";
  inp.id="term-input";inp.type="text";inp.spellcheck=false;inp.autocomplete="off";
  inp.setAttribute("autocapitalize","none");inp.setAttribute("aria-label","Command");
  row.append(pr,inp);c.append(out,row);
  var hist=[], hi=0;
  function print(t){var d=el("div");d.textContent=t;out.append(d);}
  print("Portfolio 98 Command Prompt");print('Type "help" for a list of commands.');print("");
  var map={about:"about",projects:"projects",photos:"photos",photography:"photos",contact:"contact",bin:"bin",recycle:"bin"};
  function run(line){
    print(pr.textContent+line);
    var parts=line.trim().split(/\s+/), cmd=(parts[0]||"").toLowerCase(), arg=parts.slice(1).join(" ");
    if(!cmd){return;}
    if(cmd==="help"){
      print("help      show this list");print("dir       list what is on the desktop");print("whoami    who made this");
      print("projects  list project names");print("photos    list photo titles");print("open X    open about, projects, photos, contact or bin");
      print("date      show today's date");print("echo      repeat text");print("cls       clear the screen");print("exit      close this window");
    } else if(cmd==="dir"||cmd==="ls"){
      ["ABOUT      <APP>","PROJECTS   <DIR>","PHOTOGRAPHY <DIR>","CONTACT    <APP>","RECYCLE    <BIN>"].forEach(print);
    } else if(cmd==="whoami"){print(OWNER+", "+ROLE.toLowerCase());}
    else if(cmd==="projects"){PROJECTS.forEach(function(p){print(p.name+"  ("+p.type+")");});}
    else if(cmd==="photos"){PHOTOS.forEach(function(p){print(p.title);});}
    else if(cmd==="open"){
      var k=map[arg.toLowerCase()];
      if(k){print("Opening "+k+"...");openApp(k);} else print("Bad command or file name: "+arg);
    }
    else if(cmd==="date"){print(new Date().toDateString());}
    else if(cmd==="echo"){print(arg);}
    else if(cmd==="cls"||cmd==="clear"){out.innerHTML="";}
    else if(cmd==="exit"){closeWin(w);return;}
    else print("Bad command or file name");
    print("");
  }
  inp.addEventListener("keydown",function(e){
    if(e.key==="Enter"){var v=inp.value;if(v.trim())hist.push(v);hi=hist.length;inp.value="";run(v);c.scrollTop=c.scrollHeight;}
    else if(e.key==="ArrowUp"){e.preventDefault();if(hi>0){hi--;inp.value=hist[hi];}}
    else if(e.key==="ArrowDown"){e.preventDefault();if(hi<hist.length-1){hi++;inp.value=hist[hi];}else{hi=hist.length;inp.value="";}}
  });
  c.addEventListener("click",function(){if(!window.getSelection().toString())inp.focus();});
  setTimeout(function(){inp.focus();},0);
}

function buildContact(c){
  c.style.padding="6px";
  var panel=el("div","pad");panel.style.background="var(--face)";panel.style.boxShadow="var(--raised)";panel.style.flex="1";
  panel.innerHTML='<p style="margin:0 0 14px">Get in touch through any of these.</p>';
  CONTACT.forEach(function(f){
    var r=el("div","field");
    r.innerHTML='<label></label><input type="text" readonly><button class="btn">Copy</button>';
    var lab=$("label",r),inp=$("input",r),b=$("button",r);
    inp.id=f.id;lab.setAttribute("for",f.id);lab.textContent=f.label;inp.value=f.value;
    b.addEventListener("click",function(){
      function done(t){b.textContent=t;setTimeout(function(){b.textContent="Copy";},1200);}
      try{
        navigator.clipboard.writeText(inp.value).then(function(){done("Copied");},function(){inp.select();done("Selected");});
      }catch(_){inp.select();done("Selected");}
    });
    panel.append(r);
  });
  
  c.append(panel,statusBar([CONTACT.length+" entries","Select a line to copy it"]));
}

function buildBin(c){
  c.style.padding="4px";
  var items=[["old-idea-v1.txt","2 KB"],["untitled-draft.psd","48 MB"],["final-FINAL-v7.js","9 KB"]];
  var list=el("div","sunk list");
  var head=el("div","cols head");head.style.gridTemplateColumns="minmax(0,2fr) minmax(0,1fr)";head.innerHTML="<span>Name</span><span>Size</span>";
  var body=el("div");
  list.append(head,body);
  var st=statusBar(["",""]);
  var bar=el("div","vbar");var emp=el("button","btn");emp.textContent="Empty Recycle Bin";emp.style.minWidth="140px";bar.append(emp);
  function draw(){
    body.innerHTML="";
    items.forEach(function(it){
      var r=el("div","cols");r.style.gridTemplateColumns="minmax(0,2fr) minmax(0,1fr)";
      r.innerHTML='<span style="padding:3px 8px;display:flex;gap:6px;align-items:center"><span class="ico16">'+I.doc+'</span><span class="n"></span></span><span class="s" style="padding:3px 8px"></span>';
      $(".n",r).textContent=it[0];$(".s",r).textContent=it[1];body.append(r);
    });
    if(!items.length){var e=el("div");e.style.padding="14px";e.textContent="The Recycle Bin is empty.";body.append(e);}
    st.children[0].textContent=items.length+" object(s)";st.children[1].textContent="Nothing here is worth keeping";
    emp.disabled=!items.length;
  }
  emp.addEventListener("click",function(){items=[];draw();});
  draw();
  c.append(bar,list,st);
}

var APPS={
  about:{label:"About Me",title:"About Me",icon:I.monitor,w:460,h:400,build:buildAbout},
  projects:{label:"Projects",title:"Projects",icon:I.folder,w:560,h:430,build:buildProjects},
  photos:{label:"Photography",title:"Photography",icon:I.camera,w:560,h:420,build:buildPhotos},
  terminal:{label:"Command Prompt",title:"Command Prompt",icon:I.term,w:520,h:340,build:buildTerminal},
  contact:{label:"Contact",title:"Contact",icon:I.mail,w:400,h:310,build:buildContact},
  bin:{label:"Recycle Bin",title:"Recycle Bin",icon:I.bin,w:400,h:300,build:buildBin}
};
function openApp(id){
  var a=APPS[id];
  return openWindow({id:id,title:a.title,icon:a.icon,w:a.w,h:a.h,build:a.build});
}

/* ---------- desktop icons ---------- */
var iconsBox=$("#icons"), iconEls=[];
Object.keys(APPS).forEach(function(id){
  var a=APPS[id];
  var b=el("button","icon");
  b.setAttribute("role","listitem");
  b.innerHTML=a.icon+'<span class="lbl"></span>';
  $(".lbl",b).textContent=a.label;
  b.addEventListener("click",function(){
    iconEls.forEach(function(x){x.classList.remove("sel");});
    b.classList.add("sel");
    if(coarse()||mobile())openApp(id);
  });
  b.addEventListener("dblclick",function(){openApp(id);});
  b.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();openApp(id);}});
  iconsBox.append(b);iconEls.push(b);
});
desk.addEventListener("pointerdown",function(e){
  if(!e.target.closest(".icon"))iconEls.forEach(function(x){x.classList.remove("sel");});
});

/* ---------- start menu ---------- */
var menu=$("#menu"), startBtn=$("#start"), items=$("#menuItems");
$("#startIco").innerHTML=isSet(START_LOGO)?'<img src="'+esc(START_LOGO)+'" alt="">':I.flag;
Object.keys(APPS).forEach(function(id){
  var a=APPS[id];
  var b=el("button");b.innerHTML=a.icon+'<span></span>';$("span",b).textContent=a.label;
  b.addEventListener("click",function(){closeMenu();openApp(id);});
  items.append(b);
});
items.append(el("hr"));
var sd=el("button");sd.innerHTML=I.monitor+"<span>Shut Down...</span>";
sd.addEventListener("click",function(){closeMenu();$("#off").hidden=false;$("#off").focus();});
items.append(sd);
function closeMenu(){menu.hidden=true;startBtn.classList.remove("on");startBtn.setAttribute("aria-expanded","false");}
startBtn.addEventListener("click",function(){
  var open=menu.hidden;
  if(open){menu.hidden=false;startBtn.classList.add("on");startBtn.setAttribute("aria-expanded","true");}
  else closeMenu();
});
document.addEventListener("pointerdown",function(e){
  if(!menu.hidden&&!e.target.closest("#menu")&&!e.target.closest("#start"))closeMenu();
});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu();});

/* ---------- shut down screen ---------- */
var off=$("#off");
function wake(){off.hidden=true;}
off.addEventListener("click",wake);
off.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" ")wake();});

/* ---------- clock ---------- */
function tick(){
  var d=new Date();
  $("#clock").textContent=d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
  $("#tray").title=d.toLocaleDateString([],{weekday:"long",day:"numeric",month:"long",year:"numeric"});
}
tick();setInterval(tick,15000);

/* ---------- start with the About window open on larger screens ---------- */
if(!mobile())openApp("about");
})();