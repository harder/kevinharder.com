---
title: Building an Advent calendar for my kids
summary: How a Christmas idea for my family became DayDropCal, an open-source calendar I built with help from AI coding agents.
published: '2026-12-02'
draft: true
---

I wanted to do something a little different for my kids this Christmas. As they get older and everyone has their own schedule, it takes a little more planning to share the small moments I used to take for granted. I thought it would be fun to give each of them an Advent calendar with something picked out just for them. I’m a software developer, so of course I built an app for it. I called it DayDropCal.

## What’s behind the door?

From December 1 through Christmas Eve, a new door opens each day. Behind it might be a photo from a road trip, a song that reminds me of one of the kids, or a clue about where to find a gift. I can put a few things behind the same door. A set of vacation photos can lead into a trivia question about the trip, with one more memory waiting on the other side of the right answer.

A riddle can unlock a gift card, and I can give someone another shot if they run out of guesses. Some days, a funny photo or a few words from Dad are plenty.

<figure class="site-history-snapshot">

![Numbered doors in the DayDropCal public demo.](../../assets/images/projects/daydropcal.webp)

<figcaption>The DayDropCal public demo uses fictional content.</figcaption>
</figure>

## A few days at a time

I knew I’d have a hard time coming up with 24 surprises for each kid before December 1. With DayDropCal I can publish a couple of days and keep adding to the calendar as December goes along. The kids see all 24 doors from the start, so which ones I’ve finished stays a surprise.

I wanted opening a door to be about as easy as opening a text. Each recipient signs in with a link sent to their email. They can also install the calendar on their phone and turn on daily reminders.

## What I built it with

The public site is static. The calendar itself is a Vue app backed by ASP.NET Core on .NET 10. It runs on Azure Container Apps and uses Blob Storage for the calendar content, photos, and each recipient’s progress. Resend handles email, Web Push handles reminders, and GitHub Actions runs the builds and tests and publishes releases.

Blob Storage gave me a place to keep the content and progress together without setting up a separate database. The public demo uses fictional content, and the same app can run as a separate, private instance for a family. I put together an Azure deployment template and setup guides, including one an AI coding agent can follow with you. [Azure setup guide](https://daydropcal.com/setup)

## Building it with AI

I wanted to see how AI coding agents would fit into a whole project, from an idea I could describe to something I could open on my phone. I used them to build features, write integration tests, review the architecture and security, draft docs, and exercise the deployed app in a browser. On a few of the more involved changes, I asked Claude for an independent review.

I could get something onto my phone quickly. Then I started making the actual calendars and found mobile friction, stale pages from browser caching, and problems with saving content. The automated tests were useful, and making a calendar the way I planned to use it showed me where the experience still got in the way.

## Try it yourself

I built DayDropCal for my family and released it under the MIT license in case other families want to make something of their own. The public demo is open to anyone and needs no account. There’s a setup guide if you want to run a private instance, and suggestions, bug reports, and contributions are welcome. [DayDropCal website](https://daydropcal.com/) · [Try the demo](https://daydropcal.com/demo) · [Source and issues on GitHub](https://github.com/harder-labs/daydropcal)

I’m looking forward to seeing what the kids think over the next few weeks. I hope a few other families have fun with it too.

Merry Christmas!
