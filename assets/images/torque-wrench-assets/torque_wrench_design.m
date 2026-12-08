clear; clc;

T = 600;
a = 0.04;
Y = 1.12;

% Material properties (Granta range midpoints)
names = ["4140-425C","4140-540C","4340-425C", ...
         "4340-540C","17-4PH H900","Ti-6Al-4V"];
E = [30.75 30.75 30.3 30.3 29.3 16.65]*1e6;
sy = [165 121 198 156.5 168.5 123]*1e3;
KIC = [45.05 54.15 77.35 45.95 65.1 86.9]*1e3;
sf = [97.55 79.85 110.2 93 89 69.25]*1e3;
rho = [0.2835 0.2835 0.2835 0.2835 0.283 0.160];
cost = [0.619 0.619 0.7595 0.7595 3.14 11.6];

results = [];
for m = 1:6
    best = 0;
    for L = 12:0.5:20
        for h = 0.25:0.01:0.75
            for b = 0.25:0.01:0.75
                F = T/L;
                I = b*h^3/12;
                sigma = T*h/(2*I);
                delta = F*L^3/(3*E(m)*I);
                KI = Y*sigma*sqrt(pi*a);
                Xo = sy(m)/sigma;
                XK = KIC(m)/KI;
                XS = sf(m)/sigma;
                W = rho(m)*L*b*h;
                C = W*cost(m);
                if delta >= 1 && Xo >= 2 && ...
                   XK >= 2 && XS >= 1.5 && delta > best
                    best = delta;
                    design = [m L h b delta sigma/1000 ...
                              Xo XK XS W C];
                end
            end
        end
    end
    if best > 0
        results = [results; design];
    end
end
R = array2table(results,'VariableNames', ...
    {'ID','L','h','b','Deflection','Stress_ksi', ...
     'Xo','XK','XS','Weight','Cost'});
R.Material = reshape(names(R.ID),[],1);
R = movevars(R,'Material','Before','ID');
R.ID = [];
disp(R)
