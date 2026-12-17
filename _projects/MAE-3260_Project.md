---
layout: project
order: 6
title: MAE 3260 Project
description: Analysis of CUAIR Control System
technologies: [MATLAB Simulink, PID Control, System Dynamics]
image: /assets/images/3260_plane.jpg
imagealt: CUAir Hermes plane on grass
---

## Bode to Fly: Systems Analysis of Hermes Control Surfaces

**By:** Joseph Bellighieri, Joseph D’Arcangelo, James King, Gavin Sneyd

**Abstract:** We chose to analyze the control surfaces on the CUAIR Hermes plane. We chose this because we are all very interested in aeronautics, and would like to look deeper into a real life application of aeronautics. We plan to constrain the problem to keeping the plane in level flight. Some areas of interest we plan to study are disturbance rejection of wind gusts, designing and comparing PI, PID, and PD controllers, as well as modeling the system in Simulink.

## Setup

To begin our technical work, we begin by talking about our setup. Our first step was to define our problem. Our goal was to model the system of the CUAIR Hermes plane in level flight. The Hermes plane is a student-built plane that flies at an altitude of about one-hundred feet at an average speed of twenty three meters per second. Using a flight controller and other similar hardware, the plane can fly autonomously around a specific course with goals. In flight, there are many changing variables, and responses the plane can make in response to wind, altitude, and additional external forces. The plane can change its roll, pitch, angle of attack with multiple control surfaces on the wings. We wanted to analyze the system of the plane as if it were flying straight at a set reference altitude, creating a response control to return it back to its set altitude by changing the control surface angles. Without simplifications this problem is incredibly complex. We decided to create these assumptions to allow us to approach it with what topics we’ve learned this semester in systems dynamics.

### Assumptions

- Level, steady flight: deflections and gusts are small, and the flight path angle $$\gamma = 0$$
- Constant airspeed of 23 m/s at about 100 ft ($$\rho = 1.2$$ kg/m³, $$\bar{q} = 335.1$$ N/m²)
- Pitch angle = angle of attack ($$\theta = \alpha$$)
- Pitch is controlled by deflecting both ailerons together ($$\delta$$), with the ruddervators held at 0°

## Equation of Motion

Following these assumptions we now can create our ODEs, allowing us to create our transfer functions and state space equations. We summed the moments about the center of gravity of the plane. Because we assumed the pitch angle is equal to the angle of attack, the whole system can be described with one variable, $$\alpha$$. This gives us the equation of motion:

$$I_{yy}\ddot{\alpha} - M_q\dot{\alpha} - M_\alpha\alpha = K_\delta\delta + M_T \tag{1}$$

$$I_{yy}$$ is the pitch moment of inertia of the plane, $$M_\alpha$$ is the pitch stiffness, $$M_q$$ is the pitch damping, $$K_\delta$$ is how much pitching moment the ailerons create, and $$M_T$$ is the moment from a wind gust. $$M_T$$ is the disturbance we want our controllers to reject.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/3260_eom.png' | relative_url }}" alt="Figure 1: EOM and Transfer Function Work" style="width:100%; max-width:480px; height:auto;">
  <figcaption>Figure 1: EOM and Transfer Function Work</figcaption>
</figure>

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/3260_statespace.png' | relative_url }}" alt="Figure 2: State Space Form" style="width:100%; max-width:520px; height:auto;">
  <figcaption>Figure 2: State Space Form</figcaption>
</figure>

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/3260_constants1.png' | relative_url }}" alt="Figure 3a: Solving for constants" style="width:100%; max-width:600px; height:auto;">
  <figcaption>Figure 3a: Solving for constants</figcaption>
</figure>

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/3260_constants2.png' | relative_url }}" alt="Figure 3b: Solving for constants" style="width:100%; max-width:600px; height:auto;">
  <figcaption>Figure 3b: Solving for constants</figcaption>
</figure>

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/3260_constants3.png' | relative_url }}" alt="Figure 3c: Solving for constants" style="width:100%; max-width:600px; height:auto;">
  <figcaption>Figure 3c: Solving for constants</figcaption>
</figure>

| Constant | Value | Unit |
|---|---|---|
| $$I_{yy}$$ | 1.72 | kg·m² |
| $$M_\alpha$$ | -41.5 | N·m/rad |
| $$M_q$$ | -10.8 | N·m/(rad/s) |
| $$K_\delta$$ | -26.8 | N·m/rad |
{: .table .table-bordered}

The damping term $$M_q$$ is the least intuitive of the four. When the plane pitches nose up, the tail moves down through the air. This changes the tail's angle of attack and creates a moment that pushes back against the rotation. Since this moment depends on how fast the plane is rotating, it multiplies $$\dot{\alpha}$$ instead of $$\alpha$$. $$K_\delta$$ is negative because deflecting the ailerons trailing-edge down pitches the nose down.

## Open-Loop Behavior

Plugging in these values and dividing by $$I_{yy}$$ gives:

$$\ddot{\alpha} + 6.28\dot{\alpha} + 24.0\alpha = -15.6\delta + 0.581M_T \tag{2}$$

Taking the Laplace transform with zero initial conditions gives our two open-loop transfer functions, one from the aileron input and one from the gust:

$$G_\delta(s) = \frac{\alpha(s)}{\delta(s)} = \frac{-26.8}{1.72s^2 + 10.8s + 41.5} \tag{3}$$

$$G_T(s) = \frac{\alpha(s)}{M_T(s)} = \frac{1}{1.72s^2 + 10.8s + 41.5} \tag{4}$$

Comparing Equation (2) to the standard second-order form gives a natural frequency of $$\omega_n = 4.90$$ rad/s and a damping ratio of $$\zeta = 0.64$$. The poles are at $$s = -3.14 \pm 3.76j$$, so the plane is stable on its own and slightly underdamped. With no controller, it would overshoot by about 7.3% and settle in about $$4/(\zeta\omega_n) = 1.27$$ s.

To find the steady state, we set the derivatives to zero. For a constant gust this gives $$\alpha_{ss} = M_T/41.3$$, which is about 1.4° of pitch for every 1 N·m of gust. This means that if a gust keeps pushing on the plane, the plane stays tilted and never returns to level on its own. This is the main reason we need a controller.

## Performance Requirements

In addition to this, we want to set reasonable performance benchmarks for our system. We are primarily focused on disturbance rejection so the primary parameters we will judge the effectiveness of our control system by are maximum deviation from our initial flight angle and time to return to within five percent of the initial flight angle. Our maximum deviation from flight angle parameter is set to ten degrees to avoid possible loss of lift from separation. The time to return to within five percent of the initial flight angle is five seconds from the end of the gust, so that the plane is able to effectively respond in the event of multiple wind gusts happening in quick succession.

A secondary feature we will evaluate the system by is the maximum angle of the control surfaces. We want to constrain our control surfaces' maximum angle to be positive or negative thirty degrees from the initial state (zero degrees). This is meant to avoid damage to the control surfaces, and prevent possible loss of lift due to separation effects.

| Constraint | Value |
|---|---|
| Maximum allowable flight angle deviation | 10° (0.1745 radians) |
| Maximum control surface angle | ±30° (0.5235 radians) |
| 5% settling time | 5 seconds |
{: .table .table-bordered}

## Controller Design in Simulink

We modeled our system in Simulink to test and compare the effects of PI and PID control. We chose to look at both PI and PID control to ensure we achieved a zero steady state error, as even small values of steady state error can greatly affect the aeronautics of the aircraft. We modeled a wind gust as a step input which applies a 15 Nm disturbance torque for four seconds. Using the built in PID controller tuner in Simulink, we ended up picking values of 3.19616926865205 for our proportional control, 8.9427367569555 for our integral control, and 0.282057506286057 for our derivative control.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/3260_simulink.png' | relative_url }}" alt="Figure 4: Screenshot of our Simulink Model" style="width:100%; max-width:900px; height:auto;">
  <figcaption>Figure 4: Screenshot of our Simulink Model</figcaption>
</figure>

This produced a response graph with radians on the y-axis and time on the x-axis, which shows that our system response parameters were met.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/3260_pid.png' | relative_url }}" alt="Figure 5: Response Plot for Tuned PID Controller" style="width:100%; max-width:560px; height:auto;">
  <figcaption>Figure 5: Response Plot for Tuned PID Controller</figcaption>
</figure>

Our system does experience some overshoot due to the way we modeled our wind gust. Because the wind gust was modeled as an on and off step input, this means that the controller does take some time to respond to the change of the step input which causes this overshoot.

We also ran the same process on a PI controller, and using the same autotune feature we found a proportional constant of 3.07624132953294 and an integral constant of 5.57852847718393. The graph of the response of the tuned PI controller is included below.

<figure style="text-align:center; margin:1.5rem 0;">
  <img src="{{ '/assets/images/3260_pi.png' | relative_url }}" alt="Figure 6: Response of Tuned PI Controller" style="width:100%; max-width:480px; height:auto;">
  <figcaption>Figure 6: Response of Tuned PI Controller</figcaption>
</figure>

## Conclusion

From comparison of the graphs, we can see that behavior is quite similar, but the PID controller doesn’t stray as far from input flight angle, and that it returns to original flight angle faster. This makes sense, as the derivative term in the PID controller serves to counteract the rate of change in error of the system. Both controllers meet our requirements, but the PID controller is more effective than just the PI controller. In conclusion, we believe that Hermes will have the most effective disturbance rejection system if it employs a PID controller.

## References

[1] CUAir, “CUAir,” [https://cuair.org/](https://cuair.org/) (accessed Dec. 07, 2026).
