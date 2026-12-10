---
layout: project
title: Heat Exchanger Lab 
description: "Experimental comparison of parallel-flow and counter-flow heat exchangers using mass, energy and entropy balances."
image: /assets/images/heat-exchanger.png
---


## Photo and schematic of the device

<figure style="margin: 20px auto; text-align: center;">
  <img src="{{ '/assets/images/heat-exchanger-setup.jpeg' | relative_url }}" alt="Heat exchanger experimental setup and schematic" style="width:100%; max-width:850px; height:auto;">
  <figcaption>Figure 1: Photo and schematic of the heat exchanger.</figcaption>
</figure>

## Qualitative description of the device

The device we analyzed is a hot-to-cold water heat exchanger. We attached a tube with a pump from a cold reservoir and a tube with a pump from a hot reservoir to a heat exchanger and then attached tubes from the heat exchanger to empty reservoirs. When turning on both pumps, the liquid flowed from each reservoir through the heat exchanger into an empty reservoir each. When flowing through the heat exchanger, the hot water and cold water never mixed. Instead, heat was transferred from the hot water to the cold water through conduction through the metal heat exchanger walls separating the two flows.

The heat exchanger felt cold to the touch where the cold liquid flowed into it and warm to the touch where the hot liquid flowed into it. After passing through the heat exchanger, the temperature of the hot liquid decreased and the temperature of the cold liquid increased.

## System diagram of the device operating as a control volume

<figure style="margin: 20px auto; text-align:center;">
  <img src="{{ '/assets/images/heat-exchanger-control-volume.jpeg' | relative_url }}" alt="Parallel and counter-flow control volume diagrams" style="width:100%; max-width:650px; height:auto;">
  <figcaption>Figure 2: Parallel-flow and counter-flow control volumes.</figcaption>
</figure>

## Quantitative and qualitative data collected during the experiment

The 2/4 side of the metal pump gets hotter in parallel flow compared to the 1/3 side.

| Configuration | Hot inlet (°C) | Hot outlet (°C) | Cold inlet (°C) | Cold outlet (°C) |
|---|---:|---:|---:|---:|
| Parallel flow | 43.1 | 27.3 | 4.0 | 23.6 |
| Counter flow | 43.1 | 23.0 | 6.3 | 28.1 |
| Parallel flow, hotter | 50.0 | 30.0 | 4.0 | 23.0 |
| Pinched hot tube | 42.4 | 26.5 | 9.6 | 24.9 |

In counter flow, the hot outlet temperature became lower than the cold outlet temperature. This temperature crossover can occur in counter flow but not in ordinary parallel flow. When the hot tube was pinched, considerably less hot liquid was collected than cold liquid.

## Mass balance

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-01.svg' | relative_url }}" alt="\dot{m}_{h,\mathrm{in}}=\dot{m}_{h,\mathrm{out}}=\dot{m}_h" style="width:162px; max-width:100%; height:auto;">
</div>

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-02.svg' | relative_url }}" alt="\dot{m}_{c,\mathrm{in}}=\dot{m}_{c,\mathrm{out}}=\dot{m}_c" style="width:157px; max-width:100%; height:auto;">
</div>

Assume equal mass flow rates because the same pump was used for the hot and cold reservoirs. Assume the pump has a flow rate of 450 L/h:

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-03.svg' | relative_url }}" alt="\dot{m}_h=\dot{m}_c=0.125\ \mathrm{kg/s},\qquad \dot{V}=450\ \mathrm{L/h}" style="width:324px; max-width:100%; height:auto;">
</div>

## Energy balance

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-04.svg' | relative_url }}" alt="\dot{E}=\dot{Q}-\dot{W}+\sum_i\dot{m}_i\left(h_i+\frac{V_i^2}{2}+gz_i\right)-\sum_o\dot{m}_o\left(h_o+\frac{V_o^2}{2}+gz_o\right)" style="width:519px; max-width:100%; height:auto;">
</div>

Assume steady state, incompressible water, negligible changes in kinetic and potential energy, no work crossing the heat exchanger control volume, and a constant specific heat capacity.

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-05.svg' | relative_url }}" alt="\Delta PE=\Delta KE=0,\qquad \dot{W}=0,\qquad c_p=4184\ \mathrm{J/(kg\cdot K)}" style="width:445px; max-width:100%; height:auto;">
</div>

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-06.svg' | relative_url }}" alt="0=\dot{m}_ch_{c,i}+\dot{m}_hh_{h,i}-\dot{m}_ch_{c,o}-\dot{m}_hh_{h,o}+\dot{Q}" style="width:337px; max-width:100%; height:auto;">
</div>

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-07.svg' | relative_url }}" alt="\dot{Q}+\dot{m}_cc_p(T_{c,i}-T_{c,o})=\dot{m}_hc_p(T_{h,o}-T_{h,i})" style="width:319px; max-width:100%; height:auto;">
</div>

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-08.svg' | relative_url }}" alt="\boxed{\dot{Q}=\dot{m}_hc_p(T_{h,o}-T_{h,i})+\dot{m}_cc_p(T_{c,o}-T_{c,i})}" style="width:329px; max-width:100%; height:auto;">
</div>

## Entropy balance

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-09.svg' | relative_url }}" alt="\dot{S}=\sum\frac{\dot{Q}}{T_b}+\sum_i\dot{m}_is_i-\sum_o\dot{m}_os_o+\dot{\sigma},\qquad \dot{\sigma}\geq0" style="width:384px; max-width:100%; height:auto;">
</div>

Assume incompressible water, steady state and constant specific heat capacity. The assumed boundary temperature is:

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-10.svg' | relative_url }}" alt="T_b=25^\circ\mathrm{C}\approx298\ \mathrm{K}" style="width:156px; max-width:100%; height:auto;">
</div>

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-11.svg' | relative_url }}" alt="0=\dot{m}_cc_p\ln\left(\frac{T_{c,i}}{T_{c,o}}\right)+\dot{m}_hc_p\ln\left(\frac{T_{h,i}}{T_{h,o}}\right)+\dot{\sigma}+\sum\frac{\dot{Q}}{T_b}" style="width:396px; max-width:100%; height:auto;">
</div>

<div style="margin: 12px 0;">
  <img src="{{ '/assets/images/heat-exchanger-equation-12.svg' | relative_url }}" alt="\boxed{\dot{\sigma}=\dot{m}_cc_p\ln\left(\frac{T_{c,o}}{T_{c,i}}\right)+\dot{m}_hc_p\ln\left(\frac{T_{h,o}}{T_{h,i}}\right)-\sum\frac{\dot{Q}}{T_b}}" style="width:376px; max-width:100%; height:auto;">
</div>

## Results

Using these formulas:

| Configuration | Heat transfer rate | Entropy generation rate |
|---|---:|---:|
| Parallel flow | 1.99 kJ/s | 2.26 J/(kg·K·s) |
| Counter flow | 889.1 J/s | 1.96 J/(kg·K·s) |

## Discussion

A change made in the set-up of the heat exchanger was setting the flow up in parallel flow first and then in counter flow.

The heat exchanger in counter flow has a higher efficiency as a higher temperature difference is maintained between the hot and the cold flow throughout the process. This higher efficiency of the counter flow is also proven by the fact that both the heat lost to the surroundings and the entropy generated are less for counter flow than for parallel flow. (These values were found through plugging in the temperatures measured in the experiment into the derived energy and entropy equations). Lower entropy generation in counter flow signals that in counter flow there are less irreversibilities (through for example heat lost to surroundings) and thus that less useful energy is lost. Lower entropy generation also means that the process is closer to a reversible process, which has ideal thermodynamic performance.

## Reference

[Pump specification used to estimate the mass flow rate](https://www.amazon.com.be/-/en/Air-Pump-Up-Lift-Dehumidifiers/dp/B07D8DQMYT)
