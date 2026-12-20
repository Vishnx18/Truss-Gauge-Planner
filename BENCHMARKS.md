# Placement benchmark

[Raw timings](benchmarks/results.json) · Linux x64, AMD EPYC 9V74, Node 24.24.0, shared host. Run node benchmarks/run.js. Each variant used a fresh process, 4 warmups and 15 timed searches over 2,002 five-gauge sets. FE catalogue creation excluded from time. Peak process RSS includes setup and runtime.

|Search|Median ms|Range ms|Peak KiB|
|---|---:|---:|---:|
|Two extrema at each end|10.048|9.475–11.410|59,876|
|Explicit deletion|17.075|16.387–17.697|59,040|

Both found 0.7331751741607007 µε. The first also computes the intact design. The second scores only the robust primary objective and allocates filtered arrays, so the 1.70× median ratio includes implementation effects. No memory saving was observed. These are single-host measurements, not general scaling guarantees.
