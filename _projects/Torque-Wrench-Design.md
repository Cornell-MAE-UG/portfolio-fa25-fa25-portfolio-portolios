---
layout: project
title: Torque wrench design
description: The goal of this project was to design a non-ratcheting torque wrench, meeting several specific design conditions. I ran through multiple designs, changing the material and dimensions using matlab code. Then I used autodesk fusion to CAD a model of the best design and created a Finite Element Model (FEM) of this design in ANSYS. Finally I compared the calculated results with the FEM. 
technologies: [MATLAB, ANSYS FEM, autodesk fusion]
image: /assets/images/wrench-figure-8.png
---

# Torque Wrench Materials HW

## Design Requirements

The objective of this project was to design a torque wrench capable of sustaining a fully reversed torque of ±600 in·lbf for 10⁵ loading cycles, while maximizing deflection and preventing failure due to yielding, crack growth, and fatigue. I ran through multiple designs, changing the material and dimensions using matlab code. Then I used autodesk fusion to CAD a model of the best design and created a Finite Element Model (FEM) of this design in ANSYS. Finally I compared the calculated results with the FEM. 

| Design Parameter | Requirement |
|---|---|
| Rated torque, T | ±600 in·lbf |
| Fatigue life, N | 10⁵ cycles |
| Minimum deflection, δ | ≥ 1.00 in |
| Safety factor for yielding, X<sub>o</sub> | ≥ 2.00 |
| Safety factor for crack growth, X<sub>K</sub> | ≥ 2.00 |
| Safety factor for fatigue, X<sub>S</sub> | ≥ 1.50 |
| Assumed crack depth, a | 0.04 in |
| Material selection | Unrestricted |

## Analytical Calculations

The wrench handle was modeled as a cantilever beam with a uniform rectangular cross-section and a force applied at its free end.

| Parameter | Formula |
|---|---|
| Applied force | F = T/L |
| Second moment of area | I = bh³/12 |
| Maximum normal stress | σ<sub>max</sub> = 6T/(bh²) |
| Load point deflection | δ = FL³/(3EI) |
| Safety factor for yielding | X<sub>o</sub> = S<sub>y</sub>/σ<sub>max</sub> |
| Safety factor for crack growth | X<sub>K</sub> = K<sub>IC</sub>/(Yσ<sub>max</sub>√(πa)) |
| Safety factor for fatigue | X<sub>S</sub> = S<sub>fatigue</sub>/σ<sub>max</sub> |

For fully reversed loading, the mean stress is zero and the alternating stress equals the maximum tensile normal stress.


# Torque Wrench Materials HW

## 5.1 The Baseline Design

### 5.1.1 Results

1. Results from hand calculation of base design showing maximum normal stress (anywhere) and deflection of the load point. (calculated in Matlab)

Material: M42 Steel

dimensions:

- length: 16in

- width: 0.45 in

- thickness: 0.5 in

Load point deflection: 0.421 in

Maximum normal stress: 35.56 ksi

safety factor for strength: 10.4

safety factor for crack growth: 1.06

safety factor for fatigue: 4.22

2. Results from FEM calculation of base design. From the FEM find the maximum normal stress (anywhere) and deflection of the load point.

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-1.jpeg' | relative_url }}" alt="Figure 1" style="width:85%; max-width:600px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 1: maximum normal stress on base case torque wrench</p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-2.jpeg' | relative_url }}" alt="Figure 2" style="width:85%; max-width:600px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 2: Max deflection of the point load:</p>
</div>

### 5.1.2 Questions

1. How do the FEM and hand calculated maximum normal stresses compare? If they differ significantly, why? 

The FEM predicted a maximum tensile normal stress of 96.16 ksi and a peak compressive normal stress of −81.32 ksi in the z-direction. The peak tensile stress was 2.70 times the hand-calculated maximum bending stress of 35.56 ksi. As shown in Figure 1, both FEM stress extremes occur near the connection point between the handle and the drive.
The hand calculation models the handle as a uniform rectangular beam and uses =Mc/I to estimate the nominal bending stress at the outer surface. In the FEM, the abrupt change in geometry at the drive junction concentrates stress in a small region, and the nearby fixed support can influence the size of that peak. This helps explain why the FEM predicts a much higher maximum. A mesh refinement study at the junction would show whether the peak stabilizes or continues to rise.


2. How do the FEM and hand calculated displacements compare? If they differ, why? 

The FEM predicted a maximum total deformation of 0.4667in at the loaded end of the handle, compared with a hand-calculated deflection of 0.421 in. The FEM value was 0.0457in higher, a difference of 10.9% relative to the hand calculation.
The hand calculation treats the 16in handle as a cantilever that is perfectly fixed at its root. In the FEM, deformation near the drive connection can allow the handle root to rotate slightly. Even a small rotation can produce noticeable additional displacement over the length of the handle. The two deflection values are closer than the peak stress values because tip deflection reflects bending along the full handle, while the peak stress is especially sensitive to the geometry and constraint at the drive connection point.

## 5.2 Your Design

### 5.2.1 Results

Hand calculations for our design (iterated calculations for different desings in Matlab, the design we chose was the best one out of all the iterations we performed)

Material: Aluminum 7075-T6

dimensions:

- length: 21in

- width: 0.4 in

- thickness: 1.15 in

Load point deflection: 1.438 in

Maximum normal stress: 19.57 ksi

safety factor for strength: 3.4

safety factor for crack growth: 3.12

safety factor for fatigue: 1.53

1. Image(s) of CAD model. Must show all key dimensions.

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-3.png' | relative_url }}" alt="Figure 3" style="width:65%; max-width:480px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 3: Torque wrench drive CAD dimensions</p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-4.png' | relative_url }}" alt="Figure 4" style="width:65%; max-width:480px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 4: Torque wrench handle CAD dimensions</p>
</div>

2. Describe material used and its relevant mechanical properties.

Mechanical Properties of Aluminum 7075-T6

- Young’s modulus (E) = 10 × 10⁶ psi

- Poisson’s ratio (ν) = 0.33

- Yield strength (Sᵧ) = 66.7 × 10³ psi

- Fracture toughness (KIC) = 24.2 × 10³ psi·√in

- Fatigue strength (Sfatigue) at 10⁵ cycles = 30 × 10³ psi

3. Diagram communicating how loads and boundary conditions were applied to your FEM Model.

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-5.png' | relative_url }}" alt="Figure 5" style="width:85%; max-width:600px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 5 : load on the wrench</p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-6.png' | relative_url }}" alt="Figure 6" style="width:85%; max-width:600px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 6: zero displacement boundary conditions applied</p>
</div>

4. Contour plot of maximum normal stress from FEM

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-7.png' | relative_url }}" alt="Figure 7" style="width:85%; max-width:600px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 7: Maximum Normal Stress</p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-8.png' | relative_url }}" alt="Figure 8" style="width:85%; max-width:600px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 8: Load Point deflection</p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-9.png' | relative_url }}" alt="Figure 9" style="width:85%; max-width:600px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 9: Safety factor for crack growth</p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-10.png' | relative_url }}" alt="Figure 10" style="width:85%; max-width:600px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 10: Safety factor for strength</p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-11.png' | relative_url }}" alt="Figure 11" style="width:85%; max-width:600px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 11: safety factor for fatigue</p>
</div>

5. Summarize results from FEM calculation showing maximum normal stress (anywhere) and load point deflection.

Figure 7 shows the maximum tensile normal stress in the z direction was 78.28 ksi and the maximum compressive normal stress was −80.95 ksi all around the attachment points of the drive, however the attachment point as it is not part of our design and it was difficult to model due to restrictions in ansys. While assuming the high stress at the drive attachment was negligible for the comparison to the hand calculations, the maximum stress of the handle measured with the probe tool was approximately -12 ksi compressive stress around the bending on the handle. The hand calculation predicted a bending stress of 19.57 ksi. This maximum normal stress in the FEM is 39% lower than the 19.57 ksi hand calculated value.

The FEM showed a maximum total deformation of 1.3466 inches loaded at the end of the handle. This is 6.36% lower than the hand calculated value of 1.438 inches . The FEM and hand calculations both meet the requirement for minimum deflection of 1.00 inch the design.

In the FEM in the full model minimum safety factors between the attachment points fall below the minimum requirements of the torque wrench. Due to the design analysis focusing on optimization of the handle of our final design we completed the base comparison to safety factor requirements to minimum safety factor values on all sides of the handle design. In the final design we used a 0.125 in fillet to reduce the stress concentration at the transition of the drive where full model stress factors were lowest.. The minimum safety factors measured at the probed handle locations were 4.00 for crack growth, 4.77 for strength, and 1.86 for fatigue. These values exceed the respective targets of 2.00, 2.00, and 1.50 at those locations. The full model minima shown in Figures 9 through 11 were 0.815, 0.915, and 0.378, respectively. These results show that the probed handle locations meet the targets and that the full model contains

locations below them due to the high stress concentration at transition points to the drive attachment.

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/wrench-figure-12.png' | relative_url }}" alt="Figure 12" style="width:85%; max-width:600px; height:auto;">
  <p style="font-size:0.9em; margin-top:0.5em;">Figure 12: Close-up of the FEM strength safety factor near the drive attachment. The minimum value of 0.915 occurs at the base of the square drive.</p>
</div>

6. Give weight in lb, cost in USD and summarize recyclability, machinability and corrosion resistance of your design.

Weight: 0.99lb

Material cost: $2.83 Aluminium 7075-T6 is recyclable, has excellent corrosion resistance and good machinability.

### Design Justification

In the final design we replaced the baseline M42 steel with 7075-T6 aluminum and increased the handle length from 16 to 21 in. The aluminum’s lower Young’s modulus and the longer handle helped increase deflection, while changing the cross section from 0.45 × 0.50 in to 0.40 × 1.15 in reduced the hand-calculated bending stress from 35.56 to 19.57 ksi. We also added a 0.125 in fillet at the handle to drive the attachment point to reduce the local stress concentration in that area. The redesigned wrench weighed 0.99 lb, and the FEM predicted a load point deflection of 1.3466 in, which passes the needed 1.00 in minimum. The FEM safety factors fell below the targets near the drive attachment, but the measured probed handle stress factors met the strength, crack-growth, and fatigue safety-factor targets. In a future iteration, we would use hand calculations specific to that region of the drive handle-attachment to guide changes to its geometry.


### 5.2.2 Reflection

This design would clearly be just a first step. A lot of other factors would come into the process and a lot to know. Address the questions below with a few lines for each question.

1. What other environmental, economic, safety or aesthetic factors would you consider in a design that you were going to manufacture and sell?

In a design that would be manufactured and sold, environmental considerations that would have to be taken into account are if the material is recyclable and if manufacturing the product causes a lot of harm to the environment. Economic considerations include that the design must be cheap to design while still remaining structurally sound in order to make a profit. Safety considerations include that the wrench should have rounded edges, as sharp edges could cause users to get cut. Aesthetic considerations include the dimensions of the wrench, ensuring that it is easy to grip and easy to use.

2. What additional information, knowledge and skills would you need to acquire to fully design, cost and manufacture such a torque wrench?

To fully design, cost and manufacture the torque wrench I would need to have a full understanding of how I would manufacture the wrench, including how to machine the part and what tolerances are required for the material that I am using. I would also need to include labour and equipment costs in addition to the cost of the material. Finally I would also need to do a lot of testing on the wrench in order to determine that it is safe to use and achieves its purpose.

3. Beyond Google searching and AI queries, and if your job depended on it, how would you go about acquiring the requisite knowledge and skills and where might you find needed information?

I would acquire necessary knowledge and skills by working on projects together with other, more experienced engineers and learn from them how the manufacturing process works and how to discover flaws in my designs. I would also make sure to manufacture and test multiple prototypes of my design until I am sure that it meets the requirements.

4. As you consider the above questions, why do you think that lifelong learning is essential for engineers? How do you envision yourself approaching continuous learning throughout your career?

Lifelong learning is important for engineers because the more projects you work on, the more successful and unsuccessful designs you are exposed to. Being exposed to different projects allows engineers to identify potential areas of failure and improvement more quickly because they may have seen something similar work or fail in the past. I envision myself approaching continuous learning by working on a variety of different projects together with other engineers, gaining hands-on experience while exchanging knowledge with the other engineers on my team.
