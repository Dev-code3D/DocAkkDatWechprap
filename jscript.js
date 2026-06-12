// jscript.js

// Variables globales
let scores = {
    1: null, 2: null, 3: null, 4: null, 5: null,
    6: null, 7: null, 8: null, 9: null, 10: null,
    11: null, 12: null, 13: null, 14: null, 15: null,
    16: null, 17: null, 18: null, 19: null, 20: null
};

// Navigation entre sections
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const section = this.getAttribute('data-section');
        
        // Masquer tous les sections
        document.querySelectorAll('section').forEach(s => {
            s.classList.remove('active');
        });
        
        // Afficher la section sélectionnée
        document.getElementById(section).classList.add('active');
        
        // Mettre à jour boutons nav
        document.querySelectorAll('.nav-btn').forEach(b => {
            b.classList.remove('active');
        });
        this.classList.add('active');
        
        // Scroller vers le haut
        window.scrollTo(0, 0);
    });
});

// Fonction de vérification des exercices
function checkExercise(exerciseNum, correctAnswer, explanation) {
    const selectId = 'ex' + exerciseNum;
    const feedbackId = 'feedback' + exerciseNum;
    const select = document.getElementById(selectId);
    const feedbackDiv = document.getElementById(feedbackId);
    
    const selectedValue = select.value;
    
    if (selectedValue === '') {
        feedbackDiv.textContent = 'Veuillez choisir une réponse.';
        feedbackDiv.className = 'feedback show incorrect';
        return;
    }
    
    if (selectedValue === correctAnswer) {
        // Réponse correcte
        feedbackDiv.innerHTML = '✅ <strong>Correct !</strong><br><span class="explanation">' + explanation + '</span>';
        feedbackDiv.className = 'feedback show correct';
        select.style.borderColor = '#28a745';
        
        // Enregistrer le score
        if (scores[exerciseNum] !== 1) {
            scores[exerciseNum] = 1;
            updateScore();
        }
    } else {
        // Réponse incorrecte
        feedbackDiv.innerHTML = '❌ <strong>Incorrect.</strong><br><span class="explanation">' + explanation + '</span>';
        feedbackDiv.className = 'feedback show incorrect';
        select.style.borderColor = '#dc3545';
        
        // Ne pas compter comme correct
        if (scores[exerciseNum] !== 1) {
            scores[exerciseNum] = 0;
            updateScore();
        }
    }
}

// Mettre à jour le score total
function updateScore() {
    const correctCount = Object.values(scores).filter(s => s === 1).length;
    const totalExercises = Object.keys(scores).length;
    document.getElementById('score').textContent = correctCount + ' / ' + totalExercises;
}

// Initialiser le score au chargement
window.addEventListener('load', function() {
    updateScore();
});