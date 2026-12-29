import json, math, os
from fractions import Fraction as F
from common import R, add, numq, gen, fmt

S = "riyaziyyat"
SUP = str.maketrans("0123456789", "⁰¹²³⁴⁵⁶⁷⁸⁹")
ri = R.randint


def sup(n):
    return str(n).translate(SUP)


def base():
    here = os.path.dirname(__file__)
    for q in json.load(open(os.path.join(here, "riyaziyyat_base.json"))):
        k = int(q["id"][5:])
        diff = "asan" if k <= 4 else "orta" if k <= 8 else "cetin"
        c = q["options"][q["correct"]]
        add(S, q["topic"], diff, q["text"], c, [o for o in q["options"] if o != c], q["explanation"])


def run():
    base()
    H, K, P, C, T, G = "Hesab", "Kəsrlər", "Faizlər", "Cəbr", "Tənliklər", "Həndəsə"

    def f():
        a, b, c = ri(12, 49), ri(3, 9), ri(11, 60)
        return numq(S, H, "asan", f"{a} · {b} + {c} ifadəsinin qiyməti neçədir?", a * b + c,
                    [a * (b + c), a * b - c, a + b + c],
                    f"Əvvəlcə vurma yerinə yetirilir: {a} · {b} = {a*b}. Sonra toplanır: {a*b} + {c} = {a*b+c}.")
    gen(10, f)

    def f():
        a, b, c, d = ri(20, 60), ri(3, 9), ri(4, 9), ri(5, 19)
        r = a + b * c - d
        return numq(S, H, "orta", f"{a} + {b} · {c} − {d} ifadəsinin qiyməti neçədir?", r,
                    [(a + b) * c - d, a + b * (c - d), a + b + c - d],
                    f"Əvvəlcə vurma: {b} · {c} = {b*c}. Sonra soldan sağa: {a} + {b*c} − {d} = {r}.")
    gen(10, f)

    def f():
        b, k, c, d = ri(3, 9), ri(4, 12), ri(3, 8), ri(3, 9)
        a = b * k
        r = k + c * d
        return numq(S, H, "orta", f"{a} : {b} + {c} · {d} ifadəsinin qiyməti neçədir?", r,
                    [(k + c) * d, k + c + d, k * c + d],
                    f"Bölmə və vurma toplamadan əvvəl yerinə yetirilir: {a} : {b} = {k}, {c} · {d} = {c*d}. Cəm: {k} + {c*d} = {r}.")
    gen(10, f)

    def f():
        g, m, n = ri(2, 12), ri(2, 7), ri(3, 9)
        if m >= n or math.gcd(m, n) != 1:
            return False
        x, y = g * m, g * n
        return numq(S, H, "orta", f"{x} və {y} ədədlərinin ən böyük ortaq böləni (ƏBOB) neçədir?", g,
                    [g * 2, x, 1 if g > 1 else 3, g * m * n],
                    f"{x} = {g} · {m}, {y} = {g} · {n}; {m} və {n} ədədlərinin 1-dən başqa ortaq böləni yoxdur. Deməli, ƏBOB = {g}.")
    gen(10, f)

    def f():
        g, m, n = ri(2, 8), ri(2, 5), ri(3, 7)
        if m >= n or math.gcd(m, n) != 1:
            return False
        x, y = g * m, g * n
        l = g * m * n
        return numq(S, H, "cetin", f"{x} və {y} ədədlərinin ən kiçik ortaq bölünəni (ƏKOB) neçədir?", l,
                    [x * y, g, l * 2, y],
                    f"ƏBOB({x}, {y}) = {g}. ƏKOB = ({x} · {y}) : {g} = {x*y} : {g} = {l}.")
    gen(10, f)

    def f():
        a, b = ri(5, 15), ri(2, 9)
        if a <= b:
            return False
        r = a * a - b * b
        return numq(S, H, "orta", f"{a}² − {b}² ifadəsinin qiyməti neçədir?", r,
                    [(a - b) ** 2, 2 * a - 2 * b, a * a + b * b],
                    f"{a}² = {a*a}, {b}² = {b*b}. Fərq: {a*a} − {b*b} = {r}.")
    gen(8, f)

    def f():
        a, b = ri(11, 40), ri(3, 30)
        if a == b:
            return False
        r = b - a
        return numq(S, H, "asan", f"−{a} + {b} cəmi neçədir?", r, [a + b, -(a + b), a - b],
                    f"Müxtəlif işarəli ədədləri toplayanda böyük moduldan kiçik modul çıxılır və böyük modullu ədədin işarəsi yazılır. Nəticə: {fmt(r)}.")
    gen(8, f)

    def f():
        a, b = ri(3, 12), ri(3, 12)
        neg = R.random() < 0.5
        text = f"(−{a}) · (−{b}) hasili neçədir?" if neg else f"(−{a}) · {b} hasili neçədir?"
        r = a * b if neg else -a * b
        why = "İki mənfi ədədin hasili müsbətdir" if neg else "Müxtəlif işarəli ədədlərin hasili mənfidir"
        return numq(S, H, "asan", text, r, [-r, a + b, -(a + b)], f"{why}: {a} · {b} = {a*b}, cavab {fmt(r)}.")
    gen(8, f)

    # Kəsrlər
    def frac():
        b = R.choice([2, 3, 4, 5, 6, 8, 10, 12])
        a = ri(1, b - 1)
        return F(a, b) if math.gcd(a, b) == 1 else None

    def f():
        x, y = frac(), frac()
        if not x or not y or x.denominator == y.denominator:
            return False
        L = math.lcm(x.denominator, y.denominator)
        r = x + y
        n1, n2 = x.numerator * L // x.denominator, y.numerator * L // y.denominator
        return numq(S, K, "orta", f"{fmt(x)} + {fmt(y)} cəmi neçədir?", r,
                    [F(x.numerator + y.numerator, x.denominator + y.denominator), r + F(1, L), abs(x - y), r + F(2, L)],
                    f"Ortaq məxrəc {L}: {fmt(x)} = {n1}/{L}, {fmt(y)} = {n2}/{L}. Cəm: {n1 + n2}/{L} = {fmt(r)}.")
    gen(12, f)

    def f():
        x, y = frac(), frac()
        if not x or not y or x.denominator == y.denominator or x <= y:
            return False
        L = math.lcm(x.denominator, y.denominator)
        r = x - y
        n1, n2 = x.numerator * L // x.denominator, y.numerator * L // y.denominator
        return numq(S, K, "orta", f"{fmt(x)} − {fmt(y)} fərqi neçədir?", r,
                    [x + y, r + F(1, L), r + F(2, L), F(1, L) if r != F(1, L) else F(3, L)],
                    f"Ortaq məxrəc {L}: {fmt(x)} = {n1}/{L}, {fmt(y)} = {n2}/{L}. Fərq: {n1 - n2}/{L} = {fmt(r)}.")
    gen(12, f)

    def f():
        x, y = frac(), frac()
        if not x or not y or x == y:
            return False
        r = x * y
        return numq(S, K, "orta", f"{fmt(x)} · {fmt(y)} hasili neçədir?", r,
                    [x / y, x + y, F(x.numerator + y.numerator, x.denominator * y.denominator)],
                    f"Surətlər və məxrəclər ayrı-ayrı vurulur: ({x.numerator} · {y.numerator})/({x.denominator} · {y.denominator}) = {fmt(r)}.")
    gen(10, f)

    def f():
        x, y = frac(), frac()
        if not x or not y or x == y:
            return False
        r = x / y
        return numq(S, K, "cetin", f"{fmt(x)} : {fmt(y)} qisməti neçədir?", r,
                    [x * y, y / x, x + y],
                    f"Kəsrə bölmək onun tərsinə vurmaq deməkdir: {fmt(x)} · {y.denominator}/{y.numerator} = {fmt(r)}.")
    gen(10, f)

    def f():
        x = frac()
        if not x or x.denominator < 3:
            return False
        n = x.denominator * ri(3, 12)
        r = n * x
        return numq(S, K, "asan", f"{n} ədədinin {fmt(x)} hissəsi neçədir?", r,
                    [n // x.denominator, n - r, n * x.denominator // x.numerator if n * x.denominator % x.numerator == 0 else r + x.denominator],
                    f"{n} : {x.denominator} = {n // x.denominator} bir hissədir. {x.numerator} hissə: {n // x.denominator} · {x.numerator} = {fmt(r)}.")
    gen(10, f)

    def f():
        a, b = ri(11, 95) / 10, ri(105, 895) / 100
        r = round(a + b, 2)
        return numq(S, K, "asan", f"{fmt(a)} + {fmt(b)} cəmi neçədir?", r,
                    [round(r + 0.1, 2), round(r - 1, 2), round(r + 0.01, 2), round(r + 1, 2)],
                    f"Vergüllər alt-alta yazılaraq toplanır: {fmt(a)} + {fmt(b)} = {fmt(r)}.")
    gen(8, f)

    # Faizlər
    def f():
        n, p = R.choice([40, 60, 80, 120, 150, 200, 250, 300, 400, 500, 600, 800]), R.choice([5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 75])
        r = n * p / 100
        return numq(S, P, "asan", f"{n} ədədinin {p}%-i neçədir?", r, [n * p / 10, n / p, r + p, n - r],
                    f"Ədədin faizini tapmaq üçün onu faizə vurub 100-ə bölürük: {n} · {p} : 100 = {fmt(r)}.")
    gen(14, f)

    def f():
        n, p = R.choice([40, 50, 60, 80, 120, 150, 200, 240, 300]), R.choice([10, 15, 20, 25, 30, 40])
        d = n * p / 100
        up = R.random() < 0.5
        r = n + d if up else n - d
        word = "bahalaşdı" if up else "ucuzlaşdı"
        return numq(S, P, "orta", f"Qiyməti {n} manat olan mal {p}% {word}. Yeni qiymət neçə manatdır?", r,
                    [n - d if up else n + d, d, n + p if up else n - p],
                    f"{n} manatın {p}%-i {fmt(d)} manatdır. Yeni qiymət: {n} {'+' if up else '−'} {fmt(d)} = {fmt(r)} manat.")
    gen(14, f)

    def f():
        b, p = R.choice([20, 25, 40, 50, 60, 80, 120, 150, 200, 250]), R.choice([10, 20, 30, 40, 50, 60, 70, 80, 90])
        a = b * p / 100
        if a != int(a):
            return False
        a = int(a)
        return numq(S, P, "orta", f"{a} ədədi {b} ədədinin neçə faizidir?", p, [100 - p, p / 2, p + 5, a],
                    f"{a} : {b} = {fmt(a/b)}. Faizə çevirmək üçün 100-ə vurulur: {fmt(a/b)} · 100 = {p}%.", "%")
    gen(12, f)

    def f():
        p, n = R.choice([5, 10, 20, 25, 40, 50]), R.choice([40, 60, 80, 120, 160, 200, 240, 300, 400])
        a = n * p / 100
        if a != int(a):
            return False
        a = int(a)
        return numq(S, P, "cetin", f"Ədədin {p}%-i {a} olur. Bu ədəd neçədir?", n, [a * p, a + p, a * 100, n / 2],
                    f"Ədədi tapmaq üçün verilən hissə faizə bölünüb 100-ə vurulur: {a} : {p} · 100 = {n}.")
    gen(12, f)

    # Cəbr
    def f():
        k, a, b = ri(2, 6), ri(2, 5), ri(1, 12)
        r = a * k * k + b
        return numq(S, C, "asan", f"x = {k} olduqda {a}x² + {b} ifadəsinin qiyməti neçədir?", r,
                    [(a * k) ** 2 + b, a * k * 2 + b, a * k + b],
                    f"Əvvəlcə qüvvət: {k}² = {k*k}. Sonra {a} · {k*k} = {a*k*k}, {a*k*k} + {b} = {r}.")
    gen(10, f)

    def f():
        a, b, c = ri(2, 9), ri(2, 9), ri(1, 7)
        r = a + b - c
        if r < 2:
            return False
        return add(S, C, "asan", f"{a}x + {b}x − {c}x ifadəsini sadələşdirin.", f"{r}x",
                   [f"{a+b+c}x", f"{r}x²", f"{r}x³", f"{a*b-c}x"],
                   f"Oxşar hədlərin əmsalları toplanır: {a} + {b} − {c} = {r}. Cavab {r}x.")
    gen(10, f)

    def f():
        a, b = ri(1, 9), ri(1, 9)
        if a == b or a * b == a + b:
            return False
        return add(S, C, "orta", f"(x + {a})(x + {b}) hasilinin açılışı hansıdır?", f"x² + {a+b}x + {a*b}",
                   [f"x² + {a*b}", f"x² + {a*b}x + {a+b}", f"x² + {a+b}x + {a+b}"],
                   f"Hər hədd hər həddə vurulur: x² + {b}x + {a}x + {a*b} = x² + {a+b}x + {a*b}.")
    gen(12, f)

    def f():
        m, n = ri(2, 9), ri(2, 9)
        kind = R.choice("vbq")
        if kind == "v":
            return add(S, C, "asan", f"x{sup(m)} · x{sup(n)} hasili nəyə bərabərdir?", f"x{sup(m+n)}",
                       [f"x{sup(m*n)}", f"2x{sup(m+n)}", f"x{sup(abs(m-n) or 1)}", f"x{sup(m+n+1)}"],
                       f"Eyni əsaslı qüvvətləri vuranda üstlər toplanır: {m} + {n} = {m+n}.")
        if kind == "b":
            if m <= n + 1:
                return False
            return add(S, C, "asan", f"x{sup(m)} : x{sup(n)} qisməti nəyə bərabərdir?", f"x{sup(m-n)}",
                       [f"x{sup(m+n)}", f"x{sup(m*n)}", f"x{sup(m-n+1)}"],
                       f"Eyni əsaslı qüvvətləri böləndə üstlər çıxılır: {m} − {n} = {m-n}.")
        if m + n == m * n:
            return False
        return add(S, C, "orta", f"(x{sup(m)}){sup(n)} ifadəsi nəyə bərabərdir?", f"x{sup(m*n)}",
                   [f"x{sup(m+n)}", f"{n}x{sup(m)}", f"x{sup(m*n+1)}"],
                   f"Qüvvəti qüvvətə yüksəldəndə üstlər vurulur: {m} · {n} = {m*n}.")
    gen(18, f)

    for k in range(2, 13):
        add(S, C, "orta", f"x² − {k*k} ifadəsinin vuruqlara ayrılışı hansıdır?", f"(x − {k})(x + {k})",
            [f"(x − {k})²", f"(x + {k})²", f"(x − {k*k})(x + 1)"],
            f"Kvadratlar fərqi düsturu: a² − b² = (a − b)(a + b). Burada {k*k} = {k}².")

    def f():
        a = ri(2, 9)
        plus = R.random() < 0.5
        s = "+" if plus else "−"
        return add(S, C, "cetin", f"(x {s} {a})² ifadəsinin açılışı hansıdır?", f"x² {s} {2*a}x + {a*a}",
                   [f"x² {s} {a*a}", f"x² {s} {a}x + {a*a}", f"x² {s} {2*a}x {s} {2*a}", f"x² + {a*a}"],
                   f"{'Cəmin' if plus else 'Fərqin'} kvadratı düsturu: (a {s} b)² = a² {s} 2ab + b². Burada 2 · {a} = {2*a}, {a}² = {a*a}.")
    gen(10, f)

    # Tənliklər
    def f():
        a, x, b = ri(2, 9), ri(2, 15), ri(1, 20)
        c = a * x + b
        return numq(S, T, "asan", f"{a}x + {b} = {c} tənliyinin kökü neçədir?", x, [c - b, (c + b) // a, x + a],
                    f"{a}x = {c} − {b} = {c-b}. x = {c-b} : {a} = {x}.")
    gen(12, f)

    def f():
        c, x, b = ri(1, 5), ri(2, 12), ri(1, 15)
        a = c + ri(1, 5)
        d = (a - c) * x - b
        if d <= 0:
            return False
        cx = "x" if c == 1 else f"{c}x"
        return numq(S, T, "orta", f"{a}x − {b} = {cx} + {d} tənliyinin kökü neçədir?", x, [d + b, x + 2, (d + b) * 2],
                    f"Məchullar sola, ədədlər sağa keçirilir: {a}x − {cx} = {d} + {b}, {a-c}x = {d+b}, x = {x}.")
    gen(12, f)

    def f():
        p, q = ri(1, 9), ri(2, 12)
        if p >= q or (p == 1 and q == p * q):
            return False
        wr = [f"−{p} və −{q}", f"{p+q} və {p*q}", f"−{p} və {q}", f"{p} və −{q}"]
        return add(S, T, "cetin", f"x² − {p+q}x + {p*q} = 0 tənliyinin kökləri hansılardır?", f"{p} və {q}", wr,
                   f"Viyet teoreminə görə köklərin cəmi {p+q}, hasili {p*q} olmalıdır. Bu şərti {p} və {q} ədədləri ödəyir.")
    gen(12, f)

    def f():
        big, small = ri(8, 40), ri(1, 20)
        if small >= big:
            return False
        s, d = big + small, big - small
        return numq(S, T, "orta", f"İki ədədin cəmi {s}, fərqi isə {d} olur. Böyük ədəd neçədir?", big, [small, s - d, s // 2],
                    f"Böyük ədəd cəmlə fərqin cəminin yarısıdır: ({s} + {d}) : 2 = {big}.")
    gen(10, f)

    def f():
        a, k, b = ri(2, 7), ri(2, 9), ri(1, 15)
        c = a * k - b
        if c <= 0:
            return False
        return add(S, T, "orta", f"{a}x − {b} > {c} bərabərsizliyinin həlli hansıdır?", f"x > {k}",
                   [f"x < {k}", f"x > {c+b}", f"x > {k+1}", f"x < {c+b}"],
                   f"{a}x > {c} + {b}, {a}x > {c+b}. Müsbət ədədə böləndə bərabərsizlik işarəsi dəyişmir: x > {k}.")
    gen(10, f)

    def f():
        m = ri(6, 40)
        return numq(S, T, "cetin", f"Üç ardıcıl natural ədədin cəmi {3*m} olur. Bu ədədlərdən ən kiçiyi neçədir?", m - 1, [m, m + 1, m - 2],
                    f"Ortadakı ədəd {3*m} : 3 = {m}. Ədədlər {m-1}, {m}, {m+1} olur, ən kiçiyi {m-1}.")
    gen(8, f)

    # Həndəsə
    def f():
        a, b = ri(3, 20), ri(3, 20)
        if a == b:
            return False
        if R.random() < 0.5:
            return numq(S, G, "asan", f"Tərəfləri {a} sm və {b} sm olan düzbucaqlının perimetri neçə santimetrdir?", 2 * (a + b), [a + b, a * b, 4 * (a + b)],
                        f"P = 2 · ({a} + {b}) = 2 · {a+b} = {2*(a+b)} sm.")
        return numq(S, G, "asan", f"Tərəfləri {a} sm və {b} sm olan düzbucaqlının sahəsi neçə sm² olar?", a * b, [2 * (a + b), a + b, a * b * 2],
                    f"S = {a} · {b} = {a*b} sm².")
    gen(16, f)

    def f():
        a, h = ri(4, 20), ri(3, 16)
        if a * h % 2:
            return False
        return numq(S, G, "orta", f"Oturacağı {a} sm, bu oturacağa çəkilmiş hündürlüyü {h} sm olan üçbucağın sahəsi neçə sm² olar?", a * h // 2, [a * h, a + h, a * h * 2],
                    f"S = (oturacaq · hündürlük) : 2 = ({a} · {h}) : 2 = {a*h//2} sm².")
    gen(10, f)

    def f():
        a, b = ri(20, 85), ri(20, 85)
        c = 180 - a - b
        if c < 10:
            return False
        return numq(S, G, "asan", f"Üçbucağın iki bucağı {a}° və {b}° olarsa, üçüncü bucağı neçə dərəcədir?", c, [a + b, 360 - a - b, 90 - min(a, b) if min(a, b) < 90 else c + 5, c + 10],
                    f"Üçbucağın daxili bucaqlarının cəmi 180°-dir: 180° − {a}° − {b}° = {c}°.", "°")
    gen(10, f)

    for a, b, c in [(6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15), (7, 24, 25), (12, 16, 20), (10, 24, 26), (15, 20, 25), (20, 21, 29), (9, 40, 41), (12, 35, 37)]:
        numq(S, G, "orta", f"Katetləri {a} sm və {b} sm olan düzbucaqlı üçbucağın hipotenuzu neçə santimetrdir?", c, [a + b, c + 1, b + 2],
             f"Pifaqor teoremi: c² = {a}² + {b}² = {a*a} + {b*b} = {c*c}. c = {c} sm.")
        numq(S, G, "cetin", f"Düzbucaqlı üçbucağın hipotenuzu {c} sm, katetlərindən biri {a} sm olarsa, digər kateti neçə santimetrdir?", b, [c - a, c + a, b + 1],
             f"Pifaqor teoremindən: b² = {c}² − {a}² = {c*c} − {a*a} = {b*b}. b = {b} sm.")

    for r in range(2, 13):
        add(S, G, "orta", f"Radiusu {r} sm olan çevrənin uzunluğu neçə santimetrdir?", f"{2*r}π", [f"{r}π", f"{r*r}π", f"{4*r}π", f"{r*r*2}π"],
            f"Çevrənin uzunluğu C = 2πr = 2 · π · {r} = {2*r}π sm.")
        if r != 2:
            add(S, G, "orta", f"Radiusu {r} sm olan dairənin sahəsi neçə sm² olar?", f"{r*r}π", [f"{2*r}π", f"{r}π", f"{2*r*r}π"],
                f"Dairənin sahəsi S = πr² = π · {r}² = {r*r}π sm².")

    def f():
        a, b, c = ri(2, 9), ri(2, 9), ri(2, 9)
        return numq(S, G, "orta", f"Ölçüləri {a} sm, {b} sm və {c} sm olan düzbucaqlı paralelepipedin həcmi neçə sm³ olar?", a * b * c, [a + b + c, 2 * (a * b + b * c + a * c), a * b + c],
                    f"V = {a} · {b} · {c} = {a*b*c} sm³.")
    gen(10, f)

    def f():
        a = ri(15, 165)
        return numq(S, G, "asan", f"Qonşu bucaqlardan biri {a}° olarsa, digəri neçə dərəcədir?", 180 - a, [90 - a if a < 90 else a - 90, 360 - a, a],
                    f"Qonşu bucaqların cəmi 180°-dir: 180° − {a}° = {180-a}°.", "°")
    gen(8, f)
