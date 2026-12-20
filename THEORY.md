# From axial stiffness to ambiguity

## Forward model

For a straight pin-ended bar, let $n=(x_j-x_i)/L$ and $b=[-n^T,n^T]$. Axial extension is $bu_e$ and strain is $bu_e/L$. Integrating the elastic energy of constant axial strain gives $U_e=EA(bu_e)^2/(2L)$. Its Hessian is $K_e=(EA/L)b^Tb$. Scatter into global coordinates and minimize total energy minus external work to get $K_{ff}u_f=f_f$ with fixed translations eliminated. Lengths in metres, forces in newtons, modulus in Pa and areas in square metres give stiffness in N/m. Static problem, no initial conditions.

The 24-node five-bay box fixes all translations at nodes 0–3. Nodes 20 and 21 carry −18 and −12 kN along z. Each bar has E = 200 GPa and area 0.001 or 0.002 m². One state replaces one member's modulus by $(1-α)E$, α in {0.2,0.4}. Solve each state independently with the inherited sparse LDLᵀ kernel. The synthetic gauge signature is a change from the healthy model in microstrain, $s=10^6(ε-ε_0)$. A gauge on a weakened member still works unless explicitly erased.

## Why divide the range by four?

On the remaining channels an observation follows $y=s_a+c_a1+e_a$ with arbitrary scalar offset and $|e_{a,i}|≤η$. For another explanation b, put $d=s_a-s_b$. The two boxes intersect iff some relative offset t satisfies $|d_i-t|≤2η$ everywhere. The least possible worst mismatch is attained at $t=(max(d)+min(d))/2$ because both extremes must fit. Thus

$$R(a,b)=(max(d)-min(d))/4.$$

At equality choose the first offset zero and the second t. The midpoint $y=(s_a+s_b+t1)/2$ fits both. Below R there is no such observation. Conversely, given readings, intersect intervals $[y_i-s_i-η,y_i-s_i+η]$ to recover all feasible states. A zero threshold means ambiguity even without independent noise. Common offset is an electronics nuisance, not a structural temperature model.

## Removing a channel

For sorted differences $d_1≤…≤d_k$, deleting an interior element leaves both extremes. The worst remaining range is $min(d_k-d_2,d_{k-1}-d_1)$. Keep duplicate extrema. Minima over deletions and cross-location pairs commute. Omit pairs differing only in severity. Healthy counts as one location. Maximize the minimum over fixed-size subsets. Rank the failed score first and intact score second, reversing priorities for the baseline. Compare scores rounded at 10⁻⁹ µε to prevent numerical ties from choosing inferior secondary scores. Enumeration order settles remaining ties. Report unrounded values.

## Costs, stability and sensitivity

For P pairs, m candidate sites and k selected, the streaming search takes $O({m\choose k}Pk)$ time and $O(Pm+k)$ storage including contrasts. Explicitly deleting each gauge adds a factor k. For h states and n free DOF, dense worst-case FE work is $O(hn^3)$ and storage $O(n^2)$ plus signatures. Sparse cost depends on fill. No iterative stopping criterion is used. Enumeration terminates after the binomial count. Each ideal prismatic bar is exact in axial kinematics for end loading. Mesh refinement is not a convergence test for joint flexibility. Check residuals, dense agreement and the complete discrete design sweep instead.

Near mechanisms or very small losses can destroy relative accuracy. Positive-pivot checks reject singular systems, but subtraction of nearly equal strains still loses digits. In exact arithmetic multiplying all loads by λ multiplies every margin by |λ|. An additional bounded signature error δ per channel consumes δ of the available noise budget by the triangle inequality. No guarantee survives arbitrary independent sensor drift or an omitted damage case.
