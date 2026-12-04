---
title: KevinHarder.com, from hand-written HTML to Astro
summary: A look back at my little corner of the web, from writing HTML by hand to building the site with Astro.
published: '2026-12-02'
---

I started KevinHarder.com in the early 2000s by writing the HTML myself. I wanted a little corner of the web that I could make my own. Over the years it’s been a place to keep friends and family in the loop, write about software, and share things I’ve built.

## The early years

The oldest Wayback capture I found is from July 2001. It shows a Register.com starter template with the sample text still in place. By March 2004 there’s a welcome page with my name on it and a promise of more to come.

<figure class="site-history-snapshot">

![A plain white homepage with a maroon welcome heading and a photo of a space shuttle launch.](../../assets/images/site-history/march-2004-html.jpg)

<figcaption>March 2004 · The hand-written welcome page</figcaption>
</figure>

I tried DotNetNuke as a way to run the site on .NET. By June 2004 the homepage linked to my blog, a message board, a photo gallery, and wedding information. Around that time I added a dynamic blog using Scott Watermasysk’s .Text and used Jason Alexander’s nGallery for photos. Both were open-source ASP.NET projects. This was the C# and .NET era of the site, with pages rendered on the server so I could publish a post or add photos without editing the HTML by hand. [.Text and nGallery history](https://www.red-gate.com/simple-talk/opinion/geek-of-the-week/geek-of-the-week-rob-howard/)

<figure class="site-history-snapshot">

![The DotNetNuke homepage with tabs for Web Logs, Message Board, Photo Gallery, and Wedding, above a three-column layout.](../../assets/images/site-history/june-2004-dotnetnuke.jpg)

<figcaption>June 2004 · The DotNetNuke homepage, replayed with the surviving graphics and styles</figcaption>
</figure>

## Dogfooding Community Server

I started contributing to the open-source .Text project, which caught Scott Watermasysk’s attention. We met at a .NET conference around the time he was starting Telligent with Jason Alexander and Rob Howard.

Community Server brought .Text, nGallery, and the open-source ASP.NET Forums together. I worked on Community Server 1.0 as an outside contributor, mostly on the blogging features and migration tools for bringing content over from .Text and other blogging platforms. The March 2005 homepage already linked to some Community Server add-ons I’d built. [Community Server 1.0 release](https://learn.microsoft.com/en-us/archive/blogs/gduthie/community-server-1-0-released)

<figure class="site-history-snapshot">

![Firefox on Windows XP showing KevinHarder.com, a sunset in the sidebar, and posts dated January 2005.](../../assets/images/site-history/jan-2005-community-server.jpg)

<figcaption>January 2005 · My blog running an early build of Community Server in Firefox</figcaption>
</figure>

The team invited me to join soon after. I started on June 1, 2005, as Telligent’s 14th employee and moved to Dallas to work at headquarters. I worked on Community Server 1.1 as part of the core product team. We added wikis and other community features over the years.

We shared the Community Server source code and accepted contributions. Developers could use it for free for many personal and organizational projects, including user groups and nonprofits. I moved KevinHarder.com to Community Server and used it for several years. It was my place to dogfood what we were building. The February 2006 homepage was running Community Server 2.0, and by July 2007 the blog was at `/blog/`. It’s fun to see that URL come around again.

By 2008, Telligent was putting more emphasis on enterprise customers, and in May 2009 the company changed CEOs. From inside the team, I saw the company share less of the source and narrow the options for people who wanted to run Community Server for free. [Telligent’s 2008 enterprise announcement](https://www.pr.com/press-release/89455) · [May 2009 leadership announcement](https://customerthink.com/patrick_brandt_joins_telligent_as_chief_executive_officer/)

## Graffiti CMS and Orchard

While I was at Telligent, I moved from the Community Server team to help build Graffiti CMS. Graffiti was a smaller publishing system for people who wanted to run a blog or a content-driven site on .NET. It aimed to make setup and everyday publishing approachable, while giving developers room to customize what the site could do.

The part that excited me was how we kept the core focused and made it extensible. Themes could change the look of a site, widgets could add pieces to a page, and plug-ins could respond to events as content was saved or rendered. Graffiti had an integrated marketplace where people could find extensions and themes. That gave a small site room to grow without asking every publisher to start with every possible feature.

When I migrated my own blog from Community Server in March 2008, I brought my Gulf Coasting theme with me. I built a Blog Extensions plug-in for features we had deliberately left out of the core, including trackbacks, pingbacks, a comments RSS feed, and update notifications. I also worked on a photo gallery plug-in that could use pictures uploaded to the site or stored on Flickr. We added events to Graffiti’s first service pack to make those kinds of extensions possible, and released the Blog Extensions source so other developers could learn from it and contribute.

That combination of approachable publishing and an ecosystem of extensions is where I saw Graffiti’s potential. A person could start with a simple site, then make it their own as their needs grew. The community was already building on it, and I enjoyed seeing what developers made with the platform. Telligent later released Graffiti as open source. [Graffiti CMS source](https://github.com/harder/GraffitiCMS)

<div class="site-history-snapshots">

<figure class="site-history-snapshot">

![Telligent’s Graffiti CMS product site with a spray-can logo and a Simple Setup banner.](../../assets/images/site-history/graffiti-product-homepage.png)

<figcaption>Telligent’s product site in the Graffiti CMS 1.0 era</figcaption>
</figure>

<figure class="site-history-snapshot">

![KevinHarder.com on Graffiti CMS, with a sunset header, blog navigation, and a tag cloud.](../../assets/images/site-history/kevinharder-graffiti.png)

<figcaption>KevinHarder.com on Graffiti CMS with the Gulf Coasting theme</figcaption>
</figure>

</div>

After I left Telligent in 2010 and work on Graffiti wound down, I tried Orchard. It was a promising new open-source CMS built on ASP.NET MVC, with developers from Microsoft contributing to it. The January 2013 snapshot shows what I had running on Orchard, with recent posts, tags, and tweets on the homepage. [Orchard at MIX11](https://news.microsoft.com/speeches/dean-hachamovitch-scott-guthrie-and-steven-sinofsky-mix11-keynote-day-1/)

<figure class="site-history-snapshot">

![KevinHarder.com running Orchard, with a black background and large Home, Blog, Photos, and Projects links.](../../assets/images/site-history/jan-2013-orchard.jpg)

<figcaption>January 2013 · The Orchard homepage with partial styles and graphics from the archive</figcaption>
</figure>

## Back to hand-written HTML

Eventually I decided a database and a CMS were more than I needed for a personal site, so I went back to writing static HTML by hand. A 2017 snapshot shows the Metro-style homepage from that stretch.

<figure class="site-history-snapshot">

![The Metro-style homepage with an orange Kevin Harder heading and colorful square tiles on a dark background.](../../assets/images/site-history/mar-2017-metro.jpg)

<figcaption>March 2017 · The Metro-style homepage, replayed with the surviving assets</figcaption>
</figure>

In 2022 I put a redesign in GitHub. The homepage greeted visitors with a Commodore-style `READY.` prompt and split the rest of the page into professional and personal sections. In 2024 I took it in a space-themed direction, with NASA/JPL travel-poster art, _My Odyssey_, and a career timeline. Both redesigns were still built from HTML and CSS.

<div class="site-history-snapshots">

<figure class="site-history-snapshot">

![The Commodore-inspired homepage with a blue screen, a READY prompt, and a sidebar of links.](../../assets/images/site-history/nov-2022-commodore.jpg)

<figcaption>November 2022 · The Commodore-inspired redesign</figcaption>
</figure>

<figure class="site-history-snapshot">

![The space-themed homepage with Kevin Harder over an illustrated planet landscape.](../../assets/images/site-history/nov-2024-space.jpg)

<figcaption>November 2024 · The space-themed static site</figcaption>
</figure>

</div>

## Building with Astro

I moved the site to Astro in February 2026. Today the browser still gets static HTML, but the pages share a layout and Astro takes care of building the routes and optimizing images. The Projects section and this blog both use content collections. I can add a Markdown file and let the build update the listings, the individual page, and, for a blog post, the RSS feed.

<figure class="site-history-snapshot">

![The early Astro homepage in dark mode with the Grand Tour poster alongside the introduction.](../../assets/images/site-history/feb-2026-astro.jpg)

<figcaption>February 2026 · The first Astro redesign</figcaption>
</figure>

I still like having a place on the web where I can put things I care about. It’s a little easier to keep it current now. [KevinHarder.com project page](/projects/kevinharder-com/) · [Subscribe via RSS](/rss.xml)
