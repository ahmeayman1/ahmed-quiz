// ===== QUESTIONS =====
const quizMaster = [
{q:"Normal pregnancy development includes five processes that result in five compositions.", a:true},
{q:"The five processes are fertilization, cleavage, implantation, embryogenesis, and organogenesis.", a:true},
{q:"The five resulting compositions include placenta, umbilical cord, fetal membranes, amniotic fluid, and fetus.", a:true},
{q:"Fertilization normally occurs at the outer third of the fallopian tube.", a:true},
{q:"Capacitation and acrosome reaction are necessary for fertilization.", a:true},
{q:"The acrosome reaction releases enzymes such as hyaluronidase.", a:true},
{q:"Cleavage occurs as 2 → 4 → 8 → 16 cells reaching the morula stage.", a:true},
{q:"The morula changes into a blastocyst which implants in the uterus.", a:true},
{q:"The morula remains in the fallopian tube for about 4 days then 3 days in the uterus.", a:true},
{q:"Implantation normally occurs in the lower uterine segment.", a:false},
{q:"Implantation most often occurs on the posterior wall of the upper uterine segment.", a:true},
{q:"The trophoblast contributes to placenta formation and the inner cell mass becomes the fetus.", a:true},
{q:"A full-term placenta is composed of the chorion frondosum and the decidua basalis.", a:true},
{q:"At term, the placenta typically weighs about 500 grams and has a central thickness of around 2.5 cm.", a:true},
{q:"Typical placental diameter at term is about 15–20 cm.", a:true},
{q:"The umbilical cord always attaches at the edge of the placenta.", a:false},
{q:"The fetal surface of the placenta is smooth and glistening because it is covered by amnion; the maternal surface is rough and formed of cotyledons.", a:true},
{q:"The placenta functions only for nutrition.", a:false},
{q:"The placenta exchanges gases, transporting carbon dioxide from fetus to mother and oxygen from mother to fetus.", a:true},
{q:"The placenta can excrete fetal waste products like urea into the maternal circulation.", a:true},
{q:"The placenta secretes hormones including HCG, HPL, progesterone and estrogen.", a:true},
{q:"The placenta produces enzymes such as insulinase, oxytocinase, and monoamine oxidase.", a:true},
{q:"The placenta is a complete barrier to all infectious organisms.", a:false},
{q:"STORCH infections and HIV can cross the placenta.", a:true},
{q:"The placenta plays an immunological role to help prevent rejection of the fetus.", a:true},
{q:"A placenta membranacea is thin and mostly membrane tissue.", a:true},
{q:"A placenta fenestrata has small window-gaps and is composed only of membrane.", a:true},
{q:"A circumvallate placenta has an enlarged chorion frondosum that decreases risk of hemorrhage.", a:false},
{q:"A bilobate placenta has two adjacent lobes equal in size and without separation.", a:true},
{q:"A bipartite placenta consists of two lobes that are equal in size and are separated.", a:true},
{q:"A succenturiate lobe is an accessory placental lobe that is unequal in size and separated.", a:true},
{q:"A positive circular gap in the fetal membranes postpartum suggests a succenturiate lobe was present.", a:true},
{q:"Placenta accreta refers to placental invasion that reaches the myometrium.", a:true},
{q:"Implantation of the placenta in the lower uterine segment is called placenta previa.", a:true},
{q:"Increased placental weight and size can be associated with diabetes mellitus, hydrops fetalis, and multiple pregnancies.", a:true},
{q:"A decrease in placental size is commonly seen with IUGR.", a:true},
{q:"Membranous (vellamentous) and marginal (battledore) cord insertions are normal variants.", a:false},
{q:"Placental tumors can include hemangioma and chorioangioma.", a:true},
{q:"White infarctions of the placenta are physiological; red infarctions may be pathological.", a:true},
{q:"A normal umbilical cord contains amnion, Wharton's jelly, one umbilical vein, and two arteries.", a:true},
{q:"A typical umbilical cord length is about 50 cm.", a:true},
{q:"Abnormal cord insertion types include velamentous and battledore insertions.", a:true},
{q:"Abnormal cord length can lead to cord prolapse, true knots, or prolonged labor.", a:true},
{q:"A false knot is a localized collection of Wharton's jelly.", a:true},
{q:"Cord torsion, cord hemangioma, and a single umbilical artery are abnormalities.", a:true},
{q:"The chorion is the outer fetal membrane and covers placenta and cord.", a:false},
{q:"The chorion is less transparent and stops at the edge of the placenta.", a:true},
{q:"Most accepted origins of amniotic fluid are fetal.", a:true},
{q:"Maternal transudation is the most accepted origin of amniotic fluid.", a:false},
{q:"Normal amniotic fluid at term is clear, alkaline, 0.5–1.5 liters.", a:true},
{q:"Amniotic fluid composition is approximately 98–99% water.", a:true},
{q:"Amniotic fluid functions include protection, movement, antisepsis, temperature, urine medium, labor aid.", a:true},
{q:"Polyhydramnios denotes decreased amniotic fluid.", a:false},
{q:"Oligohydramnios refers to less than 500 mL of fluid.", a:true},
{q:"Anhydramnios means no amniotic fluid at all.", a:true},
{q:"At full term typical fetal weight is 3–3.5 kg.", a:true},
{q:"Full-term fetus is typically covered in lanugo hair.", a:false},
{q:"Vernix caseosa is a sebaceous secretion covering the fetus.", a:true}
];

// ===== VARIABLES =====
let index=0,answered=false;
let answers=[];

const qEl=document.getElementById("question");
const btnT=document.getElementById("btnTrue");
const btnF=document.getElementById("btnFalse");
const nextBtn=document.getElementById("nextBtn");
const retryBtn=document.getElementById("retryBtn");
const qBtn=document.getElementById("questionsBtn");
const qList=document.getElementById("questionsList");

// ===== START =====
function startQuiz(){
  shuffleArray(quizMaster); // ⭐ هنا اللخبطة

  index = 0;
  answered = false;
  answers = Array(quizMaster.length).fill(null);

  document.getElementById("home-page").classList.remove("active");
  document.getElementById("quiz-page").classList.add("active");

  document.querySelector(".options").style.display = "block";
  qBtn.style.display = "inline-block";
  retryBtn.style.display = "none";
  qList.style.display = "none";

  loadQuestion();
}

// ===== LOAD =====
function loadQuestion(){
  answered=false;
  qEl.innerText=quizMaster[index].q;
  btnT.disabled=false;
  btnF.disabled=false;
  btnT.style.background="#4a90e2";
  btnF.style.background="#4a90e2";
  nextBtn.style.display="none";
}

// ===== ANSWER =====
function answer(val){
  if(answered)return;
  answered=true;
  const correct=quizMaster[index].a;
  answers[index]=(val===correct);

  (val?btnT:btnF).style.background=val===correct?"#28A745":"#D9534F";
  (correct?btnT:btnF).style.background="#28A745";

  btnT.disabled=true;
  btnF.disabled=true;
  nextBtn.style.display="inline-block";
}

// ===== NEXT =====
function nextQuestion(){
  index++;
  if(index<quizMaster.length){
    loadQuestion();
  }else{
    checkAllAnswered();
  }
}

// ===== CHECK =====
function checkAllAnswered(){
  if(answers.includes(null)){
    index=answers.indexOf(null);
    loadQuestion();
  }else{
    finishQuiz();
  }
}

// ===== FINISH =====
function finishQuiz(){
  const score=answers.filter(a=>a).length;
  qEl.innerHTML=`✅ انتهى الاختبار<br>النتيجة: ${score}/${quizMaster.length}`;
  document.querySelector(".options").style.display="none";
  nextBtn.style.display="none";
  qBtn.style.display="none";
  qList.style.display="none";
  retryBtn.style.display="inline-block";
}

// ===== QUESTIONS LIST =====
function toggleQuestions(){
  if(qList.style.display==="block"){
    qList.style.display="none";
    return;
  }
  qList.innerHTML="";
  answers.forEach((a,i)=>{
    const b=document.createElement("button");
    b.innerText=i+1;
    b.style.background=a===true?"#28A745":a===false?"#D9534F":"#ccc";
    b.onclick=()=>{index=i;loadQuestion();qList.style.display="none"};
    qList.appendChild(b);
  });
  qList.style.display="block";
}

// ===== MENU =====
const sideMenu=document.getElementById("sideMenu");
const overlay=document.getElementById("overlay");
const hamburger=document.querySelector(".hamburger");

function toggleMenu(){
  sideMenu.classList.toggle("active");
  overlay.classList.toggle("active");
  hamburger.classList.toggle("active");
}
function closeMenu(){
  sideMenu.classList.remove("active");
  overlay.classList.remove("active");
  hamburger.classList.remove("active");
}
function shuffleArray(array){
  for(let i = array.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}