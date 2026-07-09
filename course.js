/* ============================================================
   THE COURSE — data for the AI/ML learning app.
   Each lesson: { id, module, title, blurb, content(HTML),
   starter, solution, hint, test (Python or null), run:'check'|'run' }
   If test is null, the lesson completes on a clean Run.
   If test is present, the lesson completes when Check prints PASS.
   ============================================================ */
const COURSE = [

/* ==================== MODULE 0 — ORIENTATION ==================== */
{
  id: "m0l1",
  module: "Orientation",
  title: "How this works + the map of AI",
  blurb: "The lay of the land, and a first line of real Python.",
  content: `
<p><strong>Welcome.</strong> This is a hands-on course. You read a short idea on the left, then write and <em>run real Python</em> on the right. The code executes in your browser through a full scientific Python engine (NumPy, pandas, scikit-learn, matplotlib all work here).</p>
<p>The field nests like a set of Russian dolls:</p>
<ul>
<li><strong>Artificial Intelligence</strong> — the broad goal of machines doing things that need intelligence.</li>
<li><strong>Machine Learning</strong> — a subset: instead of hand-writing rules, you show a system data and it learns the rules itself.</li>
<li><strong>Deep Learning</strong> — ML using many-layered neural networks. Powers vision, speech, and language.</li>
<li><strong>Large Language Models</strong> — deep networks (transformers) trained to predict the next token of text. ChatGPT, Claude, Gemini live here.</li>
</ul>
<div class="callout"><strong>The path ahead:</strong> Python &amp; data → classical ML → neural nets from scratch → NLP → how LLMs, RAG, and agents actually work. Every idea is built up mechanically so nothing stays magic.</div>
<p>One honest note: things like training a giant PyTorch model or calling a live LLM API need a real machine or an API key, so those lessons build the <em>mechanics</em> in plain NumPy that runs right here. Everything this app claims to run, genuinely runs.</p>
<p>Try it. Press <strong>Run</strong> on the code to the right.</p>`,
  starter: `# Press Run. This confirms the Python engine is alive.\nprint("Engine online.")\nfor i, layer in enumerate(["AI", "Machine Learning", "Deep Learning", "LLMs"]):\n    print("  " * i + "└─ " + layer)`,
  solution: `print("Engine online.")\nfor i, layer in enumerate(["AI", "Machine Learning", "Deep Learning", "LLMs"]):\n    print("  " * i + "└─ " + layer)`,
  hint: "Nothing to solve here — just press Run to check the engine boots.",
  test: null,
  run: "run"
},

/* ==================== MODULE 1 — PYTHON FOR ML ==================== */
{
  id: "m1l1",
  module: "Python for ML",
  title: "Python essentials",
  blurb: "Lists, dicts, functions, comprehensions — the daily tools.",
  content: `
<p>ML code is mostly ordinary Python glue around a few math libraries. Four things you use constantly:</p>
<ul>
<li><strong>Lists</strong> — ordered, mutable collections: <code>xs = [1, 2, 3]</code></li>
<li><strong>Dicts</strong> — key→value lookups: <code>d = {"lr": 0.01}</code></li>
<li><strong>Functions</strong> — reusable logic: <code>def f(x): return x*x</code></li>
<li><strong>Comprehensions</strong> — build a list in one line: <code>[x*x for x in xs]</code></li>
</ul>
<div class="callout">Comprehensions are everywhere in ML preprocessing. <code>[w.lower() for w in words if len(w) &gt; 2]</code> reads as "lowercase each word longer than two characters."</div>
<p><strong>Your task:</strong> finish <code>normalise(nums)</code> so it returns a new list where every number is divided by the largest value in the list (a common scaling trick). Use a comprehension.</p>`,
  starter: `def normalise(nums):\n    biggest = max(nums)\n    # TODO: return a list where each value is divided by 'biggest'\n    return []\n\nresult = normalise([2, 4, 8, 10])\nprint(result)`,
  solution: `def normalise(nums):\n    biggest = max(nums)\n    return [n / biggest for n in nums]\n\nresult = normalise([2, 4, 8, 10])\nprint(result)`,
  hint: "A comprehension: [n / biggest for n in nums]. The last value should become 1.0.",
  test: `__passed__ = False\ntry:\n    r = normalise([2, 4, 8, 10])\n    ok = abs(r[0]-0.2) < 1e-9 and abs(r[-1]-1.0) < 1e-9 and len(r) == 4\n    __passed__ = ok\n    __msg__ = "Scaled correctly — max maps to 1.0." if ok else "Values not scaled by the max. Divide each by 'biggest'."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m1l2",
  module: "Python for ML",
  title: "NumPy: arrays & vectorization",
  blurb: "Why data scientists never write for-loops over numbers.",
  content: `
<p><strong>NumPy</strong> is the foundation of the entire Python ML stack. Its core object is the <code>ndarray</code>: a grid of numbers you operate on all at once, without loops. This is <em>vectorization</em>, and it is both faster and clearer.</p>
<div class="formula">python list:  <span class="dim">for x in xs: y.append(x*2)</span><br>numpy:        y = xs * 2  <span class="dim"># the whole array, at once</span></div>
<p>Key moves:</p>
<ul>
<li><code>np.array([1,2,3])</code> — make an array</li>
<li><code>a * 2</code>, <code>a + b</code> — element-wise math</li>
<li><code>a.mean()</code>, <code>a.sum()</code>, <code>a.std()</code> — aggregations</li>
<li><code>a[a &gt; 5]</code> — boolean masking (select elements matching a condition)</li>
</ul>
<p><strong>Task:</strong> given an array of raw scores, produce <code>z</code>, the standardised scores <em>(x − mean) / std</em> — the single most common preprocessing step in ML. No loops.</p>`,
  starter: `import numpy as np\n\nscores = np.array([50, 60, 70, 80, 90], dtype=float)\n\n# TODO: standardise -> (x - mean) / standard deviation\nz = None\n\nprint(z)`,
  solution: `import numpy as np\n\nscores = np.array([50, 60, 70, 80, 90], dtype=float)\nz = (scores - scores.mean()) / scores.std()\nprint(z)`,
  hint: "z = (scores - scores.mean()) / scores.std(). The result should be centred on 0.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    ok = z is not None and abs(float(np.mean(z))) < 1e-6 and abs(float(np.std(z)) - 1.0) < 1e-6\n    __passed__ = bool(ok)\n    __msg__ = "Standardised: mean 0, std 1." if ok else "z should have mean 0 and std 1. Use (x-mean)/std."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m1l3",
  module: "Python for ML",
  title: "NumPy: broadcasting & linear algebra",
  blurb: "Matrix maths is the engine under every model.",
  content: `
<p>Two arrays of different shapes can still combine, thanks to <strong>broadcasting</strong>: NumPy stretches the smaller one to fit. This is how a model applies one set of weights across thousands of rows at once.</p>
<p>The operation at the heart of nearly every model is the <strong>dot product</strong> / matrix multiply, written <code>A @ B</code>. A prediction is often just <em>features · weights</em>:</p>
<div class="formula">prediction = X @ w + b</div>
<p>If <code>X</code> is (n samples × m features) and <code>w</code> is (m,), then <code>X @ w</code> gives one number per sample — a whole batch of predictions in a single expression.</p>
<p><strong>Task:</strong> compute linear predictions for every row of <code>X</code> using weights <code>w</code> and bias <code>b</code>. This exact line reappears in linear regression, logistic regression, and every neural network layer.</p>`,
  starter: `import numpy as np\n\nX = np.array([[1.0, 2.0],\n              [3.0, 4.0],\n              [5.0, 6.0]])\nw = np.array([0.5, -0.2])\nb = 1.0\n\n# TODO: preds = X @ w + b   (shape should be (3,))\npreds = None\n\nprint(preds)`,
  solution: `import numpy as np\n\nX = np.array([[1.0, 2.0],\n              [3.0, 4.0],\n              [5.0, 6.0]])\nw = np.array([0.5, -0.2])\nb = 1.0\npreds = X @ w + b\nprint(preds)`,
  hint: "preds = X @ w + b. The '@' operator is matrix multiplication; the bias broadcasts to every row.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    expected = np.array([1.1, 1.7, 2.3])\n    ok = preds is not None and np.allclose(np.asarray(preds).ravel(), expected)\n    __passed__ = bool(ok)\n    __msg__ = "Batch prediction with one matrix multiply." if ok else "Expected [1.1, 1.7, 2.3]. Use X @ w + b."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m1l4",
  module: "Python for ML",
  title: "pandas: wrangling real data",
  blurb: "DataFrames — the spreadsheet you can program.",
  content: `
<p>Real data arrives messy, in tables. <strong>pandas</strong> gives you the <code>DataFrame</code>: labelled rows and columns you can filter, group, and clean.</p>
<ul>
<li><code>df["age"]</code> — select a column</li>
<li><code>df[df["age"] &gt; 30]</code> — filter rows by condition</li>
<li><code>df["age"].mean()</code> — aggregate</li>
<li><code>df.groupby("dept")["salary"].mean()</code> — split-apply-combine</li>
</ul>
<div class="callout">80% of a real ML project is data wrangling. The model is often the easy part; getting clean, well-shaped features is the work.</div>
<p><strong>Task:</strong> from the employee table, compute <code>avg_by_dept</code> — the average salary per department — using <code>groupby</code>.</p>`,
  starter: `import pandas as pd\n\ndf = pd.DataFrame({\n    "name": ["Ana", "Ben", "Cara", "Dan", "Eve"],\n    "dept": ["eng", "eng", "sales", "sales", "eng"],\n    "salary": [70, 80, 50, 60, 90],\n})\n\n# TODO: average salary per department -> a Series indexed by dept\navg_by_dept = None\n\nprint(avg_by_dept)`,
  solution: `import pandas as pd\n\ndf = pd.DataFrame({\n    "name": ["Ana", "Ben", "Cara", "Dan", "Eve"],\n    "dept": ["eng", "eng", "sales", "sales", "eng"],\n    "salary": [70, 80, 50, 60, 90],\n})\navg_by_dept = df.groupby("dept")["salary"].mean()\nprint(avg_by_dept)`,
  hint: 'df.groupby("dept")["salary"].mean(). Eng should average to 80.',
  test: `__passed__ = False\ntry:\n    eng = float(avg_by_dept["eng"]); sales = float(avg_by_dept["sales"])\n    ok = abs(eng-80.0) < 1e-9 and abs(sales-55.0) < 1e-9\n    __passed__ = bool(ok)\n    __msg__ = "Grouped and averaged correctly (eng=80, sales=55)." if ok else "Group by dept, then take the mean of salary."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},

/* ==================== MODULE 2 — CORE MACHINE LEARNING ==================== */
{
  id: "m2l1",
  module: "Core Machine Learning",
  title: "What is machine learning?",
  blurb: "Features, labels, and the fit → predict loop.",
  content: `
<p>Machine learning learns a function from examples. You supply:</p>
<ul>
<li><strong>Features</strong> (<code>X</code>) — the inputs, one row per example, one column per measurement.</li>
<li><strong>Labels</strong> (<code>y</code>) — the answer you want to predict (only in <em>supervised</em> learning).</li>
</ul>
<p>The three families:</p>
<ul>
<li><strong>Supervised</strong> — learn X→y from labelled data. Regression (predict a number) or classification (predict a category).</li>
<li><strong>Unsupervised</strong> — no labels; find structure (clusters, compression).</li>
<li><strong>Reinforcement</strong> — an agent learns by trial and reward.</li>
</ul>
<p>Almost every scikit-learn model follows the same rhythm:</p>
<div class="formula">model.fit(X, y)      <span class="dim"># learn from data</span><br>model.predict(X_new) <span class="dim"># apply to new data</span></div>
<p><strong>Task:</strong> shape a tiny dataset. Build <code>X</code> (2 features × 4 samples) and <code>y</code> (4 labels) as NumPy arrays. Confirm <code>X</code> has 4 rows and 2 columns.</p>`,
  starter: `import numpy as np\n\n# hours_studied, hours_slept\nX = np.array([[1, 5],\n              [2, 6],\n              [5, 7],\n              [6, 8]], dtype=float)\n\n# TODO: labels y = passed exam? [0, 0, 1, 1]\ny = None\n\nprint("X shape:", X.shape)\nprint("y:", y)`,
  solution: `import numpy as np\nX = np.array([[1, 5],[2, 6],[5, 7],[6, 8]], dtype=float)\ny = np.array([0, 0, 1, 1])\nprint("X shape:", X.shape)\nprint("y:", y)`,
  hint: "y = np.array([0, 0, 1, 1]). X.shape should read (4, 2): four samples, two features.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    ok = X.shape == (4,2) and y is not None and list(np.asarray(y)) == [0,0,1,1]\n    __passed__ = bool(ok)\n    __msg__ = "Dataset shaped: X is (4,2), y has 4 labels." if ok else "y should be [0,0,1,1] and X shape (4,2)."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m2l2",
  module: "Core Machine Learning",
  title: "Linear regression from scratch",
  blurb: "Gradient descent, by hand, so it's never magic again.",
  content: `
<p>Before using a library, build the idea. Linear regression fits <em>y ≈ w·x + b</em>. "Best" means smallest <strong>mean squared error</strong>:</p>
<div class="formula">loss = mean( (pred − y)² )</div>
<p><strong>Gradient descent</strong> nudges <code>w</code> and <code>b</code> downhill on that loss, repeatedly. The gradients for MSE are:</p>
<div class="formula">dw = mean( 2·x·(pred − y) )<br>db = mean( 2·(pred − y) )</div>
<p>Each step: <code>w -= lr * dw</code>. Do this many times and <code>w</code>, <code>b</code> settle at the best-fit line. This same loop — predict, measure error, step downhill — trains every neural network too, just with more parameters.</p>
<p><strong>Task:</strong> complete the update step inside the loop so the line fits <em>y = 2x + 1</em>.</p>`,
  starter: `import numpy as np\nx = np.array([0, 1, 2, 3, 4], dtype=float)\ny = 2 * x + 1            # true line we hope to recover\nw, b, lr = 0.0, 0.0, 0.1\n\nfor step in range(500):\n    pred = w * x + b\n    error = pred - y\n    # TODO: gradients, then update w and b\n    dw = None\n    db = None\n    # w -= lr * dw ; b -= lr * db\n\nprint(f"w={w:.3f}  b={b:.3f}   (target w=2, b=1)")`,
  solution: `import numpy as np\nx = np.array([0, 1, 2, 3, 4], dtype=float)\ny = 2 * x + 1\nw, b, lr = 0.0, 0.0, 0.1\nfor step in range(500):\n    pred = w * x + b\n    error = pred - y\n    dw = np.mean(2 * x * error)\n    db = np.mean(2 * error)\n    w -= lr * dw\n    b -= lr * db\nprint(f"w={w:.3f}  b={b:.3f}   (target w=2, b=1)")`,
  hint: "dw = np.mean(2*x*error); db = np.mean(2*error); then w -= lr*dw and b -= lr*db inside the loop.",
  test: `__passed__ = False\ntry:\n    ok = abs(w-2.0) < 0.05 and abs(b-1.0) < 0.05\n    __passed__ = bool(ok)\n    __msg__ = f"Recovered the line: w={w:.2f}, b={b:.2f}." if ok else "Not converged. Compute dw, db and subtract lr*grad each step."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m2l3",
  module: "Core Machine Learning",
  title: "Regression with scikit-learn",
  blurb: "The fit/predict API you'll use for everything.",
  content: `
<p>Now the professional way. <strong>scikit-learn</strong> gives every model the same three-line interface. No manual gradients — it solves the fit for you.</p>
<div class="formula">from sklearn.linear_model import LinearRegression<br>model = LinearRegression().fit(X, y)<br>model.predict(X_new)</div>
<div class="callout">scikit-learn expects <code>X</code> to be 2D: (n_samples, n_features). A single feature still needs shape (n, 1) — reshape with <code>x.reshape(-1, 1)</code>.</div>
<p><strong>Task:</strong> fit a <code>LinearRegression</code> to house data (size → price), then predict the price of a 1000 sq-ft house into <code>pred_1000</code>.</p>`,
  starter: `import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\nsize = np.array([500, 750, 1000, 1250, 1500, 2000], dtype=float)\nprice = np.array([150, 200, 250, 310, 360, 480], dtype=float)  # in thousands\n\nX = size.reshape(-1, 1)\n\n# TODO: fit a model, then predict for size 1000\nmodel = None\npred_1000 = None\n\nprint("predicted price (1000 sqft):", pred_1000)`,
  solution: `import numpy as np\nfrom sklearn.linear_model import LinearRegression\nsize = np.array([500, 750, 1000, 1250, 1500, 2000], dtype=float)\nprice = np.array([150, 200, 250, 310, 360, 480], dtype=float)\nX = size.reshape(-1, 1)\nmodel = LinearRegression().fit(X, price)\npred_1000 = model.predict([[1000]])[0]\nprint("predicted price (1000 sqft):", pred_1000)`,
  hint: "model = LinearRegression().fit(X, price); pred_1000 = model.predict([[1000]])[0]",
  test: `__passed__ = False\ntry:\n    ok = pred_1000 is not None and 230 < float(pred_1000) < 275\n    __passed__ = bool(ok)\n    __msg__ = f"Model fit; 1000 sqft ~ {float(pred_1000):.0f}k." if ok else "Fit LinearRegression on X, price and predict [[1000]]."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m2l4",
  module: "Core Machine Learning",
  title: "Classification & k-NN",
  blurb: "Predicting categories by looking at your neighbours.",
  content: `
<p>Classification predicts a <em>category</em>, not a number. The most intuitive classifier is <strong>k-Nearest Neighbours</strong>: to label a new point, look at the <code>k</code> closest known points and take a vote.</p>
<p>It's "lazy" — no training math, just memorise the data and compare distances at predict time. Great for building intuition about decision boundaries.</p>
<div class="callout">Small <code>k</code> = jagged, sensitive boundaries (can overfit). Large <code>k</code> = smoother, more general. Choosing <code>k</code> is your first taste of tuning a hyperparameter.</div>
<p><strong>Task:</strong> train a <code>KNeighborsClassifier</code> (k=3) on the flower data and predict the class of a new sample into <code>pred</code>.</p>`,
  starter: `import numpy as np\nfrom sklearn.neighbors import KNeighborsClassifier\n\n# petal length, petal width\nX = np.array([[1.4,0.2],[1.3,0.2],[1.5,0.2],\n              [4.5,1.5],[4.7,1.4],[4.6,1.5]])\ny = np.array([0,0,0, 1,1,1])   # 0 = setosa, 1 = versicolor\n\nnew_flower = [[1.45, 0.25]]\n\n# TODO: fit KNN (k=3) and predict new_flower -> pred\nmodel = None\npred = None\n\nprint("predicted class:", pred)`,
  solution: `import numpy as np\nfrom sklearn.neighbors import KNeighborsClassifier\nX = np.array([[1.4,0.2],[1.3,0.2],[1.5,0.2],[4.5,1.5],[4.7,1.4],[4.6,1.5]])\ny = np.array([0,0,0,1,1,1])\nnew_flower = [[1.45, 0.25]]\nmodel = KNeighborsClassifier(n_neighbors=3).fit(X, y)\npred = model.predict(new_flower)[0]\nprint("predicted class:", pred)`,
  hint: "KNeighborsClassifier(n_neighbors=3).fit(X, y), then model.predict(new_flower)[0]. It should be class 0.",
  test: `__passed__ = False\ntry:\n    ok = pred is not None and int(pred) == 0\n    __passed__ = bool(ok)\n    __msg__ = "Correctly classified as setosa (0) by its neighbours." if ok else "The new flower is close to class 0. Fit k=3 and predict."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m2l5",
  module: "Core Machine Learning",
  title: "Evaluation & overfitting",
  blurb: "The most important habit: test on unseen data.",
  content: `
<p>A model that memorises its training data can look perfect and still be useless. The cardinal rule: <strong>measure on data the model has never seen.</strong></p>
<ul>
<li><strong>Train/test split</strong> — hold back part of the data (e.g. 20%) for honest scoring.</li>
<li><strong>Overfitting</strong> — great on train, poor on test. The model learned noise, not signal.</li>
<li><strong>Underfitting</strong> — poor on both. The model is too simple.</li>
</ul>
<p>For classification, <strong>accuracy</strong> is the fraction correct; you'll later meet precision, recall and F1 for imbalanced problems. <code>cross_val_score</code> averages over several splits for a more stable estimate.</p>
<p><strong>Task:</strong> split the data, train on the training half, and compute <code>test_acc</code> on the held-out half.</p>`,
  starter: `import numpy as np\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.metrics import accuracy_score\n\nX, y = load_iris(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: fit on training data, score on the test set -> test_acc\nmodel = None\ntest_acc = None\n\nprint("test accuracy:", test_acc)`,
  solution: `import numpy as np\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.metrics import accuracy_score\nX, y = load_iris(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = KNeighborsClassifier(n_neighbors=5).fit(X_tr, y_tr)\ntest_acc = accuracy_score(y_te, model.predict(X_te))\nprint("test accuracy:", test_acc)`,
  hint: "Fit on X_tr, y_tr. Then test_acc = accuracy_score(y_te, model.predict(X_te)).",
  test: `__passed__ = False\ntry:\n    ok = test_acc is not None and float(test_acc) > 0.85\n    __passed__ = bool(ok)\n    __msg__ = f"Honest score on unseen data: {float(test_acc):.2f}." if ok else "Train on X_tr/y_tr, then score model.predict(X_te) vs y_te."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m2l6",
  module: "Core Machine Learning",
  title: "Trees & random forests",
  blurb: "Rules that split the data — and voting ensembles.",
  content: `
<p>A <strong>decision tree</strong> asks yes/no questions to split data into pure groups ("petal &lt; 2.5?"). Readable, but a single deep tree overfits badly.</p>
<p>A <strong>random forest</strong> fixes this: train many trees on random slices of the data and features, then average their votes. Many weak, decorrelated learners beat one strong overfitter. This "ensemble" idea wins a huge share of real-world tabular problems.</p>
<div class="callout">Bonus: forests give <code>feature_importances_</code> — which inputs actually drive predictions. Cheap, valuable interpretability.</div>
<p><strong>Task:</strong> train a <code>RandomForestClassifier</code>, score it on the test set into <code>acc</code>, and grab <code>importances</code>.</p>`,
  starter: `from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import accuracy_score\n\nX, y = load_iris(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0)\n\n# TODO: fit a forest (random_state=0), score it, read importances\nmodel = None\nacc = None\nimportances = None\n\nprint("accuracy:", acc)\nprint("feature importances:", importances)`,
  solution: `from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import accuracy_score\nX, y = load_iris(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0)\nmodel = RandomForestClassifier(random_state=0).fit(X_tr, y_tr)\nacc = accuracy_score(y_te, model.predict(X_te))\nimportances = model.feature_importances_\nprint("accuracy:", acc)\nprint("feature importances:", importances)`,
  hint: "RandomForestClassifier(random_state=0).fit(...). importances = model.feature_importances_ (4 values summing to 1).",
  test: `__passed__ = False\ntry:\n    import numpy as np\n    ok = acc is not None and float(acc) > 0.85 and importances is not None and abs(float(np.sum(importances))-1.0) < 1e-6\n    __passed__ = bool(ok)\n    __msg__ = f"Forest scored {float(acc):.2f}; importances sum to 1." if ok else "Fit the forest, score it, and read feature_importances_."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m2l7",
  module: "Core Machine Learning",
  title: "Unsupervised: clustering & PCA",
  blurb: "Finding structure with no labels at all.",
  content: `
<p>Without labels, you look for structure. Two workhorses:</p>
<ul>
<li><strong>k-means</strong> — partition data into <code>k</code> clusters by repeatedly assigning points to the nearest centre, then moving centres to the mean of their points.</li>
<li><strong>PCA</strong> — Principal Component Analysis compresses many correlated features into a few "directions of most variance", for visualisation or speed.</li>
</ul>
<div class="callout">Clustering powers customer segmentation, anomaly detection, and topic discovery. PCA is the classic way to squeeze high-dimensional data down to 2D you can actually plot.</div>
<p><strong>Task:</strong> run <code>KMeans</code> with 3 clusters on iris and read the cluster label of the first sample into <code>first_label</code>.</p>`,
  starter: `from sklearn.datasets import load_iris\nfrom sklearn.cluster import KMeans\n\nX, _ = load_iris(return_X_y=True)   # note: we ignore the labels\n\n# TODO: KMeans with 3 clusters (n_init=10, random_state=0), fit, read labels_\nmodel = None\nlabels = None\nfirst_label = None\n\nprint("cluster of sample 0:", first_label)\nprint("first 10 cluster assignments:", labels[:10] if labels is not None else None)`,
  solution: `from sklearn.datasets import load_iris\nfrom sklearn.cluster import KMeans\nX, _ = load_iris(return_X_y=True)\nmodel = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)\nlabels = model.labels_\nfirst_label = labels[0]\nprint("cluster of sample 0:", first_label)\nprint("first 10 cluster assignments:", labels[:10])`,
  hint: "KMeans(n_clusters=3, n_init=10, random_state=0).fit(X); labels = model.labels_; first_label = labels[0].",
  test: `__passed__ = False\ntry:\n    import numpy as np\n    ok = labels is not None and len(set(np.asarray(labels).tolist())) == 3 and first_label is not None\n    __passed__ = bool(ok)\n    __msg__ = "Found 3 clusters with no labels given." if ok else "Fit KMeans(3) and read model.labels_."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},

/* ==================== MODULE 3 — DEEP LEARNING ==================== */
{
  id: "m3l1",
  module: "Deep Learning",
  title: "The neuron & forward pass",
  blurb: "A weighted sum, squashed. That's the whole atom.",
  content: `
<p>A neural network is built from one tiny unit repeated thousands of times: the <strong>neuron</strong>. It does two things:</p>
<div class="formula">z = inputs · weights + bias      <span class="dim"># a weighted sum</span><br>a = activation(z)                <span class="dim"># squash it non-linearly</span></div>
<p>The <strong>activation</strong> is what lets networks learn curves, not just straight lines. The classic modern choice is <strong>ReLU</strong>: <code>max(0, z)</code> — dead simple, keeps positives, zeroes negatives. For a probability-like output between 0 and 1, use the <strong>sigmoid</strong>: <code>1/(1+e^-z)</code>.</p>
<div class="callout">Stack neurons into layers, layers into a network. Each layer is just <code>X @ W + b</code> followed by an activation — the same matrix multiply from Module 1, over and over.</div>
<p><strong>Task:</strong> implement <code>relu</code> and <code>sigmoid</code>, then compute one neuron's output <code>a</code> for the given inputs.</p>`,
  starter: `import numpy as np\n\ndef relu(z):\n    # TODO: max(0, z), element-wise\n    return None\n\ndef sigmoid(z):\n    # TODO: 1 / (1 + e^-z)\n    return None\n\ninputs  = np.array([1.0, 2.0, 3.0])\nweights = np.array([0.2, -0.5, 0.1])\nbias    = 0.5\n\nz = inputs @ weights + bias\na = relu(z)\nprint("z =", z, "  relu(z) =", a, "  sigmoid(z) =", sigmoid(z))`,
  solution: `import numpy as np\ndef relu(z):\n    return np.maximum(0, z)\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\ninputs  = np.array([1.0, 2.0, 3.0])\nweights = np.array([0.2, -0.5, 0.1])\nbias    = 0.5\nz = inputs @ weights + bias\na = relu(z)\nprint("z =", z, "  relu(z) =", a, "  sigmoid(z) =", sigmoid(z))`,
  hint: "relu: np.maximum(0, z). sigmoid: 1/(1+np.exp(-z)). Here z = 0.0, so relu(z)=0.0 and sigmoid(z)=0.5.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    ok = abs(float(relu(np.array([-2.0]))[0])) < 1e-9 and abs(float(relu(np.array([3.0]))[0])-3.0) < 1e-9 and abs(float(sigmoid(np.array([0.0]))[0])-0.5) < 1e-9\n    __passed__ = bool(ok)\n    __msg__ = "Neuron works: relu clips negatives, sigmoid(0)=0.5." if ok else "Check relu=max(0,z) and sigmoid=1/(1+e^-z)."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m3l2",
  module: "Deep Learning",
  title: "Backprop: train a net from scratch",
  blurb: "Teach a 2-layer network the XOR problem in pure NumPy.",
  content: `
<p>XOR (output 1 when inputs differ) can't be solved by a straight line — it needs a hidden layer. We'll train a tiny 2-layer network to learn it, using nothing but NumPy. This is the real algorithm behind every deep learning framework.</p>
<p>The loop is exactly Module 2's gradient descent, extended:</p>
<ul>
<li><strong>Forward</strong> — push inputs through layers to a prediction.</li>
<li><strong>Loss</strong> — how wrong we are.</li>
<li><strong>Backward (backprop)</strong> — the chain rule sends the error backwards, giving each weight's gradient.</li>
<li><strong>Update</strong> — step every weight downhill.</li>
</ul>
<p>The forward and backward math is written for you. <strong>Task:</strong> complete the two weight updates, then read the final <code>loss</code>. Watch it fall.</p>`,
  starter: `import numpy as np\nnp.random.seed(1)\nX = np.array([[0,0],[0,1],[1,0],[1,1]], dtype=float)\ny = np.array([[0],[1],[1],[0]], dtype=float)   # XOR\nsig = lambda z: 1/(1+np.exp(-z))\nW1 = np.random.randn(2,4); b1 = np.zeros((1,4))\nW2 = np.random.randn(4,1); b2 = np.zeros((1,1))\nlr = 0.5\nfor epoch in range(4000):\n    h  = sig(X @ W1 + b1)          # hidden activations\n    out = sig(h @ W2 + b2)         # prediction\n    d_out = (out - y) * out * (1-out)         # output gradient\n    d_h   = (d_out @ W2.T) * h * (1-h)        # hidden gradient\n    # TODO: update W2,b2 then W1,b1 using the gradients below\n    gW2 = h.T @ d_out; gb2 = d_out.sum(0, keepdims=True)\n    gW1 = X.T @ d_h;   gb1 = d_h.sum(0, keepdims=True)\n    # W2 -= lr*gW2 ; b2 -= lr*gb2 ; W1 -= lr*gW1 ; b1 -= lr*gb1\n\nloss = float(np.mean((out - y)**2))\nprint("final loss:", round(loss,4))\nprint("predictions:", out.ravel().round(2))`,
  solution: `import numpy as np\nnp.random.seed(1)\nX = np.array([[0,0],[0,1],[1,0],[1,1]], dtype=float)\ny = np.array([[0],[1],[1],[0]], dtype=float)\nsig = lambda z: 1/(1+np.exp(-z))\nW1 = np.random.randn(2,4); b1 = np.zeros((1,4))\nW2 = np.random.randn(4,1); b2 = np.zeros((1,1))\nlr = 0.5\nfor epoch in range(4000):\n    h  = sig(X @ W1 + b1)\n    out = sig(h @ W2 + b2)\n    d_out = (out - y) * out * (1-out)\n    d_h   = (d_out @ W2.T) * h * (1-h)\n    gW2 = h.T @ d_out; gb2 = d_out.sum(0, keepdims=True)\n    gW1 = X.T @ d_h;   gb1 = d_h.sum(0, keepdims=True)\n    W2 -= lr*gW2; b2 -= lr*gb2; W1 -= lr*gW1; b1 -= lr*gb1\nloss = float(np.mean((out - y)**2))\nprint("final loss:", round(loss,4))\nprint("predictions:", out.ravel().round(2))`,
  hint: "Add the four update lines inside the loop: W2 -= lr*gW2; b2 -= lr*gb2; W1 -= lr*gW1; b1 -= lr*gb1.",
  test: `__passed__ = False\ntry:\n    import numpy as np\n    pred = sig(sig(X @ W1 + b1) @ W2 + b2)   # recompute from the trained weights, not the reported loss\n    ok = loss < 0.05 and np.allclose(pred.ravel(), [0,1,1,0], atol=0.15)\n    __passed__ = bool(ok)\n    __msg__ = f"Network learned XOR (loss {loss:.3f}); predictions {pred.ravel().round(2)}." if ok else "Loss/predictions off — did you apply all four weight updates inside the loop?"\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m3l3",
  module: "Deep Learning",
  title: "Frameworks: the PyTorch mental model",
  blurb: "What libraries automate, and the analog that runs here.",
  content: `
<p>You just wrote backprop by hand. <strong>PyTorch</strong> and <strong>TensorFlow</strong> exist so you never have to again. Their one big idea is <strong>autograd</strong>: you write only the forward pass, and the framework records every operation and computes all gradients automatically.</p>
<p>Real PyTorch (run this on your own machine or Colab — it needs a GPU-capable install, so it won't run in this browser):</p>
<div class="formula"><span class="dim">import torch, torch.nn as nn</span><br><span class="dim">model = nn.Sequential(nn.Linear(2,4), nn.ReLU(), nn.Linear(4,1))</span><br><span class="dim">loss = loss_fn(model(X), y); loss.backward()   # gradients, free</span><br><span class="dim">optimizer.step()                               # update</span></div>
<div class="callout">The pattern is identical to your XOR loop: forward → loss → backward → step. Frameworks just remove the manual calculus and add GPUs, data loaders, and pre-built layers.</div>
<p><strong>Task (runs here):</strong> build the same idea as a clean forward function. Complete a two-layer forward pass <code>net(X)</code> with a ReLU hidden layer, and confirm the output shape.</p>`,
  starter: `import numpy as np\nnp.random.seed(0)\nW1 = np.random.randn(2,4); b1 = np.zeros(4)\nW2 = np.random.randn(4,1); b2 = np.zeros(1)\n\ndef net(X):\n    # TODO: hidden = relu(X@W1+b1); return hidden@W2 + b2\n    return None\n\nX = np.random.randn(10, 2)   # 10 samples, 2 features\nout = net(X)\nprint("output shape:", None if out is None else out.shape)`,
  solution: `import numpy as np\nnp.random.seed(0)\nW1 = np.random.randn(2,4); b1 = np.zeros(4)\nW2 = np.random.randn(4,1); b2 = np.zeros(1)\ndef net(X):\n    hidden = np.maximum(0, X @ W1 + b1)\n    return hidden @ W2 + b2\nX = np.random.randn(10, 2)\nout = net(X)\nprint("output shape:", out.shape)`,
  hint: "hidden = np.maximum(0, X @ W1 + b1); return hidden @ W2 + b2. Output shape should be (10, 1).",
  test: `__passed__ = False\ntry:\n    import numpy as np\n    o = net(np.random.randn(10,2))\n    ok = o is not None and o.shape == (10,1)\n    __passed__ = bool(ok)\n    __msg__ = "Two-layer forward pass returns (10,1) — one output per sample." if ok else "Chain two layers with a ReLU between; output shape (10,1)."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m3l4",
  module: "Deep Learning",
  title: "How convolutions see images",
  blurb: "The operation behind computer vision, by hand.",
  content: `
<p>Images are grids of pixels. A dense layer would need a weight per pixel — millions. <strong>Convolutional neural networks (CNNs)</strong> instead slide a small <em>filter</em> (kernel) across the image, reusing the same few weights everywhere. Each filter learns to detect a pattern — an edge, a corner, a texture.</p>
<p>The core operation: at each position, multiply the filter by the patch beneath it and sum. This "convolution" produces a <em>feature map</em> highlighting where the pattern appears.</p>
<div class="callout">Stack convolutions and the network builds a hierarchy: edges → shapes → objects. This is how image classifiers, medical scanners, and self-driving vision work.</div>
<p><strong>Task:</strong> apply a vertical-edge filter to a tiny image by completing the convolution sum. The bright column should light up in the output.</p>`,
  starter: `import numpy as np\nimage = np.array([[0,0,9,9],\n                  [0,0,9,9],\n                  [0,0,9,9]], dtype=float)\nkernel = np.array([[-1,1],\n                   [-1,1]], dtype=float)   # detects a left→right rise\n\nH, W = image.shape\nkh, kw = kernel.shape\nout = np.zeros((H-kh+1, W-kw+1))\nfor i in range(H-kh+1):\n    for j in range(W-kw+1):\n        patch = image[i:i+kh, j:j+kw]\n        # TODO: out[i,j] = element-wise multiply patch by kernel, then sum\n        out[i,j] = 0\n\nprint(out)`,
  solution: `import numpy as np\nimage = np.array([[0,0,9,9],[0,0,9,9],[0,0,9,9]], dtype=float)\nkernel = np.array([[-1,1],[-1,1]], dtype=float)\nH, W = image.shape\nkh, kw = kernel.shape\nout = np.zeros((H-kh+1, W-kw+1))\nfor i in range(H-kh+1):\n    for j in range(W-kw+1):\n        patch = image[i:i+kh, j:j+kw]\n        out[i,j] = np.sum(patch * kernel)\nprint(out)`,
  hint: "out[i,j] = np.sum(patch * kernel). The middle column (the edge) should show the largest response.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    ok = out.shape == (2,3) and out[0,1] > out[0,0] and out[0,1] > out[0,2]\n    __passed__ = bool(ok)\n    __msg__ = "Filter fired strongest at the vertical edge." if ok else "Multiply patch by kernel and sum; the edge column should respond most."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},

/* ==================== MODULE 4 — NLP & LLMs ==================== */
{
  id: "m4l1",
  module: "NLP & LLMs",
  title: "Turning text into numbers",
  blurb: "Tokenization and the bag-of-words.",
  content: `
<p>Models only do maths, so the first NLP job is turning text into numbers. Step one is <strong>tokenization</strong>: splitting text into units (here, words; real LLMs use sub-word pieces so they can handle any word).</p>
<p>A classic representation is <strong>bag-of-words</strong>: build a vocabulary, then count how often each word appears. Order is lost, but it's enough for spam filters and topic classifiers.</p>
<div class="callout">Modern LLMs tokenize into "sub-words" (e.g. "tokenization" → "token" + "ization"). This is why they charge per <em>token</em>, not per word, and why they never see whole words the way you do.</div>
<p><strong>Task:</strong> tokenize the sentences and build <code>counts</code>, a dict mapping each word to how many times it appears across all sentences.</p>`,
  starter: `docs = ["the cat sat", "the dog sat", "the cat ran"]\n\ncounts = {}\nfor doc in docs:\n    for word in doc.split():\n        # TODO: increment counts[word]\n        pass\n\nprint(counts)`,
  solution: `docs = ["the cat sat", "the dog sat", "the cat ran"]\ncounts = {}\nfor doc in docs:\n    for word in doc.split():\n        counts[word] = counts.get(word, 0) + 1\nprint(counts)`,
  hint: "counts[word] = counts.get(word, 0) + 1. 'the' should end up at 3, 'cat' at 2.",
  test: `__passed__ = False\ntry:\n    ok = counts.get("the")==3 and counts.get("cat")==2 and counts.get("dog")==1\n    __passed__ = bool(ok)\n    __msg__ = "Bag-of-words built: the=3, cat=2, dog=1." if ok else "Count every token across all docs using counts.get(word,0)+1."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m4l2",
  module: "NLP & LLMs",
  title: "Embeddings & similarity",
  blurb: "Meaning as geometry: words become vectors.",
  content: `
<p>Counting words misses meaning — "great" and "excellent" look unrelated. <strong>Embeddings</strong> fix this: each word (or sentence, or document) becomes a vector of numbers, positioned so that similar meanings sit close together in space.</p>
<p>Closeness is measured by <strong>cosine similarity</strong> — the angle between two vectors, from −1 (opposite) to 1 (identical direction):</p>
<div class="formula">cos(a, b) = (a · b) / (‖a‖ · ‖b‖)</div>
<div class="callout">Embeddings are the quiet engine of modern AI: semantic search, recommendations, and (next lessons) RAG all rank things by embedding similarity. Real ones have hundreds of dimensions and are learned from billions of words.</div>
<p><strong>Task:</strong> implement <code>cosine</code>, then confirm "king" sits closer to "queen" than to "apple" in this toy embedding space.</p>`,
  starter: `import numpy as np\nemb = {\n    "king":  np.array([0.9, 0.8, 0.1]),\n    "queen": np.array([0.8, 0.9, 0.15]),\n    "apple": np.array([0.1, 0.2, 0.95]),\n}\n\ndef cosine(a, b):\n    # TODO: dot(a,b) / (norm(a)*norm(b))\n    return None\n\nkq = cosine(emb["king"], emb["queen"])\nka = cosine(emb["king"], emb["apple"])\nprint(f"king~queen = {kq:.3f}   king~apple = {ka:.3f}")`,
  solution: `import numpy as np\nemb = {\n    "king":  np.array([0.9, 0.8, 0.1]),\n    "queen": np.array([0.8, 0.9, 0.15]),\n    "apple": np.array([0.1, 0.2, 0.95]),\n}\ndef cosine(a, b):\n    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))\nkq = cosine(emb["king"], emb["queen"])\nka = cosine(emb["king"], emb["apple"])\nprint(f"king~queen = {kq:.3f}   king~apple = {ka:.3f}")`,
  hint: "np.dot(a,b) / (np.linalg.norm(a)*np.linalg.norm(b)). king~queen should be much higher than king~apple.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    kq = cosine(emb["king"], emb["queen"]); ka = cosine(emb["king"], emb["apple"])\n    ok = kq > 0.9 and kq > ka\n    __passed__ = bool(ok)\n    __msg__ = "Meaning as geometry: king is nearer queen than apple." if ok else "Compute cosine correctly; king~queen must exceed king~apple."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m4l3",
  module: "NLP & LLMs",
  title: "Attention, mechanically",
  blurb: "The one idea that made LLMs possible.",
  content: `
<p>The breakthrough behind every modern LLM is <strong>attention</strong>: when processing a word, the model looks at every other word and decides how much each one matters. "It" in a sentence learns to attend to the noun it refers to.</p>
<p>Scaled dot-product attention, the exact formula from the 2017 "Attention Is All You Need" paper:</p>
<div class="formula">scores  = Q · Kᵀ / √d<br>weights = softmax(scores)      <span class="dim"># each row sums to 1</span><br>output  = weights · V</div>
<p><strong>softmax</strong> turns raw scores into a probability distribution: <code>exp(s) / sum(exp(s))</code>. The output is a weighted blend of values, emphasising whatever the query found relevant.</p>
<p><strong>Task:</strong> implement <code>softmax</code>, then confirm each row of the attention weights sums to 1.</p>`,
  starter: `import numpy as np\nnp.random.seed(0)\nd = 4\nQ = np.random.randn(3, d)   # 3 tokens\nK = np.random.randn(3, d)\nV = np.random.randn(3, d)\n\ndef softmax(x):\n    # TODO: stable softmax along the last axis\n    # e = exp(x - max(x, axis=-1, keepdims=True)); return e / e.sum(-1, keepdims=True)\n    return None\n\nscores  = Q @ K.T / np.sqrt(d)\nweights = softmax(scores)\noutput  = weights @ V\nprint("row sums:", weights.sum(axis=1))`,
  solution: `import numpy as np\nnp.random.seed(0)\nd = 4\nQ = np.random.randn(3, d)\nK = np.random.randn(3, d)\nV = np.random.randn(3, d)\ndef softmax(x):\n    e = np.exp(x - x.max(axis=-1, keepdims=True))\n    return e / e.sum(axis=-1, keepdims=True)\nscores  = Q @ K.T / np.sqrt(d)\nweights = softmax(scores)\noutput  = weights @ V\nprint("row sums:", weights.sum(axis=1))`,
  hint: "e = np.exp(x - x.max(axis=-1, keepdims=True)); return e / e.sum(axis=-1, keepdims=True). Rows must sum to 1.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    ok = np.allclose(weights.sum(axis=1), 1.0)\n    __passed__ = bool(ok)\n    __msg__ = "Attention weights are valid distributions — each row sums to 1." if ok else "softmax rows must sum to 1. Subtract the row max, exp, then normalise."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m4l4",
  module: "NLP & LLMs",
  title: "How an LLM generates text",
  blurb: "Next-token prediction, one step at a time.",
  content: `
<p>An LLM is, mechanically, a next-token predictor. Given the text so far, it outputs a probability for every token in its vocabulary; you pick one, append it, and repeat. That loop — run millions of times over the internet during training — is all it fundamentally does.</p>
<ul>
<li><strong>Pretraining</strong> — learn to predict the next token over vast text. This alone yields grammar, facts, and reasoning.</li>
<li><strong>Sampling</strong> — <em>temperature</em> controls randomness: low = focused and repetitive, high = creative and risky. <em>Greedy</em> just takes the most likely token.</li>
</ul>
<div class="callout">"Hallucination" isn't a bug bolted on — it's the flip side of a system that always predicts a plausible next token, whether or not it knows the answer.</div>
<p><strong>Task:</strong> given the model's probability distribution over a vocabulary, implement <code>greedy_next</code> to return the single most likely next token.</p>`,
  starter: `import numpy as np\nvocab = ["the", "cat", "sat", "mat", "ran"]\n# model's predicted probabilities for the next token after "the cat"\nprobs = np.array([0.05, 0.10, 0.55, 0.05, 0.25])\n\ndef greedy_next(probs, vocab):\n    # TODO: return the token with the highest probability\n    return None\n\nprint("next token:", greedy_next(probs, vocab))`,
  solution: `import numpy as np\nvocab = ["the", "cat", "sat", "mat", "ran"]\nprobs = np.array([0.05, 0.10, 0.55, 0.05, 0.25])\ndef greedy_next(probs, vocab):\n    return vocab[int(np.argmax(probs))]\nprint("next token:", greedy_next(probs, vocab))`,
  hint: "np.argmax(probs) gives the index of the biggest probability; index into vocab. Answer: 'sat'.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    ok = greedy_next(np.array([0.05,0.10,0.55,0.05,0.25]), vocab) == "sat"\n    __passed__ = bool(ok)\n    __msg__ = "Greedy decoding picks 'sat' — the highest-probability token." if ok else "Return vocab[argmax(probs)]."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m4l5",
  module: "NLP & LLMs",
  title: "Prompting LLMs well",
  blurb: "The prompt is a contract, not a magic spell.",
  content: `
<p>Most applied AI work in 2026 is <em>building with</em> LLMs through their APIs, and the core skill is prompting. Reliable prompts share a shape:</p>
<ul>
<li><strong>Role / instruction</strong> — who the model is and what to do.</li>
<li><strong>Context</strong> — the data to work on, clearly delimited.</li>
<li><strong>Format</strong> — exactly how to reply (often "return JSON").</li>
</ul>
<p>Techniques worth knowing: <strong>zero-shot</strong> (just ask), <strong>few-shot</strong> (show examples), and <strong>chain-of-thought</strong> ("think step by step" — asking for reasoning before the answer improves hard tasks).</p>
<div class="callout">Treat prompts like code: version them, and separate instructions from data with delimiters so user input can't hijack your instructions (that's <em>prompt injection</em>).</div>
<p><strong>Task:</strong> finish <code>build_prompt</code> so it assembles a clean instruction + delimited context + format request. It runs here as pure string work — no API needed.</p>`,
  starter: `def build_prompt(review):\n    instruction = "Classify the sentiment of the review as positive or negative."\n    fmt = "Reply with one word only."\n    # TODO: return a prompt containing instruction, the review inside <review> tags, and fmt\n    prompt = ""\n    return prompt\n\nout = build_prompt("The food was cold and the service was slow.")\nprint(out)`,
  solution: `def build_prompt(review):\n    instruction = "Classify the sentiment of the review as positive or negative."\n    fmt = "Reply with one word only."\n    prompt = f"{instruction}\\n\\n<review>\\n{review}\\n</review>\\n\\n{fmt}"\n    return prompt\nout = build_prompt("The food was cold and the service was slow.")\nprint(out)`,
  hint: 'Use an f-string joining instruction, the review wrapped in <review>...</review> tags, and fmt.',
  test: `__passed__ = False\ntry:\n    p = build_prompt("great value").lower()\n    ok = "positive or negative" in p and "<review>" in p and "great value" in p and "one word" in p\n    __passed__ = bool(ok)\n    __msg__ = "Prompt has instruction, delimited context, and a format rule." if ok else "Include the instruction, the review inside <review> tags, and the format line."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m4l6",
  module: "NLP & LLMs",
  title: "RAG: retrieval-augmented generation",
  blurb: "Give the model your documents to stop it guessing.",
  content: `
<p>LLMs don't know your private documents and can invent facts. <strong>RAG</strong> is the industry-standard fix: before answering, <em>retrieve</em> the most relevant chunks of your own data and paste them into the prompt as context. The model then answers <em>from</em> real sources.</p>
<p>The pipeline:</p>
<ul>
<li><strong>Index</strong> — split documents into chunks, embed each into a vector, store them.</li>
<li><strong>Retrieve</strong> — embed the question, find the nearest chunks by cosine similarity.</li>
<li><strong>Generate</strong> — feed those chunks + the question to the LLM.</li>
</ul>
<div class="callout">Real systems store vectors in a database (FAISS, Chroma, pgvector). The maths is exactly the cosine similarity you already built.</div>
<p><strong>Task:</strong> complete <code>retrieve</code> — return the document whose embedding is most similar to the query embedding. This is the whole retrieval step, in miniature.</p>`,
  starter: `import numpy as np\ndocs = ["return policy: 30 days", "store hours: 9 to 5", "warranty: 2 years"]\ndoc_vecs = np.array([[1,0,0.1],[0,1,0.1],[0.9,0.1,0.2]], dtype=float)  # pretend embeddings\nquery_vec = np.array([0.95, 0.05, 0.15])   # "how long to send something back?"\n\ndef cosine(a, b):\n    return float(np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b)))\n\ndef retrieve(query_vec, doc_vecs, docs):\n    # TODO: score each doc by cosine similarity, return the best-matching doc string\n    return None\n\nprint("retrieved:", retrieve(query_vec, doc_vecs, docs))`,
  solution: `import numpy as np\ndocs = ["return policy: 30 days", "store hours: 9 to 5", "warranty: 2 years"]\ndoc_vecs = np.array([[1,0,0.1],[0,1,0.1],[0.9,0.1,0.2]], dtype=float)\nquery_vec = np.array([0.95, 0.05, 0.15])\ndef cosine(a, b):\n    return float(np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b)))\ndef retrieve(query_vec, doc_vecs, docs):\n    scores = [cosine(query_vec, dv) for dv in doc_vecs]\n    return docs[int(np.argmax(scores))]\nprint("retrieved:", retrieve(query_vec, doc_vecs, docs))`,
  hint: "Score every doc with cosine(query_vec, dv), then return docs[argmax(scores)]. Expect the return-policy doc.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    r = retrieve(np.array([0.95,0.05,0.15]), doc_vecs, docs)\n    ok = "return policy" in r\n    __passed__ = bool(ok)\n    __msg__ = "Retrieved the right chunk — the return policy answers the query." if ok else "Return the doc with the highest cosine similarity to the query."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m4l7",
  module: "NLP & LLMs",
  title: "AI agents & tool calling",
  blurb: "When the model can act, not just talk.",
  content: `
<p>An <strong>agent</strong> is an LLM given <em>tools</em> and a loop. Instead of only replying, the model can decide to call a function — search, run code, query a database — see the result, and continue. Tool calling is now a first-class feature of every major model API.</p>
<p>The loop:</p>
<ul>
<li>Give the model tool descriptions (name + what each does).</li>
<li>The model returns a structured request: call <code>calculator("12*8")</code>.</li>
<li><em>Your code</em> runs the tool and returns the result.</li>
<li>The model uses that result to finish its answer.</li>
</ul>
<div class="callout">This loop is the seed of everything "agentic": research assistants, coding agents, automation. Protocols like MCP (Model Context Protocol) standardise how models connect to tools and data.</div>
<p><strong>Task:</strong> implement the router in <code>run_tool</code> — given a tool name and argument, dispatch to the right function. We simulate the model's decision; you build the execution half.</p>`,
  starter: `def calculator(expr):\n    return eval(expr, {"__builtins__": {}}, {})   # sandboxed arithmetic\n\ndef word_count(text):\n    return len(text.split())\n\ntools = {"calculator": calculator, "word_count": word_count}\n\ndef run_tool(name, arg):\n    # TODO: look up the tool by name in 'tools' and call it with arg; return the result\n    return None\n\n# the \"model\" decided to call these:\nprint(run_tool("calculator", "12 * 8"))\nprint(run_tool("word_count", "agents can use tools"))`,
  solution: `def calculator(expr):\n    return eval(expr, {"__builtins__": {}}, {})\ndef word_count(text):\n    return len(text.split())\ntools = {"calculator": calculator, "word_count": word_count}\ndef run_tool(name, arg):\n    return tools[name](arg)\nprint(run_tool("calculator", "12 * 8"))\nprint(run_tool("word_count", "agents can use tools"))`,
  hint: "return tools[name](arg). calculator '12 * 8' → 96; word_count of the phrase → 4.",
  test: `__passed__ = False\ntry:\n    ok = run_tool("calculator", "12 * 8") == 96 and run_tool("word_count", "agents can use tools") == 4\n    __passed__ = bool(ok)\n    __msg__ = "Tool router works — the agent can now act (calc=96, count=4)." if ok else "Look the tool up by name and call it with the argument."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m4l8",
  module: "NLP & LLMs",
  title: "Fine-tuning, evaluation & safety",
  blurb: "Adapting, measuring, and shipping responsibly.",
  content: `
<p>The final mile of applied AI. Three ideas that separate a demo from a product:</p>
<ul>
<li><strong>Fine-tuning</strong> — adapt a base model to your domain or style. Full fine-tuning is costly, so most teams use <strong>LoRA / QLoRA</strong> (PEFT): freeze the giant model, train tiny adapter layers. Cheap, effective, runs on modest hardware.</li>
<li><strong>Evaluation</strong> — you can't improve what you don't measure. Open-ended outputs have no single right answer, so teams build eval sets and score with metrics, human review, or an LLM-as-judge.</li>
<li><strong>Safety &amp; alignment</strong> — guard against harmful outputs, prompt injection, and confident falsehoods. Defense in depth: careful design, input/output filtering, and monitoring. No single layer is enough.</li>
</ul>
<div class="callout">You've now walked the full stack: data → classical ML → neural nets → transformers → prompting, RAG, agents, and shipping. The frontier moves fast, but these mechanics are the stable ground under it.</div>
<p><strong>Final task:</strong> implement <code>accuracy</code> for an eval set — the fraction of model answers that match the expected answers. The humble metric that keeps everyone honest.</p>`,
  starter: `expected = ["positive", "negative", "positive", "neutral", "negative"]\nmodel_out = ["positive", "negative", "negative", "neutral", "negative"]\n\ndef accuracy(preds, gold):\n    # TODO: fraction where preds[i] == gold[i]\n    return None\n\nprint("eval accuracy:", accuracy(model_out, expected))`,
  solution: `expected = ["positive", "negative", "positive", "neutral", "negative"]\nmodel_out = ["positive", "negative", "negative", "neutral", "negative"]\ndef accuracy(preds, gold):\n    correct = sum(1 for p, g in zip(preds, gold) if p == g)\n    return correct / len(gold)\nprint("eval accuracy:", accuracy(model_out, expected))`,
  hint: "Count matches with zip: sum(p==g for p,g in zip(preds,gold)) / len(gold). Here 4/5 = 0.8.",
  test: `__passed__ = False\ntry:\n    a = accuracy(["a","b","c"], ["a","x","c"])\n    ok = abs(a - 2/3) < 1e-9\n    __passed__ = bool(ok)\n    __msg__ = "Eval metric works — that's the applied-LLM foundation. RAG in depth comes next." if ok else "Return matches / total. For the sample it's 0.8."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},

/* ==================== MODULE 5 — RAG IN DEPTH ==================== */
{
  id: "m5l1",
  module: "RAG in Depth",
  title: "Why naive RAG fails",
  blurb: "The pipeline, its weak point, and when to reach for it.",
  content: `
<p>You met RAG earlier as "retrieve chunks, paste into the prompt". That's the <em>prototype</em>. In production it quietly fails — and when a RAG system gives a bad answer, the fault is far more often in <strong>retrieval than in generation</strong>: the model can only be as good as the chunks you hand it. Fix retrieval and everything downstream improves.</p>
<p>The full pipeline, which this module builds piece by piece:</p>
<div class="formula">INDEX → QUERY → RETRIEVE → RE-RANK → AUGMENT → GENERATE → EVALUATE</div>
<p><strong>When to use what:</strong></p>
<ul>
<li><strong>RAG</strong> — your own/changing knowledge, need citations, cost-sensitive at scale. The default for grounded Q&amp;A.</li>
<li><strong>Long context</strong> — the whole source fits in the window and you need genuine synthesis across it. Simpler, but pricier per call and harder to cite.</li>
<li><strong>Fine-tuning</strong> — teach <em>behaviour, format, or tone</em>, not facts. Facts go stale; RAG keeps them fresh.</li>
</ul>
<div class="callout">Naive vector search alone leaves a lot on the table; layering hybrid search, reranking and better chunking on top measurably lifts answer quality on factual benchmarks. The lessons ahead are exactly those upgrades.</div>
<p><strong>Task:</strong> implement <code>top_k</code> — return the indices of the <code>k</code> most similar documents, best first. This is the retrieve step we'll spend the module improving.</p>`,
  starter: `import numpy as np\ndocs = ["Cats are small domestic felines.",\n        "The Eiffel Tower is a landmark in Paris.",\n        "Dogs are loyal domestic companions.",\n        "Paris is the capital city of France."]\ndoc_vecs = np.array([[0.9,0.10,0.00],\n                     [0.2,0.70,0.30],\n                     [0.85,0.20,0.05],\n                     [0.1,0.95,0.10]])\nquery_vec = np.array([0.12, 0.93, 0.12])   # "What is the capital of France?"\n\ndef cosine(a, b):\n    return float(np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b)))\n\ndef top_k(query_vec, doc_vecs, k=2):\n    # TODO: score every doc by cosine, return indices of the top k (best first)\n    return None\n\nidx = top_k(query_vec, doc_vecs, 2)\nprint("retrieved:", [docs[i] for i in idx] if idx else None)`,
  solution: `import numpy as np\ndocs = ["Cats are small domestic felines.",\n        "The Eiffel Tower is a landmark in Paris.",\n        "Dogs are loyal domestic companions.",\n        "Paris is the capital city of France."]\ndoc_vecs = np.array([[0.9,0.10,0.00],[0.2,0.70,0.30],[0.85,0.20,0.05],[0.1,0.95,0.10]])\nquery_vec = np.array([0.12, 0.93, 0.12])\ndef cosine(a, b):\n    return float(np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b)))\ndef top_k(query_vec, doc_vecs, k=2):\n    sims = [cosine(query_vec, dv) for dv in doc_vecs]\n    return sorted(range(len(doc_vecs)), key=lambda i: -sims[i])[:k]\nidx = top_k(query_vec, doc_vecs, 2)\nprint("retrieved:", [docs[i] for i in idx])`,
  hint: "Score each doc with cosine, then sorted(range(n), key=lambda i: -sims[i])[:k]. The capital-of-France doc (index 3) should come first.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    idx = top_k(np.array([0.12,0.93,0.12]), doc_vecs, 2)\n    ok = idx is not None and idx[0] == 3 and len(idx) == 2\n    __passed__ = bool(ok)\n    __msg__ = "Retrieved the capital-of-France doc first — the retrieve step works." if ok else "Return the indices of the top-k by cosine, best first. Index 3 should lead."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m5l2",
  module: "RAG in Depth",
  title: "Chunking: size & overlap",
  blurb: "Where you cut the text decides what you can retrieve.",
  content: `
<p>You can't embed a whole document as one vector — retrieval needs pieces. How you cut them is the single highest-leverage decision in RAG. Cut badly and you split a sentence from its answer, a row from its table, a function from its signature.</p>
<p>The baseline is <strong>fixed-size chunks with overlap</strong>: slide a window of <code>size</code> words across the text, stepping forward by <code>size − overlap</code> each time. The overlap carries context across the boundary so an idea straddling two chunks survives in at least one.</p>
<div class="callout">Rules of thumb: chunks big enough to be self-contained, small enough to be specific (often a few hundred tokens), with ~10–20% overlap. And always attach metadata — source, heading, page — so you can cite and filter later.</div>
<p><strong>Task:</strong> complete the sliding-window chunker. Step forward by <code>size − overlap</code>, and stop once a chunk reaches the end.</p>`,
  starter: `def chunk_words(text, size, overlap):\n    words = text.split()\n    step = size - overlap\n    out = []\n    i = 0\n    while i < len(words):\n        out.append(" ".join(words[i:i+size]))\n        if i + size >= len(words):\n            break\n        # TODO: advance i by 'step'\n        pass\n    return out\n\ntext = "retrieval augmented generation grounds a model in your own private documents at query time"\nchunks = chunk_words(text, size=5, overlap=2)\nfor c in chunks: print(c)`,
  solution: `def chunk_words(text, size, overlap):\n    words = text.split()\n    step = size - overlap\n    out = []\n    i = 0\n    while i < len(words):\n        out.append(" ".join(words[i:i+size]))\n        if i + size >= len(words):\n            break\n        i += step\n    return out\ntext = "retrieval augmented generation grounds a model in your own private documents at query time"\nchunks = chunk_words(text, size=5, overlap=2)\nfor c in chunks: print(c)`,
  hint: "Add i += step. With size=5, overlap=2 the last 2 words of one chunk equal the first 2 of the next.",
  test: `__passed__ = False\ntry:\n    ch = chunk_words("a b c d e f g h", size=4, overlap=1)\n    w0 = ch[0].split(); w1 = ch[1].split()\n    ok = len(ch) >= 2 and w0[-1:] == w1[:1]\n    __passed__ = bool(ok)\n    __msg__ = "Windowed with overlap — chunks share their boundary words." if ok else "Advance by size-overlap so consecutive chunks overlap by 'overlap' words."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m5l3",
  module: "RAG in Depth",
  title: "Semantic chunking",
  blurb: "Cut where the meaning changes, not every N words.",
  content: `
<p>Fixed windows cut blindly — mid-sentence, mid-idea. <strong>Semantic chunking</strong> cuts where the <em>topic</em> shifts instead. Embed the text sentence by sentence, then start a new chunk whenever the similarity between two neighbouring sentences drops below a threshold. A big drop means the subject changed — a natural seam.</p>
<div class="formula">for each adjacent pair (s, s+1):<br>&nbsp;&nbsp;if cosine(vec[s], vec[s+1]) &lt; threshold → start a new chunk</div>
<p>The payoff: each chunk is a coherent unit of meaning, so retrieval returns something that actually stands on its own. Published comparisons put semantic chunking meaningfully above fixed-size on the same data.</p>
<div class="callout">More advanced still: <strong>contextual retrieval</strong> (prepend an LLM-written one-line summary of the whole doc to each chunk before embedding) and <strong>sentence-window</strong> (retrieve on single sentences, then feed the LLM the neighbours around the hit).</div>
<p><strong>Task:</strong> group sentence indices into chunks, breaking wherever adjacent similarity falls under <code>threshold</code>.</p>`,
  starter: `import numpy as np\n# sentence embeddings: 3 about topic A, then 2 about topic B\nsent_vecs = np.array([[1.0,0.0,0.0],[0.9,0.1,0.0],[0.95,0.05,0.0],\n                      [0.0,1.0,0.0],[0.1,0.9,0.0]])\n\ndef cosine(a, b):\n    return float(np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b)))\n\ndef semantic_chunks(sent_vecs, threshold=0.5):\n    groups = [[0]]\n    for i in range(1, len(sent_vecs)):\n        sim = cosine(sent_vecs[i-1], sent_vecs[i])\n        # TODO: if sim < threshold start a new group [i]; else append i to the current group\n        pass\n    return groups\n\nprint(semantic_chunks(sent_vecs, 0.5))`,
  solution: `import numpy as np\nsent_vecs = np.array([[1.0,0.0,0.0],[0.9,0.1,0.0],[0.95,0.05,0.0],[0.0,1.0,0.0],[0.1,0.9,0.0]])\ndef cosine(a, b):\n    return float(np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b)))\ndef semantic_chunks(sent_vecs, threshold=0.5):\n    groups = [[0]]\n    for i in range(1, len(sent_vecs)):\n        sim = cosine(sent_vecs[i-1], sent_vecs[i])\n        if sim < threshold:\n            groups.append([i])\n        else:\n            groups[-1].append(i)\n    return groups\nprint(semantic_chunks(sent_vecs, 0.5))`,
  hint: "if sim < threshold: groups.append([i]) else: groups[-1].append(i). Expect two groups, split before index 3.",
  test: `import numpy as np\n__passed__ = False\ntry:\n    g = semantic_chunks(sent_vecs, 0.5)\n    ok = len(g) == 2 and g[0] == [0,1,2] and g[1] == [3,4]\n    __passed__ = bool(ok)\n    __msg__ = "Split exactly at the topic change — two coherent chunks." if ok else "Break when adjacent similarity drops below threshold. Expected [[0,1,2],[3,4]]."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m5l4",
  module: "RAG in Depth",
  title: "A vector store with metadata",
  blurb: "Index once, search fast, keep the sources attached.",
  content: `
<p>An index holds every chunk's vector so you can find nearest neighbours quickly. In production this is a vector database — FAISS, Chroma, Weaviate, pgvector — but the core is simple: store <code>(text, vector, metadata)</code> and, at query time, return the closest vectors.</p>
<p>The <strong>metadata</strong> is not optional. Source file, section heading, page, parent-chunk id: this is what lets you <em>cite</em> answers and <em>filter</em> before searching (e.g. "only 2026 HR policies"). Filtering first shrinks the haystack and kills a lot of noise.</p>
<div class="callout">Real stores use approximate nearest-neighbour indexes (HNSW) to search millions of vectors in milliseconds. Your brute-force cosine here is the same idea, just exhaustive.</div>
<p><strong>Task:</strong> finish <code>search</code> so it returns the top-<code>k</code> stored items by cosine similarity, each still carrying its metadata.</p>`,
  starter: `import numpy as np\nclass VectorStore:\n    def __init__(self):\n        self.items = []\n    def add(self, text, vec, meta):\n        self.items.append({"text": text, "vec": np.asarray(vec, float), "meta": meta})\n    def search(self, qvec, k=2):\n        qvec = np.asarray(qvec, float)\n        def cos(a, b): return float(np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b)))\n        # TODO: score every item by cos(qvec, item["vec"]); return the top-k items (dicts), best first\n        return None\n\nstore = VectorStore()\nstore.add("Refunds within 30 days.",   [1,0,0.1], {"source":"policy.pdf","page":3})\nstore.add("Office hours are 9 to 5.",  [0,1,0.1], {"source":"handbook.pdf","page":8})\nstore.add("Warranty lasts two years.", [0.9,0.1,0.2], {"source":"policy.pdf","page":5})\n\nhits = store.search([0.95,0.05,0.15], k=1)\nprint(hits[0]["text"], "->", hits[0]["meta"] if hits else None)`,
  solution: `import numpy as np\nclass VectorStore:\n    def __init__(self):\n        self.items = []\n    def add(self, text, vec, meta):\n        self.items.append({"text": text, "vec": np.asarray(vec, float), "meta": meta})\n    def search(self, qvec, k=2):\n        qvec = np.asarray(qvec, float)\n        def cos(a, b): return float(np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b)))\n        scored = sorted(self.items, key=lambda it: -cos(qvec, it["vec"]))\n        return scored[:k]\nstore = VectorStore()\nstore.add("Refunds within 30 days.",   [1,0,0.1], {"source":"policy.pdf","page":3})\nstore.add("Office hours are 9 to 5.",  [0,1,0.1], {"source":"handbook.pdf","page":8})\nstore.add("Warranty lasts two years.", [0.9,0.1,0.2], {"source":"policy.pdf","page":5})\nhits = store.search([0.95,0.05,0.15], k=1)\nprint(hits[0]["text"], "->", hits[0]["meta"])`,
  hint: "sorted(self.items, key=lambda it: -cos(qvec, it['vec']))[:k]. The top hit's metadata source should be policy.pdf.",
  test: `__passed__ = False\ntry:\n    hits = store.search([0.95,0.05,0.15], k=1)\n    ok = hits and hits[0]["meta"]["source"] == "policy.pdf" and "text" in hits[0]\n    __passed__ = bool(ok)\n    __msg__ = "Nearest chunk returned with its source metadata intact — ready to cite." if ok else "Return top-k items by cosine, keeping the metadata dict."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m5l5",
  module: "RAG in Depth",
  title: "Hybrid search: keywords still matter",
  blurb: "Vectors miss exact terms. Keyword search catches them.",
  content: `
<p>Embeddings are powerful but lossy — they blur meaning into one vector. That blurring hurts on the things users often search for most precisely: <strong>names, acronyms, error codes, product IDs, legal terms</strong>. "GDPR", "SKU-4471", "ERR_502" can slip past pure semantic search.</p>
<p><strong>Hybrid search</strong> runs two retrievers and combines them: <em>dense</em> (embeddings, for meaning) and <em>sparse</em> (keyword — BM25 in production, for exact tokens). Dense catches "how do I get my money back" → refund policy; sparse guarantees "GDPR" lands on the GDPR clause.</p>
<div class="callout">BM25 is the classic keyword ranking function (term frequency, dampened, weighted by how rare the term is). Here we use a stripped-down term-overlap count to show the effect; the principle is identical.</div>
<p><strong>Task:</strong> implement a simple <code>keyword_score</code> (how many query words appear in the doc). Watch it rank the doc with the exact term on top.</p>`,
  starter: `docs = ["Our data retention and privacy obligations are reviewed yearly.",\n        "GDPR consent rules require an explicit opt-in for personal data.",\n        "The staff canteen is open on weekdays."]\nquery = "gdpr consent rules"\n\ndef keyword_score(query, doc):\n    q = set(query.lower().split())\n    # TODO: count how many words of the doc are in q\n    return 0\n\nscores = [keyword_score(query, d) for d in docs]\nprint("scores:", scores)\nprint("best keyword match:", docs[scores.index(max(scores))])`,
  solution: `docs = ["Our data retention and privacy obligations are reviewed yearly.",\n        "GDPR consent rules require an explicit opt-in for personal data.",\n        "The staff canteen is open on weekdays."]\nquery = "gdpr consent rules"\ndef keyword_score(query, doc):\n    q = set(query.lower().split())\n    return sum(1 for w in doc.lower().split() if w in q)\nscores = [keyword_score(query, d) for d in docs]\nprint("scores:", scores)\nprint("best keyword match:", docs[scores.index(max(scores))])`,
  hint: "sum(1 for w in doc.lower().split() if w in q). The GDPR doc (index 1) should score highest.",
  test: `__passed__ = False\ntry:\n    s = [keyword_score("gdpr consent rules", d) for d in docs]\n    ok = s.index(max(s)) == 1 and max(s) >= 2\n    __passed__ = bool(ok)\n    __msg__ = "Keyword search nailed the exact term the embedding might blur." if ok else "Count query words present in each doc; the GDPR doc should win."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m5l6",
  module: "RAG in Depth",
  title: "Reciprocal Rank Fusion",
  blurb: "The one-line trick that merges two rankings.",
  content: `
<p>Hybrid search leaves you with two ranked lists — one from vectors, one from keywords — on totally different score scales (cosine 0.85 vs a BM25 of 12.4). How do you merge them fairly? You <em>ignore the scores</em> and use only the ranks. That's <strong>Reciprocal Rank Fusion (RRF)</strong>, the default in Elasticsearch, Azure AI Search, Weaviate and more.</p>
<div class="formula">RRF(d) = Σ over each list  1 / (k + rank(d))<br><span class="dim">rank starts at 1 · k = 60 by default · missing from a list → adds 0</span></div>
<p>The effect: a document both retrievers rank highly rises to the top, even if neither put it strictly first. It's "voting with polite weights" — no single retriever can force its favourite through, but none is ignored. <code>k=60</code> is the value from the original 2009 paper; smaller <code>k</code> trusts the very top results more.</p>
<p><strong>Task:</strong> implement <code>rrf</code>. Given the BM25 and dense rankings below, the document both agree on should come out on top.</p>`,
  starter: `def rrf(rankings, k=60):\n    scores = {}\n    for lst in rankings:\n        for rank, doc in enumerate(lst, start=1):\n            # TODO: scores[doc] += 1 / (k + rank)   (use .get for the first time)\n            pass\n    return sorted(scores, key=lambda d: -scores[d])\n\nbm25  = ["D1", "D2", "D3"]     # keyword ranking\ndense = ["D4", "D2", "D5"]     # vector ranking\nprint("fused:", rrf([bm25, dense]))`,
  solution: `def rrf(rankings, k=60):\n    scores = {}\n    for lst in rankings:\n        for rank, doc in enumerate(lst, start=1):\n            scores[doc] = scores.get(doc, 0.0) + 1.0/(k + rank)\n    return sorted(scores, key=lambda d: -scores[d])\nbm25  = ["D1", "D2", "D3"]\ndense = ["D4", "D2", "D5"]\nprint("fused:", rrf([bm25, dense]))`,
  hint: "scores[doc] = scores.get(doc, 0.0) + 1.0/(k+rank). D2 is rank 2 in both lists — first in neither, yet the consensus winner.",
  test: `__passed__ = False\ntry:\n    fused = rrf([["D1","D2","D3"], ["D4","D2","D5"]])\n    ok = fused[0] == "D2"\n    __passed__ = bool(ok)\n    __msg__ = "RRF merged both rankings — D2, agreed on by both, rose to the top." if ok else "Sum 1/(k+rank) across lists. D2 (rank 2 in both) should lead."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m5l7",
  module: "RAG in Depth",
  title: "Reranking: the two-stage retriever",
  blurb: "Retrieve wide and cheap, then re-score with a sharper model.",
  content: `
<p>The embedding you search with is a <em>bi-encoder</em>: it turns the query and each chunk into vectors <em>separately</em>, so it's fast but can't judge them together. That's why the top-5 by cosine aren't always the 5 most useful.</p>
<p>The production fix is a <strong>two-stage pipeline</strong>:</p>
<ul>
<li><strong>Retrieve</strong> — bi-encoder pulls a wide candidate set (top 20–50). Cheap.</li>
<li><strong>Rerank</strong> — a <em>cross-encoder</em> looks at each (query, chunk) pair <em>jointly</em> and scores true relevance. Slower per pair, far more accurate. Keep the top 3–5.</li>
</ul>
<div class="callout">Rule of thumb: retrieve 20, rerank to 5, send 3–5 to the model. 2026 rerankers include Cohere Rerank 3.5, Voyage rerank-2.5, and open-source BGE reranker-v2 — but always benchmark on your own data; gains aren't universal.</div>
<p><strong>Task:</strong> the bi-encoder returned candidates in a so-so order (the best one landed last). Implement <code>rerank</code> to reorder them by the cross-encoder score.</p>`,
  starter: `# candidate order from the fast bi-encoder retrieval (best-relevant chunk ended up last)\ncandidates = ["chunk_A", "chunk_C", "chunk_D", "chunk_B"]\n# cross-encoder joint relevance scores (query, chunk): higher = more relevant\ncross = {"chunk_A": 0.21, "chunk_B": 0.93, "chunk_C": 0.40, "chunk_D": 0.55}\n\ndef rerank(candidates, cross):\n    # TODO: return candidates sorted by their cross score, highest first\n    return None\n\nprint("reranked:", rerank(candidates, cross))`,
  solution: `candidates = ["chunk_A", "chunk_C", "chunk_D", "chunk_B"]\ncross = {"chunk_A": 0.21, "chunk_B": 0.93, "chunk_C": 0.40, "chunk_D": 0.55}\ndef rerank(candidates, cross):\n    return sorted(candidates, key=lambda c: -cross[c])\nprint("reranked:", rerank(candidates, cross))`,
  hint: "sorted(candidates, key=lambda c: -cross[c]). chunk_B (0.93) should jump from last to first.",
  test: `__passed__ = False\ntry:\n    r = rerank(["chunk_A","chunk_C","chunk_D","chunk_B"], {"chunk_A":0.21,"chunk_B":0.93,"chunk_C":0.40,"chunk_D":0.55})\n    ok = r[0] == "chunk_B" and r[-1] == "chunk_A"\n    __passed__ = bool(ok)\n    __msg__ = "Reranked: the most relevant chunk moved from last to first." if ok else "Sort by the cross-encoder score, descending. chunk_B should lead."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m5l8",
  module: "RAG in Depth",
  title: "Query transformation: multi-query & HyDE",
  blurb: "Fix the question before it ever hits the index.",
  content: `
<p>Users ask short, messy questions; your documents are written differently. The gap between them sinks retrieval. So transform the query first:</p>
<ul>
<li><strong>Multi-query</strong> — ask an LLM to rewrite the question several ways, retrieve for each, and merge the results. Different phrasings surface different chunks.</li>
<li><strong>HyDE</strong> (Hypothetical Document Embeddings) — have the LLM <em>write a fake answer</em> to the question, then embed <em>that</em> and search with it. A hypothetical answer sits closer in embedding space to the real answer chunks than a terse question does.</li>
<li><strong>Decomposition</strong> — break a multi-part question into sub-questions, retrieve for each.</li>
</ul>
<div class="callout">These matter because "How do I reset my password?" and the doc titled "Password reset policy" can be semantically close yet not the closest match. Rewriting closes that gap before retrieval even runs.</div>
<p><strong>Task:</strong> implement <code>merge_unique</code> — combine the ranked results of several query variants into one list, preserving order and dropping duplicates. Notice the target doc that only one variant found.</p>`,
  starter: `# each variant of the question retrieved its own short list\nvariant_results = [\n    ["d1", "d2"],        # original phrasing — misses the target d5\n    ["d5", "d2"],        # a rewrite — finds d5\n    ["d1", "d5"],        # another rewrite\n]\n\ndef merge_unique(result_lists):\n    out = []\n    # TODO: add each doc in order, skipping ones already in 'out'\n    return out\n\nmerged = merge_unique(variant_results)\nprint("merged candidates:", merged)`,
  solution: `variant_results = [\n    ["d1", "d2"],\n    ["d5", "d2"],\n    ["d1", "d5"],\n]\ndef merge_unique(result_lists):\n    out = []\n    for lst in result_lists:\n        for d in lst:\n            if d not in out:\n                out.append(d)\n    return out\nmerged = merge_unique(variant_results)\nprint("merged candidates:", merged)`,
  hint: "Loop lists then docs; append d only if d not in out. Result: d1, d2, d5 — the rewrite rescued d5.",
  test: `__passed__ = False\ntry:\n    m = merge_unique([["d1","d2"],["d5","d2"],["d1","d5"]])\n    ok = "d5" in m and len(m) == len(set(m)) and len(m) == 3\n    __passed__ = bool(ok)\n    __msg__ = "Multi-query union recovered d5 that the original phrasing missed." if ok else "Union the lists, preserving order, no duplicates. Expect d1, d2, d5."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m5l9",
  module: "RAG in Depth",
  title: "Grounded generation & citations",
  blurb: "Assemble the prompt so the model can't wander off-source.",
  content: `
<p>Retrieval done, now generation. The prompt is a contract that keeps the model honest. Three musts:</p>
<ul>
<li><strong>Delimit the context</strong> and tag each chunk with its source, so answers can carry citations like <code>[S1]</code>.</li>
<li><strong>Constrain the model</strong> — "answer using only the context; if it's not there, say you don't know." This is what suppresses hallucination.</li>
<li><strong>Mind the order.</strong> Models attend less to the middle of a long context ("lost in the middle"), so place the strongest chunks first (and, if needed, repeat the key one last).</li>
</ul>
<div class="callout">Grounding + citations is the whole point of RAG over a bare LLM: answers you can trace back to a source and verify. That's why regulated fields (legal, medical, finance) adopted it first.</div>
<p><strong>Task:</strong> build the grounded prompt — instruction + each source-tagged chunk + the question.</p>`,
  starter: `chunks = [\n    {"source": "S1", "text": "Refunds are available within 30 days of purchase."},\n    {"source": "S2", "text": "Items must be returned unused and in original packaging."},\n    {"source": "S3", "text": "Store credit is issued for late returns."},\n]\nquestion = "How long do I have to get a refund?"\n\ndef build_grounded_prompt(question, chunks):\n    rules = ("Answer using ONLY the context below. Cite sources like [S1]. "\n             "If the answer is not in the context, say you don't know.")\n    # TODO: join chunks as \"[source] text\", then return rules + context + question\n    return ""\n\nprint(build_grounded_prompt(question, chunks))`,
  solution: `chunks = [\n    {"source": "S1", "text": "Refunds are available within 30 days of purchase."},\n    {"source": "S2", "text": "Items must be returned unused and in original packaging."},\n    {"source": "S3", "text": "Store credit is issued for late returns."},\n]\nquestion = "How long do I have to get a refund?"\ndef build_grounded_prompt(question, chunks):\n    rules = ("Answer using ONLY the context below. Cite sources like [S1]. "\n             "If the answer is not in the context, say you don't know.")\n    context = "\\n\\n".join(f"[{c['source']}] {c['text']}" for c in chunks)\n    return f"{rules}\\n\\nContext:\\n{context}\\n\\nQuestion: {question}"\nprint(build_grounded_prompt(question, chunks))`,
  hint: "context = '\\n\\n'.join(f\"[{c['source']}] {c['text']}\" for c in chunks); then f-string rules + context + question.",
  test: `__passed__ = False\ntry:\n    p = build_grounded_prompt("How long do I have to get a refund?", chunks).lower()\n    ok = "only" in p and "[s1]" in p and "[s2]" in p and "[s3]" in p and "refund" in p and "don't know" in p\n    __passed__ = bool(ok)\n    __msg__ = "Grounded prompt built: constrained, source-tagged, citable." if ok else "Include the ONLY-the-context rule, all three [S#] tags, and the question."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
},
{
  id: "m5l10",
  module: "RAG in Depth",
  title: "Evaluating RAG (RAGAS)",
  blurb: "You can't improve what you don't measure. The finale.",
  content: `
<p>A RAG system has two halves that fail differently, so you measure both. The standard framework is <strong>RAGAS</strong>, with four metrics:</p>
<ul>
<li><strong>Context precision</strong> (retrieval) — are the <em>relevant</em> chunks ranked near the top, not buried under noise?</li>
<li><strong>Context recall</strong> (retrieval) — did you retrieve <em>all</em> the info the answer needs?</li>
<li><strong>Faithfulness</strong> (generation) — is every claim in the answer supported by the retrieved context? This is your hallucination gauge: <code>supported claims / total claims</code>.</li>
<li><strong>Answer relevance</strong> (generation) — does the answer actually address the question?</li>
</ul>
<div class="callout">Split retrieval from generation and you can tell <em>which</em> half broke. Low context recall → fix chunking/retrieval. Low faithfulness with good context → fix the prompt or model. Track these in CI and after deployment, not once.</div>
<p><strong>Final task:</strong> implement <code>faithfulness</code> and <code>context_precision</code>. The humble ratios that keep a whole pipeline honest.</p>`,
  starter: `# The answer made 3 claims; 2 are backed by the retrieved context.\nclaims_total, claims_supported = 3, 2\n# 4 chunks were retrieved; these flags mark which were actually relevant (rank order).\nrelevant_flags = [1, 0, 1, 1]\n\ndef faithfulness(supported, total):\n    # TODO: fraction of answer claims supported by context\n    return None\n\ndef context_precision(relevant_flags):\n    # TODO: fraction of retrieved chunks that were relevant\n    return None\n\nprint("faithfulness:", faithfulness(claims_supported, claims_total))\nprint("context precision:", context_precision(relevant_flags))`,
  solution: `claims_total, claims_supported = 3, 2\nrelevant_flags = [1, 0, 1, 1]\ndef faithfulness(supported, total):\n    return supported / total\ndef context_precision(relevant_flags):\n    return sum(relevant_flags) / len(relevant_flags)\nprint("faithfulness:", faithfulness(claims_supported, claims_total))\nprint("context precision:", context_precision(relevant_flags))`,
  hint: "faithfulness = supported/total (2/3). context_precision = sum(flags)/len(flags) (3/4 = 0.75).",
  test: `__passed__ = False\ntry:\n    f = faithfulness(2, 3); cp = context_precision([1,0,1,1])\n    ok = abs(f - 2/3) < 1e-9 and abs(cp - 0.75) < 1e-9\n    __passed__ = bool(ok)\n    __msg__ = "That's RAG end to end — chunk, index, hybrid, fuse, rerank, ground, evaluate. You've built the whole pipeline by hand." if ok else "faithfulness = supported/total; context_precision = relevant/total."\nexcept Exception as e:\n    __msg__ = "Error: " + str(e)`,
  run: "check"
}

];

if (typeof module !== "undefined") module.exports = COURSE;
if (typeof window !== "undefined") window.COURSE = COURSE;
