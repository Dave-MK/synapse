SYNAPSE — AI & Machine Learning Lab
A personal, interactive, Codecademy-style course. Read a concept, write real
Python, run it in the browser, get checked automatically. 34 lessons, 6 modules.

==========================================================================
FASTEST START (Windows)
==========================================================================
1. Unzip this folder onto your D drive, e.g.  D:\Synapse\
   Keep every file together in the SAME folder — that matters.
2. Double-click "Launch Synapse.bat".
   It opens the course in its own clean app window (Chrome or Edge), with no
   tabs or address bar, so it feels like a desktop app. If you don't have
   Chrome or Edge it opens in your default browser instead.

Put it on your desktop as an app:
   - Right-click "Launch Synapse.bat"  ->  Show more options  ->  Send to  ->
     Desktop (create shortcut).
   - (Optional) give the shortcut the app icon: right-click the new desktop
     shortcut -> Properties -> Change Icon... -> Browse... -> pick icon.ico
     from this folder -> OK.
   - Rename the shortcut to "Synapse" and pin it to Start or the taskbar if
     you like. Double-click it any time to launch.

Mac / Linux: use "Launch Synapse.command" (run once:  chmod +x the file), or
just open index.html directly.

Prefer no launcher? You can always just double-click index.html.

==========================================================================
INTERNET NOTE (read once)
==========================================================================
The code you write runs through a real scientific-Python engine (Pyodide)
plus the CodeMirror editor, both pulled from a CDN the first time you open the
app and whenever a lesson first needs a library (numpy, pandas, scikit-learn,
matplotlib). Your browser caches them afterwards. This is NOT a fully offline
app — you need internet on first load. (If you want true offline, that's the
kind of thing the Claude Code audit prompt below can add.)

==========================================================================
HOW TO USE IT
==========================================================================
- Left rail  : the course as a neural "spine". Click any node to jump.
               Completed lessons light up; your place is saved automatically.
- Read pane  : the concept, in plain language, with the exact maths.
- Code pane  : write Python here.
    Run      : execute your code (Ctrl/Cmd + Enter also works).
    Check    : run it against the lesson's hidden test. Pass = lesson done.
    Hint     : a nudge if you're stuck.
    Solution : reveals the full answer (replaces your code — use sparingly).
    Reset    : back to the starting code.
- Progress and every line of code you write are saved in your browser's local
  storage on this machine. Clearing browser data wipes it.

==========================================================================
WHAT RUNS HERE vs WHAT NEEDS A REAL MACHINE (honest scope)
==========================================================================
Everything this app asks you to run genuinely runs in the browser: Python,
NumPy, pandas, scikit-learn, matplotlib. The deep-learning, LLM and RAG
lessons build the actual mechanics (backprop, attention, chunking, hybrid
search, reranking, RRF, grounded prompts, evaluation) in plain Python so they
run here with nothing hidden.

Two things deliberately can't run in a browser tab, so they're taught as
concepts with copy-out code you'd run elsewhere (Google Colab / your PC):
  - Training large models with PyTorch or TensorFlow (needs a real install/GPU).
  - Calling a live LLM API or embedding API (needs your own key and network).

Every solution and hidden test in all 34 lessons was executed through real
Python (NumPy/pandas/scikit-learn/matplotlib) and verified to pass before
shipping.

==========================================================================
THE CURRICULUM (34 lessons, 6 modules)
==========================================================================
Module 0 - Orientation
  The map of AI, and a first line of real Python.

Module 1 - Python for ML
  Python essentials · NumPy arrays & vectorization ·
  broadcasting & linear algebra · pandas for real data.

Module 2 - Core Machine Learning
  What ML is · linear regression from scratch · regression with scikit-learn ·
  classification & k-NN · evaluation & overfitting · trees & random forests ·
  unsupervised: clustering & PCA.

Module 3 - Deep Learning
  The neuron & forward pass · backprop (train a net from scratch) ·
  the PyTorch mental model · how convolutions see images.

Module 4 - NLP & LLMs
  Text to numbers · embeddings & similarity · attention, mechanically ·
  how an LLM generates text · prompting well · RAG intro ·
  agents & tool calling · fine-tuning, evaluation & safety.

Module 5 - RAG in Depth   (the deep dive you asked for)
  Why naive RAG fails · chunking: size & overlap · semantic chunking ·
  a vector store with metadata · hybrid search (keywords still matter) ·
  Reciprocal Rank Fusion · reranking (the two-stage retriever) ·
  query transformation (multi-query & HyDE) · grounded generation & citations ·
  evaluating RAG (RAGAS).
  Grounded in 2026 practice: retrieve -> rerank -> augment -> generate ->
  evaluate; hybrid + RRF + cross-encoder reranking; the RAGAS metrics.

==========================================================================
FILES IN THIS FOLDER
==========================================================================
  index.html            the app (UI + Python engine)
  course.js             all 34 lessons as editable data
  Launch Synapse.bat    Windows launcher (opens as an app window)
  Launch Synapse.command  Mac/Linux launcher
  icon.ico / icon.png   app icon for the desktop shortcut
  README.txt            this file
  CLAUDE_CODE_AUDIT.md  a ready-to-paste prompt for Claude Code to audit
                        and optimise the whole app

Editing / extending: every lesson lives in course.js as plain data. Copy an
existing object in the COURSE array to add your own lesson.
