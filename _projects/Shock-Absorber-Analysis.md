---
layout: project
title: Shock Absorber Analysis
description: Dissection, dynamometer characterization, and quarter-car/half-car modeling of Genesis G-series shock absorbers.
technologies: [MATLAB, Shock Dynamometer, Vehicle Dynamics, Mechanical Dissection]
image: /assets/images/damping-figure-02-02.jpg
---

**MAE 3260 Final Group Work — Exploring a System of Interest**

**Topic:** Shock Absorbers

## Abstract

In this report, we dissect and analyze a Genesis G series shock absorber. The Genesis G series are small body monotube coilover shocks designed for use on quarter-midget sized race cars. They consist of a nitrogen precharge reservoir and a fluid reservoir separated by a piston. The shock shaft and piston move through the fluid reservoir and compression and rebound damping are controlled via the tunable piston, shims stacks and bleed spacers.

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-01-01.jpg' | relative_url }}" alt="Figure 1, image 1" style="width:46%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <img src="{{ '/assets/images/damping-figure-01-02.png' | relative_url }}" alt="Figure 1, image 2" style="width:46%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 1: Genesis G series shock and cross section</em></p>
</div>

We first dissect a shock and describe the function of all its components. Then, we put the shock (without springs) on a shock dynamometer to obtain plots of damping force as a function of shaft velocity in both compression and rebound for two different shocks (front and rear). Finally, we create two systems dynamics models of the shock and compare them: Bode plots of a quarter-Baja-car suspension model with our experimentally determined values going over whoops and a more comprehensive animated half-car model with the same values also going over whoops.

## Dissection

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-02-01.jpg' | relative_url }}" alt="Figure 2, image 1" style="width:46%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <img src="{{ '/assets/images/damping-figure-02-02.jpg' | relative_url }}" alt="Figure 2, image 2" style="width:46%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 2: Shock position on car</em></p>
</div>

We began by removing a G series shock from the Cornell Baja vehicle. Once the shock was off the car, we removed both coil springs from the shock body. The two springs serve the purpose of a progressive spring rate. Initially, the two springs react loads in series, with an effective spring constant weaker than either of the springs on their own. Then, at a certain displacement, the slider between them hits a rate nut on the outside of the shock body and the lower spring becomes the only one engaged. This much stiffer spring rate prevents bottoming out the shock.

Removing the coils left the damping part of the shock isolated for the rest of the teardown. Before opening the shock body, we released the nitrogen precharge to depressurize the fluid.

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-03-01.jpg' | relative_url }}" alt="Figure 3, image 1" style="width:46%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <img src="{{ '/assets/images/damping-figure-03-02.jpg' | relative_url }}" alt="Figure 3, image 2" style="width:46%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 3: Complete shock directly after removal from vehicle and shock with coilover springs removed.</em></p>
</div>

Once the damper was depressurized, we withdrew the piston and shaft together as a single assembly. We noted the separate compression and rebound oil ports through the piston and the shims on either side that determine damping for most shaft velocities. We also noted the bleed spacer inside the shaft that allowed a small amount of fluid to bypass the piston, which lightens damping at low shaft velocities. We then removed the compression and rebound shim stacks from the piston. Each stack consisted of decreasing diameter thin metal shims that covered the compress and rebound ports.

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-04-01.jpg' | relative_url }}" alt="Figure 4, image 1" style="width:30%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <img src="{{ '/assets/images/damping-figure-04-02.jpg' | relative_url }}" alt="Figure 4, image 2" style="width:30%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <img src="{{ '/assets/images/damping-figure-04-03.jpg' | relative_url }}" alt="Figure 4, image 3" style="width:30%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 4: Disassembly of the fluid damper to expose the piston and rebound + compression shims stacks.</em></p>
</div>

As the shaft moves (in either compression or rebound), the piston creates a pressure difference across the fluid ports. This pressure difference flexes the corresponding shim stack, allowing oil to flow through the piston. A stiffer stack (more shims, thicker shims, smaller diameter shims) deflects less at a given pressure difference, increasing resistance to fluid flow and therefore damping. A lighter stack has the opposite effects.

Because compression and rebound use separate shim stacks, the damping response can be tuned independently in each direction. Moreover, the decreasing diameter of the shims on either stack allows for velocity-specific tuning. The small diameter shims at the top of each stack only deflect once the larger shims below them have deflected, meaning they only engage at high shaft velocities.

The end result of all this tunability is that these shocks can be built to exhibit a wide range of shaft velocity vs. damping force curves, so our next step was to determine the exact response of our shock.

## Dynamometer Data Collection

After dissecting our shock (which was an 8” stroke front shock), we reassembled it. We then also removed a 9” rear shock from the car and ran both separately on a shock dynamometer.

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-05-01.jpg' | relative_url }}" alt="Figure 5, image 1" style="width:40%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 5: Genesis G series shock on the shock dynamometer in the Upson basement.</em></p>
</div>

A shock dyno applies a sinusoidal velocity input to the shock shaft, covering a range of compression and rebound velocities, and measures the corresponding damping force. We ran our shocks up to 120 in/sec––representative of a heavy landing coming out of a jump. The plots generated by the dyno are shown below.

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-06-01.png' | relative_url }}" alt="Figure 6, image 1" style="width:65%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 6: CTW shock dyno data of two G series shocks (8”/front/red and 9”/rear/blue).</em></p>
</div>

The dyno data reveals quite linear relationships for damping as a function of shaft velocity in both compression and rebound for both shocks. For linear curve fits, the damping rates are shown below:

| Damping rate | Front | Rear |
|---|---:|---:|
| B Compression | 5 lbf·s/in | 5 lbf·s/in |
| B Rebound | 4 lbf·s/in | 10 lbf·s/in |

*Figure 7: Damping rates (assuming linear damping) for front and rear shocks.*

In order to create any sort of model of a single shock’s performance, we also needed to know the shock’s coilover spring rates and the value of the sprung car mass reacted by each shock.

Spring rates were determined by simply reading the values off of the coils.

| Spring rate | Front | Rear |
|---|---:|---:|
| K Upper | 75 | 75 |
| K Lower | 120 | 120 |

*Figure 8: Upper and lower spring rates for front and rear shocks.*

Sprung car mass per shock was determined by weighing the car with a person sitting in it on corner scales and then subtracting 4x the weight of a single corner and dividing by 4.

M = 0.25 * (553.80 lbs total - 4 * 35.06 lbs per corner) / 386.1 in/s2

M = 0.268 lbf*s/in2

## Modeling

With our shock dissected and experimental values collected, our final step was to model the passive response of the shocks going over whoops –– a standard offroad obstacle. We took two different approaches to modeling and then compared results and efficacy for understanding the car’s suspension system.

One model is a quarter-car suspension model where the transfer function can be explicitly calculated and Bode plots created to display chassis position, acceleration, and shock stroke amplitude as a function of the whoops and car velocity. This model assumes single constant spring rates and damping values.

The other model is a more comprehensive Matlab half-car model that operates as a timestep physics animation and takes additional inputs such as rate nut position, compression and rebound damping (front and rear), wheelbase, linkage motion ratio, and front/rear weight distribution. It also outputs plots for chassis position and acceleration and shock position.

This latter model was heavily enabled by Claude. It is more complicated and relies on numerical solution techniques. We assess whether the results of this model rationalize its more complicated implementation.

### Model 1: Quarter-car Model

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-09-01.jpg' | relative_url }}" alt="Figure 9, image 1" style="width:65%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 9: Schematic of the quarter-car model system.</em></p>
</div>

For the quarter-car model, we were limited to modeling a single spring rate and damping rate (no rate nut engagement and no difference between compression and rebound). Therefore, when creating our frequency response Bode plots for chassis position, chassis acceleration, and shock position, we created two sets of plots: one for the stiffest spring rate (rate nut already engaged) and lightest damping between F/R and compression/rebound and one for the lightest spring rate (springs in series) and heaviest damping. Our numerical inputs were (b=4 lbf*s/in , k=120 lbs/in) and (b=10 lbf*s/in , k = 46.15) respectively, as determined by Figures 7 and 8.

This modeling choice provided the two extremes for resonant input frequencies and resonant response amplitudes, with the light spring rate and heavy damping having a lower amplitude peak at a lower resonant frequency. Theoretically, the actual shock response should fall somewhere between the two extremes.

#### 1. Chassis Displacement / Whoop Displacement

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-chassis-displacement-equations.jpeg' | relative_url }}" alt="chassis displacement equations" style="width:85%; max-width:850px; height:auto;">
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-10-01.png' | relative_url }}" alt="Figure 10, image 1" style="width:65%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 10: Bode plot of chassis displacement vs. whoop displacement.</em></p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-chassis-displacement-table.jpeg' | relative_url }}" alt="chassis displacement table" style="width:50%; max-width:850px; height:auto;">
</div>

In the displacement Bode plots we can see that the amplitude ratio is 0dB at very low frequencies, indicating that the chassis displacement is equal magnitude to the whoop displacement, as expected. The amplitude ratio is amplified the most at 19.6 rad/s and the amplitude ratio of the vibrations at higher frequencies is lower, indicating the displacement of the chassis will be less than the displacement of the whoops.

#### 2. Car Acceleration / Whoop Displacement

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-chassis-acceleration-equations.jpeg' | relative_url }}" alt="chassis acceleration equations" style="width:75%; max-width:850px; height:auto;">
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-11-01.png' | relative_url }}" alt="Figure 11, image 1" style="width:65%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 11: Bode plot of chassis acceleration vs. whoop displacement.</em></p>
</div>

In this plot, we can see a difference in response behavior between our damping extremes, with lower damping having a higher amplitude peak, but the magnitude getting eclipsed by the high damping shock as the frequency increases.

#### 3. Shock Displacement / Whoop Displacement

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-shock-displacement-equations.jpeg' | relative_url }}" alt="shock displacement equations" style="width:75%; max-width:850px; height:auto;">
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-12-01.png' | relative_url }}" alt="Figure 12" style="width:65%; max-width:650px; height:auto;">
  <p><em>Figure 12: Bode plot of shock displacement vs. whoop displacement.</em></p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-shock-displacement-table.jpeg' | relative_url }}" alt="shock displacement table" style="width:50%; max-width:850px; height:auto;">
</div>

Around resonance frequency, the shock displacement is amplified, which would bottom out the shock. In reality, bottoming out cannot occur, so this is a shortcoming of the Bode plot model.

### Model 2: Half-car Model

As described above, our half-car model serves as a more comprehensive, numerically evaluated model of the car enabled by Claude (comprehensive assuming we trust the physics). Most importantly, it accounts for the fact that the shocks we dyno’d do in fact have different damping rates in compression / rebound and front / rear and also that the spring rates on the shocks are nonlinear. It also adds the constraint of the wheels being linked by a fixed length chassis, and removes the requirement that the wheels stay on the ground at all the time –– both important assumptions for an offroad car actually driving through whoops at speed.

The Matlab script generates an animation of the car going over whoops of a size and spacing of choice at a speed of choice and then also creates plots of the same outputs as Model 1, just as a function of time for a given setup instead of as a function of input frequency. See sample outputs below.

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-00-01.png' | relative_url }}" alt="Figure 0, image 1" style="width:46%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <img src="{{ '/assets/images/damping-figure-13-01.png' | relative_url }}" alt="Figure 13, image 1" style="width:46%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 13: Half-car model output for a given size of whoops and attack speed. The first image is an animation.</em></p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-frequency-and-velocity.jpeg' | relative_url }}" alt="frequency and velocity" style="width:95%; max-width:850px; height:auto;">
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-figure-14-01.png' | relative_url }}" alt="Figure 14, image 1" style="width:46%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <img src="{{ '/assets/images/damping-figure-14-02.png' | relative_url }}" alt="Figure 14, image 2" style="width:46%; max-width:650px; height:auto; vertical-align:middle; margin:0.5%;">
  <p style="font-size:0.9em; margin-top:0.5em;"><em>Figure 14: Quarter-car vs. Half-car model outputs for wn=19.8 rad/s. Half-car graph outputs above are for 1” whoops (left) and 10” whoops (right).</em></p>
</div>

<div style="text-align:center; margin:1.5em 0;">
  <img src="{{ '/assets/images/damping-model-comparison-table.jpeg' | relative_url }}" alt="model comparison table" style="width:95%; max-width:850px; height:auto;">
</div>

As shown by Figure 14, the half-car model has lower amplitude ratios for all 3 input/output combinations when compared to the quarter-car model. However, they are all still within the same order of magnitude. These lower amplitude values are likely the result of the chassis constraint between the wheels limiting how much they can move on their own, the nonlinear spring rates and damping, and the fact that the chassis is allowed to rotate instead of just moving up and down. Additionally, when the whoop size increases from 1” to 10”, the chassis acceleration and shock displacement ratios decrease further, likely as a result of the fact that in the half-car model allows the wheels of the car to leave the ground.

## Reflection on Results and Conclusion

Ultimately, this dissection was a very interesting way to gain a more granular understanding of how a shock absorber works and how it integrates with a full car. By dissecting it, we were able to understand the mechanisms underlying the damper and how it can be tuned to achieve different dyno plots and therefore different vehicle dynamics.

In comparing our quarter-car and half-car suspension models, we discovered the limitations of a quarter-car model when dealing with a lightweight vehicle with a short wheelbase going over large-amplitude bumps. The value of the quarter-car model is its simplicity that can give general insight into harmful resonances. However, it has a difficult time predicting how a vehicle will respond in a dynamic offroad scenario with large obstacles. To understand these scenarios, more complicated models and empirical testing are required to optimize vehicle performance.

