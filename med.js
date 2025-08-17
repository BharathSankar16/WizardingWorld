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
        question: "What is the name of the three-headed dog that guards the trapdoor?",
        choice1: "Sleepy",
        choice2: "Scabbers",
        choice3: "Fluffy",
        choice4: "Fang",
        answer: 3,
    },
    {
        question: "What kind of creature is Aragog",
        choice1: "Spider",
        choice2: "Troll",
        choice3: "Basilisk",
        choice4: "Centaur",
        answer: 1,
    },
    {
        question: "What potion does Professor Slughorn ask Harry to make in his first Potions class?",
        choice1: "Polyjuice potion",
        choice2: "Love potion",
        choice3: "Elixir of Life",
        choice4: "Felix Felicis",
        answer: 4,
    },
    {
        question: "Who first declared Harry dead in the Battle of Hogwarts?",
        choice1: "Tom Riddle",
        choice2: "Narcisssa Malfoy",
        choice3: "Draco Malfoy",
        choice4: "Rubeus Hagrid",
        answer: 2,
    },
    {
        question: "What house was Gilderoy Lockhart in?",
        choice1: "Gryffindor",
        choice2: "Hufflepuff",
        choice3: "Ravenclaw",
        choice4: "Slytherin",
        answer: 3,
    },
    {
        question: "Who is the house elf of the black family",
        choice1: "Creature",
        choice2: "Dobby",
        choice3: "Griphook",
        choice4: "Winky",
        answer: 1,
    },
    {
        question: "What creature can people only see once they have witnessed death",
        choice1: "Basilisk",
        choice2: "Phoenix",
        choice3: "Thestral",
        choice4: "Ghosts",
        answer: 3,
    },
    {
        question: "Who tortured Neville's Parents",
        choice1: "Voldemort",
        choice2: "Sirius Black",
        choice3: "Bellatrix Lestrange",
        choice4: "Igor Karkaroff",
        answer: 3,
    },
    {
        question: "What was the password to enter the Gryffindor Common Room?",
        choice1: "Caput Draconis",
        choice2: "Wingardium Leviosa",
        choice3: "Felix Felices",
        choice4: "Lacarnum Inflamare",
        answer: 1,
    },
    {
        question: "What brand of Broomstick did Lucius give the slytherin team",
        choice1: "Firebolt",
        choice2: "Swiftser",
        choice3: "Nimbus",
        choice4: "Air-Piercer",
        answer: 3,
    },
    {
        question: "What was the first spell Harry used against Malfoy during the dueling club?",
        choice1: "Experlliarmus",
        choice2: "Rictasempra",
        choice3: "Tarantallegra",
        choice4: "Finite Incantatem",
        answer: 2,
    },
    {
        question: "Who used an aging potion to get into the Triwizard Tournament?",
        choice1: "Fred Weasley",
        choice2: "Harry Potter",
        choice3: "Cedric Diggory",
        choice4: "Ron Weasley",
        answer: 1,
    },
    {
        question: "What was Neville's Boggart",
        choice1: "A Dementor",
        choice2: "Proffesor Snape",
        choice3: "Voldemort",
        choice4: "The thought of his parents",
        answer: 2,
    },
    {
        question: "Who acted as a witness for Harry's Trial at the Ministry?",
        choice1: "Susan Bones",
        choice2: "Dumbledor",
        choice3: "Mrs Figg",
        choice4: "Mr Dursley",
        answer: 3,
    },
    {
        question: "What class does Professor Trelawney teach?",
        choice1: "Divination",
        choice2: "Potions",
        choice3: "Transfiguration",
        choice4: "Defense against the dark arts.",
        answer: 1,
    },
    {
        question: "What were Dumbledore's last words?",
        choice1: "You promised.",
        choice2: "Harry, don't.",
        choice3: "Severus, please...",
        choice4: "It's the only way.",
        answer: 3,
    },
    {
        question: "Where was the hufflepuff cup horcrux hidden?",
        choice1: "Gringotts",
        choice2: "Hogwarts Dungeons",
        choice3: "Azkaban",
        choice4: "Hufflepuff commonroom",
        answer: 1,
    },
    {
        question: "Besides Dumbledore, who else drank the potion in the Horcrux Cave?",
        choice1: "Tom Riddle",
        choice2: "Regulus Black",
        choice3: "Harry Potter",
        choice4: "Only Dumbledore drank it",
        answer: 2,
    },
    {
        question: "Who destroyed the locket horcrux?",
        choice1: "Harry Potter",
        choice2: "Ron Weasley",
        choice3: "Hermione Granger",
        choice4: "Neville Longbottom",
        answer: 2,
    },
    {
        question: "The blood of this animal can keep one alive forever",
        choice1: "Basilisk",
        choice2: "Grindelow",
        choice3: "Unicorn",
        choice4: "Owl",
        answer: 3,
    },
    {
        question: "What does dumbledore's pensive do?",
        choice1: "Call someone to his office",
        choice2: "Lets one revisit old memories",
        choice3: "Shows one what is happening throughout the castle",
        choice4: "Moves objects around at will",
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