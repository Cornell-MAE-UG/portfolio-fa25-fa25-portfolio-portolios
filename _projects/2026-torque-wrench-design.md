---
layout: project
title: Torque Wrench Design
permalink: /projects/2026-torque-wrench-design/
description: Hand calculations, material selection, CAD and ANSYS analysis of a 3/8 in drive torque wrench
image: assets/images/torque-wrench/cad-overall-20in.png
---

## Project brief

I designed a non-ratcheting 3/8 in drive torque wrench rated for 600 in·lbf, with a target handle deflection of at least 1 in. Using 17-4 PH stainless steel, H925, I aimed for a lightweight affordable design for everyday use. 



## Design and CAD

My dimensions are a 20 in handle 0.74 height, 0.31 width, and 0.50 in head for height and width. 

<figure>
  <img src="{{ '/assets/images/torque-wrench/cad-overall-20in.png' | relative_url }}" alt="CAD model of the torque wrench with a 20 inch handle dimension">
  <figcaption>Overall CAD view with the 20 in handle dimension.</figcaption>
</figure>

<figure>
  <img src="{{ '/assets/images/torque-wrench/cad-head-074in.png' | relative_url }}" alt="CAD detail view showing a 0.74 inch dimension at the wrench head">
  <figcaption>Head detail view showing the 0.74 in measurement.</figcaption>
</figure>

<figure>
  <img src="{{ '/assets/images/torque-wrench/cad-head-031in.png' | relative_url }}" alt="CAD detail view showing a 0.31 inch dimension at the wrench head">
  <figcaption>Head detail view showing the 0.31 in measurement.</figcaption>
</figure>

<figure>
  <img src="{{ '/assets/images/torque-wrench/cad-drive-detail.png' | relative_url }}" alt="Three-dimensional CAD close-up of the wrench drive and head transition, with a 0.50 inch dimension">
  <figcaption>Drive/head transition detail; the view labels a 0.50 in dimension.</figcaption>
</figure>

## Loads and boundary conditions

For 600 in·lbf on a 20 in arm resulting in a perpendicular load is 30 lbf:

<figure>
  <img src="{{ '/assets/images/torque-wrench/load-boundary-diagram.svg' | relative_url }}" alt="Schematic of the wrench with the upper 0.4 inches of its drive clamped and a 30 pound force applied 20 inches from the drive">
  <figcaption>Load and support schematic for the rated 600 in·lbf case.</figcaption>
</figure>

## Material: 17-4 PH stainless steel, H925

Selected values: Young’s modulus 28.6–30 × 10⁶ psi, yield strength 164 ksi, fracture toughness 71.3–87.1 ksi√in, density 0.281–0.283 lb/in³. Full Granta values are available below.

<details markdown="1">
<summary>Show full material property data</summary>

### Mechanical properties

| Property | Reported value |
| --- | ---: |
| Young’s modulus | 28.6–30 × 10⁶ psi |
| Yield strength (elastic limit) | 155–171 ksi |
| Yield strength at 73.4°F | 164 ksi |
| Tensile strength | 170–188 ksi |
| Compressive strength | 155–187 ksi |
| Flexural strength (modulus of rupture) | 155–171 ksi |
| Flexural modulus | 28.6–30 × 10⁶ psi |
| Shear modulus | 11.2–11.7 × 10⁶ psi |
| Bulk modulus | 20.7–21.7 × 10⁶ psi |
| Tangent modulus | 280 ksi |
| Poisson’s ratio | 0.27–0.281 |
| Elongation | 14.3–16.7% |
| Shape factor | 21 |
| Specific strength | 4.58 × 10⁴–5.05 × 10⁴ lbf·ft/lb |
| Specific stiffness | 8.43 × 10⁶–8.87 × 10⁶ lbf·ft/lb |
| Elastic stored energy (springs) | 34.2–41.8 ft·lbf/in³ |

### Hardness, fatigue, and fracture

| Property | Reported value |
| --- | ---: |
| Vickers hardness | 392–446 HV |
| Rockwell B hardness | 112–115 HRB |
| Rockwell C hardness | 40–45 HRC |
| Brinell hardness | 370–411 HB |
| Fatigue strength at 10⁷ cycles | 52.8–78.6 ksi |
| Fatigue strength model (stress amplitude) | 51.8–80.1 ksi |
| Fatigue strength at 10⁵ cycles (read from chart) | approximately 77–105 ksi |
| Fracture toughness, \(K_{IC}\) | 71.3–87.1 ksi√in |
| Toughness, \(G\) | 14.6–21.4 ft·lbf/in² |

### Physical and economic properties

| Property | Reported value |
| --- | ---: |
| Density | 0.281–0.283 lb/in³ |
| Price | $2.99–$3.36/lb |
| Price per unit volume | $1,450–$1,650/ft³ |

</details>

**Good machinability · Excellent corrosion resistance · Recyclable**

## ANSYS results

Maximum total deformation is **1.4668 in** at the loaded end, above the 1 in target.

<figure>
  <img src="{{ '/assets/images/torque-wrench/ansys-total-deformation.png' | relative_url }}" alt="ANSYS total deformation contour in inches, ranging from zero at the constrained end to 1.4668 inches at the loaded end">
  <figcaption>ANSYS total deformation, in inches. Maximum: 1.4668 in.</figcaption>
</figure>

The stress plot shows **6,992.3 psi (6.9923 ksi)** maximum **global X-axis normal stress**. This is one stress component, not the global maximum principal stress.

<figure>
  <img src="{{ '/assets/images/torque-wrench/ansys-x-normal-stress.png' | relative_url }}" alt="ANSYS global X-axis normal stress contour in psi, showing a maximum of 6,992.3 psi">
  <figcaption>ANSYS global Normal Stress (X Axis), in psi. Plotted maximum: 6,992.3 psi.</figcaption>
</figure>

| Result from supplied ANSYS plots | Value |
| --- | ---: |
| Maximum total deformation | 1.4668 in |
| Maximum displayed X-axis normal stress | 6,992.3 psi (6.9923 ksi) |
| Applied load corresponding to rated torque | 30 lbf at 20 in (600 in·lbf) |

with the maximum stress is 6.9923 ksi. Using a 164 ksi yield strength gives a yield safety factor of 23.45. For a 0.04 in single-edge crack with \(Y=1.12\) and the lower-bound fracture toughness of 71.3 ksi√in, the crack-growth safety factor is 25.68. Using the lower-bound fatigue strength of 77 ksi at \(10^5\) cycles gives a fatigue safety factor of 11.01. These exceed the required factors of 2.0 for yield, 2.0 for crack growth, and 1.5 for fatigue.

## Weight and cost

My CAD volume is **5.094 in³**. At **0.281 lb/in³**, my estimated mass is **1.43 lb**:

At $2.99–$3.36/lb, raw material cost is **$4.28–$4.81**, excluding manufacturing and finishing. The CAD mass is about 4% below the 1.49 lb hand estimate, where I assumed a uniform blade.

## Reflection

### Product design considerations

I would consider life-cycle cost, manufacturing scrap, repairability, and recycling. Along with this, fatigue, corrosion, grip comfort, calibration stability, and readable markings. Production tolerances and testing under realistic use would also matter.

### Knowledge and skills to develop

With this project behind me there are many things that I would do differntly with my newfound knowledge. Proper and efficient use of fusion 360 is a neccesity to increase efficency and be able to produce prototypes on time along with searching for materials using granta.

### How I would learn

I would use engineering texts, material data, and standards, then consult metrology, manufacturing, and materials specialists. I would build prototypes, compare tests with the hand and FEA models, and document the results. Most importantly is using caluculations and then balancing them with real life results, such as from ansys, to effectivly create a useable design in the real world. 

### Lifelong learning

Materials, processes, standards, and tools change. I plan to keep learning through projects, feedback from experienced colleagues, technical courses, and comparison of calculations with real measurements. Working with peers to sharpen your skills is also a great way to improve as our learning and advice pushes each other to go forward and push for betterment. 

## Design evidence and remaining verification

This is a first design iteration. Final verification should confirm the ANSYS load setup, global/principal stress and mesh convergence, plus the specified crack-growth and 10⁵-cycle fatigue limits.
