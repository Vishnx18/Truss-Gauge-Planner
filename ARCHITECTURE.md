# Architecture and API

~~~mermaid
flowchart LR
 M[Bridge and study JSON] --> F[Sparse static solves]
 F --> S[Strain signatures]
 S --> D[Pair contrasts]
 D --> P[Subset search]
 P --> W[Dropout replay]
 W --> C[CLI JSON]
 W --> V[SVG and table]
 S --> W
~~~

src/solver.js handles assembly and equilibrium. src/design.js keeps pure numerical operations separate from file access. src/cli.js accepts optional model and study paths. Errors go to stderr with nonzero exit. scripts/build.js inlines the trusted repository fixtures, CSS and ES modules. Only build reviewed fixtures. src/app.js reuses the catalogue for budget changes and the design for outage changes.

- catalogue(model,spec) accepts zero-based model arrays nodes [x,y,z], bars [start,end,material], materials {E,area,yield}, fixed [node,axis], loads [node,Fx,Fy,Fz]. SI units. The study lists up to 16 distinct member sites, 8 fault IDs, 3 fractional losses strictly between zero and one, and a count from 3 to the site count.
- plan(cat,count) returns optimal and nominal records. The set and drop fields index sites. Map through cat.sites for actual member numbers. Pair indices i,j refer to states. State id null denotes healthy. CLI members lists the chosen member numbers.
- witness(cat,layout,drop) defaults to the worst known erasure. Use null for no loss. Returns a,b,shift,y and compatible states. All readings are differential µε. diagnose(cat,active,y,noise) takes ordered site indices and matching readings. Its interval intersection allows roundoff of 32 machine epsilons times the signal scale.
- Public entry points expect catalogue and layout objects returned by this library. Internal bound and worst assume finite data and valid sets. The UI uses the bounded fixture and budgets 3–8. Export includes state signatures, both layouts and the active replay.
