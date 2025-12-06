# 🚀 Deploy su Render - Guida Completa

## 📁 Struttura Progetto Finale

```
progetto-nlp-render/
├── app.py                         # Flask app (rinomina app_with_frontend.py)
├── requirements.txt               # Dipendenze Python
├── templates/                     # 📁 HTML files
│   └── index.html
├── static/                        # 📁 CSS, JS, immagini
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── analyzer/                      # 📁 Codice NLP (opzionale, per organizzare)
│   └── text_analyzer.py
└── README.md
```

## 🎯 Passo-Passo Deploy

### Step 1: Prepara il Progetto Localmente

```bash
# Crea cartella progetto
mkdir progetto-nlp-render
cd progetto-nlp-render

# Crea struttura cartelle
mkdir templates static static/css static/js

# Copia i file:
# - app_with_frontend.py → rinomina in app.py
# - requirements_full.txt → rinomina in requirements.txt
# - index.html → in templates/
# - style.css → in static/css/
# - app.js → in static/js/
```

### Step 2: Testa in Locale

```bash
# Installa dipendenze
pip install -r requirements.txt

# Avvia Flask
python app.py

# Apri browser: http://localhost:5000
```

Se funziona in locale, sei pronto per Render! ✅

### Step 3: Carica su GitHub

```bash
# Inizializza git
git init
git add .
git commit -m "Initial commit - NLP Analyzer with frontend"

# Crea repo su GitHub (vai su github.com)
# New Repository → Nome: nlp-analyzer → Create

# Collega e pusha
git branch -M main
git remote add origin https://github.com/TUO_USERNAME/nlp-analyzer.git
git push -u origin main
```

### Step 4: Deploy su Render

1. Vai su [dashboard.render.com](https://dashboard.render.com)
2. Click "**New +**" → "**Web Service**"
3. Click "**Connect**" sul tuo repo `nlp-analyzer`
4. Configura:

```
Name: nlp-analyzer
Region: Frankfurt
Branch: main
Root Directory: (vuoto)
Runtime: Python 3

Build Command: pip install -r requirements.txt
Start Command: gunicorn app:app

Instance Type: Free
```

5. Click "**Create Web Service**"
6. Aspetta 2-3 minuti → Deploy completato! 🎉

Render ti darà un URL tipo:
```
https://nlp-analyzer-xxxx.onrender.com
```

Apri l'URL nel browser e vedrai la tua app! 🚀

## ✅ Checklist Finale

Prima del deploy, verifica:

- [ ] File `app.py` contiene `app = Flask(__name__)`
- [ ] `requirements.txt` ha tutte le dipendenze
- [ ] Cartella `templates/` contiene `index.html`
- [ ] Cartella `static/` contiene `css/` e `js/`
- [ ] App funziona in locale su `localhost:5000`
- [ ] Git repository è stato pushato su GitHub
- [ ] Render è collegato al repository GitHub

## 🐛 Troubleshooting

### Problema: "Application failed to respond"
**Soluzione:** Verifica che `app.py` usi la porta corretta:
```python
if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)
```

### Problema: "Module not found: nltk"
**Soluzione:** Aggiungi al `requirements.txt`:
```
nltk==3.8.1
```

### Problema: CSS/JS non caricano
**Soluzione:** Verifica i path in `index.html`:
```html
<link rel="stylesheet" href="{{ url_for('static', filename='css/style.css') }}">
<script src="{{ url_for('static', filename='js/app.js') }}"></script>
```

### Problema: NLTK data mancanti
**Soluzione:** Aggiungi all'inizio di `app.py`:
```python
import nltk
nltk.download('punkt', quiet=True)
nltk.download('stopwords', quiet=True)
```

### Problema: App si "addormenta"
**Info:** Il piano Free di Render mette l'app in sleep dopo 15 minuti di inattività.
Al primo accesso dopo il sleep, ci vogliono ~30 secondi per riattivarsi.

## 🔄 Aggiornare l'App

Dopo modifiche:

```bash
git add .
git commit -m "Descrizione modifiche"
git push
```

Render ri-deploya automaticamente! ⚡

## 📊 Monitorare l'App

Su Render dashboard:
- **Logs:** Vedi cosa succede in tempo reale
- **Metrics:** CPU, memoria, richieste
- **Settings:** Cambia configurazioni
- **Manual Deploy:** Ri-deploya manualmente

## 💰 Limiti Free Tier

- ✅ 750 ore/mese (sempre acceso per 1 app)
- ✅ Deploy illimitati
- ✅ HTTPS automatico
- ⚠️ Sleep dopo 15 min inattività
- ⚠️ 512 MB RAM
- ⚠️ 0.1 CPU

Per questo progetto è più che sufficiente!

## 🎓 Nota per il Progetto Corso

**Vantaggi questa soluzione:**
1. ✅ **Tutto in un posto**: frontend + backend insieme
2. ✅ **Professionale**: architettura web completa
3. ✅ **Dimostrabile**: URL pubblico da mostrare al docente
4. ✅ **Gratis**: zero costi
5. ✅ **Facile manutenzione**: push = update automatico

**Focus rimane su NLP:**
- Frontend è "solo" visualizzazione (20% del lavoro)
- Backend Python/NLTK è il core (80% del lavoro)
- Il docente vedrà chiaramente il focus sulle tecniche NLP

## 📝 Documenta nel README del Progetto

Aggiungi al README.md del progetto:

```markdown
## 🌐 Demo Online

L'applicazione è disponibile online su Render:
https://tuo-url.onrender.com

⚠️ Nota: L'app potrebbe richiedere 30 secondi al primo caricamento 
(il piano gratuito entra in sleep dopo inattività).

## 🏗️ Architettura

- **Backend:** Flask (Python)
- **NLP:** NLTK
- **Frontend:** HTML/CSS/JavaScript vanilla
- **Deploy:** Render (Free tier)
```

## 🚀 Risultato Finale

Avrai:
- ✅ Un'app web professionale online
- ✅ URL pubblico da condividere
- ✅ Frontend moderno e responsive
- ✅ Backend Flask con NLTK
- ✅ Deploy automatico ad ogni push
- ✅ Perfetto per presentazione progetto finale

---

**Sei pronto! 🎉**

Scarica i file, segui gli step, e in 10 minuti hai tutto online!
