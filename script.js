// LearnSmart AI — front-end learning prototype. Account and progress data are local demo data.
const $ = (id) => document.getElementById(id);
const STORE = { user:"lsa_user", users:"lsa_users", history:"lsa_history", theme:"lsa_theme" };
const subjects = [
 {name:"Python Programming",icon:"🐍",color:"purple-bg",level:"Beginner",topics:["Variables and data types","Conditional statements","For and while loops","Functions","Lists, tuples and dictionaries","Object-oriented programming"],desc:"Start coding with Python, from first variables to reusable functions."},
 {name:"Java Programming",icon:"☕",color:"orange-bg",level:"Beginner",topics:["Java syntax and variables","Data types and operators","Control statements","Classes and objects","Inheritance and interfaces","Exception handling"],desc:"Understand Java fundamentals and object-oriented programming."},
 {name:"Artificial Intelligence",icon:"✦",color:"purple-bg",level:"Intermediate",topics:["Introduction to AI","Intelligent agents","Search algorithms","Knowledge representation","Machine learning basics","Ethics in AI"],desc:"Explore how intelligent systems solve problems and support people."},
 {name:"Machine Learning",icon:"◈",color:"blue-bg",level:"Intermediate",topics:["Supervised learning","Unsupervised learning","Regression","Classification","Model evaluation","Neural network basics"],desc:"Learn how models find patterns in data and make predictions."},
 {name:"DBMS & SQL",icon:"▦",color:"green-bg",level:"Beginner",topics:["Database concepts","ER model","Relational model","SQL queries","Normalization","Transactions and ACID"],desc:"Learn to organise, query and manage structured information."},
 {name:"Web Development",icon:"⌘",color:"blue-bg",level:"Beginner",topics:["HTML structure","CSS styling","JavaScript fundamentals","DOM manipulation","Responsive design","HTTP and APIs"],desc:"Build interactive websites using modern web fundamentals."},
 {name:"Data Structures & Algorithms",icon:"⟡",color:"orange-bg",level:"Intermediate",topics:["Arrays and strings","Linked lists","Stacks and queues","Searching and sorting","Trees and graphs","Time complexity"],desc:"Develop problem-solving skills with core data structures."},
 {name:"Computer Networks",icon:"⌁",color:"green-bg",level:"Intermediate",topics:["Network fundamentals","OSI and TCP/IP models","IP addressing","Routing and switching","Transport protocols","Network security"],desc:"Understand how computers communicate and share information."},
 {name:"Operating Systems",icon:"▣",color:"purple-bg",level:"Intermediate",topics:["OS introduction","Process management","CPU scheduling","Threads and concurrency","Memory management","File systems"],desc:"Explore the software that manages computer hardware and resources."},
 {name:"Mathematics for Computing",icon:"∑",color:"blue-bg",level:"Beginner",topics:["Logic and propositions","Sets and relations","Functions","Matrices","Probability basics","Graph theory"],desc:"Build mathematical foundations for programming and computer science."}
];
const questionBank = [
 ["Python Programming","Beginner","Which keyword is used to define a function in Python?",["func","define","def","function"],2,"Python uses the def keyword to declare a function."],
 ["Python Programming","Beginner","Which data type stores True or False?",["int","bool","str","list"],1,"The bool type represents the Boolean values True and False."],
 ["Python Programming","Beginner","Which loop is commonly used to iterate over a sequence?",["for","if","switch","try"],0,"A for loop iterates over items in a sequence such as a list or range."],
 ["Python Programming","Intermediate","What does len([4, 7, 9]) return?",["2","3","4","9"],1,"There are three elements in the list, so len returns 3."],
 ["Python Programming","Intermediate","Which collection stores key-value pairs?",["tuple","set","dictionary","string"],2,"A dictionary maps unique keys to values."],
 ["Java Programming","Beginner","Which method is the entry point of a basic Java application?",["start()","main()","run()","init()"],1,"The JVM starts a standard Java application by calling its main method."],
 ["Java Programming","Beginner","Which keyword creates an object in Java?",["this","class","new","static"],2,"The new keyword creates an object and allocates memory for it."],
 ["Java Programming","Intermediate","Which concept allows a class to inherit another class?",["Encapsulation","Inheritance","Overloading","Abstraction"],1,"Inheritance lets a class reuse and extend another class."],
 ["Artificial Intelligence","Beginner","What is the main goal of Artificial Intelligence?",["Store files only","Build systems that perform tasks requiring intelligence","Replace databases","Increase screen size"],1,"AI aims to build systems that perform tasks such as reasoning, learning and perception."],
 ["Artificial Intelligence","Intermediate","Which is an example of an intelligent agent?",["A printed book","A thermostat that senses and responds","A keyboard key","A static image"],1,"An agent perceives its environment and takes actions in response."],
 ["Machine Learning","Beginner","In supervised learning, training data usually contains…",["Only images","No examples","Input data with target labels","Only random numbers"],2,"Supervised learning uses examples paired with known target labels."],
 ["Machine Learning","Intermediate","Which task predicts a continuous numeric value?",["Regression","Clustering","Classification","Tokenization"],0,"Regression models estimate continuous values such as prices or temperatures."],
 ["DBMS & SQL","Beginner","Which SQL command retrieves data from a table?",["GET","OPEN","SELECT","FETCH ALL"],2,"SELECT is used to retrieve rows and columns from database tables."],
 ["DBMS & SQL","Intermediate","What does a primary key ensure?",["Duplicate rows","Unique identification of each row","Data encryption","Faster internet"],1,"A primary key uniquely identifies each record in a table."],
 ["Web Development","Beginner","Which HTML element creates a hyperlink?",["<link>","<a>","<href>","<url>"],1,"The anchor element <a> creates hyperlinks using its href attribute."],
 ["Web Development","Beginner","Which language is mainly used to style web pages?",["SQL","Python","CSS","Java"],2,"CSS controls presentation such as colours, layout and typography."],
 ["Data Structures & Algorithms","Beginner","Which data structure follows FIFO order?",["Stack","Queue","Tree","Graph"],1,"A queue follows First In, First Out."],
 ["Data Structures & Algorithms","Intermediate","What is the typical time complexity of binary search on a sorted array?",["O(n)","O(log n)","O(n²)","O(1)"],1,"Binary search halves the remaining search space at each step."],
 ["Computer Networks","Beginner","What does LAN stand for?",["Large Access Node","Local Area Network","Linked Application Network","Long Area Number"],1,"A LAN connects devices within a limited area such as a home or campus."],
 ["Computer Networks","Intermediate","Which protocol provides reliable, connection-oriented transport?",["UDP","IP","TCP","DNS"],2,"TCP establishes a connection and provides ordered, reliable delivery."],
 ["Operating Systems","Beginner","Which is a primary function of an operating system?",["Design websites","Manage hardware and software resources","Create presentations","Compile every language"],1,"An operating system manages resources such as memory, processes and devices."],
 ["Operating Systems","Intermediate","Which CPU scheduling algorithm uses a fixed time slice?",["Round Robin","FCFS only","Shortest Job First","Priority without preemption"],0,"Round Robin gives each ready process a fixed time quantum."],
 ["Mathematics for Computing","Beginner","What is the probability of getting heads on a fair coin toss?",["0","1/4","1/2","1"],2,"A fair coin has two equally likely outcomes, so heads has probability one-half."],
 ["Mathematics for Computing","Intermediate","How many vertices does a simple graph with 5 nodes have?",["4","5","10","25"],1,"The number of vertices is simply the number of nodes: five."]
];
let currentSubject=null, quizQuestions=[], questionIndex=0, selectedAnswer=null, score=0, quizChecked=false, authMode="login", toastTimer;
const getHistory=()=>JSON.parse(localStorage.getItem(STORE.history)||"[]");
function saveHistory(items){localStorage.setItem(STORE.history,JSON.stringify(items));}
function showToast(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600);}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderSubjects(){
 const term=$("subjectSearch").value.toLowerCase(), level=$("levelFilter").value;
 const filtered=subjects.filter(s=>(s.name+" "+s.topics.join(" ")).toLowerCase().includes(term)&&(level==="all"||s.level===level));
 $("subjectGrid").innerHTML=filtered.map(s=>`<article class="subject-card" data-open-subject="${escapeHTML(s.name)}"><div class="subject-icon ${s.color}">${s.icon}</div><h3>${escapeHTML(s.name)}</h3><p>${escapeHTML(s.desc)}</p><div class="card-foot"><span>${s.topics.length} learning topics</span><span class="level">${s.level}</span></div></article>`).join("")||'<div class="empty-state">No subjects match your search.</div>';
 document.querySelectorAll("[data-open-subject]").forEach(card=>card.addEventListener("click",()=>openSubject(card.dataset.openSubject)));
}
function openSubject(name){
 currentSubject=subjects.find(s=>s.name===name);if(!currentSubject)return;
 $("detailTitle").textContent=name;$("detailDescription").textContent=currentSubject.desc;
 $("topicList").innerHTML=currentSubject.topics.map((t,i)=>`<div class="topic-item"><span>${String(i+1).padStart(2,"0")}</span>${escapeHTML(t)}</div>`).join("");
 $("subjectDetail").classList.remove("hidden");$("subjectDetail").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function updateUserUI(){
 const user=JSON.parse(localStorage.getItem(STORE.user)||"null");
 $("profileName").textContent=user?.name||"Guest learner";$("profileStatus").textContent=user?"Local demo account":"Demo account";
 $("profileAvatar").textContent=(user?.name||"G").charAt(0).toUpperCase();$("authButton").textContent=user?"Sign out":"Sign in";
 $("welcomeTitle").innerHTML=user?`Welcome back, ${escapeHTML(user.name.split(" ")[0])} <span>✦</span>`:'Learn something great today <span>✦</span>';
 $("streakValue").textContent=user?"Ready for today's learning?":"Your learning journey";
}
function refreshProgress(){
 const h=getHistory(),total=h.length,avg=total?Math.round(h.reduce((a,x)=>a+x.percent,0)/total):null,best=total?Math.max(...h.map(x=>x.percent)):null,correct=h.reduce((a,x)=>a+x.correct,0);
 $("quizCount").textContent=total;$("averageScore").innerHTML=avg===null?'—<small>%</small>':`${avg}<small>%</small>`;
 $("progressAttempts").textContent=total;$("bestScore").textContent=best===null?"—":best+"%";$("correctTotal").textContent=correct;$("practisedSubjects").textContent=new Set(h.map(x=>x.subject)).size;
 $("overviewProgress").innerHTML=total?`<div class="snapshot-score">${avg}%</div><p>Average score across ${total} quiz${total===1?"":"zes"}.</p><div class="progress-track"><div class="progress-fill" style="width:${avg}%"></div></div>`:'Complete a quiz to see your learning progress here.';
 $("historyList").className=total?"history-list":"history-list empty-state";
 $("historyList").innerHTML=total?h.slice().reverse().map(x=>`<div class="history-row"><div><b>${escapeHTML(x.subject)}</b><small>${escapeHTML(x.date)} · ${x.total} questions</small></div><span class="history-score">${x.percent}%</span></div>`).join():"No quizzes completed yet. Start a quiz to see your results.";
}
function openAuth(mode="login"){authMode=mode;$("authModal").classList.remove("hidden");$("authError").textContent="";$("authForm").reset();$("authTitle").textContent=mode==="login"?"Welcome back":"Create your account";$("authSubtitle").textContent=mode==="login"?"Sign in to personalise your learning space.":"Create a demo profile to track your learning."; $("nameField").classList.toggle("hidden",mode==="login");$("authName").required=mode==="register";$("authSubmit").textContent=mode==="login"?"Sign in":"Create account";$("switchAuthText").innerHTML=mode==="login"?'New to LearnSmart AI? <button id="switchAuth" type="button">Create an account</button>':'Already have an account? <button id="switchAuth" type="button">Sign in</button>';$("switchAuth").addEventListener("click",()=>openAuth(mode==="login"?"register":"login"));}
$("authButton").addEventListener("click",()=>{if(localStorage.getItem(STORE.user)){localStorage.removeItem(STORE.user);updateUserUI();showToast("You have signed out.");}else openAuth("login");});
$("accountBtn").addEventListener("click",()=>localStorage.getItem(STORE.user)?showToast("Use Sign out in the top bar to end your demo session."):openAuth("register"));
$("authForm").addEventListener("submit",e=>{e.preventDefault();const email=$("authEmail").value.trim().toLowerCase(),password=$("authPassword").value,users=JSON.parse(localStorage.getItem(STORE.users)||"{}");
 if(authMode==="register"){const name=$("authName").value.trim();if(!name){$("authError").textContent="Please enter your name.";return;}if(users[email]){$("authError").textContent="An account with this email already exists.";return;}users[email]={name,password};localStorage.setItem(STORE.users,JSON.stringify(users));localStorage.setItem(STORE.user,JSON.stringify({name,email}));}
 else{if(!users[email]||users[email].password!==password){$("authError").textContent="Email or password is incorrect. Create a demo account first.";return;}localStorage.setItem(STORE.user,JSON.stringify({name:users[email].name,email}));}
 $("authModal").classList.add("hidden");updateUserUI();showToast("Welcome to LearnSmart AI!");});
$("closeAuth").addEventListener("click",()=>$("authModal").classList.add("hidden"));$("authModal").addEventListener("click",e=>{if(e.target===$("authModal"))$("authModal").classList.add("hidden");});
function startQuiz(){
 const subject=$("quizSubject").value,difficulty=$("quizDifficulty").value,limit=Number($("questionLimit").value);
 const pool=questionBank.filter(q=>(subject==="all"||q[0]===subject)&&(difficulty==="all"||q[1]===difficulty));
 if(!pool.length){showToast("No questions for this filter yet. Try another difficulty.");return;}
 quizQuestions=pool.sort(()=>Math.random()-.5).slice(0,Math.min(limit,pool.length));questionIndex=0;score=0;selectedAnswer=null;quizChecked=false;
 $("quizResult").classList.add("hidden");$("quizWorkspace").classList.remove("hidden");renderQuestion();$("quizWorkspace").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderQuestion(){
 const q=quizQuestions[questionIndex];selectedAnswer=null;quizChecked=false;
 $("quizProgressText").textContent=`Question ${questionIndex+1} of ${quizQuestions.length}`;$("quizProgressPct").textContent=Math.round(questionIndex/quizQuestions.length*100)+"%";$("quizProgressBar").style.width=(questionIndex/quizQuestions.length*100)+"%";
 $("questionMeta").textContent=`${q[0].toUpperCase()} · ${q[1].toUpperCase()}`;$("quizQuestion").textContent=q[2];$("quizOptions").innerHTML=q[3].map((a,i)=>`<button class="quiz-option" data-choice="${i}">${String.fromCharCode(65+i)}. ${escapeHTML(a)}</button>`).join();
 $("quizOptions").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{if(quizChecked)return;selectedAnswer=Number(b.dataset.choice);$("quizOptions").querySelectorAll("button").forEach(x=>x.classList.toggle("selected",x===b));$("nextQuestion").disabled=false;}));
 $("answerExplanation").classList.add("hidden");$("answerHint").textContent="Select one answer.";$("nextQuestion").disabled=true;$("nextQuestion").textContent="Check answer";
}
function nextQuizStep(){
 const q=quizQuestions[questionIndex];
 if(!quizChecked){if(selectedAnswer===null)return;quizChecked=true;const correct=selectedAnswer===q[4];if(correct)score++;
 $("quizOptions").querySelectorAll("button").forEach((b,i)=>{b.disabled=true;if(i===q[4])b.classList.add("correct");else if(i===selectedAnswer)b.classList.add("wrong");});
 $("answerExplanation").textContent=(correct?"Correct! ":"Not quite. ")+q[5];$("answerExplanation").classList.remove("hidden");$("answerHint").textContent=correct?"Good work!":"Review the explanation."; $("nextQuestion").textContent=questionIndex===quizQuestions.length-1?"See results":"Next question";return;}
 if(questionIndex<quizQuestions.length-1){questionIndex++;renderQuestion();}else finishQuiz();
}
function finishQuiz(){
 const percent=Math.round(score/quizQuestions.length*100),subject=quizQuestions[0][0],record={subject,total:quizQuestions.length,correct:score,percent,date:new Date().toLocaleDateString()};
 const h=getHistory();h.push(record);saveHistory(h);refreshProgress();$("quizWorkspace").classList.add("hidden");$("quizResult").classList.remove("hidden");
 $("resultTitle").textContent=percent>=80?"Excellent work!":percent>=50?"Good effort — keep going!":"Every attempt helps you learn."; $("resultScore").textContent=percent+"%";$("resultSummary").textContent=`You answered ${score} out of ${quizQuestions.length} questions correctly in ${subject}.`; $("quizResult").scrollIntoView({behavior:"smooth",block:"center"});
}
$("beginQuiz").addEventListener("click",startQuiz);$("nextQuestion").addEventListener("click",nextQuizStep);$("retryQuiz").addEventListener("click",()=>{$("quizResult").classList.add("hidden");startQuiz();});
function runCode(){
 const code=$("codeEditor").value,output=$("codeOutput");output.textContent="Running…";
 const safeCode=JSON.stringify(code);
 const frame=document.createElement("iframe");frame.setAttribute("sandbox","allow-scripts");frame.style.display="none";
 frame.srcdoc=`<!doctype html><body><script>const send=(v)=>parent.postMessage({type:"lsa-output",value:String(v)},"*");const old=console.log;console.log=(...a)=>send(a.map(x=>typeof x==="object"?JSON.stringify(x):String(x)).join(" "));console.error=(...a)=>send("Error: "+a.join(" "));try{(async()=>{${JSON.parse(safeCode)} })().catch(e=>send("Error: "+e.message));}catch(e){send("Error: "+e.message)}<\/script></body>`;
 document.body.appendChild(frame);let received=false;
 const handler=e=>{if(e.data?.type==="lsa-output"){received=true;output.textContent+=(output.textContent==="Running…"?"":"\n")+e.data.value;}};
 window.addEventListener("message",handler);setTimeout(()=>{window.removeEventListener("message",handler);frame.remove();if(!received)output.textContent="Program finished. (No console output.)";},700);
}
$("runCode").addEventListener("click",runCode);$("resetCode").addEventListener("click",()=>{$("codeEditor").value='const name = "Learner";\nconsole.log("Hello, " + name + "!");\nconsole.log("Welcome to LearnSmart AI.");';$("codeOutput").textContent="Your output will appear here…";});$("clearOutput").addEventListener("click",()=>$("codeOutput").textContent="Output cleared.");
const responses=[
 [/machine learning|\\bml\\b/i,"Machine learning (ML) is a part of AI where computers learn patterns from examples instead of being given every rule. For example, a model can learn from labelled email examples to classify new emails as spam or not spam."],
 [/database|\\bdbms\\b|\\bsql\\b/i,"A database is an organised collection of information. A DBMS (Database Management System) helps users create, read, update and manage that data. SQL is a common language used to work with relational databases."],
 [/study plan|what.*study/i,"Here is a simple 90-minute plan: 1) 25 min learn one new concept. 2) 5 min break. 3) 25 min practise with examples. 4) 5 min break. 5) 20 min take a quiz. 6) 10 min revise mistakes."],
 [/python|loop|function/i,"Python is a beginner-friendly programming language. A loop repeats instructions: use a for loop to iterate over a sequence, and a while loop to repeat while a condition remains true. A function groups reusable instructions and is defined with def."],
 [/html|css|javascript|web/i,"Web development commonly uses HTML for page structure, CSS for visual styling and JavaScript for behaviour. The browser combines them to create interactive websites."],
 [/artificial intelligence|\\bai\\b/i,"Artificial Intelligence (AI) is the field of building computer systems that perform tasks associated with human intelligence, such as learning, reasoning, understanding language and recognising images."],
 [/java/i,"Java is an object-oriented programming language. A Java program commonly defines classes and methods; the JVM runs compiled Java bytecode on supported platforms."],
 [/hello|hi|hey/i,"Hello! What would you like to learn today? You can ask about Python, Java, AI, machine learning, databases or web development."]
];
function askBuddy(message){
 const box=$("chatMessages"),user=document.createElement("div");user.className="chat-bubble user";user.textContent=message;box.appendChild(user);
 const match=responses.find(([re])=>re.test(message));const answer=match?match[1]:"I can help with starter explanations about Python, Java, AI, machine learning, databases and web development. Try asking about one of these topics, or ask for a simple study plan.";
 const bot=document.createElement("div");bot.className="chat-bubble bot";bot.textContent=answer;box.appendChild(bot);box.scrollTop=box.scrollHeight;
}
$("chatForm").addEventListener("submit",e=>{e.preventDefault();const value=$("chatInput").value.trim();if(!value)return;$("chatInput").value="";askBuddy(value);});
document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>askBuddy(b.dataset.prompt)));
$("subjectSearch").addEventListener("input",renderSubjects);$("levelFilter").addEventListener("change",renderSubjects);
$("closeSubject").addEventListener("click",()=>$("subjectDetail").classList.add("hidden"));$("subjectQuizBtn").addEventListener("click",()=>{if(currentSubject)$("quizSubject").value=currentSubject.name;location.hash="#quiz";startQuiz();});
$("clearHistory").addEventListener("click",()=>{if(confirm("Clear all quiz history saved in this browser?")){saveHistory([]);refreshProgress();showToast("Quiz history cleared.");}});
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{document.querySelectorAll(".nav-link").forEach(x=>x.classList.remove("active"));link.classList.add("active");$("breadcrumbTitle").textContent=link.textContent.trim();if(innerWidth<=800)$("sidebar").classList.remove("open");}));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",()=>{const target=a.getAttribute("href").slice(1);if($(target))$("breadcrumbTitle").textContent=target.charAt(0).toUpperCase()+target.slice(1);}));
$("themeBtn").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem(STORE.theme,document.body.classList.contains("dark")?"dark":"light");});
$("todayDate").textContent=new Intl.DateTimeFormat("en",{day:"numeric",month:"short",year:"numeric"}).format(new Date());
if(localStorage.getItem(STORE.theme)==="dark")document.body.classList.add("dark");
$("subjectCount").textContent=subjects.length;$("quizSubject").innerHTML='<option value="all">All subjects</option>'+subjects.map(s=>`<option value="${escapeHTML(s.name)}">${escapeHTML(s.name)}</option>`).join();
document.querySelectorAll("[data-subject]").forEach(b=>b.addEventListener("click",()=>{location.hash="#subjects";openSubject(b.dataset.subject);}));
renderSubjects();updateUserUI();refreshProgress();
