# Prior work · 21 December 2026
Queries across web, papers, GitHub and instrumentation products

- truss optimal sensor placement damage localization strain sensor failure robustness temperature uncertainty paper
- site:github.com structural health monitoring sensor placement truss damage localization strain sensor failure
- strain monitoring truss bridge product sensor failure temperature compensation damage detection software
- structural damage identification optimal sensor placement single sensor loss model falsification minimum distance damage signatures unknown load
- robust optimal sensor placement "sensor failure" damage detection minimum separation fault isolation bounded noise common bias strain truss
- "Robustness-oriented optimal sensor placement" sensor failures modal criterion

## Closest matches

- [Zhou et al., 2025](https://doi.org/10.3969/j.issn.1003-7985.2025.03.004) already consider individual sensor failures for vibration-based modal identification. A dropout alone is not a contribution.
- [Optimal Multi-Type Sensor Placement for Structural Identification by Static-Load Testing](https://pmc.ncbi.nlm.nih.gov/articles/PMC5751592/) compares joint entropy strategies for static tests. [Robustness under parameter uncertainty](https://michael.friswell.com/PDF_Files/J234.html) studies truss modal placement. Neither reviewed description returns two static damage states compatible with one common-offset observation at the exact limiting noise.
- [StructureGuard](https://github.com/rosesreya/StructureGuard) combines several inspection modalities. [Digitex xStrain](https://digitexsystems.com/solutions/distributed/xstrain/) supports acquisition of bridge strain. Their public descriptions did not document the finite-catalogue design and inverse replay below.
- [Day 001 integrated snapshot](https://github.com/Vishnx18/Structural-FEM-Engine/tree/b90af941f7131ae52eda7d6f9477c6eab530d14d) supplies solver.js and bridge.json unchanged. [Day 002](https://github.com/Vishnx18/Truss-Cargo-Optimizer/tree/1522fa3ee865a0a8f8e7672b25c2a2a855d14d76) searches load allocations, not gauge subsets.

Our testable difference is the combination of discrete stiffness losses, unknown common gauge zero, exact worst single known erasure and an explicit shared measurement at first ambiguity. Compare the intact-optimal and robust layouts under the same failure rule and verify by independent linear programming. See VALIDATION.md. This is a bounded engineering workflow. Literature abstracts, indexed repositories and product pages cannot exclude other implementations. No global priority claim.
