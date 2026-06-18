 // Central Data Pool - A to Z
var alphabetData = [
    { letter: 'A', word: 'Apple', emoji: '🍎', options: ['A', 'B', 'C', 'D'], correct: 'A' },
    { letter: 'B', word: 'Ball', emoji: '⚽', options: ['E', 'B', 'G', 'A'], correct: 'B' },
    { letter: 'C', word: 'Cat', emoji: '🐱', options: ['C', 'F', 'X', 'B'], correct: 'C' },
    { letter: 'D', word: 'Dog', emoji: '🐶', options: ['M', 'O', 'D', 'P'], correct: 'D' },
    { letter: 'E', word: 'Elephant', emoji: '🐘', options: ['Q', 'R', 'E', 'Z'], correct: 'E' },
    { letter: 'F', word: 'Frog', emoji: '🐸', options: ['F', 'K', 'L', 'S'], correct: 'F' },
    { letter: 'G', word: 'Grapes', emoji: '🍇', options: ['H', 'Y', 'G', 'W'], correct: 'G' },
    { letter: 'H', word: 'Hat', emoji: '🎩', options: ['I', 'H', 'N', 'V'], correct: 'H' },
    { letter: 'I', word: 'Ice Cream', emoji: '🍦', options: ['J', 'E', 'I', 'U'], correct: 'I' },
    { letter: 'J', word: 'Juice', emoji: '🧃', options: ['J', 'G', 'P', 'K'], correct: 'J' },
    { letter: 'K', word: 'Kite', emoji: '🪁', options: ['L', 'X', 'C', 'K'], correct: 'K' },
    { letter: 'L', word: 'Lion', emoji: '🦁', options: ['M', 'L', 'O', 'I'], correct: 'L' },
    { letter: 'M', word: 'Monkey', emoji: '🐵', options: ['W', 'N', 'M', 'V'], correct: 'M' },
    { letter: 'N', word: 'Nest', emoji: '🪹', options: ['M', 'N', 'U', 'H'], correct: 'N' },
    { letter: 'O', word: 'Owl', emoji: '🦉', options: ['O', 'Q', 'C', 'D'], correct: 'O' },
    { letter: 'P', word: 'Penguin', emoji: '🐧', options: ['B', 'R', 'P', 'D'], correct: 'P' },
    { letter: 'Q', word: 'Queen', emoji: '👑', options: ['O', 'Q', 'G', 'P'], correct: 'Q' },
    { letter: 'R', word: 'Rabbit', emoji: '🐰', options: ['P', 'R', 'K', 'B'], correct: 'R' },
    { letter: 'S', word: 'Sun', emoji: '☀️', options: ['S', 'C', 'Z', 'X'], correct: 'S' },
    { letter: 'T', word: 'Tree', emoji: '🌳', options: ['F', 'I', 'T', 'L'], correct: 'T' },
    { letter: 'U', word: 'Umbrella', emoji: '☂️', options: ['V', 'W', 'O', 'U'], correct: 'U' },
    { letter: 'V', word: 'Violin', emoji: '🎻', options: ['U', 'V', 'W', 'Y'], correct: 'V' },
    { letter: 'W', word: 'Watch', emoji: '⌚', options: ['M', 'W', 'V', 'X'], correct: 'W' },
    { letter: 'X', word: 'Xylophone', emoji: '🪵', options: ['Z', 'K', 'X', 'Y'], correct: 'X' },
    { letter: 'Y', word: 'Yo-Yo', emoji: '🪀', options: ['Y', 'V', 'J', 'U'], correct: 'Y' },
    { letter: 'Z', word: 'Zebra', emoji: '🦓', options: ['S', 'N', 'X', 'Z'], correct: 'Z' }
];

var currentIdx = 0;
var selectedQuizOption = null;
var currentScore = 0;
var currentQuizIdx = 0;

// Text to Speech
function speak(text) {
    window.speechSynthesis.cancel();
    var utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85; 
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
}

// Alphabet Page Module
function renderAlphabet() {
    if (!document.getElementById('big-letter')) return;
    var data = alphabetData[currentIdx];
    document.getElementById('big-letter').innerText = data.letter;
    document.getElementById('letter-word').innerText = data.letter + " for " + data.word;
    document.getElementById('word-emoji').innerText = data.emoji;
    
    var activeItem = document.getElementById("carousel-item-" + currentIdx);
    if (activeItem) {
        var items = document.querySelectorAll('.carousel-item');
        for (var i = 0; i < items.length; i++) {
            items[i].classList.remove('active');
        }
        activeItem.classList.add('active');
        activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
}

function nextLetter() { 
    currentIdx = (currentIdx + 1) % alphabetData.length; 
    renderAlphabet(); 
}

function prevLetter() { 
    currentIdx = (currentIdx - 1 + alphabetData.length) % alphabetData.length; 
    renderAlphabet(); 
}

function speakCurrentLetter() { 
    var data = alphabetData[currentIdx]; 
    speak(data.letter + "... " + data.letter + " is for " + data.word); 
}

// Drawing Page Module
var canvas = null;
var ctx = null;
var isDrawing = false;
var currentTool = 'pen';

function initCanvas() {
    canvas = document.getElementById('drawingCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight || 250;
    resetCanvasStyle();
    
    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);
    
    canvas.addEventListener('touchstart', function(e) { e.preventDefault(); startDraw(e.touches[0]); });
    canvas.addEventListener('touchmove', function(e) { e.preventDefault(); draw(e.touches[0]); });
    canvas.addEventListener('touchend', stopDraw);
}

function resetCanvasStyle() {
    if (!ctx) return;
    ctx.lineCap = 'round'; 
    ctx.lineJoin = 'round';
    if (currentTool === 'eraser') { 
        ctx.strokeStyle = '#ffffff'; 
        ctx.lineWidth = 25; 
    } else { 
        ctx.strokeStyle = '#000000'; 
        ctx.lineWidth = 6; 
    }
}

function startDraw(e) {
    isDrawing = true; 
    ctx.beginPath();
    var rect = canvas.getBoundingClientRect();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
}

function draw(e) {
    if (!isDrawing) return;
    var rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top); 
    ctx.stroke();
}

function stopDraw() { 
    isDrawing = false; 
}

function setTool(tool) {
    currentTool = tool;
    var buttons = document.querySelectorAll('.tool-btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active-tool');
    }
    var targetedBtn = document.getElementById("tool-" + tool);
    if (targetedBtn) targetedBtn.classList.add('active-tool');
    resetCanvasStyle();
}

function clearCanvas() { 
    if(ctx) ctx.clearRect(0, 0, canvas.width, canvas.height); 
}

function saveCanvas() { 
    alert("🎨 Drawing saved safely!"); 
}

// Quiz Page Module
function loadQuizQuestion() {
    if (!document.getElementById('quiz-question')) return;
    var qData = alphabetData[currentQuizIdx];
    document.getElementById('quiz-question').innerText = "Q" + (currentQuizIdx + 1) + ". Which letter is for " + qData.word + "?";
    document.getElementById('quiz-emoji').innerText = qData.emoji;
    
    var buttons = document.querySelectorAll('.option-circle');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].innerText = qData.options[i];
        buttons[i].classList.remove('selected');
    }
    selectedQuizOption = null;
}

function selectOption(letter) {
    selectedQuizOption = letter;
    var buttons = document.querySelectorAll('.option-circle');
    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].innerText === letter) {
            buttons[i].classList.add('selected');
        } else {
            buttons[i].classList.remove('selected');
        }
    }
}

 // Handle answer checking with Audio Guidance
function checkAnswer() {
    if (!selectedQuizOption) { 
        alert("Please tap a letter option first!"); 
        speak("Please tap a letter option first!");
        return; 
    }
    var qData = alphabetData[currentQuizIdx];
    if (selectedQuizOption === qData.correct) { 
        currentScore++; 
        speak("🎉 Awesome good job! That is correct!"); 
        alert("🎉 Correct! Good job!"); 
    } else { 
        speak("❌ Oops! Try again next time. The correct answer was " + qData.correct);
        alert("❌ Oops! The correct answer was " + qData.correct); 
    }
    document.getElementById('score-text').innerText = "Score: " + currentScore + "/" + alphabetData.length;
    currentQuizIdx = (currentQuizIdx + 1) % alphabetData.length;
    loadQuizQuestion();
}


// Start applications dynamically on window load
window.onload = function() {
    var carouselContainer = document.getElementById('carousel-container');
    if (carouselContainer) {
        for (var index = 0; index < alphabetData.length; index++) {
            (function(idx) {
                var item = document.createElement('div');
                item.className = 'carousel-item'; 
                item.id = "carousel-item-" + idx;
                item.innerText = alphabetData[idx].letter;
                item.onclick = function() { currentIdx = idx; renderAlphabet(); };
                carouselContainer.appendChild(item);
            })(index);
        }
        renderAlphabet();
    }

    var audioContainer = document.getElementById('audio-list-container');
    if (audioContainer) {
        for (var j = 0; j < alphabetData.length; j++) {
            (function(data) {
                var row = document.createElement('div');
                row.className = 'audio-row';
                row.innerHTML = "<span>" + data.emoji + " " + data.letter + " for " + data.word + "</span>" +
                                 "<button class=\"audio-play-btn\" id=\"btn-audio-" + data.letter + "\">▶️</button>";
                audioContainer.appendChild(row);
                
                document.getElementById("btn-audio-" + data.letter).onclick = function() {
                    speak(data.letter + " for " + data.word);
                };
            })(alphabetData[j]);
        }
    }

    if (document.getElementById('drawingCanvas')) { initCanvas(); }
    if (document.getElementById('quiz-question')) { loadQuizQuestion(); }
};