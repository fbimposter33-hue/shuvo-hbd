# 🎂 SHUVO HBD — a little film

A cinematic birthday film you can personalise and share as a single link.
Live: **https://shuvo-hbd.vercel.app**

![Preview](media/preview.jpg)

## What it does

Fill in a name, a message and a date — the site packs everything into one
shareable `?z=` link (no server, no database). The recipient opens the link
and watches a four-act film: a Cupid bow strikes a heart, a rush of colour,
a kinetic wish, and a tree that blooms into heart balloons.

- 🌐 Film in **Bengali or English**
- 🎉 **Occasions:** Birthday, Anniversary, Eid, New Year, Valentine's
- 🔒 Optional **countdown lock** — the film opens only on the day
- 💌 Secret message hidden in the tree, ready-made message templates
- 🎬 3 film styles (hearts / stars / flowers) × 7 themes
- ✨ Surprises menu: cake with blowable candles, balloon pop, scratch card,
  gift box, letter, wish lanterns, fireworks, "তুমি এতদিন", birth flower &
  stone, compliments, memory polaroids, photo slideshow, keepsake poster
- 💬 Recipients can send a **WhatsApp thank-you** back (optional number)
- 🔗 WhatsApp shares use `/api/share`, so the preview shows the
  recipient's own name; a QR code is generated with every link
- 📊 Privacy-friendly analytics (GA4 + GoatCounter) — names and messages
  from links are never sent to analytics

## Tech

Vanilla JS + GSAP on one canvas, built with Vite. No framework, no backend —
the only server code is the tiny `api/share.js` Vercel function for previews.

```bash
npm install
npm run dev      # local dev
npm run build    # production build (Vercel runs this)
```

## Credits

Developed by **Shuvo Ahmed** — forked from HBD-Web and extended with
occasions, personalised previews, poster, slideshow and thank-you features.
