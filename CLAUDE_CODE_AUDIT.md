# Claude Code — audit & optimise "Synapse" (AI/ML learning app)

Paste everything below into Claude Code, run from inside the project folder
(the one containing `index.html`, `course.js`, `README.txt`).

---

You are auditing a self-contained, browser-based learning app called **Synapse**.
It teaches AI/ML/RAG through read-then-code lessons. Read the whole codebase
first, then audit and optimise it. **Do not rewrite it from scratch** — make
surgical, well-justified changes and explain each one.

## What the app is (context, so you don't "fix" things that are intentional)
- **Two files, no build step, no framework:** `index.html` (UI + engine) and
  `course.js` (all lesson data in a `COURSE` array). Keep it this way — it must
  stay double-click-runnable from a local folder / `file://`.
- **Python runs in the browser via Pyodide** (loaded from a CDN), with the
  CodeMirror 5 editor (also CDN). Packages load lazily via
  `loadPackagesFromImports`.
- **Progress + per-lesson code persist in `localStorage`** under key
  `synapse.progress.v1`. This is intentional and works on `file://`. Do NOT
  swap it for a server or a bundler.
- **Lesson contract:** each lesson has `starter`, `solution`, `hint`, and either
  a `test` (Python that sets `__passed__`/`__msg__`; lesson completes when Check
  passes) or `test: null` (a "run" lesson that completes on a clean Run).
- **Design system** lives in the `:root` CSS variables and the Space Grotesk /
  Inter / JetBrains Mono type stack. Preserve the visual identity; don't
  template it into a generic dashboard.

## Priorities (highest first)

### 1. Correctness of every lesson — prove it, don't eyeball it
Set up a local Python env and **execute every lesson's `solution` then its
`test`**, exactly as the in-browser harness does, and confirm each prints PASS.
Also confirm each `starter` at least compiles. Use this harness:

```bash
python3 -m pip install numpy pandas scikit-learn matplotlib --quiet
node -e "const c=require('./course.js');require('fs').writeFileSync('course.json',JSON.stringify(c))"
```
```python
# validate.py
import json, io, contextlib, traceback
L = json.load(open("course.json")); fails=0
for x in L:
    ns={}; 
    try: compile(x["starter"],"<s>","exec")
    except Exception as e: print("STARTER",x["id"],e); fails+=1; continue
    try:
        with contextlib.redirect_stdout(io.StringIO()): exec(x["solution"],ns)
    except Exception: print("SOLUTION",x["id"],traceback.format_exc()); fails+=1; continue
    if x["test"]:
        ns["__passed__"]=False
        try:
            with contextlib.redirect_stdout(io.StringIO()): exec(x["test"],ns)
            if not ns.get("__passed__"): print("TEST",x["id"],ns.get("__msg__")); fails+=1
        except Exception: print("TESTCRASH",x["id"],traceback.format_exc()); fails+=1
print("FAILS:",fails)
```
Report any failure, fix the lesson, and re-run until zero fails. Note: Pyodide
lacks PyTorch/TensorFlow/transformers by design — flag any lesson that assumes
them; those must stay pure-NumPy or be clearly "copy-out" code.

### 2. Pedagogical & technical review of the content
For each lesson check: is the concept explanation accurate and current; is the
task well-scoped; does the `test` actually verify the intended skill (not
pass trivially or via a hard-coded value); is the `hint` genuinely helpful; is
the maths right. Pay special attention to **Module 5 (RAG)** — verify the RRF
formula (`1/(k+rank)`, k=60), the two-stage retrieve→rerank framing, semantic
chunking, and the RAGAS metric definitions (faithfulness, answer relevance,
context precision, context recall) against current sources.

### 3. Robustness of the engine (`index.html`)
- The Python runner harness (`RUNNER`/`_run`): stdout/stderr capture, error
  formatting, matplotlib figure capture (dark theme, `plt.get_fignums`), and the
  `json.dumps` round-trip. Harden edge cases (infinite loops → consider a soft
  guard or guidance; huge output → truncate; non-serialisable state).
- `loadPackagesFromImports` failure handling and offline behaviour.
- `localStorage` quota / disabled / private-mode: it's wrapped in try/catch —
  confirm it degrades gracefully and never throws.
- Pin/verify the Pyodide version string in the `<script>` src is valid and
  current-stable; same for CodeMirror.

### 4. Security & safety
- Lesson `content` is injected via `innerHTML`. It's author-trusted, but confirm
  nothing user-entered is ever `innerHTML`'d. The console output path must stay
  escaped (`esc()`), including error text and stdout.
- The agents lesson uses `eval` inside a sandboxed dict — keep it sandboxed;
  don't let it reach real builtins.

### 5. Accessibility & UX floor
Keyboard navigation and visible focus, `prefers-reduced-motion`, colour
contrast on the dark theme, screen-reader labels on icon-only buttons, and a
sensible mobile layout (the sidebar drawer). Fix regressions.

## Optimisations to consider (implement the high-value, low-risk ones; propose the rest)
- **Faster start:** prefetch/warm Pyodide; show clearer load progress; consider
  preloading numpy for Module 1+.
- **Navigation:** a "Jump to next unfinished lesson" control; keyboard shortcuts
  for prev/next; a lesson search/filter box.
- **Editor niceties:** bracket matching, autocloseBrackets, a "Run" busy state,
  and Shift-Tab dedent.
- **Progress portability:** export/import progress as a JSON file (so it survives
  a browser-data wipe or moves between machines).
- **Print / read stylesheet** for the concept pane.
- **Stretch (only if it stays a no-build, local app):** an optional service
  worker + locally-vendored Pyodide & CodeMirror for **true offline** use.
  If you do this, keep the CDN path as the default and make offline opt-in, and
  document the size cost (~hundreds of MB for Pyodide).

## Hard constraints
- No build step, no framework, no server. Two-file structure preserved
  (new small assets like a service worker are OK).
- Don't change the `localStorage` schema key or shape without a migration that
  preserves existing progress.
- Keep the design tokens and typography; any visual change must be justified.
- **After any change, re-run the full lesson validation from Priority 1 and show
  it passing.** The guarantee "every solution+test passes in real Python" must
  hold on exit.

## Deliverables
1. A findings report, issues ranked by severity (correctness > security >
   robustness > a11y > polish), each with file/line and a one-line rationale.
2. The applied fixes (surgical diffs), with a short note per change.
3. A prioritised list of the optimisations you did NOT apply, with effort/impact.
4. The final validation output showing all lessons pass.
