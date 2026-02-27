// Enhanced DOM Elements
const speedValue = document.getElementById('speed-value');
const speedChange = document.getElementById('speed-change');
const accuracyValue = document.getElementById('accuracy-value');
const accuracyChange = document.getElementById('accuracy-change');
const scoreValue = document.getElementById('score-value');
const scoreChange = document.getElementById('score-change');
const currentKey = document.getElementById('current-key');
const progressFill = document.getElementById('progress-fill');
const progressPercent = document.getElementById('progress-percent');
const wordDisplay = document.getElementById('word-display');
const typingInput = document.getElementById('typing-input');
const keyboard = document.getElementById('keyboard');
const heatmapCanvas = document.getElementById('heatmap-canvas');
const heatmapCtx = heatmapCanvas.getContext('2d');
const startPrompt = document.getElementById('start-prompt');
const focusIndicator = document.getElementById('focus-indicator');
const themeToggle = document.getElementById('theme-toggle');
const themeOptions = document.getElementById('theme-options');
const keyboardSection = document.getElementById('keyboard-section');
const aiSuggestionsBtn = document.getElementById('ai-suggestions-btn');
const difficultySelector = document.getElementById('difficulty-selector');

// Proper keyboard layout with rows
const keyboardLayout = [
    // Row 1
    ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "Backspace"],
    // Row 2
    ["Tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
    // Row 3
    ["Caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "Enter"],
    // Row 4
    ["Shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "Shift"],
    // Row 5
    ["Space"]
];

// Enhanced word banks for different difficulties
const wordBanks = {
    easy: ["the", "and", "you", "are", "for", "any", "can", "had", "her", "was", "one", "our", "out", "day", "get", "has", "him", "his", "how", "man"],
    medium: ["about", "would", "there", "could", "other", "after", "first", "never", "these", "think", "where", "being", "every", "great", "might", "shall", "still", "those", "under", "while"],
    hard: ["through", "between", "another", "because", "without", "nothing", "something", "important", "different", "following", "development", "government", "management", "information", "environment"],
    coding: ["function", "variable", "array", "object", "string", "boolean", "integer", "algorithm", "database", "framework", "javascript", "python", "typescript", "component", "interface"],
    ai: [] // Will be populated by AI
};

// AI Word Suggestion System
const AISuggestionSystem = {
    // Context-based word generation
    generateContextWords: function(difficulty, currentWords = []) {
        // Analyze current words to create context
        const context = this.analyzeContext(currentWords);
        
        // Base patterns for different contexts
        const patterns = {
            tech: ["algorithm", "database", "network", "software", "hardware", "digital", "cloud", "mobile", "web", "data"],
            business: ["strategy", "market", "product", "service", "customer", "growth", "revenue", "profit", "team", "project"],
            creative: ["design", "creative", "innovation", "solution", "vision", "art", "story", "brand", "experience", "journey"],
            general: ["system", "process", "method", "approach", "development", "improvement", "quality", "efficiency", "performance", "result"]
        };
        
        let words = [];
        
        if (difficulty === 'ai') {
            // Smart adaptive difficulty based on user performance
            const avgLength = context.averageLength;
            const score = state.lastScore;
            
            // Adjust word length and complexity based on performance
            let targetLength = 5;
            if (score > 50) targetLength = 7;
            if (score > 80) targetLength = 9;
            if (score > 100) targetLength = 12;
            
            // Generate words based on context and performance
            const category = context.category || 'general';
            const baseWords = patterns[category] || patterns.general;
            
            // Create variations
            words = baseWords.map(word => {
                // Add prefixes/suffixes based on difficulty
                const prefixes = ['re', 'pre', 'un', 'dis', 'inter', 'auto'];
                const suffixes = ['ing', 'tion', 'ment', 'able', 'ness', 'ity'];
                
                let modifiedWord = word;
                
                if (Math.random() > 0.7 && word.length > 3) {
                    // Add prefix
                    if (Math.random() > 0.5) {
                        modifiedWord = prefixes[Math.floor(Math.random() * prefixes.length)] + word;
                    }
                    // Add suffix
                    else {
                        modifiedWord = word + suffixes[Math.floor(Math.random() * suffixes.length)];
                    }
                }
                
                // Ensure word is appropriate length
                if (modifiedWord.length < targetLength - 2) {
                    // Make longer
                    const extraChars = 'aeiourtns';
                    const extra = extraChars[Math.floor(Math.random() * extraChars.length)] + 
                                 extraChars[Math.floor(Math.random() * extraChars.length)];
                    modifiedWord = modifiedWord + extra;
                }
                
                return modifiedWord;
            });
            
            // Filter by length
            words = words.filter(word => {
                const len = word.length;
                return len >= targetLength - 1 && len <= targetLength + 2;
            });
            
            // Shuffle and take needed amount
            words = this.shuffleArray(words).slice(0, 12);
        }
        else {
            // Use existing word banks for other difficulties
            words = [...wordBanks[difficulty]];
        }
        
        return words.length > 0 ? words : wordBanks[difficulty];
    },
    
    analyzeContext: function(words) {
        if (words.length === 0) {
            return { averageLength: 5, category: 'general' };
        }
        
        // Calculate average word length
        const totalLength = words.reduce((sum, word) => sum + word.length, 0);
        const averageLength = totalLength / words.length;
        
        // Determine category based on common tech/business words
        const techWords = ['code', 'function', 'variable', 'algorithm', 'database'];
        const businessWords = ['management', 'strategy', 'market', 'product'];
        const creativeWords = ['design', 'creative', 'innovation', 'solution'];
        
        let categoryCount = {
            tech: 0,
            business: 0,
            creative: 0,
            general: 0
        };
        
        words.forEach(word => {
            if (techWords.some(tech => word.toLowerCase().includes(tech))) categoryCount.tech++;
            else if (businessWords.some(biz => word.toLowerCase().includes(biz))) categoryCount.business++;
            else if (creativeWords.some(cre => word.toLowerCase().includes(cre))) categoryCount.creative++;
            else categoryCount.general++;
        });
        
        let category = 'general';
        let maxCount = 0;
        for (const [cat, count] of Object.entries(categoryCount)) {
            if (count > maxCount) {
                maxCount = count;
                category = cat;
            }
        }
        
        return {
            averageLength: averageLength,
            category: category
        };
    },
    
    shuffleArray: function(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },
    
    // Generate words that follow common English patterns
    generatePatternWords: function(count = 12) {
        const patterns = [
            // Common prefixes
            'pre', 're', 'un', 'dis', 'mis', 'over', 'under', 'inter',
            // Common suffixes
            'ing', 'tion', 'ment', 'ness', 'able', 'ible', 'ful', 'less',
            // Common roots
            'struct', 'spect', 'ject', 'port', 'form', 'scribe', 'press'
        ];
        
        const words = [];
        
        for (let i = 0; i < count; i++) {
            // Create word by combining patterns
            let word = '';
            const patternCount = Math.floor(Math.random() * 2) + 1;
            
            for (let j = 0; j < patternCount; j++) {
                const pattern = patterns[Math.floor(Math.random() * patterns.length)];
                word += pattern;
            }
            
            // Sometimes add a common ending
            const endings = ['e', 'y', 's', 'ed', 'er'];
            if (Math.random() > 0.5) {
                word += endings[Math.floor(Math.random() * endings.length)];
            }
            
            // Ensure word is pronounceable by removing double vowels/consonants
            word = word.replace(/([aeiou])\1+/g, '$1');
            word = word.replace(/([bcdfghjklmnpqrstvwxyz])\1+/g, '$1');
            
            if (word.length >= 3 && word.length <= 10) {
                words.push(word.toLowerCase());
            }
        }
        
        return words;
    },
    
    // Generate words based on current performance metrics
    generateAdaptiveWords: function() {
        const speed = state.lastSpeed;
        const accuracy = state.lastAccuracy;
        const combo = state.combo;
        
        let difficultyLevel = 1; // 1-5 scale
        
        // Adjust difficulty based on performance
        if (speed > 40) difficultyLevel += 1;
        if (speed > 60) difficultyLevel += 1;
        if (speed > 80) difficultyLevel += 1;
        
        if (accuracy > 95) difficultyLevel += 1;
        if (combo > 10) difficultyLevel += 1;
        
        // Ensure difficulty is reasonable
        difficultyLevel = Math.min(Math.max(difficultyLevel, 1), 5);
        
        // Generate words based on difficulty level
        const wordLength = 3 + difficultyLevel;
        const patterns = this.generatePatternWords(20);
        
        // Filter words by target length (with some variation)
        let filtered = patterns.filter(word => {
            return word.length >= wordLength - 1 && word.length <= wordLength + 2;
        });
        
        // If not enough words, use all patterns
        if (filtered.length < 8) {
            filtered = patterns;
        }
        
        // Ensure we have enough words
        while (filtered.length < 12) {
            filtered.push(...this.generatePatternWords(12 - filtered.length));
        }
        
        return filtered.slice(0, 12);
    }
};

// Enhanced application state
const state = {
    currentWords: [],
    currentWordIndex: 0,
    currentLetterIndex: 0,
    startTime: null,
    lastTime: null,
    keyPressCount: {},
    errorCount: {},
    totalChars: 0,
    correctChars: 0,
    lastSpeed: 0,
    lastAccuracy: 100,
    lastScore: 0,
    dailyGoal: 0,
    heatmapData: [],
    difficulty: 'medium',
    isActive: false,
    combo: 0,
    maxCombo: 0,
    hasFocus: false,
    currentTheme: 'default',
    keyboardVisible: true
};

// Theme management
function setupThemeSelector() {
    themeToggle.addEventListener('click', () => {
        themeOptions.classList.toggle('show');
    });
    
    // Close theme selector when clicking outside
    document.addEventListener('click', (e) => {
        if (!themeToggle.contains(e.target) && !themeOptions.contains(e.target)) {
            themeOptions.classList.remove('show');
        }
    });
    
    // Theme selection
    document.querySelectorAll('.theme-option').forEach(option => {
        option.addEventListener('click', () => {
            const theme = option.getAttribute('data-theme');
            setTheme(theme);
            
            // Update active state
            document.querySelectorAll('.theme-option').forEach(opt => {
                opt.classList.remove('active');
            });
            option.classList.add('active');
            
            // Close the theme selector
            themeOptions.classList.remove('show');
        });
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('typingTheme');
    if (savedTheme) {
        setTheme(savedTheme);
        
        // Update active state
        document.querySelectorAll('.theme-option').forEach(opt => {
            opt.classList.remove('active');
            if (opt.getAttribute('data-theme') === savedTheme) {
                opt.classList.add('active');
            }
        });
    }
}

function setTheme(theme) {
    document.body.className = `theme-${theme}`;
    state.currentTheme = theme;
    localStorage.setItem('typingTheme', theme);
}

function toggleKeyboard() {
    state.keyboardVisible = !state.keyboardVisible;
    keyboardSection.style.display = state.keyboardVisible ? 'block' : 'none';
}

// AI Feedback System
function showAIFeedback(message, type = 'info') {
    const feedback = document.createElement('div');
    feedback.className = `ai-feedback ${type}`;
    feedback.innerHTML = `<span>🤖 ${message}</span>`;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 3000);
}

// Particle effect system
function createParticle(x, y, type = 'success') {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = '6px';
    particle.style.height = '6px';
    
    if (type === 'success') {
        particle.style.background = 'var(--success)';
    } else if (type === 'error') {
        particle.style.background = 'var(--error)';
    } else if (type === 'ai') {
        particle.style.background = 'var(--primary)';
    }
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 3000);
}

// Initialize the enhanced application
function init() {
    setupThemeSelector();
    setupKeyboard();
    
    // Initialize AI word bank
    wordBanks.ai = AISuggestionSystem.generatePatternWords(50);
    
    // Generate initial words based on current difficulty
    generateNewWords(state.difficulty);
    updateDisplay();
    resizeCanvas();
    
    // Enhanced event listeners
    window.addEventListener('resize', resizeCanvas);
    typingInput.addEventListener('input', handleInput);
    typingInput.addEventListener('keydown', handleKeyDown);
    typingInput.addEventListener('focus', handleFocus);
    typingInput.addEventListener('blur', handleBlur);
    
    // AI Suggestions button
    aiSuggestionsBtn.addEventListener('click', () => {
        state.difficulty = difficultySelector.value;
        generateNewWords(state.difficulty);
        
        // Show feedback
        aiSuggestionsBtn.innerHTML = '✨ AI Refreshed';
        setTimeout(() => {
            aiSuggestionsBtn.innerHTML = '🤖 AI Suggestions';
        }, 1500);
        
        // Create AI particles
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const rect = aiSuggestionsBtn.getBoundingClientRect();
                createParticle(
                    rect.left + rect.width / 2 + (Math.random() - 0.5) * 50,
                    rect.top + rect.height / 2,
                    'ai'
                );
            }, i * 100);
        }
        
        showAIFeedback('Generating smart word suggestions...', 'success');
    });
    
    // Difficulty selector
    difficultySelector.addEventListener('change', (e) => {
        state.difficulty = e.target.value;
        generateNewWords(state.difficulty);
        
        if (e.target.value === 'ai') {
            showAIFeedback('AI Smart Mode Activated! Words will adapt to your performance.', 'success');
        }
    });
    
    startPrompt.addEventListener('click', () => {
        typingInput.focus();
        showFocusIndicator();
    });
    
    // Auto-save progress
    setInterval(saveProgress, 10000);
    loadProgress();
}

function handleFocus() {
    state.hasFocus = true;
    startPrompt.style.display = 'none';
    showFocusIndicator();
}

function handleBlur() {
    state.hasFocus = false;
    startPrompt.style.display = 'block';
}

function showFocusIndicator() {
    focusIndicator.classList.add('visible');
    setTimeout(() => {
        focusIndicator.classList.remove('visible');
    }, 2000);
}

// Enhanced keyboard setup with proper layout
function setupKeyboard() {
    keyboard.innerHTML = '';
    
    keyboardLayout.forEach((row, rowIndex) => {
        const rowElement = document.createElement('div');
        rowElement.className = 'keyboard-row';
        
        row.forEach((key, keyIndex) => {
            const keyElement = document.createElement('div');
            keyElement.className = `key ${key}`;
            if (key === 'Backspace' || key === 'Tab' || key === 'Caps' || 
                key === 'Enter' || key === 'Shift' || key === 'Space') {
                keyElement.classList.add('utility');
            }
            
            keyElement.textContent = key;
            keyElement.style.animationDelay = `${(rowIndex * 5 + keyIndex) * 0.01}s`;
            rowElement.appendChild(keyElement);
            
            // Initialize enhanced counters
            state.keyPressCount[key] = 0;
            state.errorCount[key] = 0;
            
            // Add hover effects
            keyElement.addEventListener('mouseenter', () => {
                if (!keyElement.classList.contains('active')) {
                    keyElement.style.transform = 'translateY(-2px)';
                }
            });
            
            keyElement.addEventListener('mouseleave', () => {
                if (!keyElement.classList.contains('active')) {
                    keyElement.style.transform = '';
                }
            });
        });
        
        keyboard.appendChild(rowElement);
    });
}

// Enhanced word generation with smart difficulty
function generateNewWords(difficultyOverride = null) {
    const difficulty = difficultyOverride || state.difficulty;
    
    if (difficulty === 'ai') {
        // Use AI to generate adaptive words
        state.currentWords = AISuggestionSystem.generateAdaptiveWords();
        
        // If AI doesn't generate enough words, fall back
        if (state.currentWords.length < 8) {
            state.currentWords = AISuggestionSystem.generatePatternWords(12);
        }
    } else {
        // Use existing word banks for other difficulties
        const currentBank = wordBanks[difficulty];
        state.currentWords = [];
        
        // Ensure we have enough words
        for (let i = 0; i < 12; i++) {
            const randomWord = currentBank[Math.floor(Math.random() * currentBank.length)];
            state.currentWords.push(randomWord);
        }
    }
    
    // Reset indices
    state.currentWordIndex = 0;
    state.currentLetterIndex = 0;
    state.isActive = false;
    
    // Clear input field with animation
    typingInput.value = '';
    
    renderWords();
}

// Enhanced word rendering with animations
function renderWords() {
    wordDisplay.innerHTML = '';
    
    state.currentWords.forEach((word, wordIndex) => {
        const wordElement = document.createElement('div');
        wordElement.className = 'word';
        wordElement.style.animationDelay = `${wordIndex * 0.05}s`;
        
        if (wordIndex === state.currentWordIndex) {
            wordElement.classList.add('current');
        }
        
        word.split('').forEach((letter, letterIndex) => {
            const letterElement = document.createElement('span');
            letterElement.className = 'letter';
            letterElement.textContent = letter;
            
            if (wordIndex === state.currentWordIndex && letterIndex === state.currentLetterIndex) {
                letterElement.classList.add('current');
            }
            
            wordElement.appendChild(letterElement);
        });
        
        wordDisplay.appendChild(wordElement);
    });
    
    // Update current key display with glow effect
    const currentWord = state.currentWords[state.currentWordIndex];
    if (currentWord && currentWord[state.currentLetterIndex]) {
        const nextChar = currentWord[state.currentLetterIndex].toUpperCase();
        currentKey.textContent = nextChar;
        currentKey.style.animation = 'none';
        setTimeout(() => {
            currentKey.style.animation = 'keyGlow 2s ease-in-out infinite';
        }, 10);
    }
}

// Enhanced input handling with combo system
function handleInput(e) {
    if (!state.hasFocus) return;
    
    if (!state.isActive) {
        state.startTime = Date.now();
        state.isActive = true;
    }
    
    const inputChar = e.data || '';
    
    // Check completion
    if (state.currentWordIndex >= state.currentWords.length) {
        generateNewWords(state.difficulty);
        state.dailyGoal += 15;
        updateProgress();
        showCompletionEffect();
        
        // AI feedback on completion
        if (state.difficulty === 'ai') {
            showAIFeedback('Great round! Generating new challenging words...', 'success');
        }
        return;
    }
    
    const currentWord = state.currentWords[state.currentWordIndex];
    const currentLetter = currentWord[state.currentLetterIndex];
    
    state.totalChars++;
    
    if (inputChar === currentLetter) {
        // Correct input
        state.correctChars++;
        state.combo++;
        state.maxCombo = Math.max(state.maxCombo, state.combo);
        
        markCurrentLetter('correct');
        state.currentLetterIndex++;
        
        // Record successful keypress
        const key = currentLetter.toUpperCase();
        state.keyPressCount[key] = (state.keyPressCount[key] || 0) + 1;
        addHeatmapPoint(key);
        
        // Create success particle
        const rect = typingInput.getBoundingClientRect();
        createParticle(
            rect.left + rect.width / 2 + (Math.random() - 0.5) * 100,
            rect.top - 20,
            'success'
        );
        
        // Check word completion
        if (state.currentLetterIndex >= currentWord.length) {
            state.currentWordIndex++;
            state.currentLetterIndex = 0;
            
            // Word completion effect
            const currentWordEl = document.querySelector('.word.current');
            if (currentWordEl) {
                currentWordEl.style.transform = 'scale(1.1)';
                currentWordEl.style.color = 'var(--success)';
                setTimeout(() => {
                    currentWordEl.style.transform = '';
                    currentWordEl.style.color = '';
                }, 300);
            }
            
            // Check full completion
            if (state.currentWordIndex >= state.currentWords.length) {
                generateNewWords(state.difficulty);
                state.dailyGoal += 15;
                updateProgress();
                showCompletionEffect();
                
                // AI feedback on completion
                if (state.difficulty === 'ai') {
                    showAIFeedback('Great round! Generating new challenging words...', 'success');
                }
                return;
            }
        }
        
        renderWords();
    } else {
        // Incorrect input
        state.combo = 0;
        markCurrentLetter('error', inputChar);
        
        // Record error
        const currentKeyChar = currentWord[state.currentLetterIndex].toUpperCase();
        state.errorCount[currentKeyChar] = (state.errorCount[currentKeyChar] || 0) + 1;
        
        // Create error particle
        const rect = typingInput.getBoundingClientRect();
        createParticle(
            rect.left + rect.width / 2 + (Math.random() - 0.5) * 100,
            rect.top - 20,
            'error'
        );
    }
    
    updateMetrics();
    renderHeatmap();
    
    // Clear input after processing
    typingInput.value = '';
}

// Enhanced key handling with visual feedback
function handleKeyDown(e) {
    if (!state.hasFocus) return;
    
    const key = e.key.length === 1 ? e.key.toUpperCase() : e.key;
    
    // Find and highlight key
    const keyElement = [...keyboard.querySelectorAll('.key')].find(el => 
        el.textContent === key || 
        (key === ' ' && el.textContent === 'Space') ||
        (key === 'Backspace' && el.classList.contains('Backspace'))
    );
    
    if (keyElement) {
        keyElement.classList.add('active');
        setTimeout(() => keyElement.classList.remove('active'), 150);
    }
}

// Enhanced letter marking with better animations
function markCurrentLetter(status, typedChar = '') {
    const words = wordDisplay.querySelectorAll('.word');
    if (words[state.currentWordIndex]) {
        const letters = words[state.currentWordIndex].querySelectorAll('.letter');
        if (letters[state.currentLetterIndex]) {
            const letter = letters[state.currentLetterIndex];
            letter.classList.add(status);
            
            if (status === 'error') {
                letter.setAttribute('data-typed', typedChar);
            }
            
            // Enhanced animation duration
            const duration = status === 'correct' ? 500 : 600;
            setTimeout(() => {
                letter.classList.remove(status);
                if (status === 'error') {
                    letter.removeAttribute('data-typed');
                }
            }, duration);
        }
    }
}

// Enhanced metrics calculation with AI feedback
function updateMetrics() {
    if (!state.isActive || !state.startTime) return;
    
    const now = Date.now();
    const timeElapsed = (now - state.startTime) / 60000; // minutes
    
    // Calculate words per minute
    const wordsTyped = state.currentWordIndex + (state.currentLetterIndex / (state.currentWords[state.currentWordIndex]?.length || 1));
    const speed = Math.round(wordsTyped / timeElapsed) || 0;
    
    // Calculate accuracy
    const accuracy = Math.round((state.correctChars / state.totalChars) * 100) || 100;
    
    // Enhanced score calculation with combo bonus
    const baseScore = Math.round(speed * (accuracy / 100));
    const comboBonus = Math.floor(state.combo / 5) * 2;
    const score = baseScore + comboBonus;
    
    // Smooth number animations
    animateValue(speedValue, state.lastSpeed, speed, 500);
    animateValue(accuracyValue, state.lastAccuracy, accuracy, 500, '%');
    animateValue(scoreValue, state.lastScore, score, 500);
    
    // Update change indicators with enhanced messages
    updateChangeIndicator(speedChange, speed, state.lastSpeed, 'speed');
    updateChangeIndicator(accuracyChange, accuracy, state.lastAccuracy, 'accuracy');
    updateChangeIndicator(scoreChange, score, state.lastScore, 'score');
    
    // AI feedback on milestones
    if (state.difficulty === 'ai') {
        // Speed milestones
        if (speed >= 30 && state.lastSpeed < 30) {
            showAIFeedback('Great progress! Increasing word difficulty.', 'success');
        }
        if (speed >= 50 && state.lastSpeed < 50) {
            showAIFeedback('Excellent speed! You\'re typing like a pro!', 'success');
        }
        if (speed >= 80 && state.lastSpeed < 80) {
            showAIFeedback('Incredible! You\'ve reached expert level!', 'success');
        }
        
        // Accuracy milestones
        if (accuracy >= 95 && state.lastAccuracy < 95) {
            showAIFeedback('Amazing accuracy! Keep it up!', 'success');
        }
        
        // Combo milestones
        if (state.combo >= 15 && state.combo % 5 === 0) {
            showAIFeedback(`${state.combo} combo streak! You're on fire!`, 'success');
        }
    }
    
    // Store values
    state.lastSpeed = speed;
    state.lastAccuracy = accuracy;
    state.lastScore = score;
}

// Smooth number animation function
function animateValue(element, start, end, duration, suffix = '') {
    const startTime = Date.now();
    const difference = end - start;
    
    function updateValue() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(start + (difference * easeOutQuart));
        
        element.textContent = current + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(updateValue);
        }
    }
    
    updateValue();
}

// Enhanced change indicator with motivational messages
function updateChangeIndicator(element, current, previous, type) {
    let message, className;
    
    if (!previous && previous !== 0) {
        message = getInitialMessage(type);
        className = 'change-neutral';
    } else if (current > previous) {
        message = getPositiveMessage(type, current);
        className = 'change-positive';
    } else if (current < previous) {
        message = getNegativeMessage(type);
        className = 'change-negative';
    } else {
        message = getSteadyMessage(type);
        className = 'change-neutral';
    }
    
    element.innerHTML = `<span class="${className}">${message}</span>`;
}

function getInitialMessage(type) {
    const messages = {
        speed: "🚀 Ready to fly!",
        accuracy: "🎯 Perfect aim!",
        score: "⭐ Let's shine!"
    };
    return messages[type];
}

function getPositiveMessage(type, value) {
    const messages = {
        speed: value > 60 ? "🔥 On fire!" : "📈 Rising up!",
        accuracy: value > 95 ? "💎 Flawless!" : "✨ Getting better!",
        score: value > 80 ? "🏆 Champion!" : "⬆️ Climbing high!"
    };
    return messages[type];
}

function getNegativeMessage(type) {
    const messages = {
        speed: "⚡ Power up!",
        accuracy: "🎯 Focus time!",
        score: "💪 Keep pushing!"
    };
    return messages[type];
}

function getSteadyMessage(type) {
    const messages = {
        speed: "🎯 Steady pace!",
        accuracy: "🔄 Consistent!",
        score: "📊 Stable!"
    };
    return messages[type];
}

// Enhanced progress update with celebrations
function updateProgress() {
    const percent = Math.min(state.dailyGoal, 100);
    progressFill.style.width = `${percent}%`;
    progressPercent.textContent = `${percent}%`;
    
    // Celebration milestones
    if (percent === 25 || percent === 50 || percent === 75 || percent === 100) {
        celebrateProgress(percent);
        
        // AI feedback on progress milestones
        if (state.difficulty === 'ai') {
            showAIFeedback(`Reached ${percent}% of daily goal! Great work!`, 'success');
        }
    }
}

function celebrateProgress(percent) {
    // Create celebration particles
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createParticle(
                Math.random() * window.innerWidth,
                Math.random() * 100,
                'success'
            );
        }, i * 100);
    }
}

function showCompletionEffect() {
    // Screen flash effect
    const flash = document.createElement('div');
    flash.style.position = 'fixed';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100%';
    flash.style.height = '100%';
    flash.style.background = 'var(--glow)';
    flash.style.pointerEvents = 'none';
    flash.style.zIndex = '9999';
    flash.style.animation = 'flash 0.5s ease-out';
    
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 500);
}

// Enhanced heatmap system
function addHeatmapPoint(key) {
    const keyElement = [...keyboard.querySelectorAll('.key')].find(el => 
        el.textContent === key || (key === ' ' && el.textContent === 'Space')
    );
    
    if (keyElement) {
        const rect = keyElement.getBoundingClientRect();
        const keyboardRect = keyboard.getBoundingClientRect();
        const x = rect.left + rect.width / 2 - keyboardRect.left;
        const y = rect.top + rect.height / 2 - keyboardRect.top;
        
        state.heatmapData.push({
            x: x,
            y: y,
            value: 1,
            timestamp: Date.now()
        });
        
        // Limit heatmap data points
        if (state.heatmapData.length > 200) {
            state.heatmapData = state.heatmapData.slice(-200);
        }
    }
}

// Enhanced heatmap rendering with fade effect
function renderHeatmap() {
    heatmapCtx.clearRect(0, 0, heatmapCanvas.width, heatmapCanvas.height);
    
    if (state.heatmapData.length === 0) return;
    
    const now = Date.now();
    const fadeTime = 30000; // 30 seconds
    
    state.heatmapData.forEach(point => {
        const age = now - point.timestamp;
        const alpha = Math.max(0, 1 - (age / fadeTime));
        
        if (alpha > 0) {
            const gradient = heatmapCtx.createRadialGradient(
                point.x, point.y, 0,
                point.x, point.y, 25
            );
            gradient.addColorStop(0, `var(--primary), ${alpha * 0.8})`);
            gradient.addColorStop(0.5, `var(--primary), ${alpha * 0.4})`);
            gradient.addColorStop(1, `var(--primary), 0)`);
            
            heatmapCtx.fillStyle = gradient;
            heatmapCtx.beginPath();
            heatmapCtx.arc(point.x, point.y, 25, 0, Math.PI * 2);
            heatmapCtx.fill();
        }
    });
}

// Canvas management
function resizeCanvas() {
    const rect = keyboard.getBoundingClientRect();
    heatmapCanvas.width = rect.width;
    heatmapCanvas.height = rect.height;
    renderHeatmap();
}

// Utility functions
function resetStats() {
    Object.assign(state, {
        currentWordIndex: 0,
        currentLetterIndex: 0,
        startTime: null,
        keyPressCount: {},
        errorCount: {},
        totalChars: 0,
        correctChars: 0,
        lastSpeed: 0,
        lastAccuracy: 100,
        lastScore: 0,
        dailyGoal: 0,
        heatmapData: [],
        isActive: false,
        combo: 0,
        maxCombo: 0
    });
    
    generateNewWords(state.difficulty);
    updateDisplay();
    
    showAIFeedback('Stats reset! Ready for a fresh start!', 'success');
}

// Progress persistence
function saveProgress() {
    const progressData = {
        dailyGoal: state.dailyGoal,
        maxCombo: state.maxCombo,
        totalSessions: (parseInt(localStorage.getItem('totalSessions')) || 0) + 1,
        difficulty: state.difficulty,
        theme: state.currentTheme
    };
    localStorage.setItem('typingProgress', JSON.stringify(progressData));
    localStorage.setItem('typingTheme', state.currentTheme);
}

function loadProgress() {
    try {
        const saved = localStorage.getItem('typingProgress');
        if (saved) {
            const data = JSON.parse(saved);
            state.dailyGoal = data.dailyGoal || 0;
            state.maxCombo = data.maxCombo || 0;
            state.difficulty = data.difficulty || 'medium';
            
            // Set difficulty selector
            difficultySelector.value = state.difficulty;
            
            updateProgress();
        }
    } catch (e) {
        console.log('No saved progress found');
    }
}

function updateDisplay() {
    updateMetrics();
    updateProgress();
    renderHeatmap();
}

// Add CSS keyframes for new animations
const additionalStyles = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes flash {
        0% { opacity: 0; }
        50% { opacity: 1; }
        100% { opacity: 0; }
    }
    
    @keyframes slideDown {
        from { top: -100px; opacity: 0; }
        to { top: 20px; opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Initialize the enhanced application
init();

// Auto-update heatmap fade effect
setInterval(renderHeatmap, 1000);
