# Interview rehearsal · Day 003

AI generated the implementation and results. Vishnu specified the portfolio mission. Use these as study prompts and describe personal coding only after doing it.

## 30 seconds

A truss may still carry load after a member weakens. Which gauges can reveal where it happened if one stops reporting? This study simulated 13 states and compared every five-gauge layout on 14 sites. A failure-aware layout raised the worst ambiguity threshold from 0.512 to 0.733 microstrain. A replay shows a healthy and damaged structure giving the same reading at the threshold.

## Two minutes

Start with the pitch. Sketch the support face, the two tip loads and a bar axis. Explain the difference between the forward problem of predicting strain from stiffness and the inverse problem of inferring a stiffness change. A three-dimensional sparse solve gives changes from the healthy load case. A catalogue holds one healthy state and two levels of stiffness loss on six members. Distinguishing loss severity on the same member is outside the objective.

An unknown offset shifts all surviving gauges equally. For each pair, subtract the signatures and center their largest and smallest differences. This gives the smallest possible worst mismatch. Both explanations get independent bounded error, halving that mismatch again. The first ambiguous bound is the range divided by four. The worst missing channel must be one of the two extremes. Keeping two extrema on each side avoids repeating the calculation for each deletion.

Switch between placement rules at ±0.6 µε. The failure-aware design still distinguishes locations and the intact-optimized one admits an ambiguity. At six gauges the advantage disappears. This is evidence for a particular model, with known loads and a known missing channel.

## Five minutes

Use the first two minutes above. In minute three derive the mechanical model. Draw a bar with two displacement vectors. Dot the relative displacement with its unit direction to get extension. Its spring constant is EA/L. Differentiate half the stiffness times squared extension to get internal force, and differentiate again to obtain a rank-one stiffness. Explain why assembled constraints matter when each bar separately has transverse null directions. A mechanism must produce an error. A small solver residual alone cannot validate the supports or load assumptions. For a single statically determinate bar reduced modulus changes displacement without changing force. Redundant paths make the bridge more interesting.

In minute four draw the inverse proof. Use differences 1, 4 and 9. The best shift is 5, leaving a maximum mismatch of 4. Two error allowances of 2 close it exactly. Delete the last reading and the threshold falls to 0.75. A feasible observation can be synthesized by averaging the shifted signatures. Explain why the interval intersection checks this observation independently of the layout ranking. Contrast with least squares, which fits average squared residuals but has no such channel-wise bound. If the offset were known, the free shift would remove useful information.

In minute five defend the design decisions. The number of tested pairs is 78 minus six. Streaming the combinations avoids storing every layout. For m sites and k selected, the search costs O(C(m,k) × 72 × k) with O(72m + k) contrast and search storage beyond FE and signatures. Dense factorization can cost cubic time per state. Discuss a 10.05 ms median search, a 17.08 ms deletion baseline and slightly higher peak process memory for the optimized version. Dense NumPy solves exposed a secondary tie reversal. Nine-place ranking fixed it without loosening the error test. Explain why arbitrary sensor corruption, incorrect loads and unseen faults fall outside this result. Close by proposing a calibrated test on an instrumented specimen.

## Fifteen technical questions

1. Why differential strain? Subtraction removes the modeled healthy response at the same load.
2. Why use one material copy? Material indices are shared, so changing the original would alter unrelated bars.
3. Why is an offset unobservable? Adding a constant to every channel can be absorbed by the unknown zero.
4. Why midrange? It balances the two extreme discrepancies in the maximum norm.
5. Why divide by four? Centering halves the range and two feasible explanations split the residual.
6. Is equality safe for diagnosis? No. The midpoint fits both hypotheses.
7. Why 72 pairs? Thirteen choose two minus six same-location severity pairs.
8. Why exclude severity pairs? The task is location, including distinguishing healthy from damaged.
9. Why use at least three gauges? After one loss, a single remaining reading cannot distinguish arbitrary offsets.
10. Why two smallest values? If the minimum vanishes, its successor sets the new range.
11. How are ties handled? Preserve duplicated extrema. Rank rounded primary and secondary scores, then use enumeration order.
12. What does the LP minimize? Nonnegative noise with a free relative offset subject to two inequalities per channel.
13. How does force scaling act? Linear response scales the margin by the absolute load multiplier.
14. Why enumerate? For 14 sites and five gauges, 2,002 layouts provide a complete discrete check. Large sets need pruning.
15. What does a zero candidate count mean in diagnosis? Data are incompatible with this catalogue and error model. It does not identify a new fault.

## Ten follow-ups

1. Derive a weighted bound for unequal errors.
2. How would two known erasures change the extrema scan?
3. Can an unknown bad channel be treated as one known loss?
4. How would load uncertainty change the offset minimization?
5. What happens if gauges share two different offsets?
6. How could a stiffness downdate avoid a full solve?
7. How would continuous damage severity affect identifiability?
8. Can a cost budget be handled by branch and bound?
9. When does a thermal gradient invalidate common drift?
10. What independent data could estimate model discrepancy?

## Five coding exercises

1. Enumerate deletions for one contrast in Python.
2. Return all tied worst pairs.
3. Add forbidden installation sites.
4. Test invariance to channel permutations.
5. Plot residual intervals versus assumed noise.

## Five viva prompts

1. Define microstrain.
2. Derive axial stiffness.
3. Explain an unloaded mechanism.
4. Distinguish an offset from gain error.
5. Interpret the healthy signature.

## Three résumé options

Use as AI-assisted project descriptions only. No personal coding credit is established.

- AI-assisted truss instrumentation study evaluated 2,002 five-gauge layouts on a 90-member model.
- AI-assisted solver validation compared 13 synthetic states with dense assembly and checked 720 linear programs.
- AI-assisted search benchmark measured 10.05 ms median versus 17.08 ms for explicit deletion across 15 trials.
