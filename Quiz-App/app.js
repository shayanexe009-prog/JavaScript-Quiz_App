
let quiz = [
{
question: "JavaScript is mainly used for?",
options: [
{ text: "A) Styling web pages", correct: false },
{ text: "B) Making web pages interactive", correct: true },
{ text: "C) Storing data permanently", correct: false },
{ text: "D) Creating databases", correct: false }
]
},
{
question: "Which command prints output to the browser console?",
options: [
      { text: "A) print ( )", correct: false },
      { text: "B) echo ( )", correct: false },
      { text: "C) console.log ( )", correct: true },
      { text: "D) output ( )", correct: false }
    ]
  },
  {
    question: "Which keyword is used to declare a variable?",
    options: [
      { text: "A) var", correct: true },
      { text: "B) make", correct: false },
      { text: "C) int", correct: false },
      { text: "D) variable", correct: false }
    ]
  },
  {
    question: "Which data type is used to store text?",
    options: [
      { text: "A) String", correct: true },
      { text: "B) Number", correct: false },
      { text: "C) Boolean", correct: false },
      { text: "D) Object", correct: false }
    ]
  },
  {
    question: "Which symbol is used for single-line comments?",
    options: [
      { text: "A) <!-- -->", correct: false },
      { text: "B) //", correct: true },
      { text: "C) /* */", correct: false },
      { text: "D) #", correct: false }
    ]
  },
  {
    question: "Which operator checks both value AND type?",
    options: [
      { text: "A) ==", correct: false },
      { text: "B) !=", correct: false },
      { text: "C) ===", correct: true },
      { text: "D) =", correct: false }
    ]
  },
  {
    question: "Which of the following is an array?",
    options: [
      { text: "A) {apple, banana}", correct: false },
      { text: "B) (apple, banana)", correct: false },
      { text: "C) [\"apple\", \"banana\"]", correct: true },
      { text: "D) \"apple, banana\"", correct: false }
    ]
  },
  {
    question: "How do you call a function named test()?",
    options: [
      { text: "A) call test", correct: false },
      { text: "B) test ( )", correct: true },
      { text: "C) test [ ]", correct: false },
      { text: "D) run test", correct: false }
    ]
  },
  {
    question: "DOM stands for:",
    options: [
      { text: "A) Data Object Method", correct: false },
      { text: "B) Document Object Model", correct: true },
      { text: "C) Digital Output Mode", correct: false },
      { text: "D) Desktop Object Model", correct: false }
    ]
  },
  {
    question: "Which type of language is JavaScript?",
    options: [
      { text: "A) Programming language", correct: true },
      { text: "B) Markup language", correct: false },
      { text: "C) Styling language", correct: false },
      { text: "D) Database language", correct: false }
    ]
  }
];


let quizContainer = document.querySelector("#quiz-container")
let question = document.querySelector("#question")
let options = document.querySelector("#options")
let nextbtn = document.querySelector("#next")
let score = 0 

let answer = false
let currentQuestionIndex = 0
answer = false
function showQuestion(){

let currentQue = quiz[currentQuestionIndex]

question.innerHTML = currentQue.question

for(let i = 0; i < currentQue.options.length; i++){
let btn = document.createElement("button")

btn.style.width = "130px"
btn.style.height = "45px"
btn.style.borderRadius = "6px"
btn.style.marginLeft = "26%"
btn.style.marginTop = "5%"
btn.style.color = "white"
btn.style.backgroundColor = "purple"
btn.style.fontWeight = "bold"

btn.textContent = currentQue.options[i].text
options.appendChild(btn)

btn.addEventListener("click", function(){

if(currentQue.options[i].correct){
  score++
  this.style.backgroundColor = "green"
}else{
    this.style.backgroundColor = "red"
}
answer = true

let allButtons = options.querySelectorAll("button")
allButtons.forEach(b => b.disabled = true)

})

}

}
showQuestion()

nextbtn.addEventListener("click", function(){

if(!answer){
alert("Please Select Any One Option")
return
}

answer = false
currentQuestionIndex++ 

if(currentQuestionIndex >= quiz.length){
quizContainer.innerHTML = `
  <div style="
    text-align: center;
    padding: 30px;
    color: white;
  ">
    <h2 style="
      font-size: 32px;
      margin-bottom: 10px;
      color: #4caf50;   /* green */
    ">Quiz Is Finished</h2>

    <h1 style="
      font-size: 50px;
      margin-top: 0;
      color: #a855f7;   /* purple */
    ">Your Score: ${score}</h1>
  </div>
`;

}
  options.innerHTML = ""

  showQuestion()

})

















