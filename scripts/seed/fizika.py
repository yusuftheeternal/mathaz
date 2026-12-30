from common import R, add, numq, gen, hand

S = "fizika"
ri = R.randint
M, I, E, O = "Mexanika", "İstilik hadisələri", "Elektrik", "Optika və dalğalar"


def run():
    def f():
        t, v = ri(2, 6), ri(8, 24) * 5
        s = v * t
        return numq(S, M, "asan", f"Avtomobil {t} saata {s} km yol getdi. Onun orta sürəti neçə km/saat olub?", v, [v + 10, v - 10, v + 20],
                    f"Orta sürət yolun vaxta nisbətidir: v = s : t = {s} : {t} = {v} km/saat.", " km/saat")
    gen(12, f)

    def f():
        v, t = ri(3, 25), ri(4, 30)
        return numq(S, M, "asan", f"Cisim {v} m/s sürətlə bərabərsürətli hərəkət edir. O, {t} saniyədə neçə metr yol gedər?", v * t, [v + t, v * t + v, v * t - t],
                    f"s = v · t = {v} · {t} = {v*t} m.", " m")
    gen(10, f)

    def f():
        v, t = ri(4, 20), ri(5, 40)
        s = v * t
        return numq(S, M, "asan", f"Velosipedçi {v} m/s sürətlə {s} m yolu neçə saniyəyə gedər?", t, [t + 5, t * 2, s - v],
                    f"t = s : v = {s} : {v} = {t} s.", " s")
    gen(10, f)

    for k in range(1, 9):
        v = 18 * k
        numq(S, M, "orta", f"{v} km/saat neçə m/s-yə bərabərdir?", 5 * k, [v // 2, 10 * k, v * 10 // 6 if (v * 10 // 6) != 5 * k else v],
             f"1 km/saat = 1000 m : 3600 s. Ona görə km/saat-ı 3,6-ya bölürük: {v} : 3,6 = {5*k} m/s.", " m/s")

    def f():
        v0, a, t = ri(0, 10), ri(1, 5), ri(2, 10)
        v = v0 + a * t
        if v0 == 0:
            txt = f"Sükunətdən hərəkətə başlayan cismin sürəti {t} saniyədə {v} m/s oldu. Onun təcili neçə m/s²-dir?"
        else:
            txt = f"Cismin sürəti {t} saniyə ərzində {v0} m/s-dən {v} m/s-yə qədər bərabər artdı. Onun təcili neçə m/s²-dir?"
        return numq(S, M, "orta", txt, a, [a + 2, v // t + 1 if v // t + 1 != a else a + 4, a * 2 + 1],
                    f"a = (v − v₀) : t = ({v} − {v0}) : {t} = {a} m/s².", " m/s²")
    gen(12, f)

    def f():
        m, a = ri(2, 30), ri(2, 9)
        return numq(S, M, "asan", f"Kütləsi {m} kq olan cismə {a} m/s² təcil vermək üçün ona hansı qüvvə təsir etməlidir?", m * a, [m + a, m * a + m, m * a * 2],
                    f"Nyutonun ikinci qanunu: F = m · a = {m} · {a} = {m*a} N.", " N")
    gen(12, f)

    def f():
        m, a = ri(2, 20), ri(2, 8)
        return numq(S, M, "orta", f"Kütləsi {m} kq olan cismə {m*a} N qüvvə təsir edir. Cismin təcili neçə m/s²-dir?", a, [a + 2, a * 2 + 1, m * a - m],
                    f"a = F : m = {m*a} : {m} = {a} m/s².", " m/s²")
    gen(8, f)

    def f():
        m = ri(2, 95)
        return numq(S, M, "asan", f"Kütləsi {m} kq olan cismin ağırlıq qüvvəsi neçə nyutondur? (g = 10 N/kq)", m * 10, [m, m + 10, m * 100],
                    f"F = m · g = {m} · 10 = {m*10} N.", " N")
    gen(10, f)

    def f():
        rho, v = ri(2, 12), ri(5, 50)
        return numq(S, M, "orta", f"Həcmi {v} sm³ olan cismin kütləsi {rho*v} q-dır. Maddənin sıxlığı neçə q/sm³-dir?", rho, [rho + 2, rho * 2 + 1, rho * v - v],
                    f"ρ = m : V = {rho*v} : {v} = {rho} q/sm³.", " q/sm³")
    gen(10, f)

    def f():
        rho, v = ri(2, 9), ri(10, 60)
        return numq(S, M, "orta", f"Sıxlığı {rho} q/sm³ olan maddədən hazırlanmış, həcmi {v} sm³ olan cismin kütləsi neçə qramdır?", rho * v, [rho + v, rho * v + v, v * 10],
                    f"m = ρ · V = {rho} · {v} = {rho*v} q.", " q")
    gen(8, f)

    def f():
        p, s = ri(2, 40) * 50, ri(2, 8)
        return numq(S, M, "orta", f"{p*s} N qüvvə {s} m² sahəyə perpendikulyar təsir edir. Təzyiq neçə paskaldır?", p, [p * s, p + 100, p * 2],
                    f"p = F : S = {p*s} : {s} = {p} Pa.", " Pa")
    gen(10, f)

    for h in [2, 3, 4, 5, 6, 8, 12, 15, 20, 25]:
        numq(S, M, "orta", f"Suyun {h} m dərinliyində mayenin yaratdığı təzyiq neçə kPa-dır? (ρ = 1000 kq/m³, g = 10 N/kq)", 10 * h, [h, 100 * h, 5 * h],
             f"p = ρ · g · h = 1000 · 10 · {h} = {10000*h} Pa = {10*h} kPa.", " kPa")

    def f():
        F, s = ri(5, 60), ri(2, 25)
        return numq(S, M, "asan", f"{F} N qüvvənin təsiri ilə cisim qüvvə istiqamətində {s} m yerini dəyişdi. Görülən iş neçə couldur?", F * s, [F + s, F * s * 2, F * s + F],
                    f"A = F · s = {F} · {s} = {F*s} C.", " C")
    gen(10, f)

    def f():
        N, t = ri(2, 50) * 10, ri(2, 30)
        return numq(S, M, "orta", f"Mühərrik {t} saniyədə {N*t} C iş görür. Onun gücü neçə vattdır?", N, [N * t, N + t, N * 2],
                    f"N = A : t = {N*t} : {t} = {N} Vt.", " Vt")
    gen(10, f)

    def f():
        m, v = ri(1, 10) * 2, ri(2, 12)
        e = m * v * v // 2
        return numq(S, M, "cetin", f"Kütləsi {m} kq olan cisim {v} m/s sürətlə hərəkət edir. Onun kinetik enerjisi neçə couldur?", e, [m * v, m * v * v, m * v // 2 if m * v // 2 != e else e + m],
                    f"Eₖ = m · v² : 2 = {m} · {v*v} : 2 = {e} C.", " C")
    gen(14, f)

    def f():
        m, h = ri(2, 20), ri(2, 30)
        return numq(S, M, "orta", f"Kütləsi {m} kq olan cisim Yer səthindən {h} m hündürlükdədir. Onun potensial enerjisi neçə couldur? (g = 10 N/kq)", m * 10 * h, [m * h, m * 10 + h, m * h * 5],
                    f"Eₚ = m · g · h = {m} · 10 · {h} = {m*10*h} C.", " C")
    gen(10, f)

    def f():
        m, v = ri(2, 40), ri(2, 15)
        return numq(S, M, "asan", f"Kütləsi {m} kq, sürəti {v} m/s olan cismin impulsu neçə kq·m/s-dir?", m * v, [m + v, m * v * v, m * v // 2 if m * v // 2 != m * v else 1],
                    f"p = m · v = {m} · {v} = {m*v} kq·m/s.", " kq·m/s")
    gen(8, f)

    for t in range(2, 9):
        numq(S, M, "orta", f"Sərbəst düşən cismin {t} saniyədən sonrakı sürəti neçə m/s olar? (başlanğıc sürət sıfırdır, g = 10 m/s²)", 10 * t, [5 * t * t if 5 * t * t != 10 * t else 15, 5 * t, 10 + t],
             f"v = g · t = 10 · {t} = {10*t} m/s.", " m/s")
        numq(S, M, "cetin", f"Cisim başlanğıc sürətsiz sərbəst düşür. O, {t} saniyədə neçə metr yol gedər? (g = 10 m/s²)", 5 * t * t, [10 * t if 10 * t != 5 * t * t else 25, 10 * t * t, 5 * t],
             f"h = g · t² : 2 = 10 · {t*t} : 2 = {5*t*t} m.", " m")

    def f():
        k, x = ri(1, 9) * 100, ri(2, 9)
        return numq(S, M, "cetin", f"Sərtliyi {k} N/m olan yay {x} sm uzadılıb. Yayda yaranan elastiklik qüvvəsi neçə nyutondur?", k * x // 100, [k * x, k * x // 10, k // x if k // x != k * x // 100 else k],
                    f"Əvvəlcə uzanmanı metrlə ifadə edək: {x} sm = 0,0{x} m. F = k · x = {k} · 0,0{x} = {k*x//100} N.", " N")
    gen(10, f)

    def f():
        f1, l1, l2 = ri(2, 12) * 5, ri(2, 8), ri(2, 8)
        if l1 == l2 or (f1 * l1) % l2:
            return False
        f2 = f1 * l1 // l2
        return numq(S, M, "cetin", f"Ling tarazlıqdadır. Çiyni {l1} dm olan tərəfə {f1} N qüvvə təsir edir. Çiyni {l2} dm olan digər tərəfə hansı qüvvə təsir edir?", f2, [f1, f1 * l2 // l1 if (f1 * l2) % l1 == 0 and f1 * l2 // l1 != f2 else f2 + 5, f1 * l1],
                    f"Lingin tarazlıq şərti: F₁ · l₁ = F₂ · l₂. F₂ = {f1} · {l1} : {l2} = {f2} N.", " N")
    gen(10, f)

    # --- İstilik ---
    def f():
        m, dt = ri(1, 6), ri(1, 8) * 10
        q = 4.2 * m * dt
        return numq(S, I, "orta", f"Kütləsi {m} kq olan suyu {dt} °C qızdırmaq üçün nə qədər istilik miqdarı lazımdır? (c = 4200 C/(kq·°C))", q, [4.2 * m, 42 * dt, q / 10],
                    f"Q = c · m · Δt = 4200 · {m} · {dt} = {4200*m*dt} C = {str(round(q, 1)).rstrip('0').rstrip('.').replace('.', ',')} kC.", " kC")
    gen(12, f)

    subs = [("dəmir", 460), ("alüminium", 920), ("mis", 400), ("qurğuşun", 140), ("kərpic", 880)]

    def f():
        name, c = subs[ri(0, 4)]
        m, dt = ri(2, 10), ri(1, 10) * 10
        q = c * m * dt // 1000 if (c * m * dt) % 1000 == 0 else c * m * dt / 1000
        return numq(S, I, "orta", f"Kütləsi {m} kq olan {name} parçasını {dt} °C qızdırmaq üçün nə qədər istilik lazımdır? ({name} üçün c = {c} C/(kq·°C))", q, [c * m / 1000, c * dt / 1000, q * 10],
                    f"Q = c · m · Δt = {c} · {m} · {dt} = {c*m*dt} C, yəni {str(q).replace('.', ',')} kC.", " kC")
    gen(14, f)

    fuels = [("quru odun", 10), ("daş kömür", 30), ("benzin", 46), ("təbii qaz", 44), ("spirt", 27)]

    def f():
        name, q = fuels[ri(0, 4)]
        m = ri(2, 12)
        return numq(S, I, "orta", f"{m} kq {name} tam yandıqda nə qədər istilik ayrılır? (xüsusi yanma istiliyi q = {q} MC/kq)", q * m, [q + m, q * m * 10, q],
                    f"Q = q · m = {q} · {m} = {q*m} MC.", " MC")
    gen(10, f)

    for m in [2, 3, 4, 5, 6, 8, 10, 20]:
        numq(S, I, "orta", f"Ərimə temperaturunda olan {m} kq buzu tam əritmək üçün nə qədər istilik lazımdır? (λ = 330 kC/kq)", 330 * m, [330, 33 * m, 330 + m],
             f"Q = λ · m = 330 · {m} = {330*m} kC.", " kC")
    for m in [2, 3, 4, 5, 6, 10]:
        numq(S, I, "cetin", f"Qaynama temperaturunda olan {m} kq suyu tam buxara çevirmək üçün nə qədər istilik lazımdır? (L = 2300 kC/kq)", 2300 * m, [2300, 230 * m, 2300 + m],
             f"Q = L · m = 2300 · {m} = {2300*m} kC.", " kC")

    def f():
        t = ri(-40, 120)
        return numq(S, I, "asan", f"{str(t).replace('-', '−')} °C temperatur Kelvin şkalası ilə neçə kelvindir?", t + 273, [273 - t if 273 - t != t + 273 else 300, t + 100, t + 373],
                    f"T = t + 273 = {t + 273} K.", " K")
    gen(10, f)

    def f():
        eta, q = ri(2, 9) * 5, ri(2, 20) * 100
        a = q * eta // 100
        return numq(S, I, "cetin", f"İstilik mühərriki qızdırıcıdan {q} C istilik alıb {a} C faydalı iş görür. Mühərrikin FİƏ-si neçə faizdir?", eta, [100 - eta, eta + 10, eta + 5],
                    f"FİƏ = A : Q · 100% = {a} : {q} · 100% = {eta}%.", "%")
    gen(10, f)

    # --- Elektrik ---
    def f():
        i, r = ri(1, 9), ri(2, 40)
        return numq(S, E, "asan", f"Müqaviməti {r} Om olan naqilin uclarındakı gərginlik {i*r} V-dur. Naqildəki cərəyan şiddəti neçə amperdir?", i, [i + 2, i * r, i * 2 + 1],
                    f"Om qanunu: I = U : R = {i*r} : {r} = {i} A.", " A")
    gen(12, f)

    def f():
        i, r = ri(1, 9), ri(2, 50)
        return numq(S, E, "asan", f"Müqaviməti {r} Om olan naqildən {i} A cərəyan keçir. Naqilin uclarındakı gərginlik neçə voltdur?", i * r, [i + r, i * r + r, r * 10 if r * 10 != i * r else r],
                    f"U = I · R = {i} · {r} = {i*r} V.", " V")
    gen(10, f)

    def f():
        i, r = ri(2, 8), ri(3, 60)
        return numq(S, E, "asan", f"Naqilin uclarındakı gərginlik {i*r} V, cərəyan şiddəti {i} A-dır. Naqilin müqaviməti neçə omdur?", r, [i * r, r + i, i * r * i],
                    f"R = U : I = {i*r} : {i} = {r} Om.", " Om")
    gen(10, f)

    def f():
        a, b = ri(2, 40), ri(2, 40)
        return numq(S, E, "asan", f"Müqavimətləri {a} Om və {b} Om olan iki rezistor ardıcıl birləşdirilib. Ümumi müqavimət neçə omdur?", a + b, [abs(a - b) if a != b else a, a * b, max(a, b)],
                    f"Ardıcıl birləşmədə müqavimətlər toplanır: R = {a} + {b} = {a+b} Om.", " Om")
    gen(10, f)

    for a, b in [(6, 3), (12, 6), (4, 4), (10, 10), (12, 4), (20, 5), (30, 6), (6, 6), (8, 8), (15, 10), (20, 30), (12, 24), (18, 9), (40, 10), (60, 30), (60, 20)]:
        r = a * b // (a + b)
        numq(S, E, "cetin", f"Müqavimətləri {a} Om və {b} Om olan iki rezistor paralel birləşdirilib. Ümumi müqavimət neçə omdur?", r, [a + b, abs(a - b) if a != b and abs(a - b) != r else a * b, max(a, b)],
             f"Paralel birləşmədə R = R₁ · R₂ : (R₁ + R₂) = {a} · {b} : {a+b} = {r} Om.", " Om")

    def f():
        u, i = [12, 24, 36, 110, 220][ri(0, 4)], ri(1, 10)
        return numq(S, E, "orta", f"Gərginliyi {u} V olan dövrədə cihazdan {i} A cərəyan keçir. Cihazın gücü neçə vattdır?", u * i, [u + i, u // i if u // i != u * i else u, u * i * 2],
                    f"P = U · I = {u} · {i} = {u*i} Vt.", " Vt")
    gen(10, f)

    def f():
        i, r = ri(2, 6), ri(2, 30)
        return numq(S, E, "cetin", f"Müqaviməti {r} Om olan rezistordan {i} A cərəyan keçir. Rezistorda ayrılan güc neçə vattdır?", i * i * r, [i * r, i * r * r if i * r * r != i * i * r else 7, 2 * i * r if 2 * i * r != i * i * r else i * r + 1],
                    f"P = I² · R = {i*i} · {r} = {i*i*r} Vt.", " Vt")
    gen(8, f)

    def f():
        p, t = ri(2, 20) * 10, ri(2, 12) * 10
        return numq(S, E, "orta", f"Gücü {p} Vt olan lampa {t} saniyə ərzində nə qədər elektrik enerjisi sərf edir?", p * t, [p + t, p * t // 10, p * t * 6],
                    f"A = P · t = {p} · {t} = {p*t} C.", " C")
    gen(8, f)

    def f():
        p, t = ri(1, 5), ri(2, 12)
        return numq(S, E, "orta", f"Gücü {p} kVt olan qızdırıcı {t} saat işlədi. Sərf olunan enerji neçə kVt·saat-dır?", p * t, [p + t, p * t * 60, p * t * 10],
                    f"A = P · t = {p} · {t} = {p*t} kVt·saat.", " kVt·saat")
    gen(8, f)

    def f():
        i, t = ri(1, 9), ri(2, 60)
        return numq(S, E, "orta", f"Naqildən {i} A cərəyan keçir. {t} saniyə ərzində naqilin en kəsiyindən neçə kulon yük keçər?", i * t, [i + t, i * t * 60, i * t + i],
                    f"q = I · t = {i} · {t} = {i*t} Kl.", " Kl")
    gen(10, f)

    def f():
        i, r, t = ri(2, 5), ri(2, 20), ri(1, 6) * 10
        q = i * i * r * t
        return numq(S, E, "cetin", f"Müqaviməti {r} Om olan naqildən {t} saniyə ərzində {i} A cərəyan keçir. Naqildə ayrılan istilik miqdarı neçə couldur?", q, [i * r * t, i * i * r, q * 2],
                    f"Coul–Lens qanunu: Q = I² · R · t = {i*i} · {r} · {t} = {q} C.", " C")
    gen(8, f)

    # --- Optika və dalğalar ---
    for nu, T in [(2, "0,5"), (4, "0,25"), (5, "0,2"), (10, "0,1"), (20, "0,05"), (25, "0,04"), (50, "0,02")]:
        add(S, O, "orta", f"Rəqslərin tezliyi {nu} Hs-dir. Rəqslərin periodu neçə saniyədir?", f"{T} s", [f"{nu} s", f"{nu*2} s", f"{str(1/nu*2).replace('.', ',')} s", "1 s"],
            f"Period tezliyin tərsidir: T = 1 : ν = 1 : {nu} = {T} s.")

    def f():
        lam, nu = ri(2, 20), ri(2, 60)
        return numq(S, O, "orta", f"Dalğanın uzunluğu {lam} m, tezliyi {nu} Hs-dir. Dalğanın yayılma sürəti neçə m/s-dir?", lam * nu, [lam + nu, lam * nu * 2, lam * nu + lam],
                    f"v = λ · ν = {lam} · {nu} = {lam*nu} m/s.", " m/s")
    gen(12, f)

    def f():
        lam, nu = ri(2, 12), ri(5, 50)
        return numq(S, O, "orta", f"Sürəti {lam*nu} m/s olan dalğanın tezliyi {nu} Hs-dir. Dalğa uzunluğu neçə metrdir?", lam, [lam * nu, lam + 2, lam * 2 + 1],
                    f"λ = v : ν = {lam*nu} : {nu} = {lam} m.", " m")
    gen(8, f)

    for a in [15, 20, 25, 30, 35, 40, 50, 60]:
        numq(S, O, "asan", f"İşıq şüası müstəvi güzgüyə {a}° bucaq altında düşür (bucaq perpendikulyardan ölçülür). Qayıtma bucağı neçə dərəcədir?", a, [90 - a if 90 - a != a else 10, 2 * a, 180 - a],
             f"İşığın qayıtma qanununa görə qayıtma bucağı düşmə bucağına bərabərdir: {a}°.", "°")
        numq(S, O, "orta", f"Müstəvi güzgüyə düşən şüanın düşmə bucağı {a}°-dir. Düşən və qayıdan şüalar arasındakı bucaq neçə dərəcədir?", 2 * a, [a, 90 - a if 90 - a != 2 * a else 5, 180 - 2 * a if 180 - 2 * a != 2 * a else 100],
             f"Qayıtma bucağı da {a}°-dir, şüalar arasındakı bucaq isə onların cəmidir: {a}° + {a}° = {2*a}°.", "°")

    for F, D in [("0,1", 10), ("0,2", 5), ("0,25", 4), ("0,5", 2), ("1", 1), ("0,05", 20), ("0,04", 25), ("0,125", 8)]:
        numq(S, O, "cetin", f"Fokus məsafəsi {F} m olan toplayıcı linzanın optik qüvvəsi neçə dioptriyadır?", D, [D * 10, D + 2, D * 2 + 1],
             f"D = 1 : F = 1 : {F} = {D} dptr.", " dptr")

    for t in [1, 2, 3, 4, 5, 6, 8, 10]:
        numq(S, O, "cetin", f"Dağ qarşısında qışqıran adam əks-sədanı {t} saniyədən sonra eşitdi. Dağa qədər məsafə neçə metrdir? (səsin sürəti 340 m/s)", 170 * t, [340 * t, 340, 85 * t],
             f"Səs dağa gedib qayıdır, yəni yol iki dəfə keçilir: s = v · t : 2 = 340 · {t} : 2 = {170*t} m.", " m")

    for n, v in [("1,5", 200000), ("2", 150000), ("1,25", 240000), ("1,2", 250000)]:
        numq(S, O, "cetin", f"Sındırma əmsalı {n} olan şəffaf mühitdə işığın sürəti neçə km/s-dir? (vakuumda c = 300 000 km/s)", v, [300000, v + 100000, v // 2],
             f"v = c : n = 300 000 : {n} = {v} km/s.", " km/s")

    hand(S, [
        (M, "asan", "Beynəlxalq vahidlər sistemində (BS) qüvvənin vahidi hansıdır?", "Nyuton", ["Coul", "Vatt", "Paskal"], "Qüvvə nyutonla (N) ölçülür. Coul işin, vatt gücün, paskal təzyiqin vahididir."),
        (M, "asan", "BS-də mexaniki işin vahidi hansıdır?", "Coul", ["Nyuton", "Vatt", "Amper"], "İş coulla (C) ölçülür: 1 C = 1 N · 1 m."),
        (M, "asan", "BS-də gücün vahidi hansıdır?", "Vatt", ["Coul", "Nyuton", "Volt"], "Güc vattla (Vt) ölçülür: 1 Vt = 1 C : 1 s."),
        (M, "asan", "BS-də təzyiqin vahidi hansıdır?", "Paskal", ["Nyuton", "Coul", "Kiloqram"], "Təzyiq paskalla (Pa) ölçülür: 1 Pa = 1 N : 1 m²."),
        (M, "asan", "BS-də kütlənin əsas vahidi hansıdır?", "Kiloqram", ["Qram", "Ton", "Nyuton"], "BS-də kütlənin əsas vahidi kiloqramdır (kq)."),
        (M, "orta", "Cismin ətalətliliyinin ölçüsü olan fiziki kəmiyyət hansıdır?", "Kütlə", ["Sürət", "Qüvvə", "Həcm"], "Kütlə nə qədər böyükdürsə, cismin sürətini dəyişmək bir o qədər çətindir."),
        (M, "asan", "Sürətin qiyməti və istiqaməti dəyişməyən hərəkət necə adlanır?", "Bərabərsürətli düzxətli hərəkət", ["Bərabəryeyinləşən hərəkət", "Sərbəst düşmə", "Rəqsi hərəkət"], "Bərabərsürətli düzxətli hərəkətdə cisim bərabər zaman fasilələrində bərabər yollar gedir."),
        (M, "orta", "Nyutonun üçüncü qanununa görə iki cismin bir-birinə təsir qüvvələri necədir?", "Modulca bərabər, istiqamətcə əks", ["Modulca bərabər, eyni istiqamətli", "Modulca fərqli, istiqamətcə əks", "Həmişə sıfıra bərabər"], "Təsir və əks-təsir qüvvələri modulca bərabər, istiqamətcə əksdir və müxtəlif cisimlərə tətbiq olunur."),
        (M, "orta", "Cismə təsir edən qüvvələrin əvəzləyicisi sıfıra bərabərdirsə, cisim necə hərəkət edir?", "Sükunətdə qalır və ya bərabərsürətli düzxətli hərəkət edir", ["Mütləq dayanır", "Təcillə hərəkət edir", "Çevrə üzrə hərəkət edir"], "Nyutonun birinci qanununa görə əvəzləyici qüvvə sıfırdırsa, cismin sürəti dəyişmir."),
        (M, "asan", "Sürüşmə sürtünmə qüvvəsi cismin hərəkət istiqamətinə nəzərən necə yönəlir?", "Hərəkətin əksinə", ["Hərəkət istiqamətində", "Şaquli yuxarı", "Şaquli aşağı"], "Sürtünmə qüvvəsi hərəkətə mane olur, ona görə hərəkətin əksinə yönəlir."),
        (M, "orta", "Maye və ya qaza batırılmış cismə təsir edən itələyici qüvvə necə adlanır?", "Arximed qüvvəsi", ["Ağırlıq qüvvəsi", "Sürtünmə qüvvəsi", "Elastiklik qüvvəsi"], "Arximed qüvvəsi cismin sıxışdırıb çıxardığı mayenin çəkisinə bərabərdir."),
        (M, "asan", "Atmosfer təzyiqini ölçən cihaz hansıdır?", "Barometr", ["Termometr", "Dinamometr", "Ampermetr"], "Barometr atmosfer təzyiqini, termometr temperaturu, dinamometr qüvvəni ölçür."),
        (M, "asan", "Qüvvəni ölçən cihaz hansıdır?", "Dinamometr", ["Barometr", "Spidometr", "Voltmetr"], "Dinamometr yayın uzanmasına görə qüvvəni ölçür."),
        (M, "orta", "Normal atmosfer təzyiqi təxminən neçə mm civə sütununa bərabərdir?", "760", ["100", "1000", "273"], "Normal atmosfer təzyiqi 760 mm civə sütununa, yəni təxminən 101 300 Pa-ya bərabərdir."),
        (M, "orta", "Kinetik enerji hansı kəmiyyətlərdən asılıdır?", "Cismin kütləsindən və sürətindən", ["Yalnız cismin hündürlüyündən", "Cismin həcmindən və temperaturundan", "Yalnız cismin formasından"], "Eₖ = m · v² : 2 düsturuna görə kinetik enerji kütlə və sürətdən asılıdır."),
        (M, "orta", "Cisim hündürlükdən sərbəst düşərkən enerjisi necə dəyişir? (havanın müqaviməti nəzərə alınmır)", "Potensial enerji azalır, kinetik enerji artır", ["Hər iki enerji artır", "Hər iki enerji azalır", "Potensial enerji artır, kinetik enerji azalır"], "Düşdükcə hündürlük azalır, sürət artır; tam mexaniki enerji isə saxlanılır."),
        (M, "orta", "Sıxlığı suyun sıxlığından kiçik olan bütöv cisim suya salındıqda nə baş verir?", "Suyun səthində üzür", ["Dibə batır", "Suyun ortasında asılı qalır", "Suda həll olur"], "Cismin sıxlığı mayenin sıxlığından kiçikdirsə, Arximed qüvvəsi onu səthə qaldırır."),
        (M, "cetin", "Cismə təsir edən qüvvə 2 dəfə artırılsa və kütlə dəyişməsə, təcil necə dəyişər?", "2 dəfə artar", ["2 dəfə azalar", "4 dəfə artar", "Dəyişməz"], "a = F : m. Kütlə sabitdirsə, təcil qüvvə ilə düz mütənasibdir."),
        (M, "cetin", "Cismin sürəti 2 dəfə artarsa, kinetik enerjisi necə dəyişər?", "4 dəfə artar", ["2 dəfə artar", "8 dəfə artar", "Dəyişməz"], "Kinetik enerji sürətin kvadratı ilə mütənasibdir: 2² = 4."),
        (I, "asan", "Temperaturu ölçən cihaz hansıdır?", "Termometr", ["Barometr", "Manometr", "Dinamometr"], "Temperatur termometrlə ölçülür."),
        (I, "asan", "Normal atmosfer təzyiqində su neçə dərəcə Selsidə qaynayır?", "100 °C", ["0 °C", "50 °C", "273 °C"], "Normal atmosfer təzyiqində suyun qaynama temperaturu 100 °C-dir."),
        (I, "asan", "Normal atmosfer təzyiqində buz neçə dərəcə Selsidə əriyir?", "0 °C", ["100 °C", "−10 °C", "32 °C"], "Buzun ərimə temperaturu 0 °C-dir."),
        (I, "asan", "Mayenin qaz halına keçməsi necə adlanır?", "Buxarlanma", ["Kondensasiya", "Ərimə", "Bərkimə"], "Buxarlanma mayenin qaz halına keçməsidir; əks proses kondensasiyadır."),
        (I, "asan", "Buxarın mayeyə çevrilməsi necə adlanır?", "Kondensasiya", ["Buxarlanma", "Ərimə", "Sublimasiya"], "Kondensasiya zamanı buxar soyuyaraq mayeyə çevrilir."),
        (I, "asan", "Bərk maddənin maye halına keçməsi necə adlanır?", "Ərimə", ["Bərkimə", "Qaynama", "Kondensasiya"], "Ərimə bərk halın maye halına keçməsidir."),
        (I, "orta", "İstilikvermənin hansı növü vakuumda da baş verə bilir?", "Şüalanma", ["İstilikkeçirmə", "Konveksiya", "Heç biri"], "İstilikkeçirmə və konveksiya üçün maddə lazımdır, şüalanma isə vakuumda da yayılır. Günəşin istiliyi Yerə belə çatır."),
        (I, "orta", "Maye və qazlarda istiliyin maddə axınları ilə daşınması necə adlanır?", "Konveksiya", ["İstilikkeçirmə", "Şüalanma", "Diffuziya"], "Konveksiyada isinmiş maye və ya qaz yuxarı qalxır, soyuq hissə isə aşağı enir."),
        (I, "orta", "Mütləq sıfır temperatur Selsi şkalası ilə təxminən neçə dərəcədir?", "−273 °C", ["0 °C", "−100 °C", "273 °C"], "0 K təxminən −273 °C-yə uyğundur."),
        (I, "orta", "Maddənin 1 kq-nın temperaturunu 1 °C dəyişmək üçün lazım olan istilik miqdarını göstərən kəmiyyət hansıdır?", "Xüsusi istilik tutumu", ["Xüsusi ərimə istiliyi", "Xüsusi yanma istiliyi", "Sıxlıq"], "Xüsusi istilik tutumu c hərfi ilə işarə olunur və C/(kq·°C) ilə ölçülür."),
        (I, "orta", "Kristal maddə əriyərkən onun temperaturu necə dəyişir?", "Dəyişmir", ["Bərabər artır", "Bərabər azalır", "Əvvəl artır, sonra azalır"], "Ərimə zamanı verilən istilik kristal qəfəsin dağılmasına sərf olunur, temperatur sabit qalır."),
        (I, "orta", "Diffuziya hadisəsi temperatur artdıqda necə gedir?", "Sürətlənir", ["Yavaşıyır", "Dayanır", "Dəyişmir"], "Temperatur artdıqca molekulların hərəkət sürəti artır, ona görə diffuziya da sürətlənir."),
        (I, "asan", "Maddənin hansı halında molekullar arasındakı məsafə ən böyükdür?", "Qaz halında", ["Bərk halda", "Maye halında", "Hər üç halda eynidir"], "Qazlarda molekullar bir-birindən çox uzaqdır, ona görə qazlar asan sıxılır."),
        (E, "asan", "Cərəyan şiddətinin vahidi hansıdır?", "Amper", ["Volt", "Om", "Vatt"], "Cərəyan şiddəti amperlə (A) ölçülür."),
        (E, "asan", "Elektrik gərginliyinin vahidi hansıdır?", "Volt", ["Amper", "Om", "Kulon"], "Gərginlik voltla (V) ölçülür."),
        (E, "asan", "Elektrik müqavimətinin vahidi hansıdır?", "Om", ["Volt", "Amper", "Coul"], "Müqavimət omla (Om) ölçülür."),
        (E, "asan", "Elektrik yükünün vahidi hansıdır?", "Kulon", ["Amper", "Volt", "Vatt"], "Elektrik yükü kulonla (Kl) ölçülür."),
        (E, "orta", "Ampermetr dövrəyə necə qoşulur?", "Ardıcıl", ["Paralel", "İstənilən qaydada", "Yalnız mənbəyə paralel"], "Ampermetr cərəyanını ölçdüyü dövrə hissəsinə ardıcıl qoşulur."),
        (E, "orta", "Voltmetr gərginliyini ölçdüyü dövrə hissəsinə necə qoşulur?", "Paralel", ["Ardıcıl", "İstənilən qaydada", "Qoşulmur"], "Voltmetr dövrə hissəsinin uclarına paralel qoşulur."),
        (E, "asan", "Eyniadlı elektrik yükləri bir-birinə necə təsir edir?", "Bir-birini itələyir", ["Bir-birini cəzb edir", "Təsir etmir", "Əvvəl cəzb edir, sonra itələyir"], "Eyniadlı yüklər itələyir, müxtəlifadlı yüklər cəzb edir."),
        (E, "asan", "Elektronun elektrik yükü necədir?", "Mənfi", ["Müsbət", "Neytral", "Dəyişkən"], "Elektron mənfi, proton müsbət yüklüdür."),
        (E, "orta", "Metallarda elektrik cərəyanı hansı zərrəciklərin nizamlı hərəkətidir?", "Sərbəst elektronların", ["Protonların", "Neytronların", "Müsbət ionların"], "Metallarda yükdaşıyıcılar sərbəst elektronlardır."),
        (E, "orta", "Ardıcıl birləşdirilmiş naqillərdə hansı kəmiyyət eynidir?", "Cərəyan şiddəti", ["Gərginlik", "Müqavimət", "Güc"], "Ardıcıl birləşmədə bütün naqillərdən eyni cərəyan keçir."),
        (E, "orta", "Paralel birləşdirilmiş naqillərdə hansı kəmiyyət eynidir?", "Gərginlik", ["Cərəyan şiddəti", "Müqavimət", "Yük"], "Paralel birləşmədə naqillərin uclarındakı gərginlik eynidir."),
        (E, "orta", "Naqilin uzunluğu artırıldıqda (qalan şərtlər dəyişmədikdə) onun müqaviməti necə dəyişir?", "Artır", ["Azalır", "Dəyişmir", "Sıfıra bərabər olur"], "R = ρ · l : S. Müqavimət naqilin uzunluğu ilə düz mütənasibdir."),
        (E, "orta", "Naqilin en kəsiyinin sahəsi artırıldıqda (qalan şərtlər dəyişmədikdə) onun müqaviməti necə dəyişir?", "Azalır", ["Artır", "Dəyişmir", "İki dəfə artır"], "R = ρ · l : S. Müqavimət en kəsiyinin sahəsi ilə tərs mütənasibdir."),
        (E, "cetin", "Naqilin uclarındakı gərginlik 2 dəfə artırılsa, müqaviməti sabit olan naqildə cərəyan şiddəti necə dəyişər?", "2 dəfə artar", ["2 dəfə azalar", "4 dəfə artar", "Dəyişməz"], "Om qanununa görə I = U : R. Müqavimət sabitdirsə, cərəyan gərginliklə düz mütənasibdir."),
        (O, "asan", "İşığın vakuumda yayılma sürəti təxminən nə qədərdir?", "300 000 km/s", ["340 m/s", "3000 km/s", "150 000 km/s"], "İşığın vakuumda sürəti təxminən 300 000 km/s-dir."),
        (O, "asan", "Səsin havada yayılma sürəti təxminən nə qədərdir?", "340 m/s", ["34 m/s", "3400 m/s", "300 000 km/s"], "Səs havada təxminən 340 m/s sürətlə yayılır."),
        (O, "orta", "Müstəvi güzgüdə alınan xəyal necədir?", "Mövhumi və cismin ölçüsündə", ["Həqiqi və böyüdülmüş", "Həqiqi və kiçildilmiş", "Mövhumi və böyüdülmüş"], "Müstəvi güzgüdə xəyal mövhumidir, cismin ölçüsündədir və güzgüdən cismin olduğu qədər məsafədə yerləşir."),
        (O, "orta", "İşığın bir şəffaf mühitdən digərinə keçərkən yayılma istiqamətini dəyişməsi necə adlanır?", "İşığın sınması", ["İşığın qayıtması", "İşığın udulması", "İşığın səpilməsi"], "Mühitlərin sərhədində işığın istiqamətini dəyişməsi sınma adlanır."),
        (O, "orta", "Ağ işığın prizmadan keçərkən rənglərə ayrılması necə adlanır?", "Dispersiya", ["Difraksiya", "İnterferensiya", "Qayıtma"], "Dispersiya nəticəsində ağ işıq spektrin rənglərinə ayrılır."),
        (O, "cetin", "Yaxındangörmə hansı linzalı eynəklə düzəldilir?", "Səpici linza ilə", ["Toplayıcı linza ilə", "Müstəvi şüşə ilə", "Güzgü ilə"], "Yaxındangörmədə xəyal tor qişanın önündə alınır; səpici linza onu tor qişanın üzərinə keçirir."),
        (O, "cetin", "Uzaqdangörmə hansı linzalı eynəklə düzəldilir?", "Toplayıcı linza ilə", ["Səpici linza ilə", "Müstəvi şüşə ilə", "Rəngli şüşə ilə"], "Uzaqdangörmədə xəyal tor qişanın arxasında alınır; toplayıcı linza onu önə çəkir."),
        (O, "orta", "Səs vakuumda yayılırmı?", "Yox, səsin yayılması üçün mühit lazımdır", ["Bəli, havadakından sürətli yayılır", "Bəli, eyni sürətlə yayılır", "Yalnız yüksək tezlikli səslər yayılır"], "Səs mexaniki dalğadır və yalnız maddi mühitdə yayılır."),
        (O, "asan", "Tezliyin BS-də vahidi hansıdır?", "Hers", ["Saniyə", "Metr", "Dioptriya"], "Tezlik herslə (Hs) ölçülür: 1 Hs saniyədə 1 rəqs deməkdir."),
        (O, "orta", "Linzanın optik qüvvəsinin vahidi hansıdır?", "Dioptriya", ["Metr", "Hers", "Vatt"], "Optik qüvvə dioptriya (dptr) ilə ölçülür: 1 dptr = 1 : 1 m."),
        (O, "orta", "Göy qurşağının yaranmasına səbəb olan əsas hadisə hansıdır?", "İşığın yağış damcılarında sınması və rənglərə ayrılması", ["İşığın güzgüdən qayıtması", "Səsin əks olunması", "İşığın udulması"], "Günəş işığı yağış damcılarında sınaraq spektrin rənglərinə ayrılır."),
        (O, "cetin", "Dalğanın tezliyi 2 dəfə artırılsa və yayılma sürəti dəyişməsə, dalğa uzunluğu necə dəyişər?", "2 dəfə azalar", ["2 dəfə artar", "4 dəfə azalar", "Dəyişməz"], "λ = v : ν. Sürət sabitdirsə, dalğa uzunluğu tezliklə tərs mütənasibdir."),
    ])
