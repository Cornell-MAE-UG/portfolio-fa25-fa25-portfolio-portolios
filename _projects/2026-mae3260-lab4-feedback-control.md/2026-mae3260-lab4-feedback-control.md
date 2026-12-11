---
layout: project
title: DC Motor Feedback Control
permalink: /projects/mae3260-lab4-feedback-control/
description: Experimental P, PI, PD and PID control of DC motor speed and position, including friction, saturation and filter stability
image: assets/images/mae3260-feedback-control.svg
imagealt: Feedback control loop with reference, controller, DC motor, measured output and response data
technologies:
  - MATLAB
  - Simulink
  - DC motor control
  - Oscilloscope measurements
---

## Project brief

In this MAE 3260 systems laboratory, I characterized a DC motor and compared feedback controllers for speed and angular position. I measured step responses, calibrated the position sensor, and examined how friction, actuator saturation and derivative filtering changed the response.

The experiments connected control theory to hardware behavior: the rotor did not move until motor input overcame friction, and a saturated actuator could not follow the controller's requested input.

## Selected measurements

| Experiment | Measured result |
| --- | --- |
| Open-loop speed response | Time constant: **0.5 s**; steady-state change: **1.568 V** for a 100 to 350 RPM step |
| Position sensor calibration | Average change over two rotations: **6.098 V**; calibration used: **124°/V** |
| P control, position | Rise time: **0.151 s**; overshoot: **44.34%** |
| P control with friction | Rise time: **1.62 s**; overshoot: **0%** |
| PID control, position | Rise time: **0.144 s**; overshoot: **16.47%** |
| Derivative filter | Smallest destabilizing filter time constant observed: **0.06 s** |

## Controller design and testing

### Speed: proportional and integral action

The proportional speed controller left a **76 RPM steady-state error**. With **Kp = 5** and **Ti = 1 s**, PI control removed the steady-state error. Integral action took longer to build its output, but it compensated for persistent error and for added load from rotor friction.

At very low speed, proportional control alone could not overcome the motor's friction. PI control eventually supplied enough input to start the rotor. The speed then fluctuated around the target instead of settling smoothly, showing the difficulty of controlling motion near the friction threshold.

### Position: P, PD and PID

For a 200° position command, the P controller with **Kp = 5** rose in **0.151 s** and overshot by **44.34%**. The report recorded a much slower response with friction in the system: **1.62 s** rise time and no overshoot.

I then compared derivative and integral action. The PID test used **Kp = 40**, **Ti = 0.1 s**, **Td = 0.08 s**, and a derivative filter time constant of **0.015 s**. It reached the target in **0.144 s** with **16.47%** overshoot. In disturbance tests, integral action helped restore the setpoint after an added load changed the motor speed.

## Saturation and anti-windup

When the motor input saturated, the controller could not apply more torque even while the position error remained. With anti-windup enabled, the integrator stopped accumulating during saturation. The measured rise time was **0.36 s** with **11.69%** overshoot in the recorded test.

With anti-windup disabled, the integrator continued to accumulate error while the output was capped. That stored-up correction led to larger overshoot and limited the usable command range. The comparison showed why anti-windup matters when the actuator has a hard voltage limit.

## Derivative filtering and stability

Derivative action made the controller react to changes in error, while the filter limited how much high-frequency measurement noise it amplified. In the experiment, increasing the filter time constant to **0.06 s** brought the system to the edge of instability, with sustained oscillation. The model also predicted a lightly damped oscillatory mode near this setting.

This test showed the tradeoff in derivative filtering: more filtering reduces sensitivity to noise, but changing the filter also changes closed-loop stability.

## What I learned

- Integral action can remove steady-state error, but needs care when the actuator saturates.
- Friction has a large effect near zero speed and can make a slow command oscillate instead of settle.
- Derivative action can reduce overshoot, while its filter time constant affects stability.
- Measurements and model predictions differ when friction, saturation and sensor variation are present.

The lab combined experimental measurement with controller tuning and model comparison. It gave me practice reading step-response plots, calibrating a sensor, and explaining where non-ideal hardware behavior changes the predictions of a linear model.
