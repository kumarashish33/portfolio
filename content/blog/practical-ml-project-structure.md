---
title: "A Practical Structure for Small Machine Learning Projects"
description: "How I organize lightweight ML projects so experiments can become deployable applications."
date: "2026-07-01"
updated: "2026-07-04"
category: "Machine Learning"
tags: ["Python", "Scikit-learn", "MLOps", "Project Structure"]
---

Small machine learning projects often start as notebooks, but they become more useful when the important pieces are easy to run, test, and deploy.

## The Core Shape

- `config` keeps paths and tunable parameters visible.
- `src/data` loads and validates datasets.
- `src/features` transforms raw text or tables into model-ready features.
- `src/models` trains, evaluates, and serializes models.
- `app` exposes the trained model through a small interface.

## Why This Helps

The goal is not enterprise complexity. The goal is to make each decision visible enough that future changes are easy. A simple baseline with good structure beats a complex experiment that cannot be repeated.

```python
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

pipeline = Pipeline([
    ("model", LogisticRegression(max_iter=1000)),
])
```

> The best portfolio ML projects show both modeling judgment and engineering discipline.
