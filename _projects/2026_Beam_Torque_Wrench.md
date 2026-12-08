---
layout: default
title: Beam Torque Wrench Design
description: MAE 3270 final design project comparing a baseline beam wrench with an improved design
image: /assets/images/torque-wrench-assets/improved-cad-drawing.png
---

<style>
main.container { max-width: 1080px; }
.wrench-alt { color: #273244; }
.wrench-alt .hero { display: grid; grid-template-columns: 1fr 1.05fr; overflow: hidden; border-radius: 14px; background: #27334c; color: #fff; }
.wrench-alt .hero-copy { display: flex; flex-direction: column; justify-content: center; padding: clamp(1.5rem, 4vw, 3.3rem); }
.wrench-alt .eyebrow { color: #c5d3ee; font-size: .82rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
.wrench-alt .hero h1 { margin: .6rem 0 1rem; color: #fff; font-size: clamp(2rem, 4vw, 3.3rem); line-height: 1.12; }
.wrench-alt .hero-copy p { margin-bottom: .5rem; color: #edf1f8; }
.wrench-alt .hero-image { display: flex; align-items: center; padding: 1.1rem; background: #e9edf4; }
.wrench-alt .hero-image img { display: block; width: 100%; height: auto; border-radius: 6px; }
.wrench-alt .overview { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; margin: 1rem 0 1.5rem; overflow: hidden; border: 1px solid #dce2ec; border-radius: 10px; background: #dce2ec; }
.wrench-alt .overview div { padding: 1rem 1.25rem; background: #fff; }
.wrench-alt .overview span { display: block; color: #5c6b80; font-size: .82rem; }
.wrench-alt .overview strong { color: #27334c; font-size: 1.13rem; }
.wrench-alt .section-nav { display: flex; flex-wrap: wrap; gap: .65rem; margin: 0 0 1.6rem; }
.wrench-alt .section-nav a { padding: .5rem .9rem; border: 1px solid #d3dbe8; border-radius: 999px; background: #fff; color: #344b70; font-weight: 700; font-size: .9rem; text-decoration: none; }
.wrench-alt .section-nav a:hover, .wrench-alt .section-nav a:focus-visible { background: #e8eef8; text-decoration: underline; }
.wrench-alt .content { padding: clamp(1.25rem, 4vw, 3rem); border: 1px solid #e0e5ee; border-radius: 14px; background: #fff; }
.wrench-alt .content > h2 { margin: 2.6rem 0 1.25rem; padding-bottom: .8rem; border-bottom: 2px solid #d5deec; color: #273b5c; font-size: clamp(1.55rem, 3vw, 2rem); }
.wrench-alt .content > h2:first-child { margin-top: 0; }
.wrench-alt h3 { margin: 2rem 0 1rem; color: #354e73; font-size: 1.4rem; }
.wrench-alt h4 { margin: 1.7rem 0 .8rem; color: #273244; font-size: 1.12rem; }
.wrench-alt p { line-height: 1.7; }
.wrench-alt figure { margin: 1.5rem 0 2rem; padding: .65rem; border: 1px solid #e1e6ee; border-radius: 10px; background: #f7f9fc; }
.wrench-alt figure img { display: block; width: 100%; height: auto; border-radius: 5px; }
.wrench-alt figcaption { padding: .7rem .3rem .2rem; color: #536176; font-size: .9rem; line-height: 1.5; }
.wrench-alt table { display: block; max-width: 100%; overflow-x: auto; border-collapse: collapse; margin: 1.2rem 0; font-size: .95rem; }
.wrench-alt th, .wrench-alt td { padding: .65rem .8rem; border: 1px solid #dfe5ee; vertical-align: top; }
.wrench-alt th { background: #eaf0f8; color: #273b5c; }
.wrench-alt tbody tr:nth-child(even) { background: #f8fafd; }
.wrench-alt .equation { margin: 1.2rem 0; padding: 1rem 1.2rem; border-left: 4px solid #7089af; border-radius: 0 6px 6px 0; background: #f1f5fa; line-height: 1.9; overflow-x: auto; }
.wrench-alt details { margin: 1.3rem 0; padding: .9rem 1rem; border: 1px solid #dce3ed; border-radius: 8px; background: #f8fafd; }
.wrench-alt summary { cursor: pointer; color: #344b70; font-weight: 700; }
.wrench-alt pre { overflow-x: auto; padding: 1rem; }
.wrench-alt .return { display: inline-block; margin: 1.5rem 0 0; font-weight: 700; color: #344b70; }
@media (max-width: 700px) {
  .wrench-alt .hero { grid-template-columns: 1fr; }
  .wrench-alt .hero-image { padding-top: 0; }
  .wrench-alt .overview { grid-template-columns: 1fr; }
}
</style>

<div class="wrench-alt">
  <div class="hero">
    <div class="hero-copy">
      <span class="eyebrow">Cornell University · MAE 3270 · Fall 2026</span>
      <h1>Beam Torque Wrench Design</h1>
      <p>Asher Ciardiello</p>
      <p>Completed independently.</p>
    </div>
    <div class="hero-image"><img src="{{ '/assets/images/torque-wrench-assets/improved-cad-drawing.png' | relative_url }}" alt="Dimensioned drawing of the improved beam torque wrench"></div>
  </div>
  <div class="overview" aria-label="Project details">
    <div><span>Rated torque</span><strong>600 in·lbf</strong></div>
    <div><span>Selected material</span><strong>AISI 4340 steel</strong></div>
    <div><span>Improved FEM deflection</span><strong>2.377 in</strong></div>
  </div>
  <nav class="section-nav" aria-label="Project sections">
    <a href="#the-baseline-design">Baseline design</a>
    <a href="#my-improved-design">Improved design</a>
    <a href="#reflection">Reflection</a>
  </nav>
  <div class="content" markdown="1">

## 5.1 The Baseline Design

### 5.1.1 Results

#### Hand Calculations

The baseline wrench is made of M42 steel and is rated for 600 in·lbf.

| Parameter | Value |
|---|---:|
| Material | M42 steel |
| Rated torque | 600 in·lbf |
| Lever arm length | 16 in |
| Handle width | 0.45 in |
| Handle thickness | 0.50 in |
| Young's modulus | 32 Mpsi |
| Applied force | 37.5 lbf |
| Maximum normal stress | 35.56 ksi |
| Load point deflection | 0.421 in |

Using the assignment's convention, the bending depth is *h* = 0.45 in and the cross-section thickness is *b* = 0.50 in.

<div class="equation">
<strong>Applied force:</strong> F = T/L = 600/16 = 37.5 lbf<br>
<strong>Moment of inertia:</strong> I = bh<sup>3</sup>/12 = (0.50)(0.45<sup>3</sup>)/12 = 0.0037969 in<sup>4</sup><br>
<strong>Maximum bending stress:</strong> σ<sub>max</sub> = Th/(2I) = (600)(0.45)/(2 × 0.0037969) = 35.56 ksi<br>
<strong>Load point deflection:</strong> δ = FL<sup>3</sup>/(3EI) = (37.5)(16<sup>3</sup>)/(3 × 32 × 10<sup>6</sup> × 0.0037969) = 0.421 in
</div>

#### FEM Results

The baseline was analyzed in ANSYS with a displacement constraint at the drive and a lateral force of 37.5 lbf at the end of the handle. These are the refined-mesh results.

| Parameter | FEM result |
|---|---:|
| Maximum normal stress | 145.33 ksi |
| Load point deflection | 0.46772 in |

<figure><a href="{{ '/assets/images/torque-wrench-assets/baseline-normal-stress.png' | relative_url }}"><img src="{{ '/assets/images/torque-wrench-assets/baseline-normal-stress.png' | relative_url }}" alt="Baseline ANSYS normal stress contour" loading="lazy"></a><figcaption>Baseline refined-mesh normal stress contour. Select the image to view it full size.</figcaption></figure>

<figure><a href="{{ '/assets/images/torque-wrench-assets/baseline-directional-deformation.png' | relative_url }}"><img src="{{ '/assets/images/torque-wrench-assets/baseline-directional-deformation.png' | relative_url }}" alt="Baseline ANSYS directional deformation contour" loading="lazy"></a><figcaption>Baseline refined-mesh directional deformation at the applied load.</figcaption></figure>

### 5.1.2 Questions

**1. How do the FEM and hand calculated maximum normal stresses compare? If they differ significantly, why?**

The FEM maximum normal stress was 145.33 ksi, while the hand-calculated stress was 35.56 ksi. The hand calculation assumes a uniform rectangular beam and does not account for stress concentrations near the drive. The FEM model includes the actual geometry and boundary conditions. Local peak stresses can also be sensitive to mesh size.

**2. How do the FEM and hand calculated displacements compare? If they differ, why?**

The FEM displacement was 0.46772 in, approximately 11.1% higher than the hand-calculated 0.421 in. This difference is likely due to the simplified geometry and boundary conditions in the hand calculation. Neither result meets the minimum deflection requirement of 1 in.

## 5.2 My Improved Design

### 5.2.1 Results

#### 1. CAD Model

The improved wrench was designed in Fusion 360 using dimensions determined through MATLAB design iterations. Fillets were added near the drive and the transition between the head and handle to reduce stress concentrations.

The lever arm was increased to 20 inches, and the handle width and thickness were selected as 0.26 inches and 0.73 inches through MATLAB design iterations. Increasing the lever arm and reducing the width in the bending direction increased deflection and sensitivity. The thickness was selected to maintain the required safety factors, while fillets were added to reduce stress concentrations near the head and drive.

<figure><a href="{{ '/assets/images/torque-wrench-assets/improved-cad-drawing.png' | relative_url }}"><img src="{{ '/assets/images/torque-wrench-assets/improved-cad-drawing.png' | relative_url }}" alt="Dimensioned Fusion 360 drawing of the improved wrench" loading="lazy"></a><figcaption>Dimensioned drawing of the improved torque wrench. All dimensions are in inches. Select the image to view it full size.</figcaption></figure>

| Parameter | Value |
|---|---:|
| Lever arm length | 20 in |
| Overall length | 20.375 in |
| Handle width | 0.26 in |
| Handle thickness | 0.73 in |
| Square drive | 0.375 × 0.375 in |
| Drive height | 0.50 in |
| Head width | 0.75 in |
| Handle-to-head fillet radius | 0.12 in |
| Drive fillet radius | 0.10 in |

Some dimensions are rounded to two decimal places in the Fusion drawing.

#### 2. Material Selection and Mechanical Properties

AISI 4340 steel, oil quenched and tempered at 425°C, was selected after comparing six materials in MATLAB using properties from ANSYS Granta. It provided the highest deflection among the evaluated feasible designs while meeting the analytical safety factors and maintaining relatively low weight and cost. The midpoint of each Granta property range was used.

| Material property | Value |
|---|---:|
| Young's modulus | 30.3 Mpsi |
| Poisson's ratio | 0.29 |
| Yield strength | 198 ksi |
| Ultimate tensile strength | 213 ksi |
| Fracture toughness | 77.35 ksi√in |
| Fatigue strength at 100,000 cycles, R = −1 | 110.2 ksi |
| Density | 0.2835 lb/in³ |
| Material price | $0.7595/lb |

| Material | Maximum feasible analytical deflection (in) | Estimated material cost ($) |
|---|---:|---:|
| AISI 4140 – 425°C | 1.6286 | 0.75 |
| AISI 4140 – 540°C | 1.4760 | 0.77 |
| AISI 4340 – 425°C | 2.4694 | 0.82 |
| AISI 4340 – 540°C | 1.7555 | 0.92 |
| 17-4PH H900 | 1.8403 | 3.76 |
| Ti-6Al-4V annealed | 2.2283 | 8.82 |

These costs are estimates from simplified analytical geometries, not the final CAD model.

<div class="equation">
<strong>Strength safety factor:</strong> X<sub>o</sub> = σ<sub>y</sub>/σ<sub>max</sub><br>
<strong>Stress intensity factor:</strong> K<sub>I</sub> = Yσ<sub>max</sub>√(πa)<br>
<strong>Fracture safety factor:</strong> X<sub>K</sub> = K<sub>IC</sub>/K<sub>I</sub><br>
<strong>Fatigue safety factor:</strong> X<sub>S</sub> = σ<sub>fatigue</sub>/σ<sub>max</sub>
</div>

The assumed crack depth is 0.04 in, with a crack geometry factor of 1.12 as a first-cut approximation. Fatigue loading is fully reversed for 100,000 cycles.

| Parameter | Analytical result | Requirement |
|---|---:|---:|
| Deflection | 2.4694 in | ≥ 1 in |
| Maximum normal stress | 72.951 ksi | — |

| Safety factor | Analytical | Requirement |
|---|---:|---:|
| Yield | 2.7141 | ≥ 2 |
| Fracture | 2.6706 | ≥ 2 |
| Fatigue | 1.5106 | ≥ 1.5 |

The analytical design satisfies all four requirements using midpoint material properties.

<details markdown="1">
<summary>MATLAB design iteration code</summary>

```matlab
clear; clc;

T = 600;
a = 0.04;
Y = 1.12;

% Material properties (Granta range midpoints)
names = ["4140-425C","4140-540C","4340-425C", ...
         "4340-540C","17-4PH H900","Ti-6Al-4V"];
E = [30.75 30.75 30.3 30.3 29.3 16.65]*1e6;
sy = [165 121 198 156.5 168.5 123]*1e3;
KIC = [45.05 54.15 77.35 45.95 65.1 86.9]*1e3;
sf = [97.55 79.85 110.2 93 89 69.25]*1e3;
rho = [0.2835 0.2835 0.2835 0.2835 0.283 0.160];
cost = [0.619 0.619 0.7595 0.7595 3.14 11.6];

results = [];
for m = 1:6
    best = 0;
    for L = 12:0.5:20
        for h = 0.25:0.01:0.75
            for b = 0.25:0.01:0.75
                F = T/L;
                I = b*h^3/12;
                sigma = T*h/(2*I);
                delta = F*L^3/(3*E(m)*I);
                KI = Y*sigma*sqrt(pi*a);
                Xo = sy(m)/sigma;
                XK = KIC(m)/KI;
                XS = sf(m)/sigma;
                W = rho(m)*L*b*h;
                C = W*cost(m);
                if delta >= 1 && Xo >= 2 && ...
                   XK >= 2 && XS >= 1.5 && delta > best
                    best = delta;
                    design = [m L h b delta sigma/1000 ...
                              Xo XK XS W C];
                end
            end
        end
    end
    if best > 0
        results = [results; design];
    end
end
R = array2table(results,'VariableNames', ...
    {'ID','L','h','b','Deflection','Stress_ksi', ...
     'Xo','XK','XS','Weight','Cost'});
R.Material = reshape(names(R.ID),[],1);
R = movevars(R,'Material','Before','ID');
R.ID = [];
disp(R)
```

</details>

#### 3. FEM Loads and Boundary Conditions

A displacement constraint restricted movement of the square drive in the X, Y, and Z directions. A lateral force of 30 lbf was applied at the end of the handle, 20 in from the drive center, producing the rated torque:

<div class="equation">F = T/L = 600/20 = 30 lbf</div>

<figure><a href="{{ '/assets/images/torque-wrench-assets/improved-boundary-conditions.png' | relative_url }}"><img src="{{ '/assets/images/torque-wrench-assets/improved-boundary-conditions.png' | relative_url }}" alt="Applied force and fixed drive in the improved ANSYS model" loading="lazy"></a><figcaption>Applied force and displacement boundary conditions for the improved torque wrench.</figcaption></figure>

#### 4. Maximum Normal Stress Contour Plot

The maximum normal stress occurs near the transition between the handle and the head.

<figure><a href="{{ '/assets/images/torque-wrench-assets/improved-normal-stress.png' | relative_url }}"><img src="{{ '/assets/images/torque-wrench-assets/improved-normal-stress.png' | relative_url }}" alt="Normal stress contour for the improved wrench" loading="lazy"></a><figcaption>Normal stress contour for the improved wrench.</figcaption></figure>

<figure><a href="{{ '/assets/images/torque-wrench-assets/improved-normal-stress-closeup.png' | relative_url }}"><img src="{{ '/assets/images/torque-wrench-assets/improved-normal-stress-closeup.png' | relative_url }}" alt="Close-up of the improved wrench stress contour near the head" loading="lazy"></a><figcaption>Close-up of the normal stress near the head-to-handle transition.</figcaption></figure>

#### 5. FEM Results

| Parameter | Hand calculations | FEM |
|---|---:|---:|
| Maximum tensile normal stress | 72.951 ksi | 69.544 ksi |
| Load point deflection | 2.4694 in | 2.377 in |

The minimum compressive normal stress from FEM was −69.548 ksi.

<div class="equation"><strong>Torque wrench sensitivity:</strong> S = δ/T = 2.377/600 = 0.003962 in/(in·lbf)</div>

<figure><a href="{{ '/assets/images/torque-wrench-assets/improved-directional-deformation.png' | relative_url }}"><img src="{{ '/assets/images/torque-wrench-assets/improved-directional-deformation.png' | relative_url }}" alt="Directional deformation contour for the improved wrench" loading="lazy"></a><figcaption>Directional deformation of the improved wrench at the rated load.</figcaption></figure>

The FEM results are consistent with the hand calculations. The improved design deflects 2.377 in, exceeding the 1 in minimum. Compared with the baseline, it has higher deflection and lower maximum normal stress.

#### 6. Economic and Environmental Considerations

Weight and material cost were calculated using the CAD model volume and density and price from Granta.

<div class="equation">
CAD volume = 68,979.134 mm<sup>3</sup><br>
Volume = 68,979.134/25.4<sup>3</sup> = 4.2094 in<sup>3</sup><br>
Weight = (4.2094)(0.2835) = 1.1934 lb<br>
Material cost = (1.1934)(0.7595) = $0.91
</div>

| Property | Result |
|---|---|
| Weight | 1.1934 lb |
| Material cost | $0.91 |
| Recyclability | Yes |
| Machining speed | 34 sfm |
| Freshwater corrosion resistance | Acceptable |
| Saltwater corrosion resistance | Limited use |

4340 steel provides a relatively lightweight and inexpensive design. It is recyclable but has a relatively low machining speed. A protective coating could improve its limited corrosion resistance. The material cost covers only the material contained in the CAD model, not manufacturing costs.

### 5.2.2 Reflection

**1. What other environmental, economic, safety or aesthetic factors would you consider in a design that you were going to manufacture and sell?**

I would consider manufacturing costs, ergonomics, corrosion protection, product durability, and ease of recycling. I would also consider the appearance of the wrench and ensure that it is comfortable and safe to use.

**2. What additional information, knowledge and skills would you need to acquire to fully design, cost and manufacture such a torque wrench?**

I would need to learn more about manufacturing processes, machining tolerances, heat treatment, torque calibration, and product testing. I would also need to understand manufacturing costs and applicable industry standards.

**3. Beyond Google searching and AI queries, and if your job depended on it, how would you go about acquiring the requisite knowledge and skills and where might you find needed information?**

I would consult experienced engineers, machinists, and material suppliers. I would also use engineering textbooks, technical publications, industry standards, and professional training opportunities to develop the necessary knowledge and skills.

**4. Why do you think lifelong learning is essential for engineers? How do you envision yourself approaching continuous learning throughout your career?**

Lifelong learning is essential because engineering technologies, materials, and manufacturing processes are constantly evolving. This project demonstrated how analytical calculations, CAD, material selection, and simulation must work together to develop a successful design. Throughout my career, I plan to continue developing my skills through hands-on projects, learning new engineering tools, and collaborating with experienced engineers.

</div>

  <a class="return" href="{{ '/projects/' | relative_url }}">Back to Projects</a>
</div>
