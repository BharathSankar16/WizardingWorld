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
        question: "Which quidditch ball earns you the least points?",
        choice1: "Quidditch ball",
        choice2: "Quaffle",
        choice3: "Golden Snitch",
        choice4: "Bludger",
        answer: 4,
    },
    {
        question: "In movie 1, what flavor of bertie botts did dumbledore eat?",
        choice1: "Lemon",
        choice2: "Ear-wax",
        choice3: "Bogey",
        choice4: "Fish",
        answer: 2,
    },
    {
        question: "What country does Charlie Weasley study in?",
        choice1: "Wales",
        choice2: "Lithuania",
        choice3: "Romania",
        choice4: "Bulgaria",
        answer: 3,
    },
    {
        question: "What was the last name of the headmaster during Tom Riddle's time at hogwarts",
        choice1: "Dippet",
        choice2: "Stippen",
        choice3: "Flammel",
        choice4: "Grimmel",
        answer: 1,
    },
    {
        question: "What must you do first when meeting a hippogriff?",
        choice1: "Bow",
        choice2: "Offer food",
        choice3: "Brush its feathers",
        choice4: "Make eye contact",
        answer: 1,
    },
    {
        question: "Who was the secret keeper for the potters?",
        choice1: "Albus Dumbledore",
        choice2: "Rubeus Hagrid",
        choice3: "James Potter",
        choice4: "Sirius Black",
        answer: 4,
    },
    {
        question: "Where do Neville's Parents reside?",
        choice1: "Hogsmeade",
        choice2: "Godrics Hollow",
        choice3: "St Mungos",
        choice4: "They hide their residence",
        answer: 3,
    },
    {
        question: "What job does Rita Skeeter have?",
        choice1: "Quidditch analyzer",
        choice2: "Reporter",
        choice3: "Ministry of Magic Employee",
        choice4: "Hogsmeade pub staff",
        answer: 2,
    },
    {
        question: "Whom of the following work for the ministry?",
        choice1: "Albus Dumbeldore",
        choice2: "Hermione's father",
        choice3: "Xenophilius lovegood",
        choice4: "Percy Weasley",
        answer: 4,
    },
    {
        question: "Which character attempts to smuggle a love potion to harry?",
        choice1: "Ginny Weasley",
        choice2: "Romilda Vane",
        choice3: "Moaning Myrtle",
        choice4: "Luna Lovegood",
        answer: 2,
    },
    {
        question: "What is the final spell Mcgongall uses?",
        choice1: "Protego Maxima",
        choice2: "Reducto",
        choice3: "Avada Kedavra",
        choice4: "Piertotum Locomotor",
        answer: 4,
    },
    {
        question: "What object did dumbledore leave for Hermione in his will?",
        choice1: "A book",
        choice2: "Deluminator",
        choice3: "His wand",
        choice4: "The time turner",
        answer: 1,
    },
    {
        question: "Where is the lost diadem of Ravenclaw?",
        choice1: "Room of Requirement",
        choice2: "The astronomy tower",
        choice3: "Ravenclaw commonroom",
        choice4: "The forbidden forest",
        answer: 1,
    },
    {
        question: "What spell does Hermione use on her parents?",
        choice1: "Revelio",
        choice2: "Obliviate",
        choice3: "Oculus Reparo",
        choice4: "Petrficius Totalus",
        answer: 2,
    },
    {
        question: "Which people hunt down dark wizards?",
        choice1: "Death Eaters",
        choice2: "The Ministry of Magic",
        choice3: "Aurors",
        choice4: "The Triwizard Champions",
        answer: 3,
    },
    {
        question: "Who pretends to be bellatrix to enter gringotts?",
        choice1: "Narcissa Malfoy",
        choice2: "Hermione Granger",
        choice3: "Andromeda Tonks",
        choice4: "Ginny Weasley",
        answer: 2,
    },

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