# Truss Gauge Planner

**Day 003 · Computational mechanics · Sensor placement under uncertainty**

[Open live planner](https://truss-gauge-planner.vercel.app/) · [Tested source](https://github.com/Vishnx18/Truss-Gauge-Planner/commit/48e4a24d05cc293325cefd7f60cafa4a881a80e2) · [Chromium checks](https://github.com/Vishnx18/Truss-Gauge-Planner/actions/runs/50671175496)

Which five strain gauges can distinguish a healthy truss from six possible fault locations when one gauge goes offline? This project searches all 2,002 layouts on a 90-member truss. It allows an unknown common sensor offset and reconstructs the exact reading where two competing locations first become indistinguishable. [Prior work and contribution](NOVELTY.md).

**Result.** Designing for one known dropout raises the first ambiguity threshold from 0.51165 to 0.73318 µε on the five-gauge synthetic example. The advantage vanishes at six. These are model-based error bounds, not measured instrument precision or safety limits.

## Try it

Download [the offline app](dist/index.html). Start at five gauges and ±0.60 µε. Switch from **Allow one failure** to **Optimize intact**, then restore the missing channel with **None**. Inspect the table and export the complete replay. All computations run in the browser. No login, telemetry or remote writes.

![Five-gauge study with M52 offline](assets/study.png)

## Reproduce

Node 24, no npm dependencies. Use Python 3.12 in a fresh virtual environment for independent validation.

~~~sh
npm ci --offline --ignore-scripts --no-audit
npm run build
npm test
node src/cli.js examples/bridge.json examples/study.json > study-result.json
node benchmarks/run.js
python -m pip install -r tests/requirements.txt playwright==1.62.0
python tests/reference.py
python -m playwright install chromium
python tests/browser.py
~~~

[Theory](THEORY.md) · [Architecture and API](ARCHITECTURE.md) · [Report](docs/Report.md) · [Validation](VALIDATION.md) · [Benchmarks](BENCHMARKS.md) · [Learn](LEARN.md) · [Interview](INTERVIEW.md) · [Changes](CHANGELOG.md)

Vishnu Karthick Pandian C specified the portfolio brief. AI generated the implementation, documentation and test runs. No personal implementation or comprehension is inferred. The [pinned solver and model](https://github.com/Vishnx18/Structural-FEM-Engine/tree/b90af941f7131ae52eda7d6f9477c6eab530d14d) are reused from this portfolio. All inputs are synthetic.
