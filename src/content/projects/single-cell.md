---
title: One command from raw cells to cell types
topic: Single-cell analysis
short: Single-cell
order: 3
start: 2024-04
end: 2024-10
accent: blue
question: How much do clustering settings change which cell types you find?
keyNumbers:
  - { value: "3", label: "datasets" }
  - { value: "16", label: "parameter settings" }
  - { value: "1", label: "command" }
did: Built a Python pipeline that preprocesses, clusters and annotates single-cell RNA sequencing data, then writes a summary report. It runs unchanged on datasets from different sources. I varied the number of neighbours (7 values) and principal components (9 values) and compared the results.
outcome: The annotations are sensitive to both settings, so one default setting should not be trusted across datasets.
tools: [Python, Scanpy, SCSA]
repo: https://github.com/ishmam367/Single-Cell-Analysis
visual:
  kind: pipeline
  steps: [Preprocessing, Parameter variation, Clustering, Cell type annotation, Evaluation, Summary]
---
