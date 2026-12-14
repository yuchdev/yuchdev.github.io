---
geometry: margin=1cm
fontsize: 11pt
colorlinks: true
linkcolor: blue
urlcolor: blue
header-includes: |
 \usepackage[default]{sourcesans}
 \usepackage[normalem]{ulem}
 \AtBeginDocument{
 \renewcommand{\UrlFont}{\color{blue}\uline}
 \let\cvoriginalhref\href
 \renewcommand{\href}[2]{\cvoriginalhref{#1}{\uline{#2}}}
 }
---

<head>
<meta name="geometry" content="margin=2cm">
<meta name="fontsize" content="11pt">
<meta name="fontfamily" content="sourcesans">
<meta name="fontfamilyoptions" content="default">
<meta name="colorlinks" content="true">
<meta name="linkcolor" content="blue">
<meta name="urlcolor" content="blue">
</head>

# Yurii Cherkasov - Curriculum Vitae - Brief Version

## Senior Software Engineer - Technical Lead

<table style="display: table !important; width: 100% !important; table-layout: fixed; border: none; border-collapse: collapse;">
  <colgroup>
    <col style="width: 30%;">
    <col style="width: 70%;">
  </colgroup>
  <tbody>
    <tr style="background: transparent;">
      <td style="border: none; padding: 0 1.5em 0.5em 0; vertical-align: top;"><strong>E-mail:</strong></td>
      <td style="border: none; padding: 0 0 0.5em;"><a href="mailto:yurii.cherkasov@pm.me">yurii.cherkasov@protonmail.com</a></td>
    </tr>
    <tr style="background: transparent;">
      <td style="border: none; padding: 0 1.5em 0.5em 0; vertical-align: top;"><strong>Phone:</strong></td>
      <td style="border: none; padding: 0 0 0.5em; white-space: nowrap;">+380 (97) 2849791<br>+84 (83) 9052141</td>
    </tr>
    <tr style="background: transparent;">
      <td style="border: none; padding: 0 1.5em 0.5em 0; vertical-align: top;"><strong>Citizenship:</strong></td>
      <td style="border: none; padding: 0 0 0.5em;">Ukraine</td>
    </tr>
    <tr style="background: transparent;">
      <td style="border: none; padding: 0 1.5em 0.5em 0; vertical-align: top;"><strong>Location:</strong></td>
      <td style="border: none; padding: 0 0 0.5em;">HCMC, Vietnam (UTC+7)</td>
    </tr>
    <tr style="background: transparent;">
      <td style="border: none; padding: 0 1.5em 0 0; vertical-align: top;"><strong>Birthdate:</strong></td>
      <td style="border: none; padding: 0;">21.05.1982</td>
    </tr>
  </tbody>
</table>

## A little about me

I've spent around 20 years building software across cybersecurity, finance, embedded systems, and medtech. Much of that time has gone into performance — making systems actually run faster, not just look good in design docs. Sometimes it meant rethinking an architecture and achieving 3-5× improvements. Those are still some of my favorite achievements. **A more detailed version of my CV is available** for exploring the projects and decisions behind this brief introduction, either upon request or on my [personal website](https://yuchdev.github.io/cv.html).

Part of my work lives at the nanosecond scale: low-level tuning, concurrency, lock-free algorithms, and the kind of optimization where you really feel the hardware pushing back. But I am just as comfortable stepping back to design a backend service, lead development, improve a build system, or make a CI pipeline reliable enough for the rest of the team to trust.

I like taking ownership of the whole engineering problem, not just the code assigned to me. I've worked across architecture, implementation, testing, production support, technical leadership, and mentoring — in large enterprises and in startups where much of the infrastructure had to be built from scratch.

## What I bring

- **C/C++ and systems engineering:** Modern C++ (14/17, STL, templates), Boost, Qt5, concurrency and lock-free, IPC, POSIX, Windows API, profiling (perf, Valgrind, WinDbg), and cross-platform development.
- **Backend engineering:** Java (11+) and Python; distributed services, REST APIs, database integration, asynchronous processing, and production reliability.
- **High-performance applications:** Computer vision with OpenCV, GPU acceleration with NVIDIA CUDA, embedded systems, and low-latency financial software.
- **Engineering infrastructure:** CMake, CI/CD, Python automation, TeamCity, Jenkins, GitHub Actions, Docker, and AWS deployment and management.
- **Technical leadership:** System design, Agile/Scrum processes, code reviews, knowledge sharing, and mentoring.

## Beyond the day job

I build open-source tools and educational resources because I enjoy learning and passing knowledge on. These include 

* [Advanced C++ educational material](https://github.com/yuchdev/cpp)
* [C++ books catalog](https://github.com/yuchdev/CppBooks)
* [Low-latency C++ URL shortener](https://github.com/yuchdev/UrlShortener)
* [Cross-platform SMBIOS SDK](https://github.com/yuchdev/SmbiosSdk)

Other tools collected on [my GitHub](https://github.com/yuchdev)

## Selected experience

**Glorium Technologies — Senior Software Developer / Consultant**  
*Dec 2023–present · Medtech and embedded systems*

I work on image-processing and embedded products, including a CUDA-accelerated digital pathology scanner. My contributions include porting SDK components from Windows to Linux, performance work, and designing automated build, packaging, and delivery pipelines. I have also worked on a Raspberry Pi-based industrial IoT aggregator, where migrating its storage layer from MongoDB to SQLite with JSONB cut memory consumption by roughly **~200MB** RAM — critical headroom on constrained embedded hardware.

**Subjective Agency — Lead Backend Developer**  
*Jul 2022–Feb 2024 · Ukrainian non-commercial organization*

Following Russia's full-scale invasion of Ukraine, I devoted part of my engineering work to supporting my country. I took responsibility for the backend of an open web service documenting pro-war propagandists and war criminals, building its Django REST APIs, database infrastructure, and security measures, and contributing to frontend features.

**Vektor T13 Technologies — Lead C++ Developer**  
*Sep 2018–Mar 2022 · Cybersecurity startup*

I developed backend services for an IP anti-fraud platform, integrating multiple third-party data sources and AWS infrastructure. I also worked on a privacy-focused, hardened edition of VirtualBox and created its cross-platform build toolchain.

**WebGear Services / CyberYozh — Senior Software Engineer**  
*Oct 2014–Jul 2018 · Internet privacy startup*

This was my move from large corporations into smaller teams. Beyond developing privacy and security products, including a VPN client and an emergency data-erasure system, I helped establish architecture, CI, and QA processes from scratch.

**Deutsche Bank — Software Engineer**  
*Nov 2012–Sep 2014 · Investment banking*

I worked on distributed Java/C++ trading and risk-management platforms, including a trading system with sub-20-microsecond execution latency. Introducing custom memory arenas on the hot path cut heap fragmentation and, in some scenarios, reduced memory consumption **by an order of magnitude**. It was an environment where concurrency, predictable performance, reliability, and production discipline were everyday concerns.

**Numerix — Software Developer**  
*Jul 2011–Aug 2012 · Financial analytics*

One result I'm still particularly proud of: a **450% performance increase** in an internal database through system-level optimization using Windows and POSIX APIs. I also introduced Python-based black-box testing to improve QA coverage.

**Earlier work and shorter engagements**<br>
At **Wärtsilä**, I developed drone ground and onboard software  — including GIS visualization and flight simulator. At **Doctor Web**, where my engineering career began, I worked on anti-malware components and a cross-platform updater. I also contributed to multiple contract-based position, mainly as CI/CD expert.

**Education**<br>
Software Engineering, Saint Petersburg State Polytechnic University (2010).
