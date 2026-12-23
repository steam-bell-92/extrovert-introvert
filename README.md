# Extrovert vs Introvert Classification

## Problem Statement

Behavioral survey attributes need a reproducible method for classifying personalities into extrovert or introvert categories.

## Solution

**Problem:** Personality labels must be inferred from a set of everyday behavioral features.

**Solution:** The project trains a logistic regression classifier on the included dataset and provides a static interface alongside the analysis.

## Project Structure

```text
extrovert-introvert/
├── code/
│   ├── model.ipynb
│   └── model.py
├── data/
│   └── personality_dataset.csv
├── web/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── .gitignore
├── LICENSE.md
├── README.md
└── requirements.txt
```

## Tech Stack

- Python, pandas, NumPy
- scikit-learn, joblib
- matplotlib, seaborn
- HTML, CSS, JavaScript

## Usage

```bash
python -m pip install -r requirements.txt
python code/model.py
python -m http.server 8000 --directory web
```

Open `http://localhost:8000` for the static website or `code/model.ipynb` in Jupyter.

## License

Licensed under the MIT License. See [LICENSE.md](LICENSE.md).
