---
layout: project
title: Wind Turbine Blade Design
description: Wind Turbine Blade Design (MAE 4272)
technologies: [Autodesk Fusion, Microsoft Excel]
image: /assets/images/airfoil-final-blade-cad.png
---

## Project Overview

As part of MAE 4272, our team (Kyra McCarrick, Ethan Kim, Kat Volkova, and Erik Salamanca) designed, built, and tested a small wind-turbine blade for operation in Cornell's Big Blue wind tunnel. The goal was to maximize power extraction under a realistic wind environment while meeting strict geometric, structural, and facility constraints. The blade also had to outperform Blade 7 from Lab 4.

## Design Process

We designed a tapered, twisted blade around the NACA 4412 airfoil, chosen for its predictable behavior at low Reynolds numbers. At each section along the blade, we set the chord and pitch angle so the airfoil stays near its best angle of attack (7°) at the design tip speed ratio of 7. The design point was a 4.5 m/s wind, a 7 in rotor radius, and a Reynolds number of 40,000, which gives a rotor speed of about 177 rad/s.

The blade also had to meet the following constraints: rotation below 2000 RPM, length under 6 in, the furthest downstream point within 2 in, and compatibility with the hub. A bending-stress check for a worst-case 10 m/s gust gave a safety factor of about 17 against the 55 MPa flexural strength of the printed material (Accura 25).

*Hand sketch of the velocity and force geometry at the hub and at the blade tip:*

<img src="{{ site.baseurl }}/assets/images/airfoil-design-process.jpg" alt="Sketch of flow angles and pitch at the hub and blade end" style="width:60%; max-width:100%; height:auto; display:block; margin:0.75rem 0;">

Our first design failed as a "drag machine." Its chord was too short, it ignored the torque needed to overcome friction, and the cut-off trailing edge created too much drag. For the final design we thinned the trailing edge, increased the pitch angle at the root, and increased the overall surface area of the blade.

*CAD model of the final blade geometry:*

<img src="{{ site.baseurl }}/assets/images/airfoil-final-blade-cad.png" alt="CAD model of the final blade" style="width:45%; max-width:100%; height:auto; display:block; margin:0.75rem 0;">

## Testing & Results

We tested the blade in the wind tunnel at four wind speeds from 3.9 to 5.6 m/s. At each speed, we increased the brake torque in small steps and waited for equilibrium before recording RPM, torque, and power. Peak power occurred between 1006 and 1279 RPM and rose with wind speed, reaching 1.57 W at 5.6 m/s and 1279 RPM. The blades stayed intact throughout, and the highest unloaded spin was 2379 RPM, below the 3000 RPM safety ceiling.

*Power curves at varying wind speeds:*

<img src="{{ site.baseurl }}/assets/images/airfoil-power-curves.png" alt="Shaft power versus rotation rate at four wind speeds" style="width:75%; max-width:100%; height:auto; display:block; margin:0.75rem 0;">

At 5.1 m/s, our blade produced 0.99 W at 1187 RPM, which is 144% more than Lab 4's Blade 7 at its peak. It also outperformed Blade 7 at a lower wind speed.

*Our final blade compared with Blade 7:*

<img src="{{ site.baseurl }}/assets/images/airfoil-vs-blade7.png" alt="Shaft power of our final blade compared with Lab 4 Blade 7" style="width:75%; max-width:100%; height:auto; display:block; margin:0.75rem 0;">

The power-maximizing tip speed ratio was about 4.3, well below the design value of 7. Our model ignored drag, tip losses, and the finite hub, and these losses matter more at low Reynolds numbers. Peak power coefficient reached 0.152, roughly a quarter of the Betz limit of 0.593. Friction in the test setup and a slow upward drift in the measured wind speed (about 0.11 to 0.14 m/s per sweep) also affected the results. For future iterations, we would try an airfoil with gentler stall behavior, increase the root chord and twist, and collect finer data between 1000 and 1300 RPM.

## My Contribution

I helped develop the blade design changes between our first and final designs, explained the experimental protocol, and analyzed and presented the power curves.
