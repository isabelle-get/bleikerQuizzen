const home = {
  homeButton: "noe",
  retrybutton: "noe",
};

const quiz = [
  {
    name: "Elekro og Datateknologi",
    question: "1. Hva gjør en sikring i et elektrisk anlegg?",
    answer: [
      {
        text: "A. Øker spenningen",
        isCorrect: false,
        backgroundColor: "FF5A5A",
        textColor: "white",
      },
      {
        text: "B. Stopper strømmen hvis den blir for høy",
        isCorrect: true,
        backgroundColor: "FF8B5A",
        textColor: "white",
      },
      {
        text: "C. Lagrer strøm",
        isCorrect: false,
        backgroundColor: "FFA95A",
        textColor: "white",
      },
      {
        text: "D. Lager elektrisk energi",
        isCorrect: false,
        backgroundColor: "FFD45A",
        textColor: "white",
      },
    ],
  },
  {
    name: "Helse og Oppvekst",
    question: "2. Hva betyr universell utforming?",
    answer: [
      {
        text: "A. Design for barn",
        isCorrect: false,
        backgroundColor: "FF5A5A",
        textColor: "white",
      },
      {
        text: "B. Design som kan brukes av flest mulig",
        isCorrect: true,
        backgroundColor: "FF8B5A",
        textColor: "white",
      },
      {
        text: "C. Design kun for eldre",
        isCorrect: false,
        backgroundColor: "FFA95A",
        textColor: "white",
      },
      {
        text: "D. Design kun for sykehus",
        isCorrect: false,
        backgroundColor: "FFD45A",
        textColor: "white",
      },
    ],
  },
  {
    name: "Idrettsfag",
    question: "3. Hva er kroppens viktigste energikilde under hard trening?",
    answer: [
      {
        text: "A. protein",
        isCorrect: false,
        backgroundColor: "FF5A5A",
        textColor: "white",
      },
      {
        text: "B. karbohydrater",
        isCorrect: true,
        backgroundColor: "FF8B5A",
        textColor: "white",
      },
      {
        text: "C. vann",
        isCorrect: false,
        backgroundColor: "FFA95A",
        textColor: "white",
      },
      {
        text: "D. vitaminer",
        isCorrect: false,
        backgroundColor: "FFD45A",
        textColor: "white",
      },
    ],
  },
  {
    name: "Medier og Kommunikasjon",
    question: "4. Hva er et virkemiddel i reklame?",
    answer: [
      {
        text: "A. Humor",
        isCorrect: true,
        backgroundColor: "FF5A5A",
        textColor: "white",
      },
      {
        text: "B. Kamera",
        isCorrect: false,
        backgroundColor: "FF8B5A",
        textColor: "white",
      },
      {
        text: "C. Batteri",
        isCorrect: false,
        backgroundColor: "FFA95A",
        textColor: "white",
      },
      {
        text: "D. Mikrofon",
        isCorrect: false,
        backgroundColor: "FFD45A",
        textColor: "white",
      },
    ],
  },
  {
    name: "påbygg til generell Studiekompetangse",
    question: "5.Hva er en primærkilde i historie?",
    answer: [
      {
        text: "A. En bok skrevet senere",
        isCorrect: false,
        backgroundColor: "FF5A5A",
        textColor: "white",
      },
      {
        text: "B. En artikkel",
        isCorrect: false,
        backgroundColor: "FF8B5A",
        textColor: "white",
      },
      {
        text: "C. En film",
        isCorrect: false,
        backgroundColor: "FFA95A",
        textColor: "white",
      },
      {
        text: "D. En original kilde fra tiden hendelsen skjedde",
        isCorrect: true,
        backgroundColor: "FFD45A",
        textColor: "white",
      },
    ],
  },
  {
    name: "Salg,Servis og Reiseliv",
    question: "6.Hva er et viktig element i reiselivsnæringen?",
    answer: [
      {
        text: "A. Opplevelser",
        isCorrect: true,
        backgroundColor: "FF5A5A",
        textColor: "white",
      },
      {
        text: "B. Fabrikker",
        isCorrect: false,
        backgroundColor: "FF8B5A",
        textColor: "white",
      },
      {
        text: "C. Jordbruk",
        isCorrect: false,
        backgroundColor: "FFA95A",
        textColor: "white",
      },
      {
        text: "D. Industri",
        isCorrect: false,
        backgroundColor: "FFD45A",
        textColor: "white",
      },
    ],
  },
  {
    name: "Informasjonsteknologi og Medieproduksjon",
    question: "7. Hva betyr HTML?",
    answer: [
      {
        text: "A. HyperText Markup Language",
        isCorrect: true,
        backgroundColor: "FF5A5A",
        textColor: "white",
      },
      {
        text: "B. HighText Machine Language",
        isCorrect: false,
        backgroundColor: "FF8B5A",
        textColor: "white",
      },
      {
        text: "C. Hyper Transfer Media Link",
        isCorrect: false,
        backgroundColor: "FFA95A",
        textColor: "white",
      },
      {
        text: "D. Home Tool Markup Language",
        isCorrect: false,
        backgroundColor: "FFD45A",
        textColor: "white",
      },
    ],
  },
  {
    name: "Kombinasjonsklasse",
    question: "8. Hvilket styresett har Norge?",
    answer: [
      {
        text: "A. Republikk",
        isCorrect: false,
        backgroundColor: "FF5A5A",
        textColor: "white",
      },
      {
        text: "B. Militærstyre",
        isCorrect: false,
        backgroundColor: "FF8B5A",
        textColor: "white",
      },
      {
        text: "C. Konstitusjonelt monarki",
        isCorrect: true,
        backgroundColor: "FFA95A",
        textColor: "white",
      },
      {
        text: "D. Diktatur",
        isCorrect: false,
        backgroundColor: "FFD45A",
        textColor: "white",
      },
    ],
  },
  {
    name: "Demokrati go Medborgerskap",
    question: "9. Hva er et viktig kjennetegn på et godt klassemiljø?",
    answer: [
      {
        text: "A. Konkurranse mellom elever",
        isCorrect: false,
        backgroundColor: "FF5A5A",
        textColor: "white",
      },
      {
        text: "B. Stillhet i timene",
        isCorrect: false,
        backgroundColor: "FF8B5A",
        textColor: "white",
      },
      {
        text: "C. Trygghet og respekt",
        isCorrect: true,
        backgroundColor: "FFA95A",
        textColor: "white",
      },
      {
        text: "D. Strenge regler",
        isCorrect: false,
        backgroundColor: "FFD45A",
        textColor: "white",
      },
    ],
  },
  {
    name: "Teknologi og Indrustrifag",
    question: "10. Hvilke av disse videoene viser den korrekte måten å skru på et hjul?",
    video: "../video/video.mp4",
    video: [
      {
        url: "../video/video1.mp4",
        isCorrect: true,
        
        backgroundColor: "FF5A5A",
        // textColor: "white",
      },
      {
        url: "../video/video2.mp4",
        isCorrect: false,
        backgroundColor: "FF8B5A",
        // textColor: "white",
      },
      {
        url: "../video/video3.mp4",
        isCorrect: false,
        backgroundColor: "FFA95A",
        // textColor: "white",
      },
    ],
  },
];

function startQuiz() {
  userName = document.getElementById("navn").value.trim();

  if (userName === "") {
    alert("Du må velge skrive in et navn");
    return;
  }

  console.log(userName);

  document.getElementById("nameTag").style.display = "none";
  document.getElementById("quizContainer").style.display = "flex";
  loadQuiz();
}

function loadQuiz() {
  console.log("check");

  let firstElement = quiz[count];

  let h2 = document.getElementById("linje");
  let h3 = document.getElementById("question");
  let buttonContainer = document.getElementById("buttons");

  h2.textContent = `${firstElement.name}`;
  h3.textContent = `${firstElement.question}`;

  let buttons = firstElement.answer;

  console.log(buttons);

  for (let index = 0; index < buttons.length; index++) {
    const button = buttons[index];
    buttonContainer.innerHTML += `<button id=${index}  style="background-color:${button.backgroundColor}; color:${button.textColor}" onclick="checkAnswer(${button.isCorrect},${index})">${button.text}</button>`;
  }
}

// loadQuiz()
let count = 0;

let chosenAnswer = false;
let userName = "";
let score = 0;

function checkAnswer(isCorrect, index) {

  console.log(isCorrect, index)
  if (isCorrect) {
    console.log("style FFD45A");

    document.getElementById(`${index}`).classList.add("correct");

    chosenAnswer = true;
    score++;
    document.getElementById("feedback").textContent = "Riktig";
  } else {
    console.log("style FF8B5A");
    document.getElementById(`${index}`).classList.add("wrong");
    document.getElementById("feedback").textContent = "Feil";
    chosenAnswer = true;
  }

  if (chosenAnswer) {
    let allButtons = document
      .getElementById("buttons")
      .querySelectorAll("button");
    allButtons.forEach((button) => {
      button.disabled = true;
    });

    let nextButton = document.getElementById("next");
    nextButton.innerHTML = `<button class="next" onclick="nextQueston()">Next</button>`;
  }
}

function nextQueston() {
  count++;
  let nextElement = quiz[count];

  let h2 = document.getElementById("linje");
  let h3 = document.getElementById("question");
  let buttonContainer = document.getElementById("buttons");
  let nextButton = document.getElementById("next");

  let quizLength = quiz.length;

  chosenAnswer = false;

  if (count < quizLength) {
    h2.textContent = ``;
    h3.textContent = ``;
    buttonContainer.innerHTML = "";
    nextButton.innerHTML = "";
    feedback.innerHTML = ""

    h2.textContent = `${nextElement.name}`;
    h3.textContent = `${nextElement.question}`;

    let buttons = nextElement.answer;
    let video = nextElement.video;
    console.log(buttons);

    if (video) {
      for (let index = 0; index < video.length; index++) {
        const vid = video[index];
        buttonContainer.innerHTML += `<button class="videoContainer" id=${index} onclick="checkAnswer(${vid.isCorrect},${index})"><video width="320" height="190" controls>
          <source src="${vid.url}" type="video/mp4">

          Your browser does not support the video tag.
          </video></button>`;


        // buttonContainer.innerHTML += `<button id=${index} style="background-color:${button.backgroundColor}; color:${button.textColor}"onclick="checkAnswer(${button.isCorrect},${index})">${button.text}</button>`;
        // document.getElementById("video").innerHTML +=
        //   `<video width="320" height="240" controls>
        //   <source src="${vid.url}" type="video/mp4">

        //   Your browser does not support the video tag.
        //   </video>`;
      }
    } else {
      for (let index = 0; index < buttons.length; index++) {
        const button = buttons[index];
        buttonContainer.innerHTML += `<button id=${index} style="background-color:${button.backgroundColor}; color:${button.textColor}"onclick="checkAnswer(${button.isCorrect},${index})">${button.text}</button>`;
      }
    }
  } else {
    console.log("this is the end");
    saveScore(userName, score, quizLength);

    h2.textContent = `Quiz ferdig!`;
    h3.textContent = `${userName}: ${score}/${quizLength} poeng`;
    buttonContainer.innerHTML = "";
    nextButton.innerHTML = "";
        feedback.innerHTML = ""

    let quizScore = JSON.parse(localStorage.getItem("highscore"));

    let leaderboard = document.getElementById("leaderboard");
    leaderboard.style.display = "flex";
    quizScore.forEach(quiz => {
      leaderboard.innerHTML += `<li>${quiz.username}  ${quiz.score}</li>`
    });
  }
}
function saveScore(userName, score, quizLength) {
  let user = {username: userName, score: score}
  let highscoreList = JSON.parse(localStorage.getItem("highscore")) || []

  highscoreList = [...highscoreList, ...[user]]
  highscoreList.sort((a, b) => b.score - a.score);
  localStorage.setItem("highscore", JSON.stringify(highscoreList))
}