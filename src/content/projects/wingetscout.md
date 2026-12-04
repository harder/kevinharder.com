---
title: WinGetScout
summary: A terminal app for finding, installing, and updating Windows packages with WinGet.
order: 30
cover:
  image: ../../assets/images/projects/wingetscout.png
  alt: WinGetScout showing package search results and details for a selected Windows app.
links:
  - label: Visit WinGetScout
    href: https://wingetscout.com/
  - label: View the source on GitHub
    href: https://github.com/harder/wingetscout
---

I started WinGetScout to see what I could build with C#, Native AOT, and [Terminal.Gui](/projects/terminal-gui/). It grew into a keyboard-driven way to browse packages, check what’s installed, and review a batch of upgrades before applying them.

It uses the WinGet COM API when available and can fall back to the `winget` command line.
