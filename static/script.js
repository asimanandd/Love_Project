const questions=[

{

question:"Who is the most beautiful girl in my world?",

answers:[

"You ❤️",

"My Future Wife ❤️",

"My Princess ❤️",

"All of the Above ❤️"

]

},

{

question:"Who makes my bad days disappear?",

answers:[

"You",

"Only You",

"Always You",

"Still You"

]

},

{

question:"Who wins every argument?",

answers:[

"Me 😎",

"You ❤️"

]

},

{

question:"What should I buy you?",

answers:[

"Chocolate 🍫",

"Flowers 🌹",

"A Long Hug 🤗",

"Everything ❤️"

]

},

{

question:"How much do I love you?",

answers:[

"Infinity ♾️",

"Beyond the Stars ✨",

"Forever ❤️",

"All of These"

]

},

{

question:"One last question,\n\nWill you always stay with me?",

answers: [

"Yes ❤️",

"Always ❤️"

]

}

];

let current=0;

const question=document.getElementById("question");

const answers=document.getElementById("answers");

const progress=document.getElementById("progressBar");

const progressText=document.getElementById("progressText");

function loadQuestion(){

if(!question) return;

question.innerHTML=questions[current].question;

answers.innerHTML="";

progress.style.width=((current)/questions.length*100)+"%";

progressText.innerHTML=`Question ${current+1} of ${questions.length}`;

questions[current].answers.forEach(answer=>{

const btn=document.createElement("button");

btn.className="answerBtn";

btn.innerHTML=answer;

btn.onclick=()=>next(answer);

answers.appendChild(btn);

});

}

function next(answer){

if(current==2 && answer=="Me 😎"){

alert("😂 Wrong Answer!\n\nYou know who really wins every argument ❤️");

return;

}

current++;

if(current>=questions.length){

window.location.href="/letter";

return;

}

loadQuestion();

}

loadQuestion();

// ---------- LOVE LETTER ----------
const letterElement = document.getElementById("letterText");

if (letterElement) {

    const message = `Hi Beautiful ❤️,

If you're reading this...

Thank you.

I know we don't always agree.

Sometimes I annoy you.

Sometimes we both get angry.

But one thing never changes...

I choose you.

Again.

And again.

And again.

You are one of the best things that has happened in my life.

Thank you for every smile.

Every laugh.

Every late-night conversation.

Every little memory.

I don't expect us to be perfect.

I only hope we keep choosing each other.

Now...

One last page is waiting for you.

❤️`;

    let i = 0;

    function typeWriter() {

        if (i < message.length) {

            letterElement.innerHTML += message.charAt(i);

            // Auto scroll while typing
            letterElement.scrollTop = letterElement.scrollHeight;

            i++;

            setTimeout(typeWriter, 35);

        } else {

            const btn = document.getElementById("nextBtn");

            btn.style.display = "inline-block";

            // Smoothly scroll to the button
            setTimeout(() => {
                btn.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 500);
        }
    }

    typeWriter();
}
// -------- FINAL PAGE --------

function confetti(){

for(let i=0;i<120;i++){

let heart=document.createElement("div");

heart.innerHTML=Math.random()>0.5?"❤️":"💖";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-20px";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.transition="4s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.top="110vh";

heart.style.transform="rotate(720deg)";

},50);

setTimeout(()=>{

heart.remove();

},4500);

}

}

function showEnding(){

const buttons=document.getElementById("buttons");
const ending=document.getElementById("ending");

buttons.style.display="none";
ending.style.display="block";

confetti();

// Wait 8 seconds, then go to the Forever page
setTimeout(()=>{

window.location.href="/forever";

},8000);

}


function flip(card){

card.classList.add("flip");

}

function forever(){

document.body.innerHTML=`

<div style="

display:flex;

justify-content:center;

align-items:center;

height:100vh;

flex-direction:column;

background:linear-gradient(135deg,#ff758c,#ff7eb3);

color:white;

font-family:Segoe UI;

text-align:center;

">

<h1 style="font-size:65px;">❤️</h1>

<h1>I Love You</h1>

<h2>Today.</h2>

<h2>Tomorrow.</h2>

<h2>Always.</h2>

<br>

<h3>Thank you for being in my life ❤️</h3>

</div>

`;

confetti();

}

// ---------- FOREVER PAGE ----------

const foreverPage = document.getElementById("foreverContainer");

if(foreverPage){

const line1=document.getElementById("line1");
const line2=document.getElementById("line2");
const line3=document.getElementById("line3");
const line4=document.getElementById("line4");
const credits=document.getElementById("credits");
const restart=document.getElementById("restartBtn");

setTimeout(()=>{

line1.innerHTML="There are billions of people...";

line1.style.opacity=1;

},1000);

setTimeout(()=>{

line2.innerHTML="But I'd still choose you.";

line2.style.opacity=1;

},4000);

setTimeout(()=>{

line3.innerHTML="Every single time.";

line3.style.opacity=1;

},7000);

setTimeout(()=>{

line4.innerHTML="❤️ Today. Tomorrow. Forever. ❤️";

line4.style.opacity=1;

},10000);

setTimeout(()=>{

credits.innerHTML="Created with ❤️ by Gaurav<br>Only for You";

credits.style.opacity=1;

},14000);

setTimeout(()=>{

restart.style.display="inline-block";

},17000);

}