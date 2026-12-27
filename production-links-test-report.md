# Elite Club — Live Production Links Test Report

> **Production URL:** `https://eliteclub-rec.netlify.app`  
> **Tested At (UTC):** `2026-12-27T18:27:53.095Z`  
> **Browser:** Playwright Chromium (Desktop `1280×800` & Mobile `390×844`)  
> **Core Pages:** **5 / 7 PASS**  
> **Member Pages:** **26 / 26 PASS** · Avg load time: **1547 ms**

---

## 1. Core Site, SEO & Security Checks

| Page / Check | URL | HTTP | Broken Imgs | Overflow (D/M) | Err/Req | Load (ms) | Status |
|---|---|---:|---:|---|---|---:|---|
| Home | [https://eliteclub-rec.netlify.app/](https://eliteclub-rec.netlify.app/) | 200 | 1 | OK/OK | 0/0 | 7179 | **FAIL** |
| About | [https://eliteclub-rec.netlify.app/about](https://eliteclub-rec.netlify.app/about) | 200 | 0 | OK/OK | 0/0 | 1226 | **PASS** |
| Activities | [https://eliteclub-rec.netlify.app/activities](https://eliteclub-rec.netlify.app/activities) | 200 | 1 | OK/OK | 0/0 | 1032 | **FAIL** |
| Members Directory | [https://eliteclub-rec.netlify.app/members](https://eliteclub-rec.netlify.app/members) | 200 | 0 | OK/OK | 0/0 | 1655 | **PASS** |
| Events Listing | [https://eliteclub-rec.netlify.app/events](https://eliteclub-rec.netlify.app/events) | 200 | 0 | OK/OK | 0/0 | 1779 | **PASS** |
| Sample Event Detail | [https://eliteclub-rec.netlify.app/events/sample-upcoming-summit](https://eliteclub-rec.netlify.app/events/sample-upcoming-summit) | 200 | 0 | OK/OK | 0/0 | 1647 | **PASS** |
| Contact Us | [https://eliteclub-rec.netlify.app/contact](https://eliteclub-rec.netlify.app/contact) | 200 | 0 | OK/OK | 0/0 | 1027 | **PASS** |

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
| Security headers | `nosniff`, `DENY`, CSP | `nosniff`, `null`, CSP=false | FAIL |

---

## 2. All 26 Live Member Portfolio Pages

| S.No | Name | Team | Role | Year | Production URL | HTTP | Index | Sections | SEO/LD | Overflow (D/M) | Err/Req | Load (ms) | Status |
|---:|---|---|---|---|---|---:|---|---|---|---|---|---:|---|
| 1 | Lokshana Senthilkumar | Executives | President | III | [https://eliteclub-rec.netlify.app/members/lokshana-senthilkumar](https://eliteclub-rec.netlify.app/members/lokshana-senthilkumar) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1657 | **PASS** |
| 2 | Moheth Prabakar A | Executives | Vice President | III | [https://eliteclub-rec.netlify.app/members/moheth-prabakar-a](https://eliteclub-rec.netlify.app/members/moheth-prabakar-a) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1189 | **PASS** |
| 3 | Pratul V | Executives | Secretary | III | [https://eliteclub-rec.netlify.app/members/pratul-v](https://eliteclub-rec.netlify.app/members/pratul-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1952 | **PASS** |
| 4 | Vaishnavi S | Executives | Treasurer | III | [https://eliteclub-rec.netlify.app/members/vaishnavi-s](https://eliteclub-rec.netlify.app/members/vaishnavi-s) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1533 | **PASS** |
| 5 | Gopinath U | Tech Team | Lead | III | [https://eliteclub-rec.netlify.app/members/gopinath-u](https://eliteclub-rec.netlify.app/members/gopinath-u) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1710 | **PASS** |
| 6 | Harsidha GS | Tech Team | Senior Associate | III | [https://eliteclub-rec.netlify.app/members/harsidha-gs](https://eliteclub-rec.netlify.app/members/harsidha-gs) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1531 | **PASS** |
| 7 | G. Devasena | Tech Team | Senior Associate | III | [https://eliteclub-rec.netlify.app/members/g-devasena](https://eliteclub-rec.netlify.app/members/g-devasena) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1696 | **PASS** |
| 8 | S Shashank | Tech Team | Associate | II | [https://eliteclub-rec.netlify.app/members/s-shashank](https://eliteclub-rec.netlify.app/members/s-shashank) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1544 | **PASS** |
| 9 | H Vikash | Tech Team | Associate | II | [https://eliteclub-rec.netlify.app/members/h-vikash](https://eliteclub-rec.netlify.app/members/h-vikash) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1635 | **PASS** |
| 10 | Surendar S | Tech Team | Associate | II | [https://eliteclub-rec.netlify.app/members/surendar-s](https://eliteclub-rec.netlify.app/members/surendar-s) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1658 | **PASS** |
| 11 | Dharshini A | Event Team | Lead | III | [https://eliteclub-rec.netlify.app/members/dharshini-a](https://eliteclub-rec.netlify.app/members/dharshini-a) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1308 | **PASS** |
| 12 | Jishnu V | Event Team | Associate | II | [https://eliteclub-rec.netlify.app/members/jishnu-v](https://eliteclub-rec.netlify.app/members/jishnu-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1536 | **PASS** |
| 13 | Ram Karthik | Event Team | Associate | II | [https://eliteclub-rec.netlify.app/members/ram-karthik](https://eliteclub-rec.netlify.app/members/ram-karthik) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1244 | **PASS** |
| 14 | Vairaprabakaran V | Event Team | Associate | II | [https://eliteclub-rec.netlify.app/members/vairaprabakaran-v](https://eliteclub-rec.netlify.app/members/vairaprabakaran-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1475 | **PASS** |
| 15 | Catherine Nivedita V | Event Team | Associate | II | [https://eliteclub-rec.netlify.app/members/catherine-nivedita-v](https://eliteclub-rec.netlify.app/members/catherine-nivedita-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1627 | **PASS** |
| 16 | Akshaya G | Event Team | Associate | II | [https://eliteclub-rec.netlify.app/members/akshaya-g](https://eliteclub-rec.netlify.app/members/akshaya-g) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1693 | **PASS** |
| 17 | Noorunnisa I | Public Relations | Lead | III | [https://eliteclub-rec.netlify.app/members/noorunnisa-i](https://eliteclub-rec.netlify.app/members/noorunnisa-i) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1628 | **PASS** |
| 18 | B. Harshitha | Public Relations | Associate | II | [https://eliteclub-rec.netlify.app/members/b-harshitha](https://eliteclub-rec.netlify.app/members/b-harshitha) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1223 | **PASS** |
| 19 | Nithya Sree S.K | Public Relations | Associate | II | [https://eliteclub-rec.netlify.app/members/nithya-sree-sk](https://eliteclub-rec.netlify.app/members/nithya-sree-sk) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1279 | **PASS** |
| 20 | Abirami G | Public Relations | Associate | II | [https://eliteclub-rec.netlify.app/members/abirami-g](https://eliteclub-rec.netlify.app/members/abirami-g) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1515 | **PASS** |
| 21 | Katrina Maria Arul | Public Relations | Associate | II | [https://eliteclub-rec.netlify.app/members/katrina-maria-arul](https://eliteclub-rec.netlify.app/members/katrina-maria-arul) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1573 | **PASS** |
| 22 | Rohith Balaji S | Media | Associate | II | [https://eliteclub-rec.netlify.app/members/rohith-balaji-s](https://eliteclub-rec.netlify.app/members/rohith-balaji-s) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1564 | **PASS** |
| 23 | Pradeep NL | Media | Associate | II | [https://eliteclub-rec.netlify.app/members/pradeep-nl](https://eliteclub-rec.netlify.app/members/pradeep-nl) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1686 | **PASS** |
| 24 | Nithish K | Media | Associate | II | [https://eliteclub-rec.netlify.app/members/nithish-k](https://eliteclub-rec.netlify.app/members/nithish-k) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1533 | **PASS** |
| 25 | Chithra S P | Media | Associate | II | [https://eliteclub-rec.netlify.app/members/chithra-s-p](https://eliteclub-rec.netlify.app/members/chithra-s-p) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1600 | **PASS** |
| 26 | Kayalvizhi V | Media | Associate | II | [https://eliteclub-rec.netlify.app/members/kayalvizhi-v](https://eliteclub-rec.netlify.app/members/kayalvizhi-v) | 200 | OK | All 4 | OK | OK/OK | 0/0 | 1627 | **PASS** |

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

- **Live URL:** [https://eliteclub-rec.netlify.app/members/gopinath-u](https://eliteclub-rec.netlify.app/members/gopinath-u)
- **HTTP:** `200` · **Index:** `ELITE MEMBER / 005` (OK)
- **Biography Paragraphs:** `6` (expected `6`)
- **Skill Chips:** `11` (expected `11`)
- **Canonical URL:** `https://eliteclub-rec.netlify.app/members/gopinath-u`
- **`Person` JSON-LD:** Valid (`Gopinath U`)
- **Result:** **PASS**

---

## 5. Failures Detail

- **https://eliteclub-rec.netlify.app/**: status=200, console=[], failed=[], overflow=false/false, brokenImgs=1
- **https://eliteclub-rec.netlify.app/activities**: status=200, console=[], failed=[], overflow=false/false, brokenImgs=1
