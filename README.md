# Assignment 1 — GitHub + D3

## Live Site (GitHub Pages)
https://github.com/brendanr11/a1-ghd3/blob/main/index.html

## Overview
This project is a small D3 dashboard that visualizes two sample datasets. It uses a bar chart for “value,” overlays points for a second metric, and draws a trend line across the points. A small “Primitive Gallery” is included to explicitly demonstrate the required D3 primitives.

## Screenshots
![Dataset 1](./screenshot-dataset1.png)
![Dataset 2](./screenshot-dataset2.png)

## How to Run Locally
From the project folder:

```bash
python3 -m http.server 8000
Then open: http://localhost:8000/

Technical Achievements
	•	Dataset toggle between Dataset 1 and Dataset 2 with smooth transitions
	•	Hover tooltips for bars and points
	•	Trend line drawn with an animated stroke effect

Design Achievements
	•	Clear encodings (bars = value, points/line = metric) with readable axes/gridlines
	•	Consistent spacing and layout (no overlap, easy to read)
	•	Distinct color choices selected from the Okabe–Ito palette for good contrast

Sources
	•	D3.js: https://d3js.org/  ￼
	•	Okabe–Ito palette hex codes reference: https://emitanaka.org/blog/2022-02-20-color-considerations/color-considerations.html  ￼
	•	All visualization code written by me, no external example code copied
