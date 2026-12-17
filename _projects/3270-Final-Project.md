---
layout: project
title: Materials Final Project
description: CAD and Ansys
technologies: [MATLAB, CAD, Ansys]
image: /assets/images/3270_final_coverpic.jpeg
---

1) The Baseline Design

1.1) Results
a) Results from hand calculation of base design showing maximum normal stress (anywhere) and deflection of the load point.

![Photo of MATLAB]({{ "assets/images/3270_baseline_matlab_revised.jpeg" | relative_url }}){: .result-image }


b) Results from FEM calculation of base design. From the FEM find the maximum normal stress (anywhere) and deflection of the load point.

![Photo of FEM]({{ "assets/images/3270_baseline_ansys.jpeg" | relative_url }}){: style="display: block; width: 100%; max-width: 600px; height: auto; margin: 1rem auto;" }

![Photo of FEM Part 2]({{ "assets/images/3270_baseline_ansyspart2.jpeg" | relative_url }}){: .result-image }

1.2) Questions
a) How do the FEM and hand calculated maximum normal stresses compare? If they differ significantly, why?

The FEM max normal stress is higher than the hand calculated max normal stress. The two values are different because the hand calculation uses σ = Mc/I which gives the nominal bending stress assuming a smooth and linear stress distribution. The FEM solves the full 3D elasticity problem and reports the largest stress at any node in the model. Therefore, the two values differ and the FEM maximum normal stress is more likely to be higher.

b) How do the FEM and hand calculated displacements compare? If they differ, why?

The FEM and hand calculated displacements are pretty similar. The hand-calculated deflection is 0.4214 in and the FEM value is 0.424 in. The small difference exists because beam theory assumes a perfectly rigid clamp and ignores shear deformation while the FEM models the entire 3D part. Therefore, the clamped region can flex a little bit and the shear adds a little more deflection. This makes the FEM more flexible and provides a slightly larger deflection.




2) Your Design

2.1) Results
a) Image(s) of CAD model. Must show all key dimensions.
![Photo of CAD]({{ "assets/images/3270_cad.jpeg" | relative_url }}){: style="display: block; width: 100%; max-width: 600px; height: auto; margin: 1rem auto;" }

b) Describe material used and its relevant mechanical properties.

I used AISI 5150 normalized low alloy steel. I chose it because it has high yield strength and fatigue strength and recycles well. A high yield strength allows the handle to be thin enough to deflect over 1 inch at 600 in-lbf while still meeting the strength and fracture requirements.
Young's modulus, E=30.7 × 10⁶ psi
Poisson's ratio, ν=0.29
Yield strength, Sy=79.8 ksi
Fracture toughness, K_IC=61 ksi√in
Fatigue strength=55.1 ksi
Density=0.285 lb/in³

c) Diagram communicating how loads and boundary conditions were applied to your FEM model.
![Photo of FEM]({{ "assets/images/3270_partc.jpeg" | relative_url }}){: style="display: block; width: 100%; max-width: 600px; height: auto; margin: 1rem auto;" }

d) Contour plot of maximum normal stress from FEM
![Photo of FEM]({{ "assets/images/materials_FEM.webp" | relative_url }}){: style="display: block; width: 100%; max-width: 600px; height: auto; margin: 1rem auto;" }

e) Summarize results from FEM calculation showing maximum normal stress (anywhere) and load point deflection

The max normal stress was 127.2 ksi in tension and 144.5 ksi in compression. It is much higher than the nominal bending stress of 36.7 ksi from beam theory. On the handle, the stress was 19.9 ksi at X=8.68 in which agrees with the beam theory. The load point deflection is 1.321 in when averaged over the end face so it satisfied the 1 in requirement. The FEM is more flexible than beam theory because the plate is supposed only through a small stub so it twists and bends unevenly across the width and the stub and pad flex. The local safety factor is 0.55 so a real design would need a larger pad or a fillet at the drive.

f) Give weight in lb, cost in USD and summarize recyclability, machinability and corrosion resistance of your design.

The weight is 2.37 lb so the cost would be around $1.11 to $1.68 using the information from Granta. The material is recyclable, has a machinability rating of 55% and is slightly susceptible to corrosion resistance.

2.2) Reflection
a) What other environmental, economic, safety or aesthetic factors would you consider in a design that you were going to manufacture and sell?

I would look at manufacturing cost at volume such as forging vs machining and heat treatment cost. I would consider the life cycle environmental impact like the energy used in production and what happens at end of life. For safety, I would think about overload protection and what happens when the wrench fails.

b) What additional information, knowledge and skills would you need to acquire to fully design, cost and manufacture such a torque wrench?

I would need to do fatigue and fracture analysis for real stress concentrations and better understand tolerances and heat treatment. I would also need to get better at sensor and indicator design, cost estimating, and testing procedures.

c) Beyond Google searching and AI queries, and if your job depended on it, how would you go about acquiring the requisite knowledge and skills and where might you find needed information?

I would read the ISO and ASME standards directly. I would also talk to manufacturing engineers or a supplier. I would also ask a senior engineer to review my work.

d) As you consider the above questions, why do you think that lifelong learning is essential for engineers? How do you envision yourself approaching continuous learning throughout your career?

The world is constantly changing and innovating. Therefore, the tools we learn in school could also be someday replaced. Lifelong learning is essential because it helps us keep up with the world and make new innovations. I plan to keep learning by working with experienced engineers, reading research papers, and building small projects.
