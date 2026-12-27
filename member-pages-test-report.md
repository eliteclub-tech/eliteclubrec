# Elite Club — 26 Member Pages Test Report

> **Environment:** `http://localhost:4321` (live Supabase database)  
> **Tested At (UTC):** `2026-12-27T17:51:58.381Z`  
> **Browser:** Playwright Chromium (Desktop `1280×800` & Mobile `390×844`)  
> **Overall Result:** **26 / 26 PASS** (0 FAIL) · Avg load time: **1075 ms**

---

## 1. Summary Checks

| Check | Expected | Actual | Status |
|---|---|---|---|
| Members Directory (`/members`) | 26 cards | 26 cards | PASS |
| Sitemap (`/sitemap.xml`) | HTTP 200 & all 26 slugs | HTTP 200, 26/26 present | PASS |
| Old duplicate placeholder (`/members/member-05`) | HTTP 404 | HTTP 404 | PASS |
| Invalid slug (`/members/does-not-exist-test`) | HTTP 404 | HTTP 404 | PASS |
| Console errors across 26 pages | 0 | 0 | PASS |
| Failed network requests (`>= 400`) | 0 | 0 | PASS |
| Broken images (`naturalWidth === 0`) | 0 | 0 | PASS |
| Desktop / Mobile horizontal overflow | 0 | 0 | PASS |

---

## 2. All 26 Member Pages — Detailed Test Results

| S.No | Name | Team | Role | Year | Localhost URL | HTTP | Index | Sections | SEO/LD | Overflow (D/M) | Err/Req | Load (ms) | Status |
|---:|---|---|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | Lokshana Senthilkumar | Executives | President | III | [http://localhost:4321/members/lokshana-senthilkumar](http://localhost:4321/members/lokshana-senthilkumar) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1125 | **PASS** |
| 2 | Moheth Prabakar A | Executives | Vice President | III | [http://localhost:4321/members/moheth-prabakar-a](http://localhost:4321/members/moheth-prabakar-a) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1200 | **PASS** |
| 3 | Pratul V | Executives | Secretary | III | [http://localhost:4321/members/pratul-v](http://localhost:4321/members/pratul-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1060 | **PASS** |
| 4 | Vaishnavi S | Executives | Treasurer | III | [http://localhost:4321/members/vaishnavi-s](http://localhost:4321/members/vaishnavi-s) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1016 | **PASS** |
| 5 | Gopinath U | Tech Team | Lead | III | [http://localhost:4321/members/gopinath-u](http://localhost:4321/members/gopinath-u) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1116 | **PASS** |
| 6 | Harsidha GS | Tech Team | Senior Associate | III | [http://localhost:4321/members/harsidha-gs](http://localhost:4321/members/harsidha-gs) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1497 | **PASS** |
| 7 | G. Devasena | Tech Team | Senior Associate | III | [http://localhost:4321/members/g-devasena](http://localhost:4321/members/g-devasena) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1030 | **PASS** |
| 8 | S Shashank | Tech Team | Associate | II | [http://localhost:4321/members/s-shashank](http://localhost:4321/members/s-shashank) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1004 | **PASS** |
| 9 | H Vikash | Tech Team | Associate | II | [http://localhost:4321/members/h-vikash](http://localhost:4321/members/h-vikash) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 985 | **PASS** |
| 10 | Surendar S | Tech Team | Associate | II | [http://localhost:4321/members/surendar-s](http://localhost:4321/members/surendar-s) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1008 | **PASS** |
| 11 | Dharshini A | Event Team | Lead | III | [http://localhost:4321/members/dharshini-a](http://localhost:4321/members/dharshini-a) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1477 | **PASS** |
| 12 | Jishnu V | Event Team | Associate | II | [http://localhost:4321/members/jishnu-v](http://localhost:4321/members/jishnu-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1503 | **PASS** |
| 13 | Ram Karthik | Event Team | Associate | II | [http://localhost:4321/members/ram-karthik](http://localhost:4321/members/ram-karthik) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1001 | **PASS** |
| 14 | Vairaprabakaran V | Event Team | Associate | II | [http://localhost:4321/members/vairaprabakaran-v](http://localhost:4321/members/vairaprabakaran-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1014 | **PASS** |
| 15 | Catherine Nivedita V | Event Team | Associate | II | [http://localhost:4321/members/catherine-nivedita-v](http://localhost:4321/members/catherine-nivedita-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 986 | **PASS** |
| 16 | Akshaya G | Event Team | Associate | II | [http://localhost:4321/members/akshaya-g](http://localhost:4321/members/akshaya-g) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1015 | **PASS** |
| 17 | Noorunnisa I | Public Relations | Lead | III | [http://localhost:4321/members/noorunnisa-i](http://localhost:4321/members/noorunnisa-i) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1006 | **PASS** |
| 18 | B. Harshitha | Public Relations | Associate | II | [http://localhost:4321/members/b-harshitha](http://localhost:4321/members/b-harshitha) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1140 | **PASS** |
| 19 | Nithya Sree S.K | Public Relations | Associate | II | [http://localhost:4321/members/nithya-sree-sk](http://localhost:4321/members/nithya-sree-sk) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1006 | **PASS** |
| 20 | Abirami G | Public Relations | Associate | II | [http://localhost:4321/members/abirami-g](http://localhost:4321/members/abirami-g) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1288 | **PASS** |
| 21 | Katrina Maria Arul | Public Relations | Associate | II | [http://localhost:4321/members/katrina-maria-arul](http://localhost:4321/members/katrina-maria-arul) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1117 | **PASS** |
| 22 | Rohith Balaji S | Media | Associate | II | [http://localhost:4321/members/rohith-balaji-s](http://localhost:4321/members/rohith-balaji-s) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 831 | **PASS** |
| 23 | Pradeep NL | Media | Associate | II | [http://localhost:4321/members/pradeep-nl](http://localhost:4321/members/pradeep-nl) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 847 | **PASS** |
| 24 | Nithish K | Media | Associate | II | [http://localhost:4321/members/nithish-k](http://localhost:4321/members/nithish-k) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 853 | **PASS** |
| 25 | Chithra S P | Media | Associate | II | [http://localhost:4321/members/chithra-s-p](http://localhost:4321/members/chithra-s-p) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 851 | **PASS** |
| 26 | Kayalvizhi V | Media | Associate | II | [http://localhost:4321/members/kayalvizhi-v](http://localhost:4321/members/kayalvizhi-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 962 | **PASS** |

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

## 4. Rich Profile Check — Gopinath U (`#5`)

- **URL:** [http://localhost:4321/members/gopinath-u](http://localhost:4321/members/gopinath-u) (production: https://eliteclub-rec.netlify.app/members/gopinath-u)
- **HTTP Status:** `200` · **Index Badge:** `ELITE MEMBER / 005` (OK)
- **Biography Paragraphs Rendered:** `6` (expected `6` after paragraph-break fix)
- **Skill Chips Rendered:** `11` (expected `11`)
- **Structured Data (`Person` JSON-LD):** Valid (`Gopinath U`)
- **Result:** **PASS**

---

## 5. Production URL Mapping Reference

| S.No | Name | Slug | Production URL |
|---:|---|---|---|
| 1 | Lokshana Senthilkumar | `lokshana-senthilkumar` | https://eliteclub-rec.netlify.app/members/lokshana-senthilkumar |
| 2 | Moheth Prabakar A | `moheth-prabakar-a` | https://eliteclub-rec.netlify.app/members/moheth-prabakar-a |
| 3 | Pratul V | `pratul-v` | https://eliteclub-rec.netlify.app/members/pratul-v |
| 4 | Vaishnavi S | `vaishnavi-s` | https://eliteclub-rec.netlify.app/members/vaishnavi-s |
| 5 | Gopinath U | `gopinath-u` | https://eliteclub-rec.netlify.app/members/gopinath-u |
| 6 | Harsidha GS | `harsidha-gs` | https://eliteclub-rec.netlify.app/members/harsidha-gs |
| 7 | G. Devasena | `g-devasena` | https://eliteclub-rec.netlify.app/members/g-devasena |
| 8 | S Shashank | `s-shashank` | https://eliteclub-rec.netlify.app/members/s-shashank |
| 9 | H Vikash | `h-vikash` | https://eliteclub-rec.netlify.app/members/h-vikash |
| 10 | Surendar S | `surendar-s` | https://eliteclub-rec.netlify.app/members/surendar-s |
| 11 | Dharshini A | `dharshini-a` | https://eliteclub-rec.netlify.app/members/dharshini-a |
| 12 | Jishnu V | `jishnu-v` | https://eliteclub-rec.netlify.app/members/jishnu-v |
| 13 | Ram Karthik | `ram-karthik` | https://eliteclub-rec.netlify.app/members/ram-karthik |
| 14 | Vairaprabakaran V | `vairaprabakaran-v` | https://eliteclub-rec.netlify.app/members/vairaprabakaran-v |
| 15 | Catherine Nivedita V | `catherine-nivedita-v` | https://eliteclub-rec.netlify.app/members/catherine-nivedita-v |
| 16 | Akshaya G | `akshaya-g` | https://eliteclub-rec.netlify.app/members/akshaya-g |
| 17 | Noorunnisa I | `noorunnisa-i` | https://eliteclub-rec.netlify.app/members/noorunnisa-i |
| 18 | B. Harshitha | `b-harshitha` | https://eliteclub-rec.netlify.app/members/b-harshitha |
| 19 | Nithya Sree S.K | `nithya-sree-sk` | https://eliteclub-rec.netlify.app/members/nithya-sree-sk |
| 20 | Abirami G | `abirami-g` | https://eliteclub-rec.netlify.app/members/abirami-g |
| 21 | Katrina Maria Arul | `katrina-maria-arul` | https://eliteclub-rec.netlify.app/members/katrina-maria-arul |
| 22 | Rohith Balaji S | `rohith-balaji-s` | https://eliteclub-rec.netlify.app/members/rohith-balaji-s |
| 23 | Pradeep NL | `pradeep-nl` | https://eliteclub-rec.netlify.app/members/pradeep-nl |
| 24 | Nithish K | `nithish-k` | https://eliteclub-rec.netlify.app/members/nithish-k |
| 25 | Chithra S P | `chithra-s-p` | https://eliteclub-rec.netlify.app/members/chithra-s-p |
| 26 | Kayalvizhi V | `kayalvizhi-v` | https://eliteclub-rec.netlify.app/members/kayalvizhi-v |

