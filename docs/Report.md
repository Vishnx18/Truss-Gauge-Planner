# Locating discrete truss stiffness losses with a missing strain gauge

## Abstract and question

A useful placement should retain diagnostic information after losing an instrument. Does optimizing all working channels achieve this? On a synthetic cantilever at five gauges, a failure-aware search improves the limiting error bound by 43.3% for a small intact penalty. The benefit depends on the budget.

## Approach

[Prior work](../NOVELTY.md) includes sensor-failure robustness for modal identification and entropy-based static measurement planning. Here the decision criterion is a deterministic overlap boundary. Each candidate is a member strain measurement at a known load. A synthetic healthy structure and two modulus reductions on each of six members give 13 responses. Of 78 unordered pairs, six share the same damaged member and are excluded. The [derivation](../THEORY.md) removes a common offset analytically. Search retains the two extremes at each end of every contrast. A second path recovers the feasible offsets of every hypothesis from the constructed midpoint. See [implementation](../ARCHITECTURE.md).

## Experiment and results

Enumerate fixed-size subsets from 14 sites. Score both designs under their respective worst single erasures. All entries below are first ambiguous error bounds in µε. Strictly smaller errors preserve distinct locations within the catalogue.

|Gauges|Failure-aware|Intact-optimized|
|---|---:|---:|
|3|0.11301|0.00420|
|4|0.52567|0.08327|
|5|0.73318|0.51165|
|6–8|0.73318|0.73318|

At five gauges the robust selection is M6, M23, M35, M44 and M52. When M52 disappears, a 20% modulus loss on that member competes with healthy. Shifting the healthy readings by −0.16821 µε makes the midpoint feasible for both at 0.73318 µε. The intact threshold is 1.88494 versus 1.88510 µε for the baseline. At six gauges both designs reach 4.19947 intact. Extra channels can help intact performance without raising the worst-case floor.

[Benchmark](../BENCHMARKS.md) and [error analysis](../VALIDATION.md) cover search time, memory and independent checks. Numerical discrepancies are tiny relative to this fixture’s thresholds. Unquantified model error may dominate. The losses represent uniform changes in a single member. There are no cracks, thermal gradients, multiple simultaneous faults, uncertain loads, noise distributions or measurements. The failed channel must be known. Future work should vary the load in a bounded interval and test an instrumented specimen before interpreting margins physically.

## References

[Zhou et al., Journal of Southeast University, 2025](https://doi.org/10.3969/j.issn.1003-7985.2025.03.004) · [Static-load identification study](https://pmc.ncbi.nlm.nih.gov/articles/PMC5751592/) · [SciPy HiGHS linear programming](https://docs.scipy.org/doc/scipy/reference/optimize.linprog-highs.html).
