const quiz = [
{
question:"What is the capital of India?",
options:["Delhi","Mumbai","Chennai","Kolkata"],
answer:"Delhi"
},
{
question:"Which language is used for web pages?",
options:["Java","Python","HTML","C"],
answer:"HTML"
},
{
question:"2 + 3 = ?",
options:["4","5","6","7"],
answer:"5"
},
{
question:"CSS is used for?",
options:["Programming","Styling","Database","Networking"],
answer:"Styling"
},
{
question:"JavaScript is used for?",
options:["Styling","Database","Interactivity","Compiler"],
answer:"Interactivity"
}
];

let current = 0;
let score = 0;

function loadQuestion(){

document.getElementById("result").innerHTML="";

let q = quiz[current];

document.getElementById("question").innerHTML=q.question;

let options="";

for(let i=0;i<q.options.length;i++){

options +=
`<label>
<input type="radio" name="option" value="${q.options[i]}">
${q.options[i]}
</label>`;

}

document.getElementById("options").innerHTML=options;

}

function nextQuestion(){

let ans=document.querySelector('input[name="option"]:checked');

if(ans){

if(ans.value==quiz[current].answer){

score++;

}

}

current++;

if(current<quiz.length){

loadQuestion();

}
else{

document.getElementById("question").innerHTML="Quiz Completed";

document.getElementById("options").innerHTML="";

document.getElementById("result").innerHTML=
"Your Score : "+score+" / "+quiz.length;

}

}

function resetQuiz(){

document.querySelector('input[name="option"]:checked').checked = false;

}

function backToStart(){

current = 0;

score = 0;

loadQuestion();

}

loadQuestion();