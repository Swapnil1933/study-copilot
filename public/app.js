const $=s=>document.querySelector(s)
const paths={
 chat:'M5 3h14q3 0 3 3v9q0 3-3 3H9l-6 4v-5q-1-1-1-3V6q0-3 3-3M7 9h10M7 13h6',
 book:'M12 7Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 2v13',
 calendar:'M4 5h16q2 0 2 2v13H2V7q0-2 2-2M7 3v4m10-4v4M2 10h20M7 15h2m5 0h2',
 upload:'M12 16V3m-5 5 5-5 5 5M3 15v5h18v-5',
 folder:'M2 6q0-2 2-2h6l3 3h7q2 0 2 2v9q0 2-2 2H4q-2 0-2-2zM2 10h20',
 stars:'M10 4Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-9ZM19 2v6m-3-3h6',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',
 bulb:'M9 17c0-4-4-3-4-9a7 7 0 0 1 14 0c0 6-4 5-4 9zM10 21h4',
 arrow:'M4 12h16m-6-6 6 6-6 6',close:'M6 6l12 12M18 6 6 18',
 edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
 plus:'M5 12h14M12 5v14',check:'M4 12l5 5L20 6',list:'M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1'
}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const date=(n=0,start=new Date())=>{
 let d=new Date(start);d.setDate(d.getDate()+n)
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
const fmt=(s,opts={month:'short',day:'numeric'})=>new Date(s+'T12:00').toLocaleDateString('en-US',opts)
const days=s=>Math.round((Date.parse(s)-Date.parse(date()))/86400000)
const sample=(name,subject,n,title,levels,example,topics,questions)=>({name,subject,exam:date(n),start:date(),title,levels,example,topics,quiz:questions.map(([q,...choices])=>({q,choices})),sample:true})
const defaults=[
sample('DBMS_Normalization.pdf','DBMS',9,'Normalization',[
'Think of a school register. Instead of writing a teacher’s phone number next to every student, keep it once in a teacher table. Normalization organizes data so each fact has one home.',
'Normalization organizes data into related tables to reduce redundancy and prevent update anomalies. A table is in Second Normal Form (2NF) if it is in 1NF and every non-prime attribute depends on the whole of each candidate key.',
'2NF excludes partial functional dependencies of non-prime attributes on candidate keys. For 3NF, every nontrivial dependency X → A must have X as a superkey or A as a prime attribute. BCNF always requires X to be a superkey.'],
'With (student_id, course_id) as the key, course_name depends only on course_id. Move it to a Courses table to satisfy 2NF.',
['First normal form','Partial dependencies','Third normal form','BCNF','Practice questions'],
[['Which normal form first eliminates partial dependencies of non-prime attributes?','2NF','1NF','3NF','BCNF'],['What does normalization help reduce?','Data redundancy','Data integrity','Primary keys','Query accuracy'],['Which form requires atomic values?','1NF','2NF only','BCNF only','4NF only'],['In BCNF, each nontrivial determinant must be a…','Superkey','Foreign key','Non-key attribute','Table name'],['Which attribute depends only on course_id in the example?','course_name','student_id','grade','enrollment_date']]),
sample('OS_syllabus.pdf','Operating Systems',14,'CPU scheduling',[
'The CPU takes turns running programs. A scheduler decides who goes next, like a teacher giving each student time to speak.',
'CPU scheduling selects a ready process to run. Round robin gives each process a fixed time quantum before moving it to the back of the ready queue if unfinished.',
'A short quantum improves responsiveness but increases context-switch overhead. As the quantum exceeds the longest CPU burst, round robin behaves like first-come, first-served.'],
'With a 4 ms quantum, a process needing 10 ms runs for 4 ms, 4 ms and finally 2 ms.',
['Ready queue','FCFS','Round robin','Time quantum','Context switching'],
[['Which algorithm rotates processes through fixed time slices?','Round robin','FCFS','Shortest job first','FIFO'],['What increases with a very short quantum?','Switch overhead','Burst length','CPU count','Disk size'],['How many slices does a 10 ms job need at 4 ms each?','3','2','4','5']]),
sample('CN_unit3.pdf','Computer Networks',21,'TCP and UDP',[
'TCP checks that the pieces of a message arrive in order. UDP sends individual messages without checking whether they arrive.',
'TCP provides a reliable, ordered byte stream. UDP is connectionless and sends datagrams without guaranteeing delivery or order.',
'TCP uses sequence numbers, acknowledgments and retransmissions to recover from loss. UDP preserves message boundaries and leaves loss recovery to applications.'],
'A file download needs every byte in order. A live call can often skip a missing audio packet to avoid delay.',
['Transport layer','TCP','UDP','Packet loss','Applications'],
[['Which protocol guarantees an ordered byte stream?','TCP','UDP','IP','ARP'],['Which protocol preserves datagram boundaries?','UDP','TCP','HTTP over TCP','SSH'],['How does TCP recover missing data?','Retransmission','Compression','Encryption','Caching']])]
defaults[0].name='DBMS_Normalization.pdf'
defaults[0].text="STUDY COPILOT    /    DATABASE NORMALIZATION\n01 / 06\nWhy normalize a database?\nNormalization organizes facts into related tables so that one change does not\nrequire many edits. Start by deciding exactly what a row represents.\nOne row per enrollment\nA college records one grade per student and course. Assume a student takes a course\nonly once. Each course has one title, and each student has one name. The table below\nstores all these facts together.\nStudent\nCourse\nTitle\nGrade\nS01\nC10\nDatabases\nA\nS02\nC10\nDatabases\nB\nS01\nC20\nNetworks\nB\nThree ways the design can fail\nAn update anomaly occurs if C10 is renamed in only one row. Two students would then\nsee different titles for the same course. An insertion anomaly occurs if a new course cannot\nbe recorded until someone enrolls. A deletion anomaly occurs if removing the last\nenrollment in C20 also erases its title.\nQUICK CHECK\nWhich facts should survive if every student drops C10?\nThe course ID and title still describe a course. Store those facts separately from individual\nenrollments and grades.\nDBMS     /     Revision notes                                          1 of 6\n\nSTUDY COPILOT    /    DATABASE NORMALIZATION\n02 / 06\nKeys and dependencies\nA functional dependency X -> Y means that any two valid rows agreeing on X\nmust also agree on Y. The rule must hold for future data as well as the current\nrows.\nFind the smallest identifier\nA superkey identifies a row uniquely. A candidate key is a superkey with no redundant\nattribute. One candidate key is chosen as the primary key. An attribute that belongs to any\ncandidate key is called prime.\nDeterminant\nDetermines\nStudentID\nStudentName\nCourseID\nTitle\nStudentID + CourseID\nGrade\nCompute an attribute closure\nBegin with StudentID and CourseID. Apply the first two rules to add StudentName and\nTitle, then the last rule to add Grade. This set now contains every column. Removing\nStudentID loses the name and grade. Removing CourseID loses the title and grade. The\npair is therefore minimal and forms a candidate key.\nQUICK CHECK\nDoes a unique-looking column prove a dependency?\nNo. Two students may happen to have different names today. A rule allowing duplicate\nnames means StudentName cannot reliably identify a student.\nDBMS     /     Revision notes                                          2 of 6\n\nSTUDY COPILOT    /    DATABASE NORMALIZATION\n03 / 06\nFirst normal form\nFirst normal form (1NF) requires each attribute value to be atomic for its intended\ndomain. A list of separately searchable course codes in one cell makes that\ndifficult.\nUnpack a repeating group\nSuppose S01 has the course list C10, C20 and a separate grade list A, B. The position in\neach list is the only link between a course and its grade. Instead, represent each\nenrollment with its own row.\nStudentID\nCourseID\nGrade\nS01\nC10\nA\nS01\nC20\nB\nS02\nC10\nB\nChoose a key that fits the rules\nThe pair StudentID and CourseID identifies each row under the one-attempt assumption. A\nunique constraint on the pair prevents an accidental duplicate. To find the class roster, filter\nrows by CourseID. No string parsing or list matching is needed. This change alone does\nnot prevent repeated course titles if Title is still stored here.\nQUICK CHECK\nHow would you record a student taking C10 twice?\nAdd an AttemptNo or a term identifier to the key if it distinguishes attempts. The old pair alone\ncan no longer determine one grade.\nDBMS     /     Revision notes                                          3 of 6\n\nSTUDY COPILOT    /    DATABASE NORMALIZATION\n04 / 06\nSecond normal form\nA relation is in second normal form (2NF) when it is in 1NF and no non-prime\nattribute depends on a proper subset of any candidate key.\nSpot the partial dependencies\nIn the enrollment table, the key is the pair StudentID and CourseID. The student's name\ndepends on StudentID alone. The title depends on CourseID alone. Grade depends on the\ncomplete pair. Separate the three kinds of facts as shown below.\nRelation\nKey\nOther facts\nStudent\nStudentID\nName\nCourse\nCourseID\nTitle\nEnrollment\nStudentID + CourseID\nGrade\nRebuild the original information\nKeep StudentID and CourseID in Enrollment as foreign keys. Join to Student on StudentID\nand to Course on CourseID to retrieve the name and title. If a course is renamed, edit just\nthe matching Course row. Deleting an enrollment now removes the grade without deleting\nthe course.\nQUICK CHECK\nWould adding EnrollmentID alone fix the design?\nNo. If the student-course pair is still a candidate key, its partial dependencies still matter. Test\nevery candidate key, including those not chosen as primary.\nDBMS     /     Revision notes                                          4 of 6\n\nSTUDY COPILOT    /    DATABASE NORMALIZATION\n05 / 06\nThird normal form and BCNF\nThird normal form (3NF) tests every nontrivial dependency X -> A. Either X must\nbe a superkey or A must be prime. BCNF requires X to be a superkey in every\nsuch dependency.\nTrace a transitive dependency\nEach course has one department. Every department has one official name. CourseID\ndetermines DeptID, which determines DeptName. A department can run many courses, so\nDeptID does not identify a single course. DeptName is non-prime and should move.\nRelation\nKey\nOther facts\nCourse\nCourseID\nTitle, DeptID\nDepartment\nDeptID\nDeptName\nWhy BCNF can be stricter\nConsider Teaching(Student, Subject, Tutor). Each student has one tutor per subject, and\neach tutor teaches one subject. The candidate keys are (Student, Subject) and (Student,\nTutor). Tutor determines Subject. Subject is prime, so this rule passes 3NF. Tutor alone\ncannot identify a student, so the same rule violates BCNF.\nQUICK CHECK\nWhy does a single-column primary key not guarantee 3NF?\nA non-key attribute may determine another non-prime attribute. In the course example,\nDeptID determines DeptName even though CourseID is the only key.\nDBMS     /     Revision notes                                          5 of 6\n\nSTUDY COPILOT    /    DATABASE NORMALIZATION\n06 / 06\nExam practice and solutions\nTry the library problem before reading the solution. State your assumptions, find\nthe candidate keys, then justify every table you create.\nA library lending register\nThe register stores MemberID, MemberName, CopyID, BookTitle, LoanDate and DueDate.\nA member may borrow a copy more than once, but only once per day. Assume the rules\nbelow are the complete set of dependencies.\nDeterminant\nDetermines\nMemberID\nMemberName\nCopyID\nBookTitle\nMemberID + CopyID + LoanDate\nDueDate\nFind the key and normalize\nThe key is (MemberID, CopyID, LoanDate). All three are needed to derive DueDate.\nMemberName and BookTitle depend on parts of that key, violating 2NF. Create\nMember(MemberID, MemberName), Copy(CopyID, BookTitle) and Loan(MemberID,\nCopyID, LoanDate, DueDate). Under the given rules each determinant is now a key in its\nown relation, so all three satisfy BCNF.\nQUICK CHECK\nHow can you check that the joins are lossless?\nEach Loan row matches exactly one Member and one Copy when foreign keys are enforced.\nJoining on these keys reconstructs each original row without adding false combinations.\nDBMS     /     Revision notes                                          6 of 6"
async function studyFetch(path,options={}){
 if(path==='/practice-sample')return fetch('/dbms-practice.json')
 const r=await fetch('/api/study?op='+path.slice(1),options)
 if(!r.headers.get('content-type')?.includes('application/json'))throw Error('The service is unavailable. Please retry in a moment.')
 return r
}
const direct=location.protocol==='file:'
let state={docs:defaults,index:0,level:1},storageOK=true
try{
 const saved=JSON.parse(localStorage.getItem('study-v1')||'null')
 if(saved){
  if(!saved.docs?.[saved.index]?.quiz || !saved.docs[saved.index].levels)throw Error()
  state=saved
 }
}catch{storageOK=false}
if(direct){
 const banner=document.createElement('div')
 banner.className='startup'
 banner.innerHTML='Offline preview &middot; Open <b>Start.cmd</b> in this folder for Gemini and PDF uploads. <a href="http://127.0.0.1:8765/">Open running app</a>'
 document.querySelector('header').after(banner)
}
let ai=false
if(!direct)studyFetch('/config').then(r=>r.json()).then(c=>ai=c.ai).catch(()=>{})
const current=()=>state.docs[state.index]
let timer
function notify(t){$('#toast').textContent=t;$('#toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('#toast').hidden=true,5000)}
function save(){if(!storageOK)return;try{localStorage.setItem('study-v1',JSON.stringify(state))}catch{notify('Browser storage full. Changes will only last this session.')}}
function plan(d){
 if(!d.exam)return []
 let span=Math.max(1,(Date.parse(d.exam)-Date.parse(d.start))/86400000)
 let items=d.topics.slice(0,5)
 return items.map((t,i)=>[date(Math.floor((span-1)*i/Math.max(1,items.length-1)),d.start+'T12:00'),t])
}
$('#brand').innerHTML=`<i>${icon('book')}</i><span>Study <em>Copilot</em></span>`
$('#exams').innerHTML=icon('calendar')+'My exams'
$('#upload').innerHTML=icon('upload')+'Upload notes'
const summaries=new WeakMap()
function highlights(d){
 if(d.sample)return []
 if(summaries.has(d))return summaries.get(d)
 const lines=[...new Set(d.text.replace(/([a-z,])\r?\n(?=[a-z])/g,'$1 ')
  .split(/(?<=[.!?।])\s+|\n+/u).map(s=>s.replace(/^[#*•\s-]+/,'').trim()).filter(s=>s.length>=20&&s.length<=420))]
 const freq=new Map()
 const rows=lines.map(s=>{
  const terms=[...new Set(s.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu)||[])]
  for(const t of terms)freq.set(t,(freq.get(t)||0)+1)
  return {s,terms}
 })
 // Select one sentence from each section to cover the whole document.
 const points=[],n=Math.min(rows.length,d.local?4:2)
 for(let i=0;i<n;i++){
  let best=-1,pick=''
  for(const {s,terms} of rows.slice(Math.floor(i*rows.length/n),Math.floor((i+1)*rows.length/n))){
   const score=terms.reduce((sum,t)=>sum+Math.log1p(freq.get(t)),0)/Math.max(1,terms.length)**0.8
    +(/\b(is|are|means|because|therefore|requires|causes|defined)\b/i.test(s)?2:0)
   if(score>best){best=score;pick=s}
  }
  if(pick)points.push(pick)
 }
 summaries.set(d,points)
 return points
}
function summaryView(){
 const personal=state.docs.some(x=>!x.sample)
 const items=state.docs.map((d,j)=>({d,j})).filter(({d})=>!personal||!d.sample)
 $('#desk').innerHTML=`<article class="overview">
 <section class="summaryHead">
 <div class="row"><button id="backToStudy">${icon('arrow')} Back to study</button><button id="printSummary">Print summary</button></div>
 <h1>All notes summary</h1>
 <div class="row"><span id="noteCount" aria-live="polite"></span>
 <input type="search" id="findNote" aria-label="Search notes" placeholder="Search by subject or keyword"></div>
 </section><div id="summaryList"></div></article>`
 function filter(){
  const term=$('#findNote').value.trim().toLowerCase()
  const matches=items.filter(({d})=>!term||[d.subject,d.title,d.name,d.text,...d.levels].some(t=>t?.toLowerCase().includes(term)))
  $('#noteCount').textContent=(term?matches.length+' of ':'')+items.length+(personal?' uploaded':' sample')+(items.length===1?' note':' notes')
  $('#summaryList').innerHTML=matches.map(({d,j})=>{
   const points=highlights(d).slice()
   const intro=d.local?(points.shift()||d.levels[1]):d.levels[1]
   const extra=points.filter(s=>!intro.includes(s))
   return `<section class="summaryCard">
   <div class="row"><strong>${icon('book')}${esc(d.subject)}</strong><small>${d.sample?'Sample':d.local?'Local excerpts':'Gemini explanation'}</small></div>
   <h2>${esc(d.title)}</h2><p>${esc(intro)}</p>
   ${extra.length?`<h3>Key points from the notes</h3><ul>${extra.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}
   ${!d.local?`<div class="example">${icon('bulb')}<div><strong>Example</strong>${esc(d.example)}</div></div>`:''}
   <footer><button data-read="${j}">${icon('list')}<span>Read ${esc(d.name)}</span></button><button data-doc="${j}">Study topic ${icon('arrow')}</button></footer>
   </section>`
  }).join('')||'<section>No notes match that search. Try a different keyword.</section>'
 }
 $('#findNote').oninput=filter
 $('#printSummary').onclick=()=>window.print()
 $('#backToStudy').onclick=()=>{location.hash=''}
 filter()
}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)})

const tutorStates=new WeakMap()
function tutorPanel(d){
 const area=$('#tutor')
 if(!area||current()!==d)return
 if(!tutorStates.has(d))tutorStates.set(d,{draft:''})
 const ui=tutorStates.get(d), chat=d.chat||[]
 const citation=x=>x.quote?`<details class="evidence"><summary>From your notes</summary><blockquote>${esc(x.quote)}</blockquote></details>`:''
 const permission=`<div class="privacy">Gemini receives the selected notes and, for questions, your message and up to four previous exchanges.</div>`
 area.innerHTML=`<div class="tutorNav">
 <button data-pane="detail" aria-expanded="${ui.mode==='detail'}">${icon('book')}Detailed explanation</button>
 <button data-pane="ask" aria-expanded="${ui.mode==='ask'}">${icon('chat')}Ask doubts</button></div>
 ${ui.mode?`<div class="tutorBody">
 <div class="row"><strong>${ui.mode==='ask'?'Ask about these notes':'Detailed explanation'}</strong><button id="fold" aria-label="Collapse tutor">${icon('close')}</button></div>
 <div class="noteName">${esc(d.name)}</div>
 ${ui.mode==='detail'?(d.detail?`<div class="lessons">${d.detail.map((x,i)=>`<details class="lesson" ${i===0?'open':''}><summary><b>${i+1}</b>${esc(x.title)}</summary><p>${esc(x.explanation)}</p><div class="example"><div><strong>Worked example</strong>${esc(x.example)}</div></div>${citation(x)}</details>`).join('')}</div>`:
 `<p>Explore the main ideas in order, with step-by-step examples and supporting passages.</p>${permission}<button class="primary" id="teach" ${ui.busy?'disabled':''}>${icon('stars')}Explain these notes</button>`):
 `<div class="thread" role="log" aria-label="Questions about this material">${chat.map(t=>`<div class="bubble">${esc(t.question)}</div><p>${esc(t.answer)}</p>${citation(t)}`).join('')}</div>
 ${chat.length?'':`<div class="prompts">${['Explain the main idea in simple terms','Walk me through an example','What mistakes should I avoid?'].map(x=>`<button data-prompt="${x}">${x}</button>`).join('')}</div>`}
 <form id="questionForm"><textarea id="question" rows="2" maxlength="1500" aria-label="Ask a question" placeholder="What would you like to understand?" required ${ui.busy?'disabled':''}>${esc(ui.draft)}</textarea>
 <div class="sendRow">${permission}<button class="primary" ${ui.busy?'disabled':''}>Ask ${icon('arrow')}</button></div></form>`}
 <div role="status" class="tutorStatus">${ui.busy?(ui.busy==='ask'?'Finding an answer in your notes…':'Preparing a detailed explanation…'):esc(ui.error||'')}</div>
 </div>`:''}`
 function toggle(mode){
  ui.mode=ui.mode===mode?'':mode
  ui.error=''
  tutorPanel(d)
  if(ui.mode)area.scrollIntoView({block:'start'})
  if(ui.mode==='ask')$('#question').focus({preventScroll:true})
 }
 area.querySelectorAll('[data-pane]').forEach(b=>b.onclick=()=>toggle(b.dataset.pane))
 if(!ui.mode)return
 $('#fold').onclick=()=>toggle('')
 if($('#teach'))$('#teach').onclick=()=>send('detail')
 if($('#questionForm')){
  const input=$('#question')
  input.oninput=()=>ui.draft=input.value
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#questionForm').requestSubmit()}}
  area.querySelectorAll('[data-prompt]').forEach(b=>b.onclick=()=>{input.value=ui.draft=b.dataset.prompt;input.focus()})
  $('#questionForm').onsubmit=e=>{e.preventDefault();if(ui.draft.trim())send('ask')}
  $('.thread').scrollTop=$('.thread').scrollHeight
 }
 async function send(mode){
  if(ui.busy)return
  const question=mode==='ask'?ui.draft.trim():''
  ui.busy=mode;ui.error=''
  tutorPanel(d)
  try{
   if(direct)throw Error('Open Start.cmd to use the Gemini tutor.')
   const res=await studyFetch('/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
    mode,notes:d.text||[d.title,...d.levels,d.example].join('\n'),question,
    history:mode==='ask'?chat.slice(-4).map(({question,answer})=>({question,answer})):[]
   })})
   if(res.status===404)throw Error('The tutor is temporarily unavailable.')
   const reply=await res.json()
   if(!res.ok)throw Error(reply.error||'Please try again.')
   if(mode==='ask'){d.chat=[...chat,{question,...reply}];ui.draft=''}
   else d.detail=reply.sections
   save()
  }catch(e){ui.error=e.message}
  finally{ui.busy='';tutorPanel(d)}
 }
}


// Timed attempts reference the existing question banks without changing practice scores.
const gradingTests=new WeakSet()
const durationText=seconds=>[Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':')
const remaining=t=>Math.max(0,Math.ceil((t.deadline-Date.now())/1000))
const testRows=(d,t)=>t.levels.flatMap(level=>['mcq','theory'].flatMap(type=>
 d.practice.sets[level].bank[type].map((q,i)=>({level,type,q,i,max:type==='mcq'?1:5}))))
function topicFor(d,row){
 const {level,type,i,q}=row
 if(q.topic)return q.topic
 const dbms=d.practice.sets.Easy?.bank.mcq[0].q==='What is the primary purpose of database normalization?'&&d.practice.sets.Hard?.bank.mcq[0].q.startsWith('R(A,B,C,D)')
 if(dbms){
  const labels=['Normalization and anomalies','Keys and attribute closure','First normal form','Second normal form','Third normal form','BCNF','Functional dependencies','Lossless joins']
  const tags={Easy:[0,0,6,1,2,3,7,4,5,1,6,7,0,3,1],Medium:[0,1,2,3,0,5,0,6,1,4,1,4,4,0,1],Hard:[4,1,5,1,3,7,7,4,3,5,7,3,5,1,4]}
  return labels[tags[level][i+(type==='theory'?12:0)]]
 }
 const stop=new Set('the and are for with what which how when where why this that from does given use using used explain describe compare define discuss following show provide include one two three example each would have must into best could based their about between different'.split(' '))
 const terms=s=>new Set((s.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu)||[]).filter(w=>!stop.has(w)))
 const words=terms(q.q)
 let label='',best=0
 for(const name of [...(d.detail||[]).map(x=>x.title),...d.topics]){
  const tokens=terms(name)
  const hits=[...tokens].filter(w=>words.has(w)).length
  const weight=hits/Math.sqrt(tokens.size||1)
  if(weight>best){label=name;best=weight}
 }
 if(label)return label
 const stem=q.q.split(/[.?!]/)[0].replace(/^(?:what (?:is|are)|explain|describe|compare|define|discuss|how (?:does|do)|which of the following (?:is|are))\s+(?:the |an? )?/i,'')
 return stem?stem[0].toUpperCase()+stem.slice(1):d.title
}
function setupTest(d){
 const p=d.practice
 const ready=[p.level,...difficulties.filter(l=>l!==p.level&&p.sets[l])]
 const choices=ready.length===3?['All levels',...difficulties]:ready
 show('Timed test',`<p>Each level includes 12 MCQs and 3 written questions for 27 marks. Your practice scores stay separate.</p>
 <label>Question set<select id="scope">${choices.map(l=>`<option>${l}</option>`).join('')}</select></label>
 <label>Time limit in minutes<input id="minutes" type="number" min="1" max="180" required value="${choices.length===4?60:20}"></label>
 <p id="testInfo"></p><p>The clock keeps running if you leave. When time runs out, saved answers are submitted automatically. Gemini receives your written answers and selected notes for marking. Blank answers score zero.</p>
 <button class="primary">Start timer</button>`,()=>{
  const levels=$('#scope').value==='All levels'?[...difficulties]:[$('#scope').value]
  const start=Date.now(),deadline=start+Number($('#minutes').value)*60000
  if(p.timed){p.timed.open=false;(p.previousTests??=[]).unshift(p.timed)}
  p.timed={levels,start,deadline,index:0,answers:{},open:true}
  modal.close();render();window.scrollTo(0,0)
 })
 const info=()=>{const n=$('#scope').value==='All levels'?3:1;$('#testInfo').textContent=`${n*15} questions · ${n*27} marks`}
 $('#scope').onchange=()=>{$('#minutes').value=$('#scope').value==='All levels'?60:20;info()}
 info()
}
function refreshTest(d,t){
 save()
 if(current()===d&&t.open)render()
 else if(current()===d&&$('#attemptHistory')&&d.practice.previousTests?.[Number($('#attemptHistory').value)-1]===t)resultScreen(d,t,testRows(d,t))
}
function finishTest(d,t){
 if(t.end)return
 t.end=Math.min(Date.now(),t.deadline)
 const rows=testRows(d,t)
 rows.forEach(({type,q},i)=>{
  const a=t.answers[i]
  if(type==='mcq'&&a?.pick!=null)a.marks=Number(a.pick===q.correct)
 })
 if(t.open&&current()===d){if(modal.open)modal.close();window.scrollTo(0,0)}
 save()
 gradeTest(d,t)
}
async function gradeTest(d,t){
 if(gradingTests.has(t))return
 const rows=testRows(d,t)
 gradingTests.add(t)
 t.error=''
 refreshTest(d,t)
 try{
  for(const [i,row] of rows.entries()){
   const a=t.answers[i]
   if(row.type!=='theory'||!a?.text?.trim()||a.marks!=null)continue
   const res=await studyFetch('/practice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
    action:'grade',notes:d.text||[d.title,...d.levels,d.example].join('\n'),level:row.level,item:row.q,answer:a.text
   })})
   const grade=await res.json()
   if(!res.ok)throw Error(grade.error||'Unable to mark this answer.')
   Object.assign(a,grade)
   refreshTest(d,t)
  }
 }catch(e){t.error=e.message}
 finally{gradingTests.delete(t);refreshTest(d,t)}
}
function tickTest(){
 for(const d of state.docs){
  const t=d.practice?.timed
  if(!t||t.end)continue
  const left=remaining(t)
  if(left<=0){finishTest(d,t);continue}
  if(current()===d&&t.open&&$('#clock')){
   $('#clock').textContent=durationText(left)
   $('#clock').classList.toggle('urgent',left<=60)
  }
 }
}
function testScreen(d,t){
 const rows=testRows(d,t),n=t.index,row=rows[n],a=t.answers[n]||{}
 if(t.end)return resultScreen(d,t,rows)
 if(!remaining(t))return finishTest(d,t)
 const present=i=>t.answers[i]?.pick!=null||!!t.answers[i]?.text?.trim()
 const count=()=>rows.filter((_,i)=>present(i)).length
 const limit=rows.length
 $('#desk').innerHTML=`<article class="overview testView">
  <section class="testBar"><div class="row"><h2>${icon('list')}Timed test</h2><strong id="clock" role="timer">${durationText(remaining(t))}</strong><button class="primary" id="finish">Finish test</button></div>
  <div class="row"><span id="answered">${count()} of ${limit} answered</span><span>${t.levels.length*27} marks</span></div></section>
  <section><div class="practiceMeta"><strong>${row.level} · ${row.type==='mcq'?'MCQ':'Theory'} · ${row.max} ${row.max===1?'mark':'marks'}</strong>Question ${n+1} of ${limit}</div>
  <h3>${esc(row.q.q)}</h3>
  ${row.type==='mcq'?row.q.choices.map((v,k)=>`<button class="option" data-select="${k}" aria-pressed="${a.pick===k}"><b>${'ABCD'[k]}</b>${esc(v)}</button>`).join(''):
   `<textarea id="response" aria-label="Your written answer" maxlength="5000" rows="7" placeholder="Write your answer here. It saves as you type.">${esc(a.text||'')}</textarea>`}
  <div class="practiceFoot"><button id="previous" ${n?'':'disabled'}>Previous</button>
  <button id="clearResponse" ${present(n)?'':'disabled'}>Clear answer</button>
  <button id="forward">${n===limit-1?'Finish test':'Next question'} ${icon('arrow')}</button></div></section>
  <section><h2>Question navigator</h2><p class="privacy">Green means answered. You can change answers until submission.</p>
  ${t.levels.map(l=>`<h3>${l}</h3><div class="numbers">${rows.map((r,i)=>r.level===l?`<button data-go="${i}" aria-label="Question ${i+1}, ${r.type==='mcq'?'MCQ':'theory'}" aria-current="${n===i}" class="${present(i)?'full':''} ${r.type}">${i+1}</button>`:'').join('')}</div>`).join('')}</section>
 </article>`
 const expired=()=>{if(!remaining(t))finishTest(d,t);return !!t.end}
 const navigate=i=>{if(expired())return;t.index=i;refreshTest(d,t);window.scrollTo(0,0)}
 const finish=()=>{
  if(expired())return
  show('Submit your test?',`<p>${count()} of ${limit} questions answered. ${limit-count()} blank answers will receive zero marks. You cannot edit answers after submission.</p><button class="primary">Submit test</button>`,()=>{finishTest(d,t);window.scrollTo(0,0)})
 }
 $('#finish').onclick=finish
 $('#previous').onclick=()=>navigate(n-1)
 $('#forward').onclick=()=>n===limit-1?finish():navigate(n+1)
 $('#clearResponse').onclick=()=>{if(!expired()){delete t.answers[n];refreshTest(d,t)}}
 document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>navigate(+b.dataset.go))
 document.querySelectorAll('[data-select]').forEach(b=>b.onclick=()=>{if(!expired()){t.answers[n]={pick:+b.dataset.select};refreshTest(d,t)}})
 if($('#response'))$('#response').oninput=e=>{
  if(expired())return
  t.answers[n]={text:e.target.value};save()
  $('#answered').textContent=`${count()} of ${limit} answered`
  $('#clearResponse').disabled=!present(n)
  $(`[data-go="${n}"]`).classList.toggle('full',present(n))
 }
}
function resultScreen(d,t,rows){
 const detail=rows.map((r,i)=>{
  const a=t.answers[i]||{}
  const status=a.pick==null&&!a.text?.trim()?'Skipped':a.marks==null?'Pending':a.marks===r.max?'Correct':a.marks?'Partial':'Wrong'
  return {...r,a,status,index:i+1,topic:topicFor(d,r)}
 })
 const sum=list=>list.reduce((n,r)=>n+(r.a.marks||0),0)
 const count=status=>detail.filter(r=>r.status===status).length
 const pending=count('Pending'),score=sum(detail),max=27*t.levels.length
 const topics=new Map()
 for(const r of detail){
  if(!['Wrong','Partial'].includes(r.status))continue
  if(!topics.has(r.topic))topics.set(r.topic,{loss:0,refs:[]})
  const entry=topics.get(r.topic)
  entry.loss+=r.max-r.a.marks;entry.refs.push(r.index)
 }
 const review=Array.from(topics).sort((a,b)=>b[1].loss-a[1].loss)
 $('#desk').innerHTML=`<article class="overview testView"><section class="scoreHero">
 <div class="row"><h2>Test results</h2><button id="returnPractice">Back to practice</button></div>
 ${!t.untimed&&d.practice.previousTests?.length?`<select id="attemptHistory" aria-label="Test history">${[d.practice.timed,...d.practice.previousTests].map((x,i)=>`<option value="${i}" ${x===t?'selected':''}>${i?'Earlier':'Latest'} · ${new Date(x.start).toLocaleString()} · ${x.levels.join(', ')}</option>`).join('')}</select>`:''}
 <p>${esc(d.title)} · ${t.untimed?'Untimed practice':(t.end===t.deadline?'Time expired':'Submitted')+' · '+durationText(Math.floor((t.end-t.start)/1000))+' used'}</p>
 <h1>${score} / ${max} marks <span>${pending?'Provisional':Math.round(score/max*100)+'%'}</span></h1>
 <div class="counts">${['Correct','Wrong','Partial','Skipped','Pending'].map(x=>`<div>${x}<strong>${count(x)}</strong></div>`).join('')}</div>
 ${pending?`<div role="status">${gradingTests.has(t)?'Marking written answers…':`${esc(t.error||'Some answers still need marking.')} <button id="retryMarks">Retry marking</button>`}</div>`:''}
 <table><thead><tr><th>Level</th><th>MCQs</th><th>Theory</th><th>Total</th></tr></thead><tbody>
 ${t.levels.map(l=>{
  const level=detail.filter(r=>r.level===l)
  return `<tr><td>${l}</td><td>${sum(level.filter(r=>r.type==='mcq'))}/12</td><td>${sum(level.filter(r=>r.type==='theory'))}/15</td><td>${sum(level)}/27</td></tr>`
 }).join('')}</tbody></table>
 <div class="privacy">AI theory marks are estimates. Skipped questions earn zero. Pending answers are excluded from earned marks until checked.</div></section>
 <section><h2>Topics to improve</h2>
 ${review.map(([name,entry])=>`<div class="topicLoss"><strong>${esc(name)}</strong><span>${entry.loss} ${entry.loss===1?'mark':'marks'} lost · ${entry.refs.map(i=>'Q'+i).join(', ')}</span></div>`).join('')||`<p>${score===max?'Full marks! Every answer was correct.':'No errors in the answers marked so far.'}</p>`}
 ${count('Skipped')?`<p class="privacy">Still to attempt · ${esc([...new Set(detail.filter(x=>x.status==='Skipped').map(x=>x.topic))].join(', '))}</p>`:''}</section>
 <section><h2>Answer review</h2>
 <div class="numbers reviewFilter">${['All','Wrong','Partial','Skipped','Correct'].map(x=>`<button aria-pressed="${x==='All'}" data-filter="${x}">${x}</button>`).join('')}</div>
 <div id="reviewList"></div></section></article>`
 function filter(status){
  const subset=detail.filter(r=>status==='All'||status===r.status)
  $('#reviewList').innerHTML=subset.map(({level,type,q,a,index,max,topic,status})=>`<details class="reviewItem" ${['Wrong','Partial'].includes(status)?'open':''}><summary>Q${index} · ${level} · ${type==='mcq'?'MCQ':'Theory'} · ${status} · ${status==='Pending'?'—':a.marks||0}/${max}</summary>
  <div class="privacy">${esc(topic)}</div><h3>${esc(q.q)}</h3>
  <strong>Your answer</strong><p>${status==='Skipped'?'No answer':esc(type==='mcq'?q.choices[a.pick]:a.text)}</p>
  ${type==='mcq'?`<strong>Correct answer</strong><p>${esc(q.choices[q.correct])}</p><p>${esc(q.why)}</p>`:
  `<strong>Model answer</strong><p>${esc(q.model)}</p>${(a.checks||[]).map((c,i)=>`<div class="rubric"><b class="${c.met?'full':'zero'}">${c.met?1:0}/1</b><div><strong>${esc(q.criteria[i])}</strong>${esc(c.reason)}</div></div>`).join('')}`}</details>`).join('')||'<p>No answers in this category.</p>'
 }
 filter('All')
 document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-filter]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  filter(b.dataset.filter)
 })
 if($('#retryMarks'))$('#retryMarks').onclick=()=>gradeTest(d,t)
 if($('#attemptHistory'))$('#attemptHistory').onchange=e=>{
  const selected=[d.practice.timed,...d.practice.previousTests][+e.target.value]
  resultScreen(d,selected,testRows(d,selected))
 }
 $('#returnPractice').onclick=()=>{if(d.practice.timed)d.practice.timed.open=false;t.open=false;render();$('#practice').scrollIntoView()}
}
setInterval(tickTest,500)
document.addEventListener('visibilitychange',tickTest)


const difficulties=['Easy','Medium','Hard']
const working=new WeakMap()
const sampleBank=direct?Promise.resolve(null):studyFetch('/practice-sample').then(r=>r.ok?r.json():null).catch(()=>null)
function practicePanel(d){
 const root=$('#practice')
 if(!root||d!==current())return
 const p=d.practice??={level:'Easy',type:'mcq',sets:{}}
 const level=p.level,type=p.type,mc=type==='mcq'
 const source=d.text||[d.title,...d.levels,d.example].join('\n')
 const busy=working.get(d)
 const fresh=bank=>({bank,mcq:{index:0,attempts:[]},theory:{index:0,attempts:[]}})
 if(!busy&&!p.checked&&d.text&&!direct){
  working.set(d,'Checking for saved questions…')
  ;(async()=>{
   try{
    const data=await sampleBank
    if(!data)return
    const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(source.trim().replace(/\s+/g,' ')))
    if(Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')===data.source){
     for(const name of difficulties)if(data[name])p.sets[name]??=fresh(data[name])
    }
   }finally{p.checked=true;working.delete(d);save();practicePanel(d)}
  })()
 }
 const set=p.sets[level],group=set?.[type],questions=set?.bank[type]
 const total=mc?12:15,unit=mc?1:5
 const score=g=>g.attempts.reduce((s,x)=>s+(x?.marks||0),0)
 const marked=g=>g.attempts.filter(x=>x?.marks!=null).length
 const earned=set?score(set.mcq)+score(set.theory):0
 const all=Object.values(p.sets).reduce((v,s)=>v+score(s.mcq)+score(s.theory),0)
 const selected=group?.index||0,item=questions?.[selected]
 const attempt=group?(group.attempts[selected]??={}):{}
 const done=attempt.marks!=null
 const wait=working.get(d)
 function drawQuestion(){
  if(!set)return `<p>Each level has 12 multiple-choice questions worth 1 mark each and 3 written questions worth 5 marks each.</p>
   <button class="primary" id="makeBank" ${wait?'disabled':''}>${icon('stars')}Create ${level} questions</button>
   <div class="privacy">Creating questions sends the selected notes to Gemini. Questions are saved in this browser.</div>`
  return `<div class="practiceMeta"><strong>${mc?'MCQ':'Theory'} ${selected+1} of ${questions.length} · ${unit} ${mc?'mark':'marks'}</strong><span>${marked(group)} checked · ${score(group)}/${total} marks</span></div>
   <div class="numbers">${questions.map((x,i)=>{
    const points=group.attempts[i]?.marks
    return `<button data-jump="${i}" aria-current="${i===selected}" title="${points==null?'Not checked':points+' of '+unit+' marks'}" class="${points==null?'':points===unit?'full':points?'partial':'zero'}">${i+1}</button>`
   }).join('')}</div>
   <h3>${esc(item.q)}</h3>
   ${mc?item.choices.map((choice,i)=>`<button data-pick="${i}" ${done?'disabled':''} class="option ${!done?'':i===item.correct?'right':i===attempt.pick?'wrong':''}"><b>${'ABCD'[i]}</b>${esc(choice)}${done&&(i===item.correct||i===attempt.pick)?icon(i===item.correct?'check':'close'):''}</button>`).join(''):
   `<textarea aria-label="Your theory answer" maxlength="5000" rows="5" id="written" placeholder="Write your answer in your own words…" ${done||wait?'readonly':''}>${esc(attempt.text||'')}</textarea>
    ${done?'':`<div class="sendRow"><div class="privacy">Gemini checks your answer against five criteria using the selected notes. Each criterion earns one mark.</div><button id="evaluate" class="primary" ${wait||!attempt.text?.trim()?'disabled':''}>Check answer</button></div>`}`}
   ${done?`<div class="result"><strong>${attempt.marks===unit?'Full marks':attempt.marks?'Partial credit':mc?'Incorrect':'Needs revision'} · ${attempt.marks}/${unit}</strong>
    ${mc?`<p>Correct answer: ${'ABCD'[item.correct]}. ${esc(item.why)}</p>`:
    `${attempt.checks.map((r,i)=>`<div class="rubric"><b class="${r.met?'full':'zero'}">${r.met?'1/1':'0/1'}</b><div><strong>${esc(item.criteria[i])}</strong>${esc(r.reason)}</div></div>`).join('')}
    <details><summary>Model answer</summary><p>${esc(item.model)}</p></details><div class="privacy">AI marking is an estimate. Review it against your notes.</div>`}</div>`:''}
   <div class="practiceFoot"><button id="prevQ" ${!selected?'disabled':''}>Previous</button>
   ${done?'<button id="redo">Try this again</button>':''}
   <button id="nextQ">${selected+1<questions.length?'Next question':marked(group)<questions.length?'First unchecked':mc?'Go to theory':'Go to MCQs'} ${icon('arrow')}</button></div>
   ${marked(set.mcq)+marked(set.theory)===15?`<div class="result">${level} complete · ${earned}/27 marks (${Math.round(100*earned/27)}%)<button id="practiceReport">Detailed results for completed levels</button></div>`:''}`
 }
 root.innerHTML=`<div class="row"><h2><i>${icon('list')}</i>Practice test</h2><small>Overall · ${all}/81 marks</small></div>
 ${set||p.timed?`<div class="timeOptions"><span>Timed test · 15 questions per level</span>${p.timed?'<button id="lastReport">View last result</button>':''}${set?'<button class="primary" id="startTimed">Timed test</button>':''}</div>`:''}
 <div class="practiceControls"><div class="tabs">${difficulties.map(l=>`<button data-diff="${l}" aria-pressed="${l===level}">${l}</button>`).join('')}</div>
 <strong>${level} · ${earned}/27 marks</strong></div>
 <div class="practiceKinds">${['mcq','theory'].map(t=>`<button data-kind="${t}" aria-pressed="${t===type}">${t==='mcq'?'MCQs (12)':'Theory (3)'}</button>`).join('')}</div>
 ${drawQuestion()}<div role="status" id="practiceStatus">${esc(wait||'')}</div>`
 function update(){save();practicePanel(d)}
 async function run(grading){
  if(working.has(d))return
  working.set(d,grading?'Checking your answer…':'Preparing 15 questions…')
  practicePanel(d)
  let error=''
  try{
   if(direct)throw Error('Start Study Copilot with Start.cmd to use practice tests.')
   const res=await studyFetch('/practice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:grading?'grade':'questions',notes:source,level,item,answer:attempt.text})})
   if(res.status===404)throw Error('Practice tests are temporarily unavailable.')
   const reply=await res.json()
   if(!res.ok)throw Error(reply.error||'Please try again.')
   if(grading)Object.assign(attempt,reply)
   else p.sets[level]=fresh(reply)
  }catch(e){error=e.message}
  finally{
   working.delete(d);update()
   if(error&&current()===d&&$('#practiceStatus'))$('#practiceStatus').textContent=error
  }
 }
 if($('#written'))$('#written').oninput=e=>{
  attempt.text=e.target.value
  if($('#evaluate'))$('#evaluate').disabled=!attempt.text.trim()
  save()
 }
 root.onclick=e=>{
  const b=e.target.closest('button')
  if(!b||b.disabled)return
  const a=b.dataset
  if(b.id==='practiceReport'){
   const levels=difficulties.filter(l=>p.sets[l]&&marked(p.sets[l].mcq)+marked(p.sets[l].theory)===15)
   const report={levels,answers:{},untimed:true}
   testRows(d,report).forEach((r,i)=>report.answers[i]=p.sets[r.level][r.type].attempts[r.i])
   resultScreen(d,report,testRows(d,report));window.scrollTo(0,0);return
  }
  if(b.id==='startTimed')return setupTest(d)
  if(b.id==='lastReport'){p.timed.open=true;update();render();window.scrollTo(0,0);return}
  if(a.diff)p.level=a.diff
  else if(a.kind)p.type=a.kind
  else if(a.jump!=null)group.index=+a.jump
  else if(a.pick!=null&&!done){attempt.pick=+a.pick;attempt.marks=Number(attempt.pick===item.correct)}
  else if(b.id==='makeBank')return run(false)
  else if(b.id==='evaluate'&&attempt.text?.trim()&&!done)return run(true)
  else if(b.id==='prevQ')group.index--
  else if(b.id==='nextQ'){
   if(selected+1<questions.length)group.index++
   else if(marked(group)<questions.length)group.index=questions.findIndex((_,i)=>group.attempts[i]?.marks==null)
   else p.type=mc?'theory':'mcq'
  }else if(b.id==='redo')group.attempts[selected]=mc?{}:{text:attempt.text}
  else return
  update()
  if(b.id==='nextQ'||b.id==='prevQ'||b.id==='redo')root.scrollIntoView({block:'start'})
 }
}


function render(){
 save()
 const active=state.docs.find(x=>x.practice?.timed&&!x.practice.timed.end)
 if(active)state.index=state.docs.indexOf(active)
 const timed=current().practice?.timed
 document.body.classList.toggle('testing',!!timed?.open)
 if(timed?.open)return testScreen(current(),timed)
 if(location.hash==='#summary')return summaryView()
 const d=current(), next=(state.docs.some(x=>!x.sample)?state.docs.filter(x=>!x.sample):state.docs).filter(x=>x.exam&&days(x.exam)>=0).sort((a,b)=>a.exam.localeCompare(b.exam))[0]
 const tasks=plan(d), done=d.done||[], count=done.filter(Boolean).length
 const i=d.i||0,q=d.quiz[i],answer=d.answers?.[i],finished=!q
 $('#desk').innerHTML=`
 <aside><section><h2>${icon('folder')}My materials <small>${state.docs.length}</small></h2>
 <a class="summaryLink" href="#summary">${icon('list')}All notes summary ${icon('arrow')}</a>
 <div class="files">${state.docs.map((x,j)=>`<button class="file ${j===state.index?'selected':''}" data-doc="${j}"><b class="pdf ${x.name.endsWith('.pdf')?'':'txt'}">${x.name.endsWith('.pdf')?'PDF':'TXT'}</b><span>${esc(x.name)}</span></button>`).join('')}</div>
 <button class="add" id="add">${icon('plus')}Add material</button></section>
 <button id="nextExam">

 <strong>${icon('calendar')} Next exam</strong>
 ${next?`<h2>${esc(next.subject)}</h2><div>${days(next.exam)?'In '+days(next.exam)+' day'+(days(next.exam)==1?'':'s'):'Today'}</div><footer>${fmt(next.exam,{month:'long',day:'numeric',year:'numeric'})} ${icon('arrow')}</footer>`:'<h2>Add exam date</h2>'}</button></aside>
 <article><section class="explain"><div class="row"><h2><i>${icon('stars')}</i>Topic explainer</h2>
 <div class="tabs">${['Beginner','Exam-ready','Deep dive'].map((x,j)=>`<button data-level="${j}" aria-pressed="${state.level===j}">${x}</button>`).join('')}</div></div>
 <h1><span>${esc(d.title)}</span></h1><p>${esc(d.levels[state.level])}</p>
 <div class="example">${icon('bulb')}<div><strong>${d.local?'From your notes':'Example'}</strong>${esc(d.example)}</div></div>
 <div class="source">${d.sample?'Sample material':d.local?'Local excerpts':'Gemini generated'} · <button id="view">${esc(d.name)}</button></div><div id="tutor"></div></section>
 <section id="practice"></section>
 <div class="pair"><section class="quiz"><h2><i>${icon('bolt')}</i>Warm-up quiz <small>${Math.min(i+1,d.quiz.length)} / ${d.quiz.length}</small></h2>
 ${finished?`<h1>${d.answers.filter(x=>x===0).length} / ${i} correct</h1><button class="primary" id="retry">Try again</button>`:
 `<h3>${esc(q.q)}</h3>${q.choices.map((_,j)=>{
 let k=(j+q.choices.length-1-i%q.choices.length)%q.choices.length
 return `<button data-choice="${k}" ${answer!=null?'disabled':''} class="option ${answer==null?'':k===0?'right':answer===k?'wrong':''}"><b>${'ABCD'[j]}</b>${esc(q.choices[k])}${answer!=null&&(k===0||answer===k)?icon(k?'close':'check'):''}</button>`}).join('')}
 ${answer!=null?`<button class="advance" id="advance">${i+1===d.quiz.length?'See score':'Next question'} ${icon('arrow')}</button>`:''}`}</section>
 <section class="revision"><h2><i>${icon('calendar')}</i>Revision plan<button id="edit" aria-label="Edit exam">${icon('edit')}</button></h2>
 ${tasks.length?`<div class="row progress">${esc(d.subject)} · ${fmt(d.exam)}<strong>${count}/${tasks.length} done</strong></div><progress value="${count}" max="${tasks.length}"></progress>
 ${tasks.map(([day,t],j)=>`<label><input type="checkbox" data-task="${j}" ${done[j]?'checked':''}><time>${fmt(day)}</time><span>${esc(t)}</span></label>`).join('')}`:'<p>Choose an exam date to schedule your revision.</p><button class="primary" id="schedule">Set exam date</button>'}</section></div></article>`
 tutorPanel(d)
 practicePanel(d)
}

const modal=$('dialog'), form=$('#form')
function show(title,body,submit){
 form.innerHTML=`<h2>${title}<button type="button" id="close" aria-label="Close">${icon('close')}</button></h2>${body}<div id="error" role="alert"></div>`
 $('#close').onclick=()=>modal.close()
 form.onsubmit=e=>{e.preventDefault();submit?.()}
 modal.showModal()
}
function exams(){
 show('My exams',state.docs.map((d,j)=>`<button type="button" class="exam" data-edit="${j}">${esc(d.subject)} ${d.sample?'(sample)':''}<small>${d.exam?fmt(d.exam):'Set date'}</small>${icon('edit')}</button>`).join(''))
}
const fields=d=>`<label>Subject<input id="subject" maxlength="50" required value="${esc(d.subject)}"></label><label>Exam date<input type="date" min="${date()}" id="date" value="${d.exam||''}"></label>`
function edit(d){
 show('Edit exam',fields(d)+'<p>Changing the date rebuilds the plan and resets its checklist. Clear the date to unschedule.</p><button class="primary">Save changes</button>',()=>{
 if(d.exam!==$('#date').value){d.start=date();d.done=[]}
 d.exam=$('#date').value;d.subject=$('#subject').value.trim()||d.title
 modal.close();render()
 })
}
function local(text,title){
 const lines=text.replace(/(?<=[a-z,])\n(?=[a-z])/g,' ').split(/\n+|(?<=[.!?])\s+/).map(x=>x.trim()).filter(Boolean)
 const words=s=>s.match(/[\p{L}\p{N}][\p{L}\p{N}-]*/gu)||[]
 const terms=[...new Set(words(text).filter(w=>w.length>2&&!/^(and|the|that|are|with|from|this|for|has|into|can|not|its|will|which|have|when|also|these|their|was|but|than|such|where|more|each|used|use|one|they)$/i.test(w)).map(w=>w.toLowerCase()))]
 const quiz=[],seen=new Set()
 for(let s of lines){
 if(s.length<15)continue
 s=s.slice(0,260)
 let w=words(s).filter(x=>terms.includes(x.toLowerCase())&&!seen.has(x.toLowerCase())).sort((a,b)=>b.length-a.length)[0]?.toLowerCase()
 if(!w)continue
 seen.add(w)
 quiz.push({q:s.replace(new RegExp(w,'giu'),'_____'),choices:[w,...terms.filter(t=>t!==w).slice(0,3)]})
 if(quiz.length===5)break
 }
 if(!quiz.length||terms.length<4)throw Error('Include a few complete sentences to make a quiz.')
 const facts=lines.filter(x=>x.length>20)
 const excerpt=n=>(facts.length?facts:lines).slice(0,n).join(' ').slice(0,n*230)
 return {local:true,title,levels:[excerpt(1),excerpt(3),excerpt(8)+'\n\nRecall without looking: '+[...seen].join(', ')],example:lines.find(x=>/example|e\.g\./i.test(x))||lines.at(-1).slice(0,350),topics:[...seen].map(t=>'Review '+t).slice(0,4).concat('Practice quiz'),quiz}
}
async function upload(){
 if(!direct)try{ ai=(await (await studyFetch('/config')).json()).ai }catch{notify('Unable to contact the service. Please reload.');return}
 show('Add material',`<label>Notes or syllabus · PDF, TXT, MD · up to 4 MB<input type="file" accept=".pdf,.txt,.md" id="file"></label>
 <label><span class="privacy">PDFs are sent to the server for text extraction. AI features send selected notes to Google. Do not upload personal or sensitive material. </span>Or paste notes<textarea rows="4" id="notes" placeholder="Paste your study material here…"></textarea></label>${fields({subject:''})}
 ${direct?'<p>Open Start.cmd for Gemini and PDFs. Offline progress stays in this preview.</p>':ai?'<label class="consent"><input type="checkbox" id="ai">Send up to 50,000 characters to Gemini for AI explanations and questions</label>':'<p>Local mode creates excerpts and fill-in-the-blank quizzes. AI is temporarily unavailable.</p>'}
 <button class="primary" id="create">Create study set</button>`,async()=>{
 const btn=$('#create'),error=$('#error'),file=$('#file').files[0],subject=$('#subject').value.trim(),exam=$('#date').value,useAI=$('#ai')?.checked
 btn.disabled=true;btn.textContent='Preparing…'
 try{
 if(!subject)throw Error('Enter a subject.')
 let text=$('#notes').value
 if(file){
 if(file.size>4000000)throw Error('Choose a file under 4 MB.')
 if(/\.pdf$/i.test(file.name)){
 if(direct)throw Error('Open Start.cmd in this folder for PDF uploads.')
 const r=await (await studyFetch('/pdf',{method:'POST',body:file})).json()
 if(r.error)throw Error(r.error)
 text=r.text+'\n'+text
 }else text=await file.text()+'\n'+text
 }
 text=text.trim()
 if(!text)throw Error('Paste notes or choose a file with selectable text.')
 if(text.length>250000)throw Error('Split notes into sections under 250,000 characters.')
 let lesson
 if(useAI){
 const r=await studyFetch('/generate',{method:'POST',body:text.slice(0,50000)})
 lesson=await r.json()
 if(!r.ok)throw Error(lesson.error||'Gemini unavailable. Retry or uncheck Gemini.')
 if(!lesson.title||!lesson.example||lesson.levels?.length!==3||!Array.isArray(lesson.topics)||!lesson.topics.length||!lesson.quiz?.length||!lesson.quiz.every(q=>q.q&&Array.isArray(q.choices)&&q.choices.length===4))throw Error('Gemini could not create this set. Retry or uncheck Gemini for local mode.')
 }else lesson=local(text,subject)
 if(!modal.open||btn!==$('#create'))return
 state.docs.unshift({title:lesson.title,levels:lesson.levels,topics:lesson.topics,quiz:lesson.quiz,example:lesson.example,local:!useAI,name:file?.name||subject+'.txt',subject,text,exam,start:date()})
 state.index=0;modal.close();render()
 }catch(e){error.textContent=e.message}finally{btn.disabled=false;btn.textContent='Create study set'}
 })
 $('#file').onchange=e=>{if(!$('#subject').value)$('#subject').value=e.target.files[0]?.name.replace(/\.[^.]+$/,'').slice(0,50)||''}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,input');if(!b)return
 let d=current(),a=b.dataset
 if(a.read!=null){
  const note=state.docs[+a.read]
  return show('Full notes',`<h3>${esc(note.name)}</h3><pre>${esc(note.text||[...note.levels,note.example].join('\n\n'))}</pre>`)
 }
 if(a.doc!=null){state.index=+a.doc;if(location.hash==='#summary')location.hash=''}
 else if(a.level!=null)state.level=+a.level
 else if(a.task!=null)(d.done??=[])[a.task]=b.checked
 else if(a.choice!=null)(d.answers??=[])[d.i||0]=+a.choice
 else if(a.edit!=null)return edit(state.docs[a.edit])
 else switch(b.id){
 case 'exams':case 'nextExam':return exams()
 case 'edit':case 'schedule':return edit(d)
 case 'upload':case 'add':return upload()
 case 'advance':d.i=(d.i||0)+1;break
 case 'retry':d.i=0;d.answers=[];break
 case 'view':return show('Material',`<h3>${esc(d.name)}</h3><pre>${esc(d.text||d.levels.join('\n\n')+'\n\n'+d.example)}</pre>${state.docs.length>1?'<button type="button" id="remove">Remove material</button>':''}`)
 case 'remove':if(!confirm('Remove this material and its progress?'))return
 state.docs.splice(state.index,1);state.index=0;modal.close();break
 default:return
 }
 render()
})
render()
if(!storageOK)notify('Saved progress could not be read. Changes are temporary in this session.')
