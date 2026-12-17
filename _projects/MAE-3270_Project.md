---
layout: project
order: 3
title: MAE 3270 Project
description: Torque Wrench Design
technologies: [SolidWorks, Ansys, Granta]
image: /assets/images/MAE3270_PartPic.png
---

## Section 1: The Baseline Design

### 1.1: Results

*(#1)* The hand calculations were run on the given geometry for the torque wrench. The results are summarized in the table below.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/MAE3270_fig1.png' | relative_url }}" alt="Figure 1: Hand Calculation Results" style="width:100%; max-width:900px; height:auto;">
  <figcaption>Figure 1: Hand Calculation Results</figcaption>
</figure>

*(#2)* A static structural analysis was also run on the given geometry for the torque wrench. Screenshots of the results and interpretation is below.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/MAE3270_fig2.png' | relative_url }}" alt="Figure 2: Initial Geometry Ansys Deflection Results" style="width:100%; max-width:900px; height:auto;">
  <figcaption>Figure 2: Initial Geometry Ansys Deflection Results</figcaption>
</figure>

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/MAE3270_fig3.png' | relative_url }}" alt="Figure 3: Initial Geometry Stress Results" style="width:100%; max-width:900px; height:auto;">
  <figcaption>Figure 3: Initial Geometry Stress Results</figcaption>
</figure>

### 1.2: Questions

*(#1 and #2)* The Ansys analysis provided a maximum deflection of .4667 inches, and a maximum normal stress (ignoring stress concentrations at the head of the wrench) of 35.511 ksi. These are in-line with the hand calculations, as they yield a max deflection of .421 in and a max normal stress of 35.556 ksi.

The FEM and hand calculation results are close, but there is still a discrepancy. The discrepancy between Ansys and the hand calculations comes primarily from different boundary conditions in the hand calculation model versus the Ansys model. The hand calculations were fixed in the sense that the head of the wrench was constrained by a point moment applied at the center of the head, which prevented it from rotating, and a reaction force in the x, y, and z directions, which prevented translation. Ansys fixed each face of the head, which provided reaction forces in each direction as well as reaction moments acting on each face of the head of the wrench. These boundary conditions are not equivalent, and thus the discrepancy between both models arises. The discrepancy in stress concentration is also contributed to by some simplifying assumptions made in beam theory that are not as significant in finite element analysis. Namely beam theory does not account for changes in size of a member experiencing stress, while FEA does.

## Section 2: The Refined Design

### 2.1: Results

*(#1)* Attached below are screenshots of the design from the SolidWorks CAD file. The design features an elliptical cross section with a minor radius of 0.205 inches and a major radius of 0.240 inches. To improve user’s grip, the end of the wrench is ribbed for 3.488 inches with cuts that are also ellipses, but with a minor radius of .180 inches and a major radius of 0.220 inches. Each rib is 0.0125 inches long, and is filleted on both edges by a 0.0025 inch fillet. All other fillets in the design are 0.10 inch fillets. All dimensions in the below figures are in inches.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/MAE3270_fig4.png' | relative_url }}" alt="Figure 4: Dimensioned Top-Down View of Design" style="width:100%; max-width:900px; height:auto;">
  <figcaption>Figure 4: Dimensioned Top-Down View of Design</figcaption>
</figure>

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/MAE3270_fig5.png' | relative_url }}" alt="Figure 5: Dimensioned Side-View of Wrench Head" style="width:100%; max-width:500px; height:auto;">
  <figcaption>Figure 5: Dimensioned Side-View of Wrench Head</figcaption>
</figure>

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/MAE3270_fig6.png' | relative_url }}" alt="Figure 6: Dimensioned View of Wrench Shaft Cross Section" style="width:100%; max-width:500px; height:auto;">
  <figcaption>Figure 6: Dimensioned View of Wrench Shaft Cross Section</figcaption>
</figure>

*(#2)* The material used was found in Granta, and it is High alloy steel, AF1410, solution treated and overaged. Its relevant mechanical properties and physical properties are summarized in the table below.

<h3>Design Calculations</h3>

<table class="table table-bordered" style="text-align: center;">
  <thead class="table-dark">
    <tr><th>Refined design (hand calcs)</th><th>Actual</th><th>Minimum required</th><th>Status</th></tr>
  </thead>
  <tbody>
    <tr><td>Deflection (in)</td><td>1.051</td><td>1.0</td><td class="table-success">PASS</td></tr>
    <tr><td>Static safety factor</td><td>2.905</td><td>2.0</td><td class="table-success">PASS</td></tr>
    <tr><td>Fracture safety factor</td><td>5.005</td><td>2.0</td><td class="table-success">PASS</td></tr>
    <tr><td>Fatigue safety factor</td><td>1.716</td><td>1.5</td><td class="table-success">PASS</td></tr>
  </tbody>
</table>

<iframe src="https://docs.google.com/spreadsheets/d/16s8nFa3Yf0j7dz_RCMBwX43EzeatsIu5B4_uVVHxqew/preview?gid=0"
        title="Torque wrench calculations spreadsheet" loading="lazy"
        style="width: 100%; height: 520px; border: 1px solid #ccc; border-radius: 8px;"></iframe>

<div style="text-align: center; margin: 1.5rem 0;">
  <a href="https://docs.google.com/spreadsheets/d/16s8nFa3Yf0j7dz_RCMBwX43EzeatsIu5B4_uVVHxqew/edit?gid=0"
     target="_blank" rel="noopener"
     style="display: inline-block; padding: 12px 24px; background: #188038; color: #ffffff;
            font-weight: 600; text-decoration: none; border-radius: 8px;">
    <i class="bi bi-file-earmark-spreadsheet" style="margin-right: 8px;"></i>Open Full Calculations Spreadsheet
  </a>
</div>

**Table 1: Relevant Properties of AF1410 High Alloy Steel**

| Property | Range | Units |
|---|---|---|
| Young’s Modulus (E) | 29.4 - 31.0 | × 10<sup>6</sup> psi |
| Yield Strength (σ<sub>y</sub>) | 215 - 238 | ksi |
| Ultimate Strength (σ<sub>u</sub>) | 235 - 260 | ksi |
| Poisson’s Ratio (ν) | 0.3 - 0.312 | unitless |
| Fracture Toughness (K<sub>IC</sub>) | 137 - 146 | ksi√in |
| Fatigue Strength (1e5 cycles) | 122 - 148 | ksi |
| Density (ρ) | 0.282 - 0.284 | lbm/in³ |
| Cost | 14.8 - 17.2 | $/lbm |
{: .table .table-bordered}

*(#3)* The displacements were set to be zero in all directions, on all faces of the head of the wrench where the wrench bit would be attached to. This replicates the displacement conditions used in the provided tutorial.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/MAE3270_fig7.png' | relative_url }}" alt="Figure 7: Ansys Displacement Conditions Image" style="width:100%; max-width:900px; height:auto;">
  <figcaption>Figure 7: Ansys Displacement Conditions Image</figcaption>
</figure>

The load was applied to the face at the end of the wrench, and generates a torque of 600 lbf-in at the midplane of the wrench head connection point which is 16 inches from the other end of the wrench. This means that a force of 37.5 lbf was applied in the positive x-direction for analysis, this matches what was done in the provided Ansys tutorial.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/MAE3270_fig8.png' | relative_url }}" alt="Figure 8: Ansys Force Conditions Image" style="width:100%; max-width:900px; height:auto;">
  <figcaption>Figure 8: Ansys Force Conditions Image</figcaption>
</figure>

*(#4)* Attached below is a contour plot of the z-direction normal stress predicted by the Ansys Simulation.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/MAE3270_fig9.png' | relative_url }}" alt="Figure 9: Ansys Static Structural Contour Stress Plot" style="width:100%; max-width:900px; height:auto;">
  <figcaption>Figure 9: Ansys Static Structural Contour Stress Plot</figcaption>
</figure>

*(#5)* The maximum normal stress anywhere in the simulation was 97,962 psi. This is due to a stress concentration at the fillet connecting the shaft of the wrench to the head. This stress still provides a factor of safety against yield of 2.246, which passes the factor of safety requirement of 2. This stress is also reasonable relative to the maximum hand-calculated value of 75,743 psi. The maximum deflection, which occurred at the face of loading due to the fixed-free setup, was 1.0328 inches, which meets the 1 inch deflection requirement. Again this lines up with the hand-calculated value of 1.051 inches. Attached below is an image of the deformation contour plot.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/MAE3270_fig10.png' | relative_url }}" alt="Figure 10: Ansys Simulation Contour Plot of Displacement" style="width:100%; max-width:900px; height:auto;">
  <figcaption>Figure 10: Ansys Simulation Contour Plot of Displacement</figcaption>
</figure>

*(#6)* The refined design has a volume of 2.79 in³ according to the SolidWorks model. Using the range of density provided by Granta, this means the final design would weigh anywhere between 0.788 and 0.792 pounds. The refined design is estimated to cost anywhere from $11.67 to $13.58 assuming no material is wasted in manufacturing. This was calculated by taking the minimum and maximum value of the price range given by Granta and multiplying it by the average density of the range provided in Granta and the volume provided by the SolidWorks model of the design.

<p style="text-align:center;"><em>Price</em> = ρ · $ · <em>V</em></p>

Granta indicates the AF1410 High Alloy Steel is recyclable but not functionally recyclable. This means that the material can be reused at the end of its life, but is unable to be made into a material of comparable quality. Granta also indicates that the material is acceptable to be used around fresh water and is susceptible to stress corrosion cracking if exposed to chloride. From a machining perspective this steel cannot be cast, but can be cold formed, hot formed, or press formed. The recommended machining speed from Granta is 10 sfm and it is noted the material is good for welding.

### 2.2: Reflection

*(#1)* For a tool like this, I would like to consider how conducive the material is to adhesives, to possibly attach a rubber handle to improve user grip. I would also like to know what the surface roughness is like, as if it is too rough it may hurt people to use and if it is too low it may not be grippy enough to be easily usable. Grip is crucial for a tool like this as somebody’s hand flying off of the wrench could cause serious injury to themselves or others. I would also like to know more about the materials thermal properties, as a wrench needs to have tight clearances with its wrench heads to ensure proper use, so I would like a material that has a similar thermal expansion coefficient to the wrench heads made for it.

*(#2)* I would need to know more about manufacturing processes, and which manufacturing processes would be necessary to get the geometry this design requires. I would also need to learn more about the integration of a ratchet mechanism inside this wrench, as in its current state it would not be useful as a ratchet wrench like the design is clearly intended to be. I would also like to know more about the intended use conditions of this wrench, and how mass-manufactured it is. This would further allow me to select a material that is conducive to the actual use cases of the wrench.

*(#3)* If my job required it, I would first go and ask more senior engineers their opinions on what is important to consider when designing a tool like this. I would specifically seek out engineers at my company with experience both designing and manufacturing tools. I would want to communicate with these people throughout my design cycle. I would also see if any of them have any recommendations on textbooks about tool design or any other related field that may be helpful to my design process. Depending on where I am in my career as well, I would also consult my own personal relevant experience to draw on any applicable lessons I may have learned.

*(#4)* Lifelong learning is critical for engineers because technology is always evolving, and it is crucial for engineers to be using the most up to date technology to be creating the best and safest possible designs. An engineer that cannot evolve to a changing field because of improvements in technology and science is doomed to become archaic. Engineers also need to use discoveries scientists and researchers have made in their fields in their own work, to improve what humanity is capable of. An engineer who refuses to learn is just a person who knows a lot of math. Throughout my career, I envision myself trying to learn from my fellow engineers, whether older or younger (depending on the state of my career) to learn about new engineering technology as well as tried and true methods. I also picture myself taking on new projects on the edge of my knowledge of a certain field to further learn.
