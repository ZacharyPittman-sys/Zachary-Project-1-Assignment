// These are for the timer at the bottom so that the quiz doesn't last forever!
let timeLimit = 600000;
let startTime = Date.now();


  
let numCount = 0;
const numQuestions = 10;
  // These are the answers to the quiz! (no peaking!)
  const quizAnswers = {
    first_Webpage: { correct: "Tim Berners-Lee", points: 1 },
    language: { correct: "html", points: 1 },
    parts: { correct: "https://", points: 1 },
    url: { correct: "relative", points: 1 },
    dns: { correct: "false", points: 1 },
    top: { correct: ".com2", points: 1 },
    dns_Creation: { correct: "Dr. Paul Mockapetris2", points: 1 },
    blank: { correct: "World Wide Web", points: 1 },
    blanks: { correct: "Domain Name System", points: 1 },
    timjob: { correct: ["wwworg", "web_trust"], points: 1}
    
  };
  // This goes over the reset button and resets both the timer and the text at the bottom as to keep my website clean!
  document.getElementById("quiz").addEventListener("reset", function() {
  numCount = 0;
  document.getElementById("result").textContent = "";
  startTime = Date.now();
  clearTimeout(quizTimer);
  quizTimer = setTimeout(timeMachine, timeLimit);

  document.querySelectorAll("#quiz input").forEach(function(input) {
    input.disabled = false;
  });
    document.querySelectorAll(".feedback").forEach(function(b) {
      b.textContent = "";
    });
});
  // This goes over the submit button and stops the timer as well as showing the remaining time and the time that passed since you begun in the correct way.
 document.getElementById("quiz").addEventListener("submit", function(event) {
   event.preventDefault();
   clearTimeout(quizTimer);
   const timePassed = Date.now() - startTime;
const timeRemaining = Math.max(0, timeLimit - timePassed);
const secondsSpent = (timePassed / 1000).toFixed(1);
const secondsRemaining = (timeRemaining / 1000).toFixed(1);
   // This turns off your inputs so you can't change your answers after seeing the results without pressing the reset button!
   const allInputs = document.querySelectorAll("#quiz input");
   allInputs.forEach(function(input) {
    if (input.type !== "reset") {
      input.disabled = true;
    }
   });
numCount = 0;

   //This goes over each question to give you the number of questions you got correct

for (let question in quizAnswers) {
const selected = document.querySelector(`input[name="${question}"]:checked`);
const correctAnswer = quizAnswers[question].correct;
const points = quizAnswers[question].points; 
const anyInput = document.querySelector(`input[name="${question}"]`);
const feedbackb = anyInput.closest(".question").querySelector(".feedback");
  
    if (!Array.isArray(correctAnswer) && !document.querySelector(`input[name="${question}"][type="text"]`)) {
      if (selected && selected.value === quizAnswers[question].correct) {
        numCount += quizAnswers[question].points;
        feedbackb.innerHTML = `<span class="pass-color">You got it Right! (${points}/${points} point)</span>`;
      } else {
        feedbackb.innerHTML = `<span class="fail-color">You got it Wrong! (0/${points} point) The answer was ${correctAnswer}.</span>`;
    }
    }

  

// question 8 and 9 part
    if (document.querySelector(`input[name="${question}"][type="text"]`)) {
    const textInput = document.querySelector(`input[name="${question}"]`);
    if (textInput && textInput.value.trim().toLowerCase() === correctAnswer.toLowerCase()) {
      numCount += points;
       feedbackb.innerHTML = `<span class="pass-color">You got it Right! (${points}/${points} point)</span>`;
    } else {
      feedbackb.innerHTML = `<span class="fail-color">You got it Wrong! (0/${points} point) The answer was ${correctAnswer}.</span>`;
    }
  } 
  
  // question 10 part
 if (Array.isArray(correctAnswer)) {
        const checkedBoxes = document.querySelectorAll(`input[name="${question}"]:checked`);
        const userValues = Array.from(checkedBoxes).map(box => box.value);

        const isAllCorrect =
          userValues.length === correctAnswer.length &&
          correctAnswer.every(ans => userValues.includes(ans));

        if (isAllCorrect) {
          numCount += points;
           feedbackb.innerHTML = `<span class="pass-color">You got it Right! (${points}/${points} point)</span>`;
        } else {
          feedbackb.innerHTML = `<span class="fail-color">You got it Wrong! (0/${points} point) The answer is World Wide Web Consortium and Web Science Trust.</span>`;
        }
      } 
  
    }
   // This goes over the results of the quiz
   if (numCount > 5) {
   document.getElementById("result").innerHTML = `<span class="pass-color">You pass!</span>`;
   } else {
   document.getElementById("result").innerHTML = `<span class="fail-color">You failed!</span>`;
   }
   
   document.getElementById("result").innerHTML += `<br>You got ${numCount} right and ${numQuestions - numCount} questions wrong!`;
   
   document.getElementById("result").innerHTML += `<br>This can also be seen as ${numCount} out of ${numQuestions}!`;

   document.getElementById("result").innerHTML += `<br>Completion time spent: ${secondsSpent} seconds (${secondsRemaining} seconds remaining out of 10 minutes).`;
 });
 

  // This is the timer that when it hits zero, will end the quiz!
let quizTimer = setTimeout(timeMachine, timeLimit);
function timeMachine() {
  
   document.getElementById("overTime").click();
}
