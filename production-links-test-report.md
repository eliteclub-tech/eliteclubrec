# Elite Club — Live Production Links Test Report (Vercel)

> **Production URL:** `https://eliteclub-rec.vercel.app`  
> **Tested At (UTC):** `2026-12-29T10:57:54.856Z`  
> **Browser:** Playwright Chromium (Desktop `1280×800` & Mobile `390×844`)  
> **Core Pages:** **7 / 7 PASS**  
> **Member Pages:** **26 / 26 PASS** · Avg load time: **1385 ms**

---

## 1. Core Site, SEO & Security Checks

| Page / Check | URL | HTTP | Broken Imgs | Overflow (D/M) | Err/Req | Load (ms) | Status |
|---|---|---:|---:|---|---|---:|---|
| Home | [https://eliteclub-rec.vercel.app/](https://eliteclub-rec.vercel.app/) | 200 | 0 | OK/OK | 0/0 | 8140 | **PASS** |
| About | [https://eliteclub-rec.vercel.app/about](https://eliteclub-rec.vercel.app/about) | 200 | 0 | OK/OK | 0/0 | 967 | **PASS** |
| Activities | [https://eliteclub-rec.vercel.app/activities](https://eliteclub-rec.vercel.app/activities) | 200 | 0 | OK/OK | 0/0 | 1028 | **PASS** |
| Members Directory | [https://eliteclub-rec.vercel.app/members](https://eliteclub-rec.vercel.app/members) | 200 | 0 | OK/OK | 0/0 | 1409 | **PASS** |
| Events Listing | [https://eliteclub-rec.vercel.app/events](https://eliteclub-rec.vercel.app/events) | 200 | 0 | OK/OK | 0/0 | 1443 | **PASS** |
| Sample Event Detail | [https://eliteclub-rec.vercel.app/events/sample-upcoming-summit](https://eliteclub-rec.vercel.app/events/sample-upcoming-summit) | 200 | 0 | OK/OK | 0/0 | 1411 | **PASS** |
| Contact Us | [https://eliteclub-rec.vercel.app/contact](https://eliteclub-rec.vercel.app/contact) | 200 | 0 | OK/OK | 0/0 | 1124 | **PASS** |

### Additional Endpoint & Header Checks

| Check | Expected | Actual | Status |
|---|---|---|---|
| Members Directory card count | 26 | 26 | PASS |
| `/sitemap.xml` | HTTP 200 & 26/26 slugs | HTTP 200, 26/26 present | PASS |
| `/robots.txt` | HTTP 200 | HTTP 200 | PASS |
| `/admin` unauthenticated redirect | 302 → `/admin/login` | HTTP 302 → `/admin/login?next=%2Fadmin` | PASS |
| `/admin/login` ready (Supabase enabled) | HTTP 200, enabled Sign In | HTTP 200, heading=true, disabled=false | PASS |
| Old placeholder (`/members/member-05`) | HTTP 404 | HTTP 404 | PASS |
| Invalid slug (`/members/does-not-exist-test`) | HTTP 404 | HTTP 404 | PASS |
| Security headers | `nosniff`, `DENY`, RP, PP, HSTS, CSP | `nosniff`, `DENY`, RP=true, PP=true, HSTS=true, CSP=true | PASS |

---

## 2. All 26 Live Member Portfolio Pages

| S.No | Name | Team | Role | Year | Production URL | HTTP | Index | Sections | SEO/LD | Overflow (D/M) | Err/Req | Load (ms) | Status |
|---:|---|---|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | Lokshana Senthilkumar | Executives | President | III | [https://eliteclub-rec.vercel.app/members/lokshana-senthilkumar](https://eliteclub-rec.vercel.app/members/lokshana-senthilkumar) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1594 | **PASS** |
| 2 | Moheth Prabakar A | Executives | Vice President | III | [https://eliteclub-rec.vercel.app/members/moheth-prabakar-a](https://eliteclub-rec.vercel.app/members/moheth-prabakar-a) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1725 | **PASS** |
| 3 | Pratul V | Executives | Secretary | III | [https://eliteclub-rec.vercel.app/members/pratul-v](https://eliteclub-rec.vercel.app/members/pratul-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1583 | **PASS** |
| 4 | Vaishnavi S | Executives | Treasurer | III | [https://eliteclub-rec.vercel.app/members/vaishnavi-s](https://eliteclub-rec.vercel.app/members/vaishnavi-s) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1355 | **PASS** |
| 5 | Gopinath U | Tech Team | Lead | III | [https://eliteclub-rec.vercel.app/members/gopinath-u](https://eliteclub-rec.vercel.app/members/gopinath-u) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1375 | **PASS** |
| 6 | Harsidha GS | Tech Team | Senior Associate | III | [https://eliteclub-rec.vercel.app/members/harsidha-gs](https://eliteclub-rec.vercel.app/members/harsidha-gs) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1445 | **PASS** |
| 7 | G. Devasena | Tech Team | Senior Associate | III | [https://eliteclub-rec.vercel.app/members/g-devasena](https://eliteclub-rec.vercel.app/members/g-devasena) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1359 | **PASS** |
| 8 | S Shashank | Tech Team | Associate | II | [https://eliteclub-rec.vercel.app/members/s-shashank](https://eliteclub-rec.vercel.app/members/s-shashank) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1370 | **PASS** |
| 9 | H Vikash | Tech Team | Associate | II | [https://eliteclub-rec.vercel.app/members/h-vikash](https://eliteclub-rec.vercel.app/members/h-vikash) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1382 | **PASS** |
| 10 | Surendar S | Tech Team | Associate | II | [https://eliteclub-rec.vercel.app/members/surendar-s](https://eliteclub-rec.vercel.app/members/surendar-s) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1373 | **PASS** |
| 11 | Dharshini A | Event Team | Lead | III | [https://eliteclub-rec.vercel.app/members/dharshini-a](https://eliteclub-rec.vercel.app/members/dharshini-a) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1381 | **PASS** |
| 12 | Jishnu V | Event Team | Associate | II | [https://eliteclub-rec.vercel.app/members/jishnu-v](https://eliteclub-rec.vercel.app/members/jishnu-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1545 | **PASS** |
| 13 | Ram Karthik | Event Team | Associate | II | [https://eliteclub-rec.vercel.app/members/ram-karthik](https://eliteclub-rec.vercel.app/members/ram-karthik) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1431 | **PASS** |
| 14 | Vairaprabakaran V | Event Team | Associate | II | [https://eliteclub-rec.vercel.app/members/vairaprabakaran-v](https://eliteclub-rec.vercel.app/members/vairaprabakaran-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1375 | **PASS** |
| 15 | Catherine Nivedita V | Event Team | Associate | II | [https://eliteclub-rec.vercel.app/members/catherine-nivedita-v](https://eliteclub-rec.vercel.app/members/catherine-nivedita-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1382 | **PASS** |
| 16 | Akshaya G | Event Team | Associate | II | [https://eliteclub-rec.vercel.app/members/akshaya-g](https://eliteclub-rec.vercel.app/members/akshaya-g) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1089 | **PASS** |
| 17 | Noorunnisa I | Public Relations | Lead | III | [https://eliteclub-rec.vercel.app/members/noorunnisa-i](https://eliteclub-rec.vercel.app/members/noorunnisa-i) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1249 | **PASS** |
| 18 | B. Harshitha | Public Relations | Associate | II | [https://eliteclub-rec.vercel.app/members/b-harshitha](https://eliteclub-rec.vercel.app/members/b-harshitha) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1055 | **PASS** |
| 19 | Nithya Sree S.K | Public Relations | Associate | II | [https://eliteclub-rec.vercel.app/members/nithya-sree-sk](https://eliteclub-rec.vercel.app/members/nithya-sree-sk) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1406 | **PASS** |
| 20 | Abirami G | Public Relations | Associate | II | [https://eliteclub-rec.vercel.app/members/abirami-g](https://eliteclub-rec.vercel.app/members/abirami-g) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1510 | **PASS** |
| 21 | Katrina Maria Arul | Public Relations | Associate | II | [https://eliteclub-rec.vercel.app/members/katrina-maria-arul](https://eliteclub-rec.vercel.app/members/katrina-maria-arul) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1401 | **PASS** |
| 22 | Rohith Balaji S | Media | Associate | II | [https://eliteclub-rec.vercel.app/members/rohith-balaji-s](https://eliteclub-rec.vercel.app/members/rohith-balaji-s) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1411 | **PASS** |
| 23 | Pradeep NL | Media | Associate | II | [https://eliteclub-rec.vercel.app/members/pradeep-nl](https://eliteclub-rec.vercel.app/members/pradeep-nl) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1449 | **PASS** |
| 24 | Nithish K | Media | Associate | II | [https://eliteclub-rec.vercel.app/members/nithish-k](https://eliteclub-rec.vercel.app/members/nithish-k) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1231 | **PASS** |
| 25 | Chithra S P | Media | Associate | II | [https://eliteclub-rec.vercel.app/members/chithra-s-p](https://eliteclub-rec.vercel.app/members/chithra-s-p) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1144 | **PASS** |
| 26 | Kayalvizhi V | Media | Associate | II | [https://eliteclub-rec.vercel.app/members/kayalvizhi-v](https://eliteclub-rec.vercel.app/members/kayalvizhi-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1401 | **PASS** |

---

## 3. Team Breakdown

| Team | Expected | Tested | Passed |
|---|---:|---:|---:|
| Executives | 4 | 4 | 4/4 |
| Tech Team | 6 | 6 | 6/6 |
| Event Team | 6 | 6 | 6/6 |
| Public Relations | 5 | 5 | 5/5 |
| Media | 5 | 5 | 5/5 |

---

## 4. Rich Profile Verification — Gopinath U (`#5`)

- **Live URL:** [https://eliteclub-rec.vercel.app/members/gopinath-u](https://eliteclub-rec.vercel.app/members/gopinath-u)
- **HTTP:** `200` · **Index:** `ELITE MEMBER / 005` (OK)
- **Biography Paragraphs:** `6` (expected `6`)
- **Skill Chips:** `11` (expected `11`)
- **Canonical URL:** `https://eliteclub-rec.vercel.app/members/gopinath-u`
- **`Person` JSON-LD:** Valid (`Gopinath U`)
- **Result:** **PASS**

