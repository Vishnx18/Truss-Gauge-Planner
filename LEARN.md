# A half-hour lab for Vishnu

All work here is AI-assisted. Personal tasks are open. Before starting, review dot products, the stiffness of a spring, Gaussian elimination, maximum norms and combinations. First predict what doubling a force does to axial strain.

## From a bar to evidence

1. For a bar along x, equilibrium gives stress F/A. Hooke's law gives strain F/(EA). With 10 kN, 1,000 mm² and 200 GPa this is 50 µε. Halving E doubles strain at fixed force. The change is 50 µε. In a redundant truss other members take more force, so a local change affects distant gauges.
2. Project the nodal displacement difference onto the bar axis and divide by length. Differentiate the elastic energy twice to get the local stiffness. Trace element, assemble, factorize and solve in src/solver.js. Constrained translations leave 60 free unknowns.
3. Trace catalogue in src/design.js. It copies a material before modifying one bar. Changing the shared material in place would damage many bars. The intact model is subtracted from every simulation.
4. Try signatures [1,4,9] and [0,0,0]. Subtract a common 5 from the first. The largest absolute difference becomes 4. Both models can meet halfway with errors of 2. Removing 9 leaves a range of 3, so ambiguity begins at 0.75. This is why a large signal on just one channel is fragile.
5. Follow bound, worst and plan. They evaluate the competing locations, missing channel and layout in that order. witness constructs the midpoint, then diagnose intersects possible offset intervals. Open src/app.js to see when the search is repeated. Download JSON and map set indices through sites before reading member IDs.

## Practice schedule

|Minutes|Task|
|---|---|
|0–5|Reproduce the bar example using SI units.|
|5–12|Draw the shifted intervals and derive the factor four.|
|12–20|Compare five gauges with four and six at 0.60 µε. Record which outage matters.|
|20–26|Run npm test and inspect replay.possible in CLI output.|
|26–30|Explain why the two six-gauge strategies tie and why that cannot guarantee field performance.|

Industrial relevance includes instrumentation planning on proof-load rigs and screening retrofit options. Real use needs measured uncertainty and model calibration. Read [the derivation](THEORY.md), [static-load identification](https://pmc.ncbi.nlm.nih.gov/articles/PMC5751592/) and [the independent LP solver guide](https://docs.scipy.org/doc/scipy/reference/optimize.linprog-highs.html).

## Personal extensions

1. Require one gauge near each support face and report the objective penalty.
2. Add individual noise weights and validate the changed formula by LP.
3. Build a CSV importer for synthetic readings that shows every compatible location.

Quiz yourself. Why can a common offset hide two constant signatures? Why does a missing middle value not reduce the range? What if the failed channel is unknown? Check your answers against the offset proof, the extreme deletion rule and the distinction between known erasure and unknown corruption.

Debugging challenge. On a scratch branch replace the second extreme by the next *distinct* value. Find the first failing integer test. For [0,0,4,4], deleting any one sample leaves range four. Restore the multiplicities and rerun. Avoid mixing strain with µε or interpreting a threshold equality as a unique diagnosis.
