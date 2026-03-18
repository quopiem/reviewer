// Question Data
const quizData = {
    english: [
        // Nouns (10)
        { q: "Identify the proper noun: 'The Amazon River is the longest river in South America.'", options: ["River", "Amazon River", "longest", "South"], answer: "Amazon River" },
        { q: "Which word is a collective noun?", options: ["Soldier", "Army", "Uniform", "Gun"], answer: "Army" },
        { q: "What is the plural form of 'cactus'?", options: ["Cactuses", "Cacti", "Cactis", "Cactoes"], answer: "Cacti" },
        { q: "Choose the abstract noun: 'Her bravery saved the day.'", options: ["Her", "Bravery", "Saved", "Day"], answer: "Bravery" },
        { q: "Which noun is uncountable?", options: ["Apple", "Information", "Chair", "Bottle"], answer: "Information" },
        { q: "Identify the common noun in: 'Dr. Smith works at a hospital.'", options: ["Dr. Smith", "Works", "Hospital", "At"], answer: "Hospital" },
        { q: "What is the singular form of 'geese'?", options: ["Goose", "Gees", "Gander", "Gosling"], answer: "Goose" },
        { q: "Which word is a compound noun?", options: ["Toothbrush", "Brush", "Tooth", "Cleaning"], answer: "Toothbrush" },
        { q: "Identify the possessive noun: 'The dog's collar is red.'", options: ["Dog", "Dog's", "Collar", "Red"], answer: "Dog's" },
        { q: "Which is a concrete noun?", options: ["Love", "Table", "Idea", "Peace"], answer: "Table" },

        // Pronouns (10)
        { q: "Choose the correct pronoun: '___ went to the store.'", options: ["Me", "I", "Im", "My"], answer: "I" },
        { q: "Identify the reflexive pronoun: 'He hurt ___ while playing.'", options: ["Him", "Himself", "His", "He"], answer: "Himself" },
        { q: "Which is a demonstrative pronoun?", options: ["This", "Who", "My", "Everyone"], answer: "This" },
        { q: "Replace the underlined word: 'The book belongs to *Sarah*.'", options: ["She", "Her", "Hers", "Him"], answer: "Her" },
        { q: "Which is an indefinite pronoun?", options: ["Someone", "This", "Who", "I"], answer: "Someone" },
        { q: "Choose the relative pronoun: 'The man ___ called yesterday is here.'", options: ["Who", "Which", "Whose", "Whom"], answer: "Who" },
        { q: "Identify the possessive pronoun: 'Is this book ___?'", options: ["Your", "Yours", "You", "You're"], answer: "Yours" },
        { q: "Which sentence uses an interrogative pronoun?", options: ["Who is there?", "I am here.", "This is mine.", "Everyone left."], answer: "Who is there?" },
        { q: "Choose the correct pronoun: 'Between you and ___.'", options: ["I", "Me", "My", "Mine"], answer: "Me" },
        { q: "Identify the object pronoun: 'She gave ___ the letter.'", options: ["I", "He", "Him", "They"], answer: "Him" },

        // Verbs (Transitive/Intransitive) (10)
        { q: "Is the verb transitive or intransitive? 'She *wrote* a letter.'", options: ["Transitive", "Intransitive", "Both", "Neither"], answer: "Transitive" },
        { q: "Is the verb transitive or intransitive? 'The baby *sleeps*.'", options: ["Transitive", "Intransitive", "Both", "Neither"], answer: "Intransitive" },
        { q: "Identify the transitive verb: 'He kicked the ball.'", options: ["He", "Kicked", "The", "Ball"], answer: "Kicked" },
        { q: "Identify the intransitive verb: 'Birds fly.'", options: ["Birds", "Fly", "Are", "None"], answer: "Fly" },
        { q: "Choose the sentence with a transitive verb.", options: ["She sings efficiently.", "He eats an apple.", "They run fast.", "I sleep well."], answer: "He eats an apple." },
        { q: "Choose the sentence with an intransitive verb.", options: ["She loves pizza.", "He plays guitar.", "The sun shines.", "I bought a car."], answer: "The sun shines." },
        { q: "Does 'give' usually function as a transitive or intransitive verb?", options: ["Transitive", "Intransitive", "Neither", "Both"], answer: "Transitive" },
        { q: "Does 'arrive' usually function as a transitive or intransitive verb?", options: ["Transitive", "Intransitive", "Neither", "Both"], answer: "Intransitive" },
        { q: "In 'He reads books', 'reads' is: ", options: ["Transitive", "Intransitive", "Linking", "Helping"], answer: "Transitive" },
        { q: "In 'She smiled', 'smiled' is: ", options: ["Transitive", "Intransitive", "Linking", "Helping"], answer: "Intransitive" },

        // Synonyms (10)
        { q: "Synonym for 'Happy'", options: ["Sad", "Joyful", "Angry", "Tired"], answer: "Joyful" },
        { q: "Synonym for 'Big'", options: ["Small", "Tiny", "Enormous", "Weak"], answer: "Enormous" },
        { q: "Synonym for 'Fast'", options: ["Slow", "Rapid", "Lazy", "Quiet"], answer: "Rapid" },
        { q: "Synonym for 'Difficult'", options: ["Easy", "Hard", "Simple", "Soft"], answer: "Hard" },
        { q: "Synonym for 'Begin'", options: ["End", "Start", "Finish", "Stop"], answer: "Start" },
        { q: "Synonym for 'Scared'", options: ["Brave", "Afraid", "Calm", "Bold"], answer: "Afraid" },
        { q: "Synonym for 'Quiet'", options: ["Loud", "Silent", "Noisy", "Talkative"], answer: "Silent" },
        { q: "Synonym for 'Rich'", options: ["Poor", "Wealthy", "Weak", "Sad"], answer: "Wealthy" },
        { q: "Synonym for 'Smart'", options: ["Dumb", "Intelligent", "Slow", "Confused"], answer: "Intelligent" },
        { q: "Synonym for 'Beautiful'", options: ["Ugly", "Pretty", "Plain", "Messy"], answer: "Pretty" },

        // World Related (Analogies) (10)
        { q: "Open is to Close as High is to ___", options: ["Low", "Tall", "Far", "Deep"], answer: "Low" },
        { q: "In is to Out as Up is to ___", options: ["Down", "Left", "Right", "Above"], answer: "Down" },
        { q: "Hot is to Cold as Wet is to ___", options: ["Dry", "Water", "Soak", "Damp"], answer: "Dry" },
        { q: "Day is to Night as White is to ___", options: ["Black", "Grey", "Bright", "Dark"], answer: "Black" },
        { q: "Fast is to Slow as Hard is to ___", options: ["Solid", "Rock", "Soft", "Rough"], answer: "Soft" },
        { q: "Near is to Far as Here is to ___", options: ["There", "Where", "Close", "By"], answer: "There" },
        { q: "Love is to Hate as Friend is to ___", options: ["Lover", "Enemy", "Pal", "Buddy"], answer: "Enemy" },
        { q: "Start is to Finish as First is to ___", options: ["Second", "Last", "Beginning", "Middle"], answer: "Last" },
        { q: "Good is to Bad as Right is to ___", options: ["Correct", "Wrong", "Left", "True"], answer: "Wrong" },
        { q: "Give is to Take as Buy is to ___", options: ["Sell", "Keep", "Hold", "Pay"], answer: "Sell" }
    ],
    math: [
        // Fractions (10)
        { q: "What is 1/2 + 1/4?", options: ["3/4", "2/4", "1/6", "3/8"], answer: "3/4" },
        { q: "Simplify the fraction 4/8.", options: ["1/4", "1/2", "3/4", "2/3"], answer: "1/2" },
        { q: "Which is larger: 1/3 or 1/4?", options: ["1/3", "1/4", "Equal", "None"], answer: "1/3" },
        { q: "Convert 0.5 to a fraction.", options: ["1/5", "1/2", "2/5", "5/100"], answer: "1/2" },
        { q: "What is 3/4 - 1/4?", options: ["1/2", "1/4", "2/8", "1"], answer: "1/2" },
        { q: "Multiply: 1/2 x 1/2", options: ["1/4", "1", "2/2", "1/2"], answer: "1/4" },
        { q: "Divide: 1/2 ÷ 1/2", options: ["1", "1/4", "0", "2"], answer: "1" },
        { q: "What is the reciprocal of 2/3?", options: ["3/2", "1/3", "-2/3", "2/1"], answer: "3/2" },
        { q: "Add: 1/5 + 2/5", options: ["3/5", "3/10", "1/5", "2/25"], answer: "3/5" },
        { q: "Convert 5/4 to a mixed number.", options: ["1 1/4", "1 1/2", "1 3/4", "2"], answer: "1 1/4" },

        // Angles/Triangles (10)
        { q: "What is the sum of angles in a triangle?", options: ["180°", "360°", "90°", "270°"], answer: "180°" },
        { q: "A right angle measures ___ degrees.", options: ["45", "90", "180", "60"], answer: "90" },
        { q: "An acute angle is less than ___ degrees.", options: ["90", "180", "45", "360"], answer: "90" },
        { q: "Usually, an equilateral triangle has angles of what measure?", options: ["60°", "90°", "45°", "30°"], answer: "60°" },
        { q: "A triangle with two equal sides is called?", options: ["Scalene", "Isosceles", "Equilateral", "Right"], answer: "Isosceles" },
        { q: "A triangle with no equal sides is called?", options: ["Scalene", "Isosceles", "Equilateral", "Right"], answer: "Scalene" },
        { q: "Complementary angles add up to ___.", options: ["90°", "180°", "360°", "45°"], answer: "90°" },
        { q: "Supplementary angles add up to ___.", options: ["90°", "180°", "360°", "270°"], answer: "180°" },
        { q: "What is the hypotenuse?", options: ["Longest side", "Shortest side", "Middle side", "Any side"], answer: "Longest side" },
        { q: "Pythagorean theorem formula?", options: ["a+b=c", "a^2+b^2=c^2", "a*b=c", "a^2-b^2=c^2"], answer: "a^2+b^2=c^2" },

        // LCD / Simple Math (10)
        { q: "Find the LCD of 3 and 4.", options: ["7", "12", "6", "24"], answer: "12" },
        { q: "Find the LCD of 2 and 5.", options: ["7", "10", "20", "5"], answer: "10" },
        { q: "Find the LCD of 6, 8, 12.", options: ["24", "48", "12", "36"], answer: "24" },
        { q: "What is 5 + 3 x 2?", options: ["16", "11", "13", "10"], answer: "11" },
        { q: "What is (10 - 2) / 2?", options: ["4", "6", "5", "8"], answer: "4" },
        { q: "What is 100 / 10?", options: ["10", "100", "1", "0.1"], answer: "10" },
        { q: "What is 7 squared?", options: ["14", "49", "21", "77"], answer: "49" },
        { q: "Square root of 81?", options: ["8", "7", "9", "10"], answer: "9" },
        { q: "What is 15% of 200?", options: ["30", "20", "15", "40"], answer: "30" },
        { q: "Solve: 20 - 5 + 2", options: ["13", "17", "23", "15"], answer: "17" },

        // Algebra (10)
        { q: "Solve for x: x + 5 = 10", options: ["5", "10", "15", "0"], answer: "5" },
        { q: "Solve for x: 2x = 8", options: ["2", "4", "6", "8"], answer: "4" },
        { q: "Solve for x: 3x - 1 = 8", options: ["3", "2", "1", "4"], answer: "3" },
        { q: "Solve for x: x/2 = 6", options: ["3", "6", "12", "8"], answer: "12" },
        { q: "Solve for x: 5x + 5 = 25", options: ["4", "5", "3", "2"], answer: "4" },
        { q: "Simplify: 2(x + 3)", options: ["2x + 3", "2x + 6", "x + 6", "2x + 5"], answer: "2x + 6" },
        { q: "If x = 2, what is 3x + 1?", options: ["5", "7", "6", "4"], answer: "7" },
        { q: "What is the coefficient in 5x?", options: ["x", "5", "5x", "None"], answer: "5" },
        { q: "Solve for y: y - 10 = 5", options: ["5", "10", "15", "-5"], answer: "15" },
        { q: "Evaluate 2x + y if x=3 and y=2", options: ["7", "8", "6", "5"], answer: "8" },

        // Mixed/Review (10)
        { q: "What is the perimeter of a 4x4 square?", options: ["8", "12", "16", "20"], answer: "16" },
        { q: "Area of a rectangle with length 5 and width 3?", options: ["15", "16", "8", "10"], answer: "15" },
        { q: "What is the absolute value of -5?", options: ["-5", "5", "0", "1"], answer: "5" },
        { q: "Which number is prime?", options: ["4", "6", "7", "9"], answer: "7" },
        { q: "Which number is even?", options: ["3", "5", "8", "11"], answer: "8" },
        { q: "Express 1/4 as a percentage.", options: ["20%", "25%", "50%", "10%"], answer: "25%" },
        { q: "What is 10 cubed?", options: ["30", "100", "1000", "300"], answer: "1000" },
        { q: "Solve: 4 + 4 x 4", options: ["32", "20", "16", "64"], answer: "20" },
        { q: "Is 0 a positive number?", options: ["Yes", "No", "Sometimes", "Maybe"], answer: "No" },
        { q: "What is the value of Pi (approx)?", options: ["3.12", "3.14", "3.16", "3.18"], answer: "3.14" }
    ],
    science: [
        // Muscular & Skeletal (10)
        { q: "What is the largest bone in the human body?", options: ["Femur", "Humerus", "Tibia", "Skull"], answer: "Femur" },
        { q: "How many bones are in the adult human body?", options: ["206", "300", "150", "250"], answer: "206" },
        { q: "Which muscle pumps blood throughout the body?", options: ["Skeletal", "Smooth", "Cardiac", "Leg"], answer: "Cardiac" },
        { q: "What connects muscle to bone?", options: ["Ligament", "Tendon", "Cartilage", "Joint"], answer: "Tendon" },
        { q: "What connects bone to bone?", options: ["Ligament", "Tendon", "Muscle", "Skin"], answer: "Ligament" },
        { q: "Where is the smallest bone found?", options: ["Hand", "Foot", "Ear", "Nose"], answer: "Ear" },
        { q: "Which system protects internal organs?", options: ["Nervous", "Skeletal", "Digestive", "Respiratory"], answer: "Skeletal" },
        { q: "The skull protects which organ?", options: ["Heart", "Lungs", "Brain", "Liver"], answer: "Brain" },
        { q: "Muscles ___ to create movement.", options: ["Push", "Pull", "Expand", "Break"], answer: "Pull" },
        { q: "The ribcage protects the:", options: ["Brain", "Heart and Lungs", "Stomach", "Intestines"], answer: "Heart and Lungs" },

        // Mitosis & Meiosis (10)
        { q: "Mitosis results in how many daughter cells?", options: ["1", "2", "3", "4"], answer: "2" },
        { q: "Meiosis results in how many daughter cells?", options: ["2", "4", "6", "8"], answer: "4" },
        { q: "Which process produces gametes (sex cells)?", options: ["Mitosis", "Meiosis", "Respiration", "Digestion"], answer: "Meiosis" },
        { q: "Mitosis is used for:", options: ["Sexual reproduction", "Growth and repair", "Energy production", "Digestion"], answer: "Growth and repair" },
        { q: "In mitosis, are daughter cells identical?", options: ["Yes", "No", "Sometimes", "Only in plants"], answer: "Yes" },
        { q: "Human body cells have ___ chromosomes.", options: ["23", "46", "92", "21"], answer: "46" },
        { q: "Human sex cells (sperm/egg) have ___ chromosomes.", options: ["23", "46", "12", "2"], answer: "23" },
        { q: "What phase comes before mitosis?", options: ["Prophase", "Interphase", "Telophase", "Anaphase"], answer: "Interphase" },
        { q: "In which phase do chromosomes line up in the middle?", options: ["Prophase", "Metaphase", "Anaphase", "Telophase"], answer: "Metaphase" },
        { q: "Crossing over occurs in which process?", options: ["Mitosis", "Meiosis", "Both", "Neither"], answer: "Meiosis" },

        // Compound Chemicals (10)
        { q: "What is H2O?", options: ["Salt", "Water", "Sugar", "Acid"], answer: "Water" },
        { q: "What is CO2?", options: ["Oxygen", "Carbon Dioxide", "Carbon Monoxide", "Coal"], answer: "Carbon Dioxide" },
        { q: "What is NaCl commonly known as?", options: ["Table Salt", "Sugar", "Pepper", "Bleach"], answer: "Table Salt" },
        { q: "What is the chemical symbol for Oxygen?", options: ["O", "Ox", "Og", "On"], answer: "O" },
        { q: "Is water an element or a compound?", options: ["Element", "Compound", "Mixture", "Atom"], answer: "Compound" },
        { q: "A pure substance made of two or more elements chemically combined.", options: ["Mixture", "Solution", "Compound", "Alloy"], answer: "Compound" },
        { q: "What is CH4?", options: ["Methane", "Propane", "Butane", "Ethanol"], answer: "Methane" },
        { q: "What is the atomic number of Carbon?", options: ["12", "6", "1", "8"], answer: "6" },
        { q: "The periodic table lists all known ___.", options: ["Compounds", "Elements", "Mixtures", "Liquids"], answer: "Elements" },
        { q: "Which gas do plants release during photosynthesis?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], answer: "Oxygen" },

        // Earthquake (10)
        { q: "The scale used to measure earthquake magnitude.", options: ["Richter", "Fujita", "Celsius", "Kelvin"], answer: "Richter" },
        { q: "The point underground where an earthquake starts.", options: ["Epicenter", "Focus (Hypocenter)", "Fault", "Crust"], answer: "Focus (Hypocenter)" },
        { q: "The point on the surface directly above the focus.", options: ["Epicenter", "Focus", "Core", "Mantle"], answer: "Epicenter" },
        { q: "Vibrations that travel through Earth causing shaking.", options: ["Seismic Waves", "Sound Waves", "Light Waves", "Radio Waves"], answer: "Seismic Waves" },
        { q: "Which is a type of seismic wave?", options: ["P-wave", "Z-wave", "B-wave", "Q-wave"], answer: "P-wave" },
        { q: "A giant sea wave caused by an earthquake.", options: ["Tornado", "Tsunami", "Hurricane", "Typhoon"], answer: "Tsunami" },
        { q: "The instrument used to record earthquakes.", options: ["Seismograph", "Barometer", "Thermometer", "Telescope"], answer: "Seismograph" },
        { q: "The outer layer of the Earth.", options: ["Mantle", "Core", "Crust", "Magma"], answer: "Crust" },
        { q: "Earthquakes occur mostly along ___.", options: ["Rivers", "Fault lines", "Deserts", "Lakes"], answer: "Fault lines" },
        { q: "What is the 'Ring of Fire' associated with?", options: ["Volcanoes/Earthquakes", "Forest Fires", "Sun", "Deserts"], answer: "Volcanoes/Earthquakes" },

        // Joint Illness / Health (10)
        { q: "Inflammation of a joint.", options: ["Arthritis", "Asthma", "Diabetes", "Flu"], answer: "Arthritis" },
        { q: "A condtion where bones become brittle and fragile.", options: ["Osteoporosis", "Scoliosis", "Cancer", "Anemia"], answer: "Osteoporosis" },
        { q: "Sideways curvature of the spine.", options: ["Scoliosis", "Arthritis", "Kyphosis", "Lordosis"], answer: "Scoliosis" },
        { q: "Injury to a ligament caused by stretching/tearing.", options: ["Sprain", "Strain", "Break", "Cut"], answer: "Sprain" },
        { q: "Injury to a muscle or tendon.", options: ["Sprain", "Strain", "Bruise", "Fracture"], answer: "Strain" },
        { q: "Gout is a form of:", options: ["Arthritis", "Cancer", "Flu", "Infection"], answer: "Arthritis" },
        { q: "Which vitamin helps build strong bones?", options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin E"], answer: "Vitamin D" },
        { q: "Which mineral is essential for bone health?", options: ["Iron", "Calcium", "Zinc", "Sodium"], answer: "Calcium" },
        { q: "Dislocation is when:", options: ["Bone breaks", "Bone slips out of joint", "Muscle tears", "Skin cuts"], answer: "Bone slips out of joint" },
        { q: "Tendinitis is inflammation of a ___.", options: ["Bone", "Tendon", "Nerve", "Vein"], answer: "Tendon" }
    ]
};

// State Variables
let currentSubject = "";
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const subjectSelectScreen = document.getElementById('subject-selection');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const currentSubjectDisplay = document.getElementById('current-subject');
const progressDisplay = document.getElementById('question-progress');
const finalScoreDisplay = document.getElementById('final-score');
const totalQuestionsDisplay = document.getElementById('total-questions');
const feedbackMessage = document.getElementById('feedback-message');

/**
 * Starts the review for a specific subject
 * @param {string} subject - The subject key ('english', 'math', 'science')
 */
function startReview(subject) {
    currentSubject = subject;
    currentQuestions = [...quizData[subject]]; // Copy array to avoid modifying original
    
    // Randomize Identify questions if desired, or keep sequential
    // currentQuestions.sort(() => Math.random() - 0.5); 

    currentQuestionIndex = 0;
    score = 0;

    // Switch Screens
    subjectSelectScreen.classList.remove('active');
    subjectSelectScreen.classList.add('hidden');
    
    quizScreen.classList.remove('hidden');
    quizScreen.classList.add('active'); 
    
    // Update Header
    currentSubjectDisplay.textContent = subject.toUpperCase();
    
    loadQuestion();
}

/**
 * Loads the current question and options
 */
function loadQuestion() {
    const questionData = currentQuestions[currentQuestionIndex];
    
    // Update Text
    questionText.textContent = questionData.q;
    progressDisplay.textContent = `${currentQuestionIndex + 1} / ${currentQuestions.length}`;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create Option Buttons
    questionData.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = option;
        button.onclick = () => selectOption(button, option, questionData.answer);
        optionsContainer.appendChild(button);
    });

    nextBtn.disabled = true; // Disable "Next" until an answer is picked
}

/**
 * Handles user option selection
 * @param {HTMLElement} selectedBtn - The button clicked
 * @param {string} selectedOption - The text of the selected option
 * @param {string} correctOption - The correct answer text
 */
function selectOption(selectedBtn, selectedOption, correctOption) {
    // Prevent changing answer
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true); // Disable all buttons
    
    if (selectedOption === correctOption) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('incorrect');
        // Highlight the correct one
        buttons.forEach(btn => {
            if (btn.textContent === correctOption) {
                btn.classList.add('correct');
            }
        });
    }

    nextBtn.disabled = false; // Enable "Next" button
}

/**
 * Moves to the next question or shows results
 */
function nextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResults();
    }
}

/**
 * Displays the result screen
 */
function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    resultScreen.classList.add('active');

    finalScoreDisplay.textContent = score;
    totalQuestionsDisplay.textContent = currentQuestions.length;

    const percentage = (score / currentQuestions.length) * 100;
    
    let messages = [];
    let color = "";

    if (percentage === 100) {
        messages = [
            "Perfect! You're ready to ace the exam!",
            "Unstoppable! Gab is going to crush this test!",
            "Flawless victory! Amazing work!",
            "Genius level intellect detected!",
            "Wow! Not a single mistake!"
        ];
        color = "#28a745";
    } else if (percentage >= 70) {
        messages = [
            "Great job, Gab! Keep it up!",
            "You're doing amazing, just a few more to perfect!",
            "Solid score! You're on the right track.",
            "Awesome work! A little more review and you're set.",
            "Very good! Keep practicing to get that 100%."
        ];
        color = "#17a2b8";
    } else {
        messages = [
            "Don't give up, Gab! You can do this!",
            "Keep studying! Improvement comes with practice.",
            "Review a bit more and try again.",
            "Mistakes are proof that you are trying.",
            "Shake it off and try again! You got this!"
        ];
        color = "#ffc107";
    }

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    feedbackMessage.textContent = randomMessage;
    feedbackMessage.style.color = color;
}

/**
 * Resets the app to the home screen
 */
function returnHome() {
    resultScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    
    subjectSelectScreen.classList.remove('hidden');
    subjectSelectScreen.classList.add('active');
}
