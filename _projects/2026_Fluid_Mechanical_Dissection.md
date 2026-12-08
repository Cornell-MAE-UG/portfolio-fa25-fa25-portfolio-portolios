---
layout: default
title: "Carburetor — Fluid Mechanical Dissection"
description: A lawn mower carburetor dissection and analysis of Venturi airflow, fuel pickup, and geometry for MAE 3230.
image: /assets/images/carburetor/carburetor-bore.jpg
---

{% assign figures = '/assets/images/carburetor/' %}
{% assign video = '/assets/videos/carburetor-project.mp4' %}
<link rel="stylesheet" href="{{ '/assets/css/carburetor.css' | relative_url }}">
<script defer src="{{ '/assets/js/carburetor.js' | relative_url }}"></script>

<article class="carburetor-project">
  <div class="carburetor-hero" id="project-video">
    <div class="carburetor-hero-copy">
      <p class="carburetor-kicker">MAE 3230 · Team Project</p>
      <h1>{{ page.title | replace: ' — ', '&nbsp;— ' }}</h1>
      <p>How a lawn mower carburetor uses airflow to draw gasoline into the engine.</p>
    </div>
    <div class="carburetor-hero-media">
      <video class="carburetor-video" controls playsinline preload="metadata" poster="{{ figures | append: 'video-poster.jpg' | relative_url }}" aria-label="Final Carburetor Fluid Mechanical Dissection video" width="1920" height="1080">
        <source src="{{ video | relative_url }}" type="video/mp4">
        <a href="{{ video | relative_url }}">Open the final project video (MP4)</a>
      </video>
    </div>
  </div>

  <dl class="carburetor-metrics" aria-label="Measurements and results">
    <div><dt>Measured Venturi throat</dt><dd>15 mm</dd></div>
    <div><dt>Modeled pressure-drop increase with a 10% narrower throat</dt><dd>≈60%</dd></div>
    <div><dt>Estimated air Reynolds number at the throat</dt><dd>≈23,000</dd></div>
  </dl>

  <nav class="carburetor-nav" aria-label="Project sections">
    <a href="#project-overview">Overview</a>
    <a href="#physical-investigation">Dissection</a>
    <a href="#fluid-mechanics">Fluid mechanics</a>
    <a href="#geometry-and-design">Geometry</a>
    <a href="#individual-contribution">My contribution</a>
    <a href="#engineering-takeaways">Takeaways</a>
  </nav>

  <section id="project-overview" aria-labelledby="carburetor-overview-title">
    <h2 id="carburetor-overview-title">Project Overview</h2>
    <p>Our MAE 3230 team disassembled a lawn mower carburetor to understand how it mixes gasoline and air without electronics. We measured the carburetor, traced the airflow and fuel paths, and used a steady-flow model to compare two hypothetical changes to its geometry.</p>
    <p class="carburetor-note">Team members were Asher, Grant, Daas, Roman, and Bishesh.</p>
  </section>

  <section id="physical-investigation" aria-labelledby="carburetor-physical-title">
    <h2 id="carburetor-physical-title">Physical Dissection and Measurements</h2>
    <div class="carburetor-split">
      <table class="carburetor-table">
        <caption>Measured geometry</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col">Dimension</th></tr></thead>
        <tbody>
          <tr><th scope="row">Inlet diameter</th><td>25 mm</td></tr>
          <tr><th scope="row">Venturi throat diameter</th><td>15 mm</td></tr>
          <tr><th scope="row">Bore diameter</th><td>16 mm</td></tr>
          <tr><th scope="row">Throttle plate diameter</th><td>16 mm</td></tr>
          <tr><th scope="row">Converging section length</th><td>26 mm</td></tr>
          <tr><th scope="row">Diverging section length</th><td>29 mm</td></tr>
          <tr><th scope="row">Main jet diameter</th><td>0.8 mm</td></tr>
          <tr><th scope="row">Idle port</th><td>2.8 mm</td></tr>
          <tr><th scope="row">Fuel lift from bowl to throat</th><td>≈8 mm</td></tr>
        </tbody>
      </table>

      <div>
        <figure class="carburetor-figure">
          <a href="{{ figures | append: 'dissection.jpg' | relative_url }}"><img src="{{ figures | append: 'dissection.jpg' | relative_url }}" alt="Disassembled carburetor with the metal bowl beside the body and the pale float visible beneath it" width="614" height="346" loading="lazy"></a>
          <figcaption>Carburetor body, float, and bowl in the dissection footage (0:21).</figcaption>
        </figure>
        <p class="carburetor-photo-note">The main jet opens at the Venturi throat. The two butterfly valves sit on either side of the narrowing, and the float assembly sits below the air passage.</p>
      </div>
    </div>

    <figure class="carburetor-figure">
      <a href="{{ figures | append: 'component-drawings.jpg' | relative_url }}"><img src="{{ figures | append: 'component-drawings.jpg' | relative_url }}" alt="Team sketches identifying the converging and diverging sections, Venturi throat, main jet, and two butterfly valves" width="1370" height="564" loading="lazy"></a>
      <figcaption>The team’s geometry and component sketches (0:27).</figcaption>
    </figure>
  </section>

  <section id="fluid-mechanics" aria-labelledby="carburetor-analysis-title">
    <h2 id="carburetor-analysis-title">Fluid Mechanics Analysis</h2>
    <div class="carburetor-split">
      <figure class="carburetor-figure">
        <a href="{{ figures | append: 'venturi-streamlines.jpg' | relative_url }}"><img src="{{ figures | append: 'venturi-streamlines.jpg' | relative_url }}" alt="The team’s flow sketch shows streamlines converging where static pressure is lowest and fuel entering through the jet" width="1200" height="650" loading="lazy"></a>
        <figcaption>Air accelerates through the throat, where the low static pressure draws gasoline into the airstream (0:39).</figcaption>
      </figure>
      <div class="carburetor-card">
        <h3>Continuity and Bernoulli</h3>
        <p>At constant air density, the volume flow rate <var>Q</var> stays the same through the inlet and throat. The air speeds up as the area decreases.</p>
        <math display="block"><msub><mi>A</mi><mn>1</mn></msub><msub><mi>V</mi><mn>1</mn></msub><mo>=</mo><msub><mi>A</mi><mi>t</mi></msub><msub><mi>V</mi><mi>t</mi></msub><mo>=</mo><mi>Q</mi></math>
        <p>Bernoulli relates the increase in speed to a decrease in static pressure. Between the inlet and throat, the group assumed negligible elevation change and losses.</p>
        <math display="block"><mi>p</mi><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msub><mi>ρ</mi><mi>a</mi></msub><msup><mi>V</mi><mn>2</mn></msup><mo>+</mo><msub><mi>ρ</mi><mi>a</mi></msub><mi>g</mi><mi>z</mi><mo>=</mo><mi>C</mi></math>
        <math display="block"><mi>Δ</mi><mi>p</mi><mo>=</mo><mfrac><msub><mi>ρ</mi><mi>a</mi></msub><mn>2</mn></mfrac><mo>(</mo><msubsup><mi>V</mi><mi>t</mi><mn>2</mn></msubsup><mo>−</mo><msubsup><mi>V</mi><mn>1</mn><mn>2</mn></msubsup><mo>)</mo></math>
      </div>
    </div>

    <div class="carburetor-analysis-grid">
      <div class="carburetor-card">
        <h3>Fuel pickup</h3>
        <p>Gasoline rises when the pressure difference across the pickup tube can support the fuel column. The doubled-size case compares that available pressure with the pressure needed to lift the fuel.</p>
        <math display="block"><mi>Δ</mi><msub><mi>p</mi><mtext>lift</mtext></msub><mo>=</mo><msub><mi>ρ</mi><mi>f</mi></msub><mi>g</mi><mi>h</mi></math>
      </div>
      <div class="carburetor-card">
        <h3>Wall roughness and viscosity</h3>
        <p>Darcy–Weisbach relates frictional pressure loss to the Darcy friction factor <var>f</var>. In turbulent flow, a rougher passage needs a larger pressure drop to sustain the same flow. The video uses gasoline (0.0006 Pa·s) and honey (10 Pa·s) to illustrate the effect of viscosity.</p>
        <math display="block"><mi>Δ</mi><msub><mi>p</mi><mi>L</mi></msub><mo>=</mo><mi>f</mi><mfrac><mi>L</mi><mi>D</mi></mfrac><mfrac><mrow><mi>ρ</mi><msup><mi>U</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac></math>
      </div>
    </div>
  </section>

  <section id="geometry-and-design" aria-labelledby="carburetor-geometry-title">
    <h2 id="carburetor-geometry-title">Geometry and Performance Analysis</h2>
    <p>At the same modeled airflow of <strong>4.05 L/s</strong>, narrowing the throat from 15 to 13.5 mm raises the estimated pressure drop from <strong>275 Pa to 440 Pa</strong> (about 60%). Doubling every dimension provides just <strong>17 Pa</strong> against the <strong>116 Pa</strong> needed to lift fuel.</p>

    <div class="carburetor-card carburetor-explorer" data-venturi-explorer>
      <div class="carburetor-explorer-control" data-venturi-control hidden>
        <label for="carburetor-case">Compare Venturi cases</label>
        <select class="form-select" id="carburetor-case">
          <option value="original">Measured throat (15 mm)</option>
          <option value="narrower">Narrower throat (13.5 mm)</option>
          <option value="doubled">All dimensions doubled</option>
        </select>
      </div>

      <div class="carburetor-explorer-panels" aria-live="polite">
        <div class="carburetor-case" data-venturi-case="original">
          <figure class="carburetor-figure">
            <img src="{{ figures | append: 'venturi-original.jpg' | relative_url }}" alt="Airflow illustration for the 15 mm measured Venturi throat" width="780" height="246" loading="lazy">
            <figcaption>Venturi illustration from the video (1:41).</figcaption>
          </figure>
          <div>
            <h3>Measured geometry</h3>
            <p>25 mm inlet · 15 mm throat</p>
            <dl class="carburetor-case-results">
              <div><dt>Estimated throat speed</dt><dd>22.9 m/s</dd></div>
              <div><dt>Estimated pressure drop</dt><dd>275 Pa</dd></div>
            </dl>
          </div>
        </div>

        <div class="carburetor-case" data-venturi-case="narrower">
          <figure class="carburetor-figure">
            <img src="{{ figures | append: 'venturi-narrower.jpg' | relative_url }}" alt="Airflow illustration for the hypothetical 13.5 mm Venturi throat" width="780" height="246" loading="lazy">
            <figcaption>Venturi illustration from the video (1:41).</figcaption>
          </figure>
          <div>
            <h3>10% narrower throat</h3>
            <p>25 mm inlet · 13.5 mm throat</p>
            <dl class="carburetor-case-results">
              <div><dt>Estimated throat speed</dt><dd>28.3 m/s</dd></div>
              <div><dt>Estimated pressure drop</dt><dd>440 Pa</dd></div>
            </dl>
          </div>
        </div>

        <div class="carburetor-case" data-venturi-case="doubled">
          <figure class="carburetor-figure carburetor-lift-figure">
            <img src="{{ figures | append: 'fuel-lift-doubled.jpg' | relative_url }}" alt="Fuel rises partway up the pickup tube and stops below the jet opening in the doubled-size case" width="780" height="618" loading="lazy">
            <figcaption>Fuel-lift illustration from the video (2:15).</figcaption>
          </figure>
          <div>
            <h3>All dimensions doubled</h3>
            <p>50 mm inlet · 30 mm throat</p>
            <dl class="carburetor-case-results">
              <div><dt>Available suction</dt><dd>17 Pa</dd></div>
              <div><dt>Pressure needed to lift fuel</dt><dd>116 Pa</dd></div>
            </dl>
            <p>At the same airflow, four times the area cuts airspeed to one-quarter and the pressure drop to one-sixteenth. The available suction lifts gasoline <strong>2.4 mm</strong> toward a jet <strong>16 mm</strong> above the fuel level.</p>
          </div>
        </div>
      </div>
    </div>
    <p class="carburetor-note carburetor-illustrations-note">The video credits the comparison illustrations to AI-assisted code.</p>
  </section>

  <section id="individual-contribution" aria-labelledby="carburetor-individual-title">
    <h2 id="carburetor-individual-title">My Individual Contribution</h2>
    <p>I used dimensionless numbers to check the flow regimes, the minimum condition for fuel pickup, and the limits of the flow model.</p>

    <div class="carburetor-split">
      <div class="carburetor-card">
        <h3>Airflow and startup</h3>
        <p>Using a 190 cc engine at about 3,200 rpm, I estimated an air speed of <strong>23 m/s</strong> at the measured throat and <strong>Re ≈ 23,000</strong>, indicating turbulent airflow.</p>
        <math display="block"><mi mathvariant="normal">Re</mi><mo>=</mo><mfrac><mrow><mi>ρ</mi><mi>U</mi><mi>D</mi></mrow><mi>μ</mi></mfrac></math>
        <p>For the measured <strong>8 mm</strong> fuel lift, I reported a pickup threshold of <strong>Re ≈ 10,500</strong>, or roughly <strong>1,500 rpm</strong>. Pull-start airflow falls below that estimate, which explains the role of the choke during startup.</p>
      </div>
      <figure class="carburetor-figure carburetor-pickup">
        <a href="{{ figures | append: 'fuel-pickup.jpg' | relative_url }}"><img src="{{ figures | append: 'fuel-pickup.jpg' | relative_url }}" alt="Annotated carburetor photo labeling the float, needle valve, fuel pickup tube, and 8 mm fuel lift" width="564" height="524" loading="lazy"></a>
        <figcaption>Fuel pickup geometry in the test carburetor (3:39).</figcaption>
      </figure>
    </div>

    <dl class="carburetor-flow-results">
      <div>
        <dt>Mach number</dt>
        <dd><strong>0.07 mean · 0.27 peak</strong></dd>
        <dd><math><mi mathvariant="normal">Ma</mi><mo>=</mo><mfrac><msub><mi>V</mi><mi>t</mi></msub><mi>c</mi></mfrac></math></dd>
        <dd>The peak approaches Mach 0.3, where compressibility becomes more important.</dd>
      </div>
      <div>
        <dt>Strouhal number</dt>
        <dd><strong>0.06</strong></dd>
        <dd><math><mi mathvariant="normal">St</mi><mo>=</mo><mfrac><mrow><mi>f</mi><mi>L</mi></mrow><msub><mi>V</mi><mi>t</mi></msub></mfrac></math></dd>
        <dd>The air transit time through the throat is short relative to the engine pulsation period, supporting a quasi-steady approximation.</dd>
      </div>
      <div>
        <dt>Fuel-jet Reynolds number</dt>
        <dd><strong>≈1,200</strong></dd>
        <dd><math><msub><mi mathvariant="normal">Re</mi><mi>j</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>V</mi><mi>j</mi></msub><msub><mi>d</mi><mi>j</mi></msub></mrow><msub><mi>ν</mi><mi>f</mi></msub></mfrac></math></dd>
        <dd>The estimate indicates laminar gasoline flow through the main jet.</dd>
      </div>
    </dl>
  </section>

  <section id="engineering-takeaways" aria-labelledby="carburetor-takeaways-title">
    <h2 id="carburetor-takeaways-title">Engineering Takeaways</h2>
    <ul>
      <li><strong>The throat serves two functions.</strong> It passes air to the engine and creates the low pressure that pulls fuel into that airstream.</li>
      <li><strong>Geometry sets a trade-off.</strong> A narrower throat increases suction at the same flow rate but can restrict full-throttle airflow. A larger carburetor on the same engine can produce too little suction to lift fuel to the jet.</li>
    </ul>
  </section>
</article>

<a href="{{ '/projects/' | relative_url }}" class="back-arrow"><i class="bi bi-arrow-left-circle-fill" aria-hidden="true"></i> Back to Projects</a>
