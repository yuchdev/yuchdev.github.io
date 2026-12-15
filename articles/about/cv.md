---
geometry: margin=2cm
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

# Yurii Cherkasov

## Curriculum Vitae - Senior/Staff/Principal Software Engineer - Technical Lead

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

# Overview

I've spent nearly two decades as a Software Engineer and Technical Lead, designing enterprise-grade backend systems, distributed platforms, and high-performance applications across anti-malware, finance, embedded systems, and medtech.
Much of my career has revolved around performance — making systems actually run faster, not just look good in design docs.
Sometimes that meant reshaping systems entirely and achieving 3–5x improvements.
Those are still some of my favorite achievements.

Part of my work lives at the nanosecond scale, where details matter. 
I've done low-level tuning, lock-free algorithms, and architecture-specific optimizations - 
the kind where you really feel the hardware pushing back.

At the same time, I'm comfortable operating higher up the stack: system design, analytics, 
building systems that stay predictable under real load,
and CI/CD pipelines to reliably test and measure them.

I have worked across the full SDLC, including architecture design,
implementation, production support, CI/CD, technical leadership,
Agile/Scrum processes, mentoring, and maintenance of large enterprise
systems.

Beyond my professional work, I enjoy building open-source tools and educational resources. Some of these projects are actively used by the community. Here are a few that I'm particularly proud of:

* [Cross-platform SDK](https://github.com/yuchdev/SmbiosSdk) for working with BIOS data
* [Educational Material on C++](https://github.com/yuchdev/cpp) for Advanced C++ courses, which I develop and maintain
* [Comprehensive C++ Books Catalog](https://github.com/yuchdev/CppBooks), which I created and maintain as a resource for C++ enthusiasts
* [Low-latency C++ URL shortener](https://github.com/yuchdev/UrlShortener)
* [Encrypted Information Detection](https://github.com/yuchdev/EncryptionDetect), a tool for detecting encrypted information on drives or networks
* [Code generator](https://github.com/yuchdev/code_generator) for C++ and Java

---

# Professional skills

## Extensive experience in C/C++ (including C++14/17, STL, and templates)

* Deep knowledge of generic C++ and Standard Library
* Concurrency, lock-free, and IPC
* Boost (general-purpose libraries, networking, and metaprogramming)
* Qt5, QtLinguist, Qt Installer Framework
* OpenCV and NVIDIA CUDA
* Cross-platform development — one of my most valuable skills
* Technical writing and C++ educational content

## Solid experience with Python

* Django and Flask REST Frameworks
* FastAPI and web-development
* PyQt5, developing complex desktop applications in Python
* Complex CI/CD pipeline automation. Given enough Python, I can automate practically anything
* AI/ML/DataMining tooling

## Strong experience in Java backend development

* Core Java 11+
* Multithreading and concurrency
* JVM-based backend services
* REST API development
* Java-based CI/CD and enterprise integration
* Build systems: Maven, Gradle

## Unix development

* POSIX, pthreads
* Traditional Unix Toolchains: Scripting (bash), Building (GCC,
  Makefiles), Debugging (gdb)
* Modern Unix Tools: Profiling (perf, Valgrind), Containerization
  (Docker), Virtualization (KVM, Xen)

## Windows development

* Windows API, multithreading, services, COM and RPC
* Low-level development, exploit guards, system hooks
* WinDbg usage and crash-dump analysis

## DevOps skills

* Continuous Integration and Delivery combining TeamCity, GitHub Actions, and Python
* Git(Hub): Version control, Branch and Release Management
* Docker and general workflow automation on Linux
* AWS, deployment and management tools
* MS Server-Side Technologies: Active Directory, Hyper-V Server, Docker for Windows

## General skills

* Modern Object-Oriented Analysis and Design
* XML/XSL/XSD libraries and XPath queries
* Working knowledge of database development
* Version control, Bug Tracking and Continuous Integration: Git, SVN, Jira, TeamCity

# Working Experience

## 12.2023 — present

### Glorium Technologies — Software Service Company

[https://gloriumtech.com/](https://gloriumtech.com/)

*Position:* Senior Software Developer/Consultant

I've worked on several medtech and embedded products, with a particular focus on computer vision using OpenCV and NVIDIA CUDA. Much of my work involves high-performance parallel computing and optimization on GPUs and multithreaded systems.

* Digital Pathology Scanner. A high-performance image-processing and rendering server for digital pathology scanners, accelerated with NVIDIA CUDA. I ported core libraries and SDK components from Windows to Linux, worked on cross-platform compatibility and performance, and designed CI pipelines and automated packaging, including publishing deliverables to Artifactory. Resolved multiple production issues during work on Tier-3 support, including the critical one, a crash that randomly reproduced on multiple deployment sites for more than a year.
* Embedded IoT Aggregator. This Strato Pi-powered device (an industrial IoT platform based on Raspberry Pi) collects data from sensors and other devices, stores it in a local database, and sends it to the cloud for processing. I also designed and implemented CI pipelines using internal Python-based DevOps tools and Jenkins, TeamCity, or GitHub Actions, depending on the customer's requirements. My responsibilities included DevOps work across multiple projects. Migrated the storage layer from MongoDB to SQLite with JSONB, which let us drop the Mongo daemons entirely. On the embedded targets this project runs on, that cut system memory consumption by roughly 100-200MB RAM, which was critical headroom on constrained hardware, and improved overall speed by removing the IPC overhead of talking to a separate database process.

*Programming languages, products and technologies:* C++17, Python,
OpenCV, NVIDIA CUDA, C#, .NET 8.0, Jenkins, TeamCity

## 01.2024 — 12.2024

### Empeek — MedTech Software Consulting Company

[https://empeek.com/](https://empeek.com/)

*Position:* Senior Software Developer/Consultant (part-time)

Participated in medical devices development, including a medical imaging system and eye video recognition. I helped with bug fixing, Computer Vision, CI/CD pipeline. Resolved several long-standing race conditions and deadlocks that had resisted earlier debugging attempts, using Valgrind (Helgrind/DRD) to pinpoint the exact data races, and redesigned the affected components around a lock-free approach to eliminate the class of bugs rather than patch individual symptoms.

*Programming languages, products and technologies:* C++, OpenCV, NVIDIA CUDA, Python, PyQt, GitHub Actions

## 07.2022 — 02.2024

### Subjective Agency — Non-commercial Ukrainian organization

[https://wapaganda.subjective.agency/](https://wapaganda.subjective.agency/)

*Position:* Lead Backend Developer

Since the beginning of Russia's full-scale invasion of Ukraine in February 2022, I have dedicated part of my work to supporting my country. I contributed to offensive security solutions in the context of DDoS-related cyber operations. Most of my time, however, went into an open web service collecting information about pro-war propagandists and war criminals.

As Lead Backend Developer, I took responsibility for implementing the backend infrastructure with Django REST Framework: designing APIs, managing the database, and securing the service. I also contributed to frontend features using JavaScript and React.

*Programming languages, products and technologies:* Python, PyQt, Django REST Framework, JavaScript, React, AWS

## 05.2022 — 09.2022

### RoboAuto — Robotics startup

[https://roboauto.cz/](https://roboauto.cz/)

*Position:* Consultant

As a contractor, I was involved in a project for a Czech startup aimed
at enhancing the Continuous Integration (CI) process of their RISC-V SDK
project. My primary objective was to optimize the build infrastructure
and automate the CI pipeline, contributing to improved efficiency and
codebase maintenance.

*Programming languages, products and technologies:* C++17, Python, SystemC, CMake, Google Test, GitLab CI

## 09.2018 — 03.2022

### Vektor T13 Technologies — IT Security startup

[https://antidetect.online/](https://antidetect.online/)

*Position:* Lead C++ Developer

At this startup, I worked on two very different products:

* IP Auditor. An anti-fraud system that audits IP addresses and reports geographic locations, connection details, and potential threats. I worked on the server side and built an Anti-Fraud API Aggregator that collected information about requested IP addresses from multiple third-party APIs. I also implemented services on AWS for the production API and CI infrastructure, using Python for scripting and automation.
* VirtualBox Antidetect Edition. We built a hardened edition of the open-source [VirtualBox virtualization platform](https://www.virtualbox.org/wiki/Virtualization), adding security and privacy features. I developed a cross-platform build toolchain and contributed to the project's documentation and community.

*Programming languages, products and technologies:* C, C++14, Qt5, Python, PyQt, Django REST Framework, CMake, TeamCity, AWS

## 09.2019 — 12.2019

### Massive — Distributed cloud computing service provider

[https://www.joinmassive.com](https://www.joinmassive.com)

*Position:* Senior Software Engineer

I worked on a cross-platform Windows/macOS SDK for an alternative application monetization platform. The idea was to help developers earn revenue from free applications without relying entirely on traditional advertising.

My main contribution was to improve the development workflow: I created a unified process for building, signing, and packaging the application, and implemented a CI pipeline using AWS services.

*Programming languages, products and technologies:* C++14, Python,
JavaScript, CMake, AWS API, Google Test

## 10.2014 — 07.2018

### WebGear Services (Trademark CyberYozh) — Internet privacy startup

[https://cyberyozh.com](https://cyberyozh.com)

*Position:* Senior Software Engineer

This was the stage of my career when I moved from large corporations to smaller startups, bringing enterprise engineering experience into teams where many things had to be built from scratch. Although my role was primarily technical rather than managerial, I took responsibility for architecture and for establishing development processes, including Continuous Integration (CI) and Quality Assurance (QA).

Projects:

* VPN Client with Traffic Leakage Protection. I played a leading role in developing a privacy-focused VPN client and implementing mechanisms to prevent traffic leaks.
* Emergency Data Erasure System. I contributed to a system designed to destroy sensitive data in the event of a compromise, making it unrecoverable. Our work focused on reliable erasure mechanisms and data security.

*Programming languages, products and technologies:* C++, Boost, Qt5,
Python, Windows RAS API, REST API, CMake, TeamCity

## 11.2012 — 09.2014

### Deutsche Bank — Global investment bank

[http://db.com](http://db.com)

*Position:* Software Engineer

At Deutsche Bank, I worked on distributed trading and risk-management systems where latency, reliability, and regulatory requirements mattered every day. My work spanned Java backend services and performance-critical C++ components, including concurrent processing, messaging, analytics pipelines, Oracle integration, internal REST services, CI/CD, and production support.

* RAPID Project. A distributed trading platform combining Java backend services with performance-critical C++ components and sub-20-microsecond execution latency. I worked on messaging infrastructure, service integration, and trading-workflow performance. The work involved multithreading, lock-free algorithms, and concurrency techniques to reduce contention and improve throughput and predictability under heavy market load. 
* RMS Project. An enterprise risk-management platform built around distributed Java backend services, analytics engines, and Oracle-based data processing. I worked on computation services, integration modules, distributed pipelines, and internal REST communication. I introduced custom memory arenas in place of general-purpose allocation on the hot path, which cut heap fragmentation and, in some allocation-heavy scenarios, reduced memory consumption by an order of magnitude. I also improved CI/CD and development workflows with TeamCity and automation tools.

*Programming languages, products and technologies:* C++11, Boost, ACE,
Java, MS Excel/VBA, Python, XML/XSL/XPath, CppUnit, Oracle 11g, TeamCity, REST API

## 07.2011 — 08.2012

### Numerix LLC — analytics provider for derivatives and financial products.

[http://numerix.com](http://numerix.com)

*Position:* Software Developer

At Numerix, I worked on CrossAsset, a platform for structuring, pricing, and risk-managing derivatives, accessible through Excel add-ins and C++, C#, or Java APIs.

One achievement I'm still particularly proud of was a reported 450% performance increase in the platform's internal database, achieved through system-level optimizations using Windows and POSIX APIs. I also introduced Python-based black-box testing to the team, expanding test coverage and strengthening QA automation.

*Programming languages, products and technologies:* C++, Python, Excel, COM API, WinAPI, POSIX API, Valgrind

## 01.2010 — 07.2011

### Wärtsilä (former Transas) — world-leading developer of marine and aviation onboard equipment

[https://www.wartsila.com/](https://www.wartsila.com/)

*Position:* Software Developer

*Projects:*

* Gravity Project. I helped design and develop ground equipment and onboard software for wildfire-monitoring drones. In Java, I built a GUI and GIS (Geographic Information System) for visualizing and analyzing collected data, and I worked on ground-control and onboard components in C/C++. My involvement covered the development lifecycle — application design, bug fixing, unit tests, code reviews, and even test flights.
* Xlib Event Recorder. I developed an X Window event-logging module for a complex monitoring system using the Xlib API, making it possible to track and analyze system events. I also worked on improvements to the CI pipeline.

*Programming languages, products and technologies:* C/C++, Java SE,
Python, Autotools, CMake, XML/XSL/XPath, Google Test, TeamCity

## 07.2006 — 07.2009

### Doctor Web — Developer of anti-malware and security solutions

[http://www.drweb.com](http://www.drweb.com)

*Position:* Junior Software Engineer

My career as a Software Engineer began at Dr.Web. I was eager to gain hands-on experience across the entire software development lifecycle, and looking back, I got exactly what I had hoped for: involvement from design and implementation through testing and release.

*Projects:*

* Doctor Web Security Space. I worked on a multi-module anti-malware solution for workstations and small servers. I started with GUI development, learning to think about software from the user's perspective, and later moved into other components, including a C++ SQLite library and an asynchronous RPC server for Windows.
* Doctor Web Updater. I developed a cross-platform update module for products ranging from Windows anti-malware applications to server-scale solutions for Internet Service Providers (ISPs). The update service was built with C++ and Boost, with embedded Lua handling configurable business logic.

*Programming languages, products and technologies:* C, C++, Lua, MFC,
WTL, Watcom

---

# Education

Degree in Software Engineering, Saint Petersburg State Polytechnic
University, Faculty of Management & Information Technologies, 2010

Highest average grade in my group; participated in student conferences and contributed to publications.
