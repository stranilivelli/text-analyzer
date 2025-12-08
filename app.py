"""
Flask App con Frontend Integrato
Backend API + Pagine HTML servite da Flask
"""

from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import sys
import os

# Importa NLTK
import nltk
from nltk.tokenize import sent_tokenize, word_tokenize

app = Flask(__name__)
CORS(app)

# Scarica risorse NLTK (solo la prima volta)
try:
    nltk.download('punkt', quiet=True)
    nltk.download('stopwords', quiet=True)
except:
    pass

# ========== FUNZIONI ANALISI ==========

def analyze_text(text, filter_short_words=True, min_word_length=4):
    """
    Analizza il testo e restituisce metriche
    
    Args:
        text (str): Il testo da analizzare
        filter_short_words (bool): Se filtrare parole brevi nelle frequenze
        min_word_length (int): Lunghezza minima parole da considerare
    """
    
    if not text or text.strip() == "":
        return {"error": "Testo vuoto"}
    
    # Tokenizzazione
    sentences = sent_tokenize(text, language='italian')
    words = word_tokenize(text, language='italian')
    words_clean = [w.lower() for w in words if w.isalpha()]
    
    # Statistiche base
    total_words = len(words_clean)
    total_sentences = len(sentences)
    total_chars = len(text)
    
    if total_words == 0 or total_sentences == 0:
        return {"error": "Testo non valido"}
    
    avg_word_length = sum(len(w) for w in words_clean) / total_words
    avg_sentence_length = total_words / total_sentences
    
    # Gulpease
    lettere = sum(len(w) for w in words_clean)
    gulpease = 89 + (300 * total_sentences - 10 * lettere) / total_words
    
    # Type-Token Ratio
    unique_words = len(set(words_clean))
    ttr = unique_words / total_words
    
    # Classificazione lunghezza frasi
    sentence_lengths = [len(word_tokenize(s, language='italian')) for s in sentences]
    short = sum(1 for l in sentence_lengths if l < 10)
    medium = sum(1 for l in sentence_lengths if 10 <= l <= 20)
    long_sent = sum(1 for l in sentence_lengths if l > 20)
    
    # Punteggio complessità
    complexity = 100 - gulpease
    if ttr > 0.7:
        complexity += 10
    if avg_sentence_length > 25:
        complexity += 15
    elif avg_sentence_length > 20:
        complexity += 10
    
    complexity = min(100, max(0, complexity))
    
    if complexity < 30:
        category = "Molto Semplice"
        color = "#22c55e"
    elif complexity < 50:
        category = "Semplice"
        color = "#84cc16"
    elif complexity < 70:
        category = "Medio"
        color = "#eab308"
    elif complexity < 85:
        category = "Complesso"
        color = "#f97316"
    else:
        category = "Molto Complesso"
        color = "#ef4444"
    
    # Parole più frequenti - CON FILTRO
    from collections import Counter
    
    if filter_short_words:
        # Filtra parole brevi per avere parole più significative
        words_filtered = [w for w in words_clean if len(w) >= min_word_length]
        word_freq = Counter(words_filtered)
    else:
        # Usa tutte le parole
        word_freq = Counter(words_clean)
    
    most_common = word_freq.most_common(10)
    
    return {
        "success": True,
        "statistics": {
            "total_words": total_words,
            "total_sentences": total_sentences,
            "total_chars": total_chars,
            "avg_word_length": round(avg_word_length, 2),
            "avg_sentence_length": round(avg_sentence_length, 2),
            "unique_words": unique_words
        },
        "gulpease": round(gulpease, 2),
        "ttr": round(ttr, 3),
        "sentence_complexity": {
            "short": short,
            "medium": medium,
            "long": long_sent
        },
        "complexity_score": {
            "score": round(complexity, 2),
            "category": category,
            "color": color
        },
        "most_common_words": most_common[:5],
        "filter_applied": {
            "enabled": filter_short_words,
            "min_length": min_word_length if filter_short_words else None
        }
    }


# ========== ROUTES ==========

@app.route('/')
def home():
    """Pagina principale - serve index.html da templates/"""
    return render_template('index.html')

@app.route('/api/analyze', methods=['POST'])
def api_analyze():
    """API endpoint per analizzare il testo"""
    try:
        data = request.get_json()
        text = data.get('text', '')
        
        # Ricevi parametri filtro (con valori default)
        filter_short = data.get('filter_short_words', True)
        min_length = data.get('min_word_length', 4)
        
        # Validazione parametri
        if not isinstance(filter_short, bool):
            filter_short = True
        
        try:
            min_length = int(min_length)
            # Limita tra 2 e 10 caratteri
            min_length = max(2, min(10, min_length))
        except (ValueError, TypeError):
            min_length = 4
        
        # Analizza con parametri
        results = analyze_text(text, filter_short, min_length)
        return jsonify(results)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/api/health')
def health():
    """Health check endpoint"""
    return jsonify({"status": "ok", "message": "API is running"})


# ========== RUN ==========

if __name__ == '__main__':
    # Porta dinamica per Render
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)