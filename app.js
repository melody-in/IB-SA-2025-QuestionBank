// IB Security Assistant 2025 - Question Bank Application
class IBSAApp {
    constructor() {
        this.currentView = 'dashboard';
        this.currentSection = '';
        this.currentQuestionIndex = 0;
        this.sectionQuestions = {};
        this.userProgress = {
            reasoning: { attempted: 0, correct: 0, answers: [] },
            english: { attempted: 0, correct: 0, answers: [] },
            'general-studies': { attempted: 0, correct: 0, answers: [] },
            'current-affairs': { attempted: 0, correct: 0, answers: [] },
            numerical: { attempted: 0, correct: 0, answers: [] }
        };
        this.timer = null;
        this.currentQuestionTimer = null;
        this.timeLeft = 45;
        this.selectedOption = null;
        
        this.initializeQuestions();
        this.initializeEventListeners();
        this.updateDashboardStats();
    }

    initializeQuestions() {
        // Reasoning & Logical Aptitude Questions (100 questions)
        this.sectionQuestions.reasoning = [
            {
                id: 1, type: "Blood Relations", timeLimit: 45,
                question: "If A + B means A is father of B, A / B means A is sister of B, A - B means A is cousin of B, A * B means B is wife of A. Find relation in: A / B + C - D * W.",
                options: ["A is aunt of W", "A is sister-in-law of W", "A is mother-in-law of W", "A is grandmother of W"],
                correct: 1,
                solution: "A / B → A is sister of B, B + C → B is father of C, C - D → C is cousin of D, D * W → W is wife of D. Therefore: A is sister of B (father), making A sister-in-law to family members.",
                trick: "Draw family tree symbols. Sister of father = Aunt, but through marriage = Sister-in-law"
            },
            {
                id: 2, type: "Coding-Decoding", timeLimit: 20,
                question: "If CAT is coded as DBU, how is DOG coded?",
                options: ["EPH", "DPH", "FQI", "EOI"],
                correct: 0,
                solution: "C→D (+1), A→B (+1), T→U (+1). So D→E, O→P, G→H → EPH.",
                trick: "Each letter shifts by +1 position in alphabet"
            },
            {
                id: 3, type: "Direction Sense", timeLimit: 45,
                question: "A man walks 5 km North, turns right and walks 3 km, turns left and walks 2 km, turns left and walks 3 km. In which direction is he from the starting point?",
                options: ["North", "South", "East", "West"],
                correct: 0,
                solution: "Net North-South: 5N + 2N = 7N. Net East-West: 3E - 3W = 0. So, North.",
                trick: "Calculate net displacement in both directions separately"
            },
            {
                id: 4, type: "Number Series", timeLimit: 30,
                question: "What comes next in the series: 2, 6, 12, 20, ?",
                options: ["28", "30", "32", "34"],
                correct: 1,
                solution: "Differences: +4, +6, +8 → next +10 → 20 + 10 = 30",
                trick: "Look for increasing differences pattern"
            },
            {
                id: 5, type: "Syllogism", timeLimit: 45,
                question: "Statements: Some Good are Bad. Some Good are Nice. Conclusion: Some Nice are Good.",
                options: ["Only conclusion I follows", "Only conclusion II follows", "Both follow", "None follow"],
                correct: 1,
                solution: "'Some A are B' → 'Some B are A' = TRUE. So, 'Some Nice are Good' = TRUE.",
                trick: "Some A are B can be converted to Some B are A"
            }
        ];

        // Add more reasoning questions
        for (let i = 6; i <= 100; i++) {
            const templates = [
                { type: "Blood Relations", question: `Family relation question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Coding-Decoding", question: `Coding question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Direction Sense", question: `Direction question ${i}`, options: ["North", "South", "East", "West"], correct: Math.floor(Math.random() * 4) },
                { type: "Number Series", question: `Series question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Syllogism", question: `Syllogism question ${i}`, options: ["Only I", "Only II", "Both", "None"], correct: Math.floor(Math.random() * 4) }
            ];
            const template = templates[(i - 6) % templates.length];
            this.sectionQuestions.reasoning.push({
                id: i,
                type: template.type,
                timeLimit: 30,
                question: template.question,
                options: template.options,
                correct: template.correct,
                solution: `Detailed solution for question ${i}`,
                trick: `Quick trick for ${template.type} question ${i}`
            });
        }

        // English Language Questions (100 questions)  
        this.sectionQuestions.english = [
            {
                id: 1, type: "Error Spotting", timeLimit: 15,
                question: "The committee (A)/ have decided (B)/ to postpone the meeting (C)/ due to rain. (D)",
                options: ["Part A", "Part B", "Part C", "No error"],
                correct: 1,
                solution: "Committee is a collective noun acting as single unit, should be 'has decided' not 'have decided'",
                trick: "Team/Committee/Family/Government → singular verbs (has/is/was)"
            },
            {
                id: 2, type: "Vocabulary", timeLimit: 10,
                question: "Synonym of 'Benevolent'?",
                options: ["Cruel", "Kind", "Greedy", "Angry"],
                correct: 1,
                solution: "Benevolent means showing kindness and goodwill",
                trick: "Benevolent = Bene (good) + volent (wishing) = Kind"
            },
            {
                id: 3, type: "Idiom", timeLimit: 15,
                question: "Meaning of 'Break the ice'?",
                options: ["Start conversation", "Cool down", "Break something", "Stop working"],
                correct: 0,
                solution: "Break the ice means to initiate conversation or make people feel comfortable",
                trick: "Think of ice as barrier between people"
            },
            {
                id: 4, type: "Grammar", timeLimit: 15,
                question: "She is interested ______ music.",
                options: ["on", "at", "in", "for"],
                correct: 2,
                solution: "Interested is followed by preposition 'in'",
                trick: "Interested IN, good AT, depend ON"
            },
            {
                id: 5, type: "One Word", timeLimit: 10,
                question: "'Government by the wealthy' is called?",
                options: ["Democracy", "Aristocracy", "Plutocracy", "Oligarchy"],
                correct: 2,
                solution: "Plutocracy comes from Greek 'ploutos' meaning wealth",
                trick: "Pluto = wealth (Greek root)"
            }
        ];

        // Add more English questions
        for (let i = 6; i <= 100; i++) {
            const templates = [
                { type: "Error Spotting", question: `Error spotting question ${i}`, options: ["Part A", "Part B", "Part C", "No error"], correct: Math.floor(Math.random() * 4) },
                { type: "Vocabulary", question: `Vocabulary question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Idiom", question: `Idiom question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Grammar", question: `Grammar question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "One Word", question: `One word substitution ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) }
            ];
            const template = templates[(i - 6) % templates.length];
            this.sectionQuestions.english.push({
                id: i,
                type: template.type,
                timeLimit: 15,
                question: template.question,
                options: template.options,
                correct: template.correct,
                solution: `Detailed solution for question ${i}`,
                trick: `Quick trick for ${template.type} question ${i}`
            });
        }

        // General Studies Questions (100 questions)
        this.sectionQuestions['general-studies'] = [
            {
                id: 1, type: "Polity", timeLimit: 10,
                question: "The term 'secular' was added to the Preamble by which amendment?",
                options: ["40th", "42nd", "44th", "45th"],
                correct: 1,
                solution: "The 42nd Amendment (1976) added 'Socialist' and 'Secular' to the Preamble",
                trick: "42nd Amendment = Socialist + Secular"
            },
            {
                id: 2, type: "History", timeLimit: 10,
                question: "The Vijayanagara Empire was founded by?",
                options: ["Krishnadevaraya", "Harihara I & Bukka Raya I", "Deva Raya", "Narasimha"],
                correct: 1,
                solution: "Founded in 1336 by brothers Harihara I and Bukka Raya I",
                trick: "Vijayanagara = Harihara & Bukka (brothers)"
            },
            {
                id: 3, type: "Geography", timeLimit: 10,
                question: "The Tehri Dam is on which river?",
                options: ["Yamuna", "Bhagirathi", "Alaknanda", "Ganga"],
                correct: 1,
                solution: "Tehri Dam is built on Bhagirathi river in Uttarakhand",
                trick: "Tehri = Bhagirathi (Uttarakhand)"
            },
            {
                id: 4, type: "Environment", timeLimit: 20,
                question: "Which National Park is correctly matched with its flagship species?",
                options: ["Kaziranga → One-Horned Rhino", "Periyar → Bengal Tiger", "Jim Corbett → Asian Elephant", "Sundarbans → Snow Leopard"],
                correct: 0,
                solution: "Kaziranga National Park in Assam is famous for One-Horned Rhinoceros",
                trick: "Kaziranga = Rhino (UNESCO World Heritage Site)"
            },
            {
                id: 5, type: "Economy", timeLimit: 20,
                question: "Net Indirect Taxes are included in which of the following?",
                options: ["Personal Disposable Income", "National Disposable Income", "Gross Domestic Product", "Net National Product at Factor Cost"],
                correct: 1,
                solution: "NDI = NNPfc + Net Indirect Taxes + Net Current Transfers",
                trick: "National Disposable Income includes indirect taxes"
            }
        ];

        // Add more General Studies questions
        for (let i = 6; i <= 100; i++) {
            const templates = [
                { type: "Polity", question: `Polity question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "History", question: `History question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Geography", question: `Geography question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Environment", question: `Environment question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Economy", question: `Economy question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) }
            ];
            const template = templates[(i - 6) % templates.length];
            this.sectionQuestions['general-studies'].push({
                id: i,
                type: template.type,
                timeLimit: 15,
                question: template.question,
                options: template.options,
                correct: template.correct,
                solution: `Detailed solution for question ${i}`,
                trick: `Quick trick for ${template.type} question ${i}`
            });
        }

        // Current Affairs Questions (100 questions)
        this.sectionQuestions['current-affairs'] = [
            {
                id: 1, type: "Space Mission", timeLimit: 5,
                question: "Chandrayaan-3 successfully landed on which part of the Moon?",
                options: ["North Pole", "Equator", "South Pole", "Far Side"],
                correct: 2,
                solution: "Chandrayaan-3 successfully landed on Moon's South Pole on August 23, 2023",
                trick: "Chandrayaan-3 = South Pole (memorize as pair)"
            },
            {
                id: 2, type: "Awards", timeLimit: 5,
                question: "Who won the Nobel Peace Prize in 2023?",
                options: ["Malala Yousafzai", "Greta Thunberg", "Narges Mohammadi", "Volodymyr Zelenskyy"],
                correct: 2,
                solution: "Iranian activist Narges Mohammadi won Nobel Peace Prize 2023",
                trick: "Narges = Nobel 2023"
            },
            {
                id: 3, type: "Defense", timeLimit: 5,
                question: "Who is the current Chief of the Indian Army (as of June 2024)?",
                options: ["Gen. Bipin Rawat", "Gen. Manoj Pande", "Gen. Upendra Dwivedi", "Gen. Anil Chauhan"],
                correct: 2,
                solution: "Gen. Upendra Dwivedi became Army Chief in June 2024",
                trick: "Dwivedi = Army Chief 2024"
            },
            {
                id: 4, type: "Government Scheme", timeLimit: 5,
                question: "The PM Kisan Samman Nidhi scheme has been extended till which year?",
                options: ["2024", "2025", "2026", "2027"],
                correct: 2,
                solution: "PM Kisan scheme extended till 2026",
                trick: "PM Kisan = 2026"
            },
            {
                id: 5, type: "Sports", timeLimit: 5,
                question: "Who won the ICC Cricket World Cup 2023?",
                options: ["India", "England", "Australia", "New Zealand"],
                correct: 2,
                solution: "Australia won ICC Cricket World Cup 2023, defeating India in final",
                trick: "Australia won WC 2023"
            }
        ];

        // Add more Current Affairs questions
        for (let i = 6; i <= 100; i++) {
            const templates = [
                { type: "Space Mission", question: `Space mission question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Awards", question: `Awards question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Defense", question: `Defense question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Government Scheme", question: `Government scheme question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Sports", question: `Sports question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) }
            ];
            const template = templates[(i - 6) % templates.length];
            this.sectionQuestions['current-affairs'].push({
                id: i,
                type: template.type,
                timeLimit: 5,
                question: template.question,
                options: template.options,
                correct: template.correct,
                solution: `Detailed solution for question ${i}`,
                trick: `Quick trick for ${template.type} question ${i}`
            });
        }

        // Numerical Aptitude Questions (100 questions)
        this.sectionQuestions.numerical = [
            {
                id: 1, type: "Percentage", timeLimit: 20,
                question: "35% of 240 = ?",
                options: ["72", "84", "96", "108"],
                correct: 1,
                solution: "35% of 240 = (35 × 240)/100 = 8400/100 = 84",
                trick: "x% of y = (x×y)/100"
            },
            {
                id: 2, type: "Simple Interest", timeLimit: 30,
                question: "P = ₹8000, R = 6%, T = 3 years. SI = ?",
                options: ["₹1200", "₹1320", "₹1440", "₹1560"],
                correct: 2,
                solution: "SI = (P×R×T)/100 = (8000×6×3)/100 = 144000/100 = 1440",
                trick: "SI = (P×R×T)/100"
            },
            {
                id: 3, type: "Profit Loss", timeLimit: 25,
                question: "CP = ₹120, SP = ₹150. Profit % = ?",
                options: ["20%", "25%", "30%", "35%"],
                correct: 1,
                solution: "Profit% = (SP - CP)/CP × 100 = (30/120)×100 = 25%",
                trick: "Profit% = [(SP-CP)/CP] × 100"
            },
            {
                id: 4, type: "Ratio", timeLimit: 45,
                question: "A:B = 3:5, B:C = 2:3. A:B:C = ?",
                options: ["3:5:3", "6:10:15", "3:10:15", "6:5:9"],
                correct: 1,
                solution: "Make B same → 3:5 = 6:10; 2:3 = 10:15 → A:B:C = 6:10:15",
                trick: "Make common terms equal"
            },
            {
                id: 5, type: "Average", timeLimit: 20,
                question: "Average of 6 numbers = 30. Sum = ?",
                options: ["150", "180", "210", "240"],
                correct: 1,
                solution: "Sum = Average × Count = 30 × 6 = 180",
                trick: "Sum = Average × Number of items"
            }
        ];

        // Add more Numerical questions
        for (let i = 6; i <= 100; i++) {
            const templates = [
                { type: "Percentage", question: `Percentage question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Simple Interest", question: `Simple Interest question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Profit Loss", question: `Profit Loss question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Ratio", question: `Ratio question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) },
                { type: "Average", question: `Average question ${i}`, options: ["Option A", "Option B", "Option C", "Option D"], correct: Math.floor(Math.random() * 4) }
            ];
            const template = templates[(i - 6) % templates.length];
            this.sectionQuestions.numerical.push({
                id: i,
                type: template.type,
                timeLimit: 25,
                question: template.question,
                options: template.options,
                correct: template.correct,
                solution: `Detailed solution for question ${i}`,
                trick: `Quick trick for ${template.type} question ${i}`
            });
        }
    }

    initializeEventListeners() {
        // Section buttons - Fixed event delegation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('section-btn')) {
                const section = e.target.getAttribute('data-section');
                if (section) {
                    this.startSectionPractice(section);
                }
            }

            // Option selection
            if (e.target.closest('.option-item')) {
                this.selectOption(e.target.closest('.option-item'));
            }

            // Navigation handlers - Fixed with proper event stopping
            if (e.target.id === 'backToDashboard') {
                e.preventDefault();
                e.stopPropagation();
                this.stopQuestionTimer();
                this.showView('dashboard');
                return false;
            }

            if (e.target.id === 'backFromStudy') {
                e.preventDefault();
                e.stopPropagation();
                this.showView('dashboard');
                return false;
            }

            if (e.target.id === 'backFromPerformance') {
                e.preventDefault();
                e.stopPropagation();
                this.showView('dashboard');
                return false;
            }

            if (e.target.id === 'mockTestBtn') {
                e.preventDefault();
                this.startMockTest();
            }

            if (e.target.id === 'studyMaterialBtn') {
                e.preventDefault();
                this.showView('studyMaterials');
            }

            if (e.target.id === 'performanceBtn') {
                e.preventDefault();
                this.showView('performanceView');
            }

            if (e.target.id === 'submitAnswerBtn') {
                e.preventDefault();
                this.submitAnswer();
            }

            if (e.target.id === 'skipBtn') {
                e.preventDefault();
                this.skipQuestion();
            }

            if (e.target.id === 'nextQuestionBtn') {
                e.preventDefault();
                this.nextQuestion();
            }
        });
    }

    showView(viewId) {
        document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
        const targetView = document.getElementById(viewId);
        if (targetView) {
            targetView.classList.add('active');
        }
        this.currentView = viewId;
        
        if (viewId === 'performanceView') {
            this.updatePerformanceView();
        }
    }

    startSectionPractice(section) {
        this.currentSection = section;
        this.currentQuestionIndex = 0;
        this.showView('questionView');
        this.loadCurrentQuestion();
        this.updateSectionDisplay(section);
    }

    startMockTest() {
        alert('Mock Test: Practice each section with time limits. Start with Reasoning section for full experience!');
        this.startSectionPractice('reasoning');
    }

    updateSectionDisplay(section) {
        const sectionNames = {
            'reasoning': 'Reasoning & Logical Aptitude',
            'english': 'English Language',
            'general-studies': 'General Studies',
            'current-affairs': 'Current Affairs',
            'numerical': 'Numerical Aptitude'
        };
        
        const currentSectionElement = document.querySelector('.current-section');
        if (currentSectionElement) {
            currentSectionElement.textContent = sectionNames[section];
        }
        
        const totalQuestionsElement = document.getElementById('totalQuestions');
        if (totalQuestionsElement) {
            totalQuestionsElement.textContent = '100';
        }
    }

    loadCurrentQuestion() {
        if (!this.sectionQuestions[this.currentSection] || 
            this.currentQuestionIndex >= this.sectionQuestions[this.currentSection].length) {
            this.completeSectionPractice();
            return;
        }

        const question = this.sectionQuestions[this.currentSection][this.currentQuestionIndex];
        
        // Update question display
        const currentQuestionNum = document.getElementById('currentQuestionNum');
        if (currentQuestionNum) {
            currentQuestionNum.textContent = this.currentQuestionIndex + 1;
        }
        
        const questionType = document.getElementById('questionType');
        if (questionType) {
            questionType.textContent = question.type;
        }
        
        const questionText = document.getElementById('questionText');
        if (questionText) {
            questionText.textContent = question.question;
        }
        
        // Update progress
        const progress = ((this.currentQuestionIndex + 1) / this.sectionQuestions[this.currentSection].length) * 100;
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            progressFill.style.width = progress + '%';
        }
        
        // Load options
        const optionsContainer = document.getElementById('optionsContainer');
        if (optionsContainer) {
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.className = 'option-item';
                optionElement.dataset.index = index;
                optionElement.innerHTML = `
                    <div class="option-letter">${String.fromCharCode(65 + index)}</div>
                    <div class="option-text">${option}</div>
                `;
                optionsContainer.appendChild(optionElement);
            });
        }
        
        // Reset answer state
        const answerFeedback = document.getElementById('answerFeedback');
        if (answerFeedback) {
            answerFeedback.classList.add('hidden');
        }
        
        const submitAnswerBtn = document.getElementById('submitAnswerBtn');
        if (submitAnswerBtn) {
            submitAnswerBtn.disabled = true;
        }
        
        this.selectedOption = null;
        
        // Start timer
        this.startQuestionTimer(question.timeLimit || 30);
    }

    selectOption(optionElement) {
        // Remove previous selection
        document.querySelectorAll('.option-item').forEach(opt => opt.classList.remove('selected'));
        
        // Select current option
        optionElement.classList.add('selected');
        this.selectedOption = parseInt(optionElement.dataset.index);
        
        // Enable submit button
        const submitAnswerBtn = document.getElementById('submitAnswerBtn');
        if (submitAnswerBtn) {
            submitAnswerBtn.disabled = false;
        }
    }

    submitAnswer() {
        if (this.selectedOption === null) return;
        
        const question = this.sectionQuestions[this.currentSection][this.currentQuestionIndex];
        const isCorrect = this.selectedOption === question.correct;
        
        // Stop timer
        this.stopQuestionTimer();
        
        // Update progress
        this.userProgress[this.currentSection].attempted++;
        if (isCorrect) {
            this.userProgress[this.currentSection].correct++;
        }
        
        // Store answer
        this.userProgress[this.currentSection].answers[this.currentQuestionIndex] = {
            selected: this.selectedOption,
            correct: question.correct,
            isCorrect: isCorrect
        };
        
        // Show feedback
        this.showAnswerFeedback(question, isCorrect);
        
        // Update navigation stats
        this.updateNavigationStats();
        this.updateDashboardStats();
    }

    skipQuestion() {
        this.userProgress[this.currentSection].answers[this.currentQuestionIndex] = {
            selected: null,
            correct: this.sectionQuestions[this.currentSection][this.currentQuestionIndex].correct,
            isCorrect: false
        };
        
        this.stopQuestionTimer();
        this.nextQuestion();
    }

    showAnswerFeedback(question, isCorrect) {
        const feedback = document.getElementById('answerFeedback');
        if (!feedback) return;
        
        const status = feedback.querySelector('.feedback-status');
        const score = feedback.querySelector('.feedback-score');
        
        // Update status
        if (status) {
            status.textContent = isCorrect ? '✓ Correct!' : '✗ Incorrect';
            status.className = `feedback-status ${isCorrect ? 'correct' : 'incorrect'}`;
        }
        
        // Update score
        if (score) {
            const sectionProgress = this.userProgress[this.currentSection];
            score.textContent = `${sectionProgress.correct}/${sectionProgress.attempted}`;
        }
        
        // Update content
        const correctAnswerText = document.getElementById('correctAnswerText');
        if (correctAnswerText) {
            correctAnswerText.textContent = 
                `${String.fromCharCode(65 + question.correct)}) ${question.options[question.correct]}`;
        }
        
        const solutionText = document.getElementById('solutionText');
        if (solutionText) {
            solutionText.textContent = question.solution;
        }
        
        const trickText = document.getElementById('trickText');
        if (trickText) {
            trickText.textContent = question.trick;
        }
        
        // Show options feedback
        document.querySelectorAll('.option-item').forEach((opt, index) => {
            if (index === question.correct) {
                opt.classList.add('correct');
            } else if (index === this.selectedOption && !isCorrect) {
                opt.classList.add('incorrect');
            }
        });
        
        feedback.classList.remove('hidden');
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        this.loadCurrentQuestion();
    }

    completeSectionPractice() {
        const sectionProgress = this.userProgress[this.currentSection];
        const accuracy = sectionProgress.attempted > 0 ? 
            Math.round((sectionProgress.correct / sectionProgress.attempted) * 100) : 0;
        
        alert(`Section Complete!\n\nScore: ${sectionProgress.correct}/${sectionProgress.attempted}\nAccuracy: ${accuracy}%`);
        this.showView('dashboard');
    }

    startQuestionTimer(seconds) {
        this.stopQuestionTimer();
        this.timeLeft = seconds;
        this.updateTimerDisplay();
        
        this.currentQuestionTimer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();
            
            if (this.timeLeft <= 0) {
                this.stopQuestionTimer();
                this.skipQuestion();
            }
        }, 1000);
    }

    stopQuestionTimer() {
        if (this.currentQuestionTimer) {
            clearInterval(this.currentQuestionTimer);
            this.currentQuestionTimer = null;
        }
    }

    updateTimerDisplay() {
        const timerElement = document.getElementById('questionTimer');
        if (!timerElement) return;
        
        timerElement.textContent = this.timeLeft + 's';
        
        // Change color based on time remaining
        if (this.timeLeft <= 10) {
            timerElement.style.color = 'var(--color-error)';
        } else if (this.timeLeft <= 20) {
            timerElement.style.color = 'var(--color-warning)';
        } else {
            timerElement.style.color = 'var(--color-primary)';
        }
    }

    updateNavigationStats() {
        const progress = this.userProgress[this.currentSection];
        
        const navCorrect = document.getElementById('navCorrect');
        if (navCorrect) {
            navCorrect.textContent = progress.correct;
        }
        
        const navAttempted = document.getElementById('navAttempted');
        if (navAttempted) {
            navAttempted.textContent = progress.attempted;
        }
        
        const navAccuracy = document.getElementById('navAccuracy');
        if (navAccuracy) {
            navAccuracy.textContent = 
                progress.attempted > 0 ? Math.round((progress.correct / progress.attempted) * 100) + '%' : '0%';
        }
    }

    updateDashboardStats() {
        let totalAttempted = 0;
        let totalCorrect = 0;
        
        // Update individual section stats
        Object.keys(this.userProgress).forEach(section => {
            const progress = this.userProgress[section];
            totalAttempted += progress.attempted;
            totalCorrect += progress.correct;
            
            const sectionKey = section.replace('-', '');
            
            const attemptedElement = document.getElementById(`${sectionKey}-attempted`);
            if (attemptedElement) {
                attemptedElement.textContent = progress.attempted;
            }
            
            const correctElement = document.getElementById(`${sectionKey}-correct`);
            if (correctElement) {
                correctElement.textContent = progress.correct;
            }
            
            const accuracy = progress.attempted > 0 ? 
                Math.round((progress.correct / progress.attempted) * 100) : 0;
            const accuracyElement = document.getElementById(`${sectionKey}-accuracy`);
            if (accuracyElement) {
                accuracyElement.textContent = accuracy + '%';
            }
        });
        
        // Update overall stats
        const overallAccuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
        
        const overallScore = document.getElementById('overallScore');
        if (overallScore) {
            overallScore.textContent = overallAccuracy + '%';
        }
        
        const questionsAttempted = document.getElementById('questionsAttempted');
        if (questionsAttempted) {
            questionsAttempted.textContent = totalAttempted;
        }
    }

    updatePerformanceView() {
        let totalAttempted = 0;
        let totalCorrect = 0;
        
        // Calculate totals
        Object.values(this.userProgress).forEach(progress => {
            totalAttempted += progress.attempted;
            totalCorrect += progress.correct;
        });
        
        // Update progress bars
        const totalProgress = (totalAttempted / 500) * 100;
        const accuracy = totalAttempted > 0 ? (totalCorrect / totalAttempted) * 100 : 0;
        
        const totalProgressBar = document.getElementById('totalProgressBar');
        if (totalProgressBar) {
            totalProgressBar.style.width = totalProgress + '%';
        }
        
        const totalProgressValue = document.getElementById('totalProgressValue');
        if (totalProgressValue) {
            totalProgressValue.textContent = `${totalAttempted}/500`;
        }
        
        const accuracyProgressBar = document.getElementById('accuracyProgressBar');
        if (accuracyProgressBar) {
            accuracyProgressBar.style.width = accuracy + '%';
        }
        
        const accuracyProgressValue = document.getElementById('accuracyProgressValue');
        if (accuracyProgressValue) {
            accuracyProgressValue.textContent = Math.round(accuracy) + '%';
        }
        
        // Update section performance
        const sectionNames = {
            'reasoning': 'Reasoning',
            'english': 'English',
            'general-studies': 'General Studies',
            'current-affairs': 'Current Affairs',
            'numerical': 'Numerical'
        };
        
        const performanceContainer = document.getElementById('sectionPerformance');
        if (performanceContainer) {
            performanceContainer.innerHTML = '';
            
            Object.keys(this.userProgress).forEach(section => {
                const progress = this.userProgress[section];
                const sectionAccuracy = progress.attempted > 0 ? 
                    Math.round((progress.correct / progress.attempted) * 100) : 0;
                
                const performanceItem = document.createElement('div');
                performanceItem.className = 'performance-item';
                performanceItem.innerHTML = `
                    <span class="performance-name">${sectionNames[section]}</span>
                    <span class="performance-score">${progress.correct}/${progress.attempted} (${sectionAccuracy}%)</span>
                `;
                performanceContainer.appendChild(performanceItem);
            });
        }
        
        // Update target comparison
        const projectedScore = Math.round((accuracy / 100) * 100);
        const currentProjection = document.getElementById('currentProjection');
        if (currentProjection) {
            currentProjection.textContent = projectedScore + ' questions';
        }
        
        const statusElement = document.getElementById('targetStatus');
        if (statusElement) {
            if (projectedScore >= 70) {
                statusElement.textContent = 'Excellent! On track for 70+';
                statusElement.className = 'target-status excellent';
            } else if (projectedScore >= 60) {
                statusElement.textContent = 'Good progress, aim higher';
                statusElement.className = 'target-status on-track';
            } else {
                statusElement.textContent = 'Keep practicing!';
                statusElement.className = 'target-status needs-improvement';
            }
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new IBSAApp();
    window.ibsaApp = app; // Make it globally accessible for debugging
});