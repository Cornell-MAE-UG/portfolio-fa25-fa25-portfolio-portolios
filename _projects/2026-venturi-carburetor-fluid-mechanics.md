---
layout: project
title: Venturi Carburetor Fluid Mechanics
permalink: /projects/venturi-carburetor-fluid-mechanics/
description: Team study of measured carburetor geometry and how venturi sizing affects airflow and fuel metering
image: assets/images/venturi-carburetor.svg
imagealt: Carburetor venturi diagram showing narrowing airflow passage and fuel pickup at the throat
technologies:
  - Fluid mechanics
  - Carburetor measurement
  - Bernoulli analysis
  - Reynolds number
---

## Overview

For this team project, I measured a Briggs & Stratton 799866 carburetor and explained how its venturi accelerates air to create the pressure drop that draws fuel into the engine. The study connected the carburetor's geometry to airflow, fuel lift, and engine operating limits.

## Measured geometry

| Feature | Diameter or length |
| --- | ---: |
| Inlet | 25 mm |
| Venturi throat | 15 mm |
| Throttle bore | 16 mm |
| Converging / diverging sections | 26 / 29 mm |
| Main jet / idle port | 0.8 / 2.8 mm |

## Sizing tradeoffs

Using an estimated airflow of **4.05 L/s** for a 190 cc engine at 3,200 rpm, the measured 15 mm throat produces an idealized pressure drop of about **275 Pa**. Narrowing the throat by 10% raises the estimate to **440 Pa**, about **60% more suction**. A throat that is too small can restrict airflow and peak power.

Doubling all carburetor dimensions at the same engine flow reduces the pressure drop to roughly **17 Pa**. That is below the approximately **116 Pa** needed to lift gasoline 16 mm, so the oversized carburetor would not draw fuel under these assumptions.

These are steady-flow estimates with negligible losses. They show the design balance: the throat must create enough suction to meter fuel while allowing enough air through the engine.
