---
layout: project
order: 5
title: MAE 3270 Project
description: Torque Wrench Design
technologies: [Autodesk Fusion, 3D Printing]
image: /assets/images/MAE3270_PartPic.png
---
<h2>1.1</h2>
<p> (#1) The hand calculations were run on the given geometry for the torque wrench. The results are summarized in the table below.</p>

<p><strong>Hand Calculation Results</strong></p>
<img src="{{ '/assets/images/MAE3270_HandCalcsResults.png' | relative_url }}"
     alt="MAE 3270 hand calculation results table"
     class="project-image"
     style="float: none; display: block; width: 100%; max-width: 100%; margin: 1.5rem 0;">

<div style="clear: both;"></div>

<p> (#2) A static structural analysis was also run on the given geometry for the torque wrench. Screenshots of the results and interpretation is below.</p>

<img src="{{ '/assets/images/MAE3270_Initial_Deflection.png' | relative_url }}"
     alt="MAE 3270 hand calculation results table"
     class="project-image"
     style="float: none; display: block; width: 100%; max-width: 100%; margin: 1.5rem 0;">

<div style="clear: both;"></div>

<img src="{{ '/assets/images/MAE3270_Initial_Stress.png' | relative_url }}"
     alt="MAE 3270 hand calculation results table"
     class="project-image"
     style="float: none; display: block; width: 100%; max-width: 100%; margin: 1.5rem 0;">

<div style="clear: both;"></div>


<h2>1.2</h2>
<p> (#1 and #2) </p>

<p>The Ansys analysis provided a maximum deflection of .4667 inches, and a maximum normal stress (ignoring stress concentrations at the head of the wrench) of 35.511 ksi. These are in-line with the hand calculations, as they yield a max deflection of .421 in and a max normal stress of 35.556 ksi.</p>

<p>The FEM and hand calculation results are close, but there is still a discrepancy. The discrepancy between Ansys and the hand calculations comes primarily from different boundary conditions in the hand calculation model versus the Ansys model. The hand calculations were fixed in the sense that the head of the wrench was constrained by a point moment applied at the center of the head, which prevented it from rotating, and a reaction force in the x, y, and z directions, which prevented translation. Ansys fixed each face of the head, which provided reaction forces in each direction as well as reaction moments acting on each face of the head of the wrench. These boundary conditions are not equivalent, and thus the discrepancy between both models arises. The discrepancy in stress concentration is also contributed to by some simplifying assumptions made in beam theory that are not as siginifigant in finite element analysis. Namely beam theory does not account for chnages in size of a member experiencing stress, while FEA does.</p>