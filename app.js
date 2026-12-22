"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const lessonData=window.PRODUCT_DATA;
const lessonKeys=["ramp","lever","pulley"], defaults=[10,0,30], partners=[0,30,40];
const series=[lessonData.slopes,lessonData.arms,lessonData.buckets];
let kind=Math.max(0,lessonKeys.indexOf(loc.searchParams.get("lesson")));
const atStart=(key,fallback)=>{
  const value=loc.searchParams.get(key);
  return value!==null&&/^\d{1,2}$/.test(value)&&series[kind][Number(value)]?Number(value):fallback;
};
let step=atStart("step",defaults[kind]),other=atStart("compare",partners[kind]);
function sketch(data){
 const label=(x,y,text,cls="")=>`<text x="${x}" y="${y}" class="${cls}" text-anchor="middle">${text}</text>`;
 const line=(d,cls="ink",size=3,style="")=>`<path d="${d}" class="${cls}" fill="none" stroke-width="${size}" ${style}/>`;
 const circle=(x,y,r,fill="var(--paper)")=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="var(--ink)" stroke-width="3" fill="${fill}"/>`;
 const arrow=(x,y,degrees,length,cls="red")=>`<g transform="translate(${x} ${y}) rotate(${degrees})">${line("M0 0H"+length,cls,5)}<path d="M${length-10} -9l20 9 -20 9Z" fill="${cls==="red"?"var(--accent)":"var(--blue)"}"/></g>`;
 let drawing="";
 if(kind===0){
   const a=data.angleDegrees, degrees=Math.PI/180, rise=100, run=rise/Math.tan(a*degrees);
   const foot=600-run, ghost=600-rise/Math.tan((10+other)*degrees), cx=600-.63*run,cy=253;
   drawing=`<path d="M${foot} 290L600 190H664V290Z" fill="var(--metal)"/>
    <path d="M${foot} 290L600 190V290Z" fill="url(#ruled)"/>
    ${line("M18 290H714 M600 190H664V290 M600 190V290","ink",3)}
    ${line("M"+ghost+" 290L600 190","cobalt",3,'stroke-dasharray="8 7"')}
    ${line("M"+foot+" 290L600 190","ink",6)}
    ${line("M678 190h24m-12 0V290m-12 0h24","cobalt",2)}
    ${label(646,165,"0.50 m")}
    ${line("M42 88h51","cobalt",3,'stroke-dasharray="8 7"')}
    ${label(153,98,(10+other)+"°")}
    <g transform="translate(${cx} ${cy}) rotate(-${a})">
     <rect x="-63" y="-91" width="126" height="88" fill="var(--wood)" stroke="var(--timber)" stroke-width="4"/>
     <path d="M-53 -81H53V-13H-53Z M-53 -81L53 -13 M53 -81L-53 -13" fill="none" stroke="var(--timber)" stroke-width="3"/>
     <rect x="-39" y="-66" width="78" height="38" fill="var(--paper)"/>
     ${label(0,-38,"1 kg")}
     ${arrow(63,-46,0,25*data.pull-10)}
    </g>
    ${label(cx+50,cy-120-Math.sin(a*degrees)*105,t("拉力 F","Pull F"),"textred")}
    ${line("M"+(foot+78)+" 290 A78 78 0 0 0 "+(foot+78*Math.cos(a*degrees))+" "+(290-78*Math.sin(a*degrees)),"cobalt",3)}
    ${label(foot+72,328,a+"°")}
    ${label(118,53,"μ = 0.10")}`;
 }else if(kind===1){
   const armX=305+1000*data.counterArmM, hand=data.handForce;
   let tick="";
   for(let j=-24;j<36;j++)tick+=line(`M${305+10*j} 161v${j%5===0?16:8}`,"ink",1.7);
   drawing=`<path d="M305 181L264 277H346Z" fill="var(--metal)" stroke="var(--ink)" stroke-width="3"/>
    ${line("M241 277H370","ink",6)}
    <rect x="58" y="157" width="611" height="24" fill="var(--wood)" stroke="var(--timber)" stroke-width="3"/>
    ${tick}${circle(305,172,9)}
    ${line("M105 181V216M"+armX+" 181V216")}
    <rect x="53" y="217" width="104" height="64" fill="var(--metal)" stroke="var(--ink)" stroke-width="3"/>
    <path d="M${armX-38} 217h76l16 64h-108Z" fill="var(--wood)" stroke="var(--timber)" stroke-width="3"/>
    ${label(105,258,"1.2 kg")}${label(armX,258,"0.8 kg")}
    ${hand>1e-7?arrow(105,153,-90,Math.max(11,12*hand)):""}
    ${label(151,51,hand<1e-7?t("可松手","Balanced"):t("扶平 "+hand.toFixed(2)+" N","Hand "+hand.toFixed(2)+" N"),"textred")}
    ${line("M105 312H"+armX+" M105 303v18M305 303v18M"+armX+" 303v18","cobalt",2)}
    ${label(205,346,"20 cm")}${label((armX+305)/2,346,(data.counterArmM*100).toFixed(1)+" cm")}
    ${line("M455 123H605","red",2,'stroke-dasharray="6 5"')}
    ${circle(armX,123,7,"var(--accent)")}${label(530,82,t("移动秤砣","Slide weight"))}`;
 }else{
   const wheel=(w,angle)=>`<g transform="translate(${w.x} ${w.y}) rotate(${angle})">${circle(0,0,w.r,"var(--metal)")}${line("M-"+w.r+" 0H"+w.r+"M0 -"+w.r+"V"+w.r)}${circle(0,0,6)}</g>`;
   drawing=data.map((d,i)=>{
     const x=i?539:190;
     return `<g transform="translate(${x} 1) scale(.64) translate(-455 -28)">
       ${line("M314 90H598","ink",9)}
       ${line("M"+d.wheel.x+" 90V"+d.wheel.y,"ink",6)}
       ${wheel(d.wheel,d.wheelAngle)}
       ${d.movingWheel?wheel(d.movingWheel,d.movingAngle):""}
       ${line(d.ropePath,"cobalt",6)}
       <g transform="translate(${d.hook.x} ${d.hook.y})">
         ${line("M0 0L-36 20H36Z")}
         <path d="M-38 20H38L28 83H-28Z" fill="var(--metal)" stroke="var(--ink)" stroke-width="4"/>
         ${line("M-37 33H37","cobalt",6)}
       </g>
       ${arrow(d.freeEnd.x,d.freeEnd.y,90,48)}
      </g>
      ${label(x+105,152,d.tension.toFixed(1)+" N","textred")}
      ${label(x,330,i?t("一动一定","Two strands"):t("定滑轮","One strand"))}`;
   }).join("")+line("M366 44V306","ink",1,'stroke-dasharray="5 6"');
 }
 $("scene").innerHTML=`<svg viewBox="0 0 732 360" aria-hidden="true"><defs><pattern id="ruled" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="var(--paper)"/><path d="M12 0L0 12" stroke="var(--line)"/></pattern></defs>${drawing}</svg>`;
}
function lessonReadings(){
 const d=series[kind][step];
 const fmt=(x,u="",n=2)=>x.toFixed(n)+" "+u;
 const show=(v)=>[
  ()=>[v.angleDegrees+"°",fmt(v.pull,"N"),fmt(v.travel,"m"),fmt(v.work,"J")],
  ()=>[fmt(v.counterArmM*100,"cm",1),fmt(v.loadTorque,"",3).trim(),fmt(v.counterTorque,"",3).trim(),fmt(v.handForce,"N")],
  ()=>[fmt(v[0].liftedM,"m"),fmt(v[0].pulledM,"m"),fmt(v[1].pulledM,"m"),fmt(v[1].pulledM*v[1].tension,"J")]
 ][kind]();
 const fields=[
   t(["坡度","拉力","路程","拉力做功"],["Angle","Pull","Path","Work"]),
   t(["砣臂","左力矩","右力矩","扶平力"],["Arm","Left","Right","Hand"]),
   t(["桶升高","单段绳","两段绳","各自做功"],["Lift","Single","Double","Work"])
 ][kind];
 const trial=[show(series[kind][other]),show(d)];
 sketch(d);
 msg("stepName",[t("改变坡度","Change the angle"),t("移动秤砣","Slide the weight"),t("把水桶往上提","Lift the bucket")][kind]);
 msg("setAt",trial[1][0]);
 const slider=$("readStep");
 slider.max=series[kind].length-1;
 slider.value=step;
 slider.setAttribute("aria-valuetext",trial[1][0]);
 msg("leftStop",show(series[kind][0])[0]);
 msg("rightStop",show(series[kind].at(-1))[0]);
 $("meters").replaceChildren();
 fields.slice(1).forEach((f,i)=>{const box=add($("meters"),"div",kind===1&&i<2?f+" (N·m)":f);add(box,"strong",trial[1][i+1])});
 const headings=kind===1?[fields[0],fields[1]+" (N·m)",fields[2]+" (N·m)",fields[3]]:fields;
 for(const key of ["fields","lines"])$(key).replaceChildren();
 const head=add($("fields"),"tr","");
 headings.forEach(f=>add(head,"th",f).scope="col");
 trial.forEach(row=>{const tr=add($("lines"),"tr","");row.forEach(value=>add(tr,"td",value))});
 msg("noteTitle",t("两次观察记录","Two observations"));
 msg("why",[
  t("省力的代价是什么？","What does a smaller pull cost?"),
  t("手还在帮忙吗？","Is your hand still helping?"),
  t("拉力和拉绳距离怎样变？","How far do you pull?")
 ][kind]);
 const say=[
  ()=>t("这一次，箱子增加了 4.90 J 的重力势能。另有约 "+fmt(d.loss,"J")+" 用于克服摩擦。坡缓了，路变长了。请学生比较表里的拉力和功，看看它们是否一起减少。","The load gains 4.90 J of potential energy. About "+fmt(d.loss,"J")+" goes to friction. A gentler ramp extends the path. Do effort and work both drop?"),
  ()=>d.balanced?t("两侧力矩都达到 2.352 N·m。扶平力终于降到零，才可以按这个位置读数。","Both sides now exert 2.352 N·m. The hand force has fallen to zero. The scale is ready to read."):t("秤杆一直水平，但手还要向上托住 "+fmt(d.handForce,"N")+"。试着把秤砣移到 30 cm，观察两侧力矩。","The beam stays level, but your hand still supplies "+fmt(d.handForce,"N")+" upward. Slide to 30 cm and compare the two moments."),
  ()=>t("定滑轮只改变方向。多一段绳承担水桶的重量，拉力从 19.6 N 减到 9.8 N，手要多拉 "+fmt(d[0].pulledM,"m")+"。两种方法对同一只桶做的功一样。","A fixed pulley redirects effort. The extra supporting strand halves the force from 19.6 to 9.8 N, so you pull "+fmt(d[0].pulledM,"m")+" more rope. Both do the same work for a given lift.")
 ];
 msg("discussion",say[kind]());
 msg("conditions",[
   t("1 kg 器材箱 · 升高 0.50 m · 动摩擦系数 0.10 · 沿坡匀速拉动。蓝色虚线标出上次的坡度。","1 kg load · 0.50 m rise · kinetic friction coefficient 0.10 · steady pull along the ramp. The dashed blue line marks the pinned slope."),
   t("左侧 1.2 kg，力臂 20 cm。右侧秤砣 0.8 kg。秤杆已调零，手在左端扶平，按准静态计算。","1.2 kg load with a 20 cm arm and a 0.8 kg counterweight. Tared beam with quasi-static support at the load."),
   t("桶和水共 2 kg，忽略绳重、轮重、摩擦及起停。第二种装置上方的定滑轮只负责导向。","2 kg bucket including water. Ignore rope and wheel weight, friction and acceleration. The upper wheel on the right redirects the rope.")
 ][kind]);
 msg("howPin",t("上行保留上次读数，下行跟随滑块。固定一行，再换一个条件。","The first row is pinned. The second follows the slider. Save a reading and change one thing."));
 msg("pin",t("固定当前读数","Pin reading"));
 $("pin").disabled=other===step;
 $("pin").onclick=()=>{other=step;lessonReadings()};
 $("copyNotes").onclick=()=>take([$("miniQuestion").textContent,$("conditions").textContent,[headings,...trial].map(a=>a.join("\t")).join("\n"),$("discussion").textContent].join("\n"));
 loc.searchParams.set("lesson",lessonKeys[kind]);
 loc.searchParams.set("step",step);
 loc.searchParams.set("compare",other);
 sync();
}
function product(){
 const lesson=lessonData.lessons[kind];
 const key=lessonKeys[kind];
 const data=(a,b,c)=>[a,b,c][kind];
 const label=t(lesson.title,data("Moving a crate","Weighing food","Lifting water"));
 const grade=t(lesson.grade,kind===2?"Upper primary":"Grade 8");
 const topic=t(lesson.question,data("Does a gentler slope save work at the same height?","Does a level beam prove the scale is balanced?","How much more rope does a second strand take?"));
 document.querySelector(".brand span").textContent=t("劳育备课工坊","Labor Edu Forge");
 document.title=t(lesson.title+" · 劳育备课工坊",label+" · Labor Edu Forge");
 const h=$("question");
 h.replaceChildren();
 const title=t(data(["坡缓了，","做功也少了吗？"],["秤杆平了，","就称准了吗？"],["省了一半力，","要拉多远的绳？"]),data(["Less effort, ","less work?"],["Level beam, ","fair measure?"],["Half the force, ","how much rope?"]));
 h.append(title[0],document.createElement("br"),title[1]);
 msg("situation",t(data("同一箱器材，要搬到半米高的平台上。换一块更长的坡板，测力计的读数和箱子走过的路程会怎样变？","两组同学用杆秤称食材，秤杆都水平，秤砣的位置却不同。谁的数值可信？","要给种植园提水，一组用定滑轮，一组加一只动滑轮。谁需要更长的绳？"),
 data("A crate needs to reach a platform. A longer ramp feels easier. What happens to the work you do?","Two teams weigh the same food. Both beams are level but the weights sit in different places. Whose reading can you trust?","Two teams lift water for the school garden. One adds a moving pulley. Which team pulls more rope?")));
 msg("classMeta",grade+"  ·  "+lesson.minutes+t(" 分钟"," min")+"  ·  "+t("无需账号或密钥","No account or key"));
 for(const b of document.querySelectorAll("[data-case]")){
   toggle(b,b.dataset.case===key);
   b.onclick=()=>{
     const next=lessonKeys.indexOf(b.dataset.case);
     if(next!==kind){kind=next;step=defaults[kind];other=partners[kind];product()}
   };
 }
 msg("className",label+" · "+lesson.minutes+t(" 分钟"," min"));
 msg("gear",grade+"　/　"+t(lesson.materials,data("Board, spring scale and crate","Beam scale, weights and model food","Pulleys, bucket, rope and measuring cup")));
 msg("miniQuestion",topic);
 $("timetable").replaceChildren();
 lesson.timetable.forEach(({stage,minutes},i)=>add(add($("timetable"),"li",t(stage,["Predict","Explore","Practice","Discuss"][i])),"strong",minutes+t(" 分钟"," min")));
 const notes=[
   [t("做对照","Compare"),t(lesson.activity,data("Use the same load, surface and rise on two slopes.","Keep the load, pivot and weight. Compare the held and balanced positions.","Lift the same bucket to the same height with both rigs."))],
   [t("记证据","Record"),t(lesson.evidence,data("Pull (N), travel (m) and work (J) for both trials.","Both arms in centimetres, hand support and beam position.","Supporting strands, lift and rope travel in centimetres."))],
   [t("给反馈","Assess"),t(lesson.standard,data("Can the student distinguish less effort from less work using both trials?","Can the student identify the extra moment supplied by the hand?","Can the student count load-bearing strands and explain the extra rope?"))]
 ];
 $("lessonPlan").replaceChildren();
 for(const [dt,dd] of notes){add($("lessonPlan"),"dt",dt);add($("lessonPlan"),"dd",dd)}
 const docs=[
  ["lesson",t("教学设计","Lesson plan"),t("从提问到反思，按分钟安排师生活动。","Allocate class time from prediction to reflection.")],
  ["worksheet",t("学习任务单","Student worksheet"),t("给小组留出预测、两次测量和修正的位置。","Record a prediction, two observations and one change.")],
  ["rubric",t("评价量表","Assessment rubric"),t("从操作、理解、安全和协作四方面给反馈。","Assess skill, understanding, safety and teamwork.")],
  ["demo",t("动画演示说明","Demo notes"),t("按时间找停顿点，在 Word 里修改原生公式。","Find cue times and edit equations in Word.")]
 ];
 $("docLinks").replaceChildren();
 docs.forEach(([file,name,why],i)=>{
   const a=add($("docLinks"),"a","");
   a.href="lessons/"+key+"/"+file+".docx";
   a.download=lesson.title+"-"+["教学设计","学习任务单","评价量表","动画演示说明"][i]+".docx";
   add(a,"b","0"+(i+1));add(add(a,"span",name),"small",why);add(a,"i","↓");
 });
 msg("exportCmd","npm run lesson:export -- "+lesson.id+" exports/"+key);
 $("caseLink").onclick=()=>{sync();const u=new URL(loc);u.hash="desk";take(u.href)};
 $("copyInstall").onclick=()=>take($("startCmd").textContent);
 $("copyExport").onclick=()=>take($("exportCmd").textContent);
 msg("sourceTask",t("查看计算依据","See the calculation")+" ↓");
 $("sourceTask").onclick=()=>chooseTask(data("ramp","balance","pulley"));
 $("readStep").oninput=e=>{step=Number(e.target.value);lessonReadings()};
 lessonReadings();
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
