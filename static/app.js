// App.js - Gestisce l'interazione con l'API e l'UI

// URL dell'API (cambia in base all'ambiente)
const API_URL = window.location.origin;  // Usa lo stesso dominio

// Elementi DOM
const inputText = document.getElementById('inputText');
const analyzeBtn = document.getElementById('analyzeBtn');
const clearBtn = document.getElementById('clearBtn');
const loadingIndicator = document.getElementById('loadingIndicator');
const resultsSection = document.getElementById('resultsSection');
const errorSection = document.getElementById('errorSection');

// Event listeners
analyzeBtn.addEventListener('click', analyzeText);
clearBtn.addEventListener('click', clearAll);

// Analizza il testo quando l'utente clicca il pulsante
async function analyzeText() {
    const text = inputText.value.trim();
    
    // Validazione
    if (!text) {
        showError('Inserisci un testo da analizzare');
        return;
    }
    
    if (text.length < 10) {
        showError('Il testo è troppo corto (minimo 10 caratteri)');
        return;
    }
    
    // Nascondi errori precedenti e risultati
    hideError();
    hideResults();
    
    // Mostra loading
    showLoading();
    
    try {
        // Chiama l'API
        const response = await fetch(`${API_URL}/api/analyze`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: text })
        });
        
        if (!response.ok) {
            throw new Error(`Errore HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data.success) {
            throw new Error(data.error || 'Errore sconosciuto');
        }
        
        // Mostra i risultati
        displayResults(data);
        
    } catch (error) {
        console.error('Errore:', error);
        showError(`Errore durante l'analisi: ${error.message}`);
    } finally {
        hideLoading();
    }
}

// Mostra i risultati nell'interfaccia
function displayResults(data) {
    // Score principale
    const complexityScore = data.punteggio_complessita.punteggio;
    const complexityCategory = data.punteggio_complessita.categoria;
    
    document.getElementById('complexityScore').textContent = complexityScore.toFixed(1);
    document.getElementById('complexityCategory').textContent = complexityCategory;
    
    // Gulpease
    const gulpease = data.indice_gulpease;
    document.getElementById('gulpeaseValue').textContent = gulpease.toFixed(1);
    
    let gulpeaseDesc = '';
    if (gulpease >= 80) {
        gulpeaseDesc = '✅ Testo facile';
    } else if (gulpease >= 60) {
        gulpeaseDesc = '⚠️ Difficoltà media';
    } else {
        gulpeaseDesc = '❌ Testo difficile';
    }
    document.getElementById('gulpeaseDesc').textContent = gulpeaseDesc;
    
    // TTR
    const ttr = data.diversita_lessicale;
    document.getElementById('ttrValue').textContent = ttr.toFixed(3);
    
    // Statistiche base
    const stats = data.statistiche_base;
    document.getElementById('avgSentLength').textContent = stats.lunghezza_media_frase.toFixed(1);
    document.getElementById('wordCount').textContent = stats.parole_totali;
    
    // Complessità frasi
    const sentComplexity = data.complessita_frasi;
    document.getElementById('shortSentences').textContent = sentComplexity.frasi_corte_lt10;
    document.getElementById('mediumSentences').textContent = sentComplexity.frasi_medie_10_20;
    document.getElementById('longSentences').textContent = sentComplexity.frasi_lunghe_gt20;
    document.getElementById('veryLongSentences').textContent = sentComplexity.frasi_molto_lunghe_gt30;
    
    // Parole più frequenti
    const wordFreqDiv = document.getElementById('wordFrequency');
    wordFreqDiv.innerHTML = '';
    data.frequenze_parole.parole_piu_frequenti.slice(0, 10).forEach(([word, count]) => {
        const tag = document.createElement('span');
        tag.className = 'word-tag';
        tag.textContent = `${word} (${count})`;
        wordFreqDiv.appendChild(tag);
    });
    
    // Parole lunghe
    const longWordsDiv = document.getElementById('longWords');
    longWordsDiv.innerHTML = '';
    data.parole_lunghe.slice(0, 10).forEach(([word, length]) => {
        const tag = document.createElement('span');
        tag.className = 'word-tag';
        tag.textContent = `${word} (${length})`;
        longWordsDiv.appendChild(tag);
    });
    
    // Mostra la sezione risultati
    showResults();
    
    // Scroll ai risultati
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Pulisce tutto
function clearAll() {
    inputText.value = '';
    hideResults();
    hideError();
    inputText.focus();
}

// Utility functions per show/hide elementi
function showLoading() {
    loadingIndicator.style.display = 'block';
    analyzeBtn.disabled = true;
}

function hideLoading() {
    loadingIndicator.style.display = 'none';
    analyzeBtn.disabled = false;
}

function showResults() {
    resultsSection.style.display = 'block';
}

function hideResults() {
    resultsSection.style.display = 'none';
}

function showError(message) {
    document.getElementById('errorText').textContent = message;
    errorSection.style.display = 'block';
    
    // Scroll all'errore
    errorSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function hideError() {
    errorSection.style.display = 'none';
}

// Testa la connessione all'API all'avvio
async function testConnection() {
    try {
        const response = await fetch(`${API_URL}/api/health`);
        const data = await response.json();
        console.log('✅ API connessa:', data.message);
    } catch (error) {
        console.error('❌ Errore connessione API:', error);
    }
}

// Esegui test connessione quando la pagina si carica
window.addEventListener('DOMContentLoaded', testConnection);
