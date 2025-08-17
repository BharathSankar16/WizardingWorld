const question = document.querySelector('#question');
const choices = Array.from(document.querySelectorAll('.choice-text'));
const progressText = document.querySelector('#progressText');
const scoreText = document.querySelector('#score');
const progressBarFull = document.querySelector('#progressBarFull');

let currentQuestion = {}
let acceptingAnswers = true
let score = 0
let questionCounter = 0
let availableQuestions = []

let questions = [
    {
        question: "Who is Harry Potter’s best friend?",
        choice1: "Dumbledore",
        choice2: "Ron",
        choice3: "Snape",
        choice4: "Neville",
        answer: 2,
    },
    {
        question: "What hogwarts house is Draco Malfoy in?",
        choice1: "Hufflepuff",
        choice2: "Gryffindor",
        choice3: "Slytherin",
        choice4: "Ravenclaw",
        answer: 3,
    },
    {
        question: "What Platform does the Hogwarts Express arrive on?",
        choice1: "Platform 10 1/2",
        choice2: "Platform 8 1/4",
        choice3: "Platform 10 3/5",
        choice4: "Platform 9 3/4",
        answer: 4,
    },
    {
        question: "What is Voldemorts real name",
        choice1: "Tim River",
        choice2: "Trevor Range",
        choice3: "Tom Riddle",
        choice4: "Tristan Raven",
        answer: 3,
    },
    {
        question: "What was Harry Potter’s pet?",
        choice1: "Cat",
        choice2: "Snake",
        choice3: "Rat",
        choice4: "Owl",
        answer: 4,
    },
    {
        question: "Which creatures guard Azkaban?",
        choice1: "Dementors",
        choice2: "Death Eaters",
        choice3: "Goblins",
        choice4: "Giants",
        answer: 1,
    },
    {
        question: "What position does Harry play in Quidditch?",
        choice1: "Chaser",
        choice2: "Beater",
        choice3: "Seeker",
        choice4: "Keeper",
        answer: 3,
    },
    {
        question: "Who is the gamekeeper at Hogwarts?",
        choice1: "Filch",
        choice2: "Snape",
        choice3: "Dumbledor",
        choice4: "Hagrid",
        answer: 4,
    },
    {
        question: "What object did Harry get as a gift?",
        choice1: "Wand",
        choice2: "Invisibility Cloak",
        choice3: "Time turner",
        choice4: "Remembral",
        answer: 2,
    },
    {
        question: "Which insect is Ron afraid of?",
        choice1: "Spiders",
        choice2: "Beetles",
        choice3: "Lizards",
        choice4: "Ants",
        answer: 1,
    },
    {
        question:"What is the animal symbol of Ravenclaw?",
        choice1: "Eagle",
        choice2: "Raven",
        choice3: "Snake",
        choice4: "Hawk",
        answer: 1,
    },
    {
        question:"What do wizards call non-magical people?",
        choice1: "Squibs",
        choice2: "Mudbloods",
        choice3: "Muggles",
        choice4: "No-Mags",
        answer: 3,
    },
    {
        question:"What is the name of Ron's pet rat?",
        choice1: "Dagger",
        choice2: "Pappy",
        choice3: "Mousker",
        choice4: "Scabbers",
        answer: 4,
    },
    {
        question:"Who kills Nagini",
        choice1: "Harry",
        choice2: "Neville",
        choice3: "Voldemort",
        choice4: "Dumbledore",
        answer: 2,
    },
    {
        question:"Who opened the Chamber of Secrets the second time?",
        choice1: "Tom Riddle",
        choice2: "Harry Potter",
        choice3: "Ginny Weasley",
        choice4: "Hermione Granger",
        answer: 3,
    }

]

const SCORE_POINTS = 100
const MAX_QUESTIONS = 5

startGame = () => {
    questionCounter = 0
    score = 0
    availableQuestions = [...questions]
    getNewQuestion()
}

getNewQuestion = () => {
    if(availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
        localStorage.setItem('mostRecentScore', score)

        return window.location.assign('/end.html')
    }

    questionCounter++
    progressText.innerText = `Question ${questionCounter} of ${MAX_QUESTIONS}`
    progressBarFull.style.width = `${(questionCounter/MAX_QUESTIONS) * 100}%`
    
    const questionsIndex = Math.floor(Math.random() * availableQuestions.length)
    currentQuestion = availableQuestions[questionsIndex]
    question.innerText = currentQuestion.question

    choices.forEach(choice => {
        const number = choice.dataset['number']
        choice.innerText = currentQuestion['choice' + number]
    })

    availableQuestions.splice(questionsIndex, 1)

    acceptingAnswers = true
}

choices.forEach(choice => {
    choice.addEventListener('click', e => {
        if(!acceptingAnswers) return

        acceptingAnswers = false
        const selectedChoice = e.target
        const selectedAnswer = selectedChoice.dataset['number']

        let classToApply = selectedAnswer == currentQuestion.answer ? 'correct' : 'incorrect'

        if(classToApply === 'correct') {
            incrementScore(SCORE_POINTS)
        }

        selectedChoice.parentElement.classList.add(classToApply)

        setTimeout(() => {
            selectedChoice.parentElement.classList.remove(classToApply)
            getNewQuestion()

        }, 1000)
    })
})

incrementScore = num => {
    score +=num
    scoreText.innerText = score
}

startGame() 