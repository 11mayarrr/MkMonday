# MkMonday: Event Teaser Page

An interactive teaser page for the **Monday Gathering** ("Ithnayniyya"), an internal-communication event of the Marketing Club at King Saud University. Instead of a flat poster, the invitation is a playful "leaked secret file" experience that runs inside a simulated iPhone.

## The experience

1. The visitor sees an iPhone lock screen (Face ID, weather widget, calendar notification).
2. They open a "restricted" folder in the Files app and pass a simulated passcode prompt.
3. The leaked announcement reveals the event: **Monday, 7 December, 8:00 PM**.
4. Extras: countdown to the event, add-to-calendar (Google Calendar or a downloadable calendar file), a photo gallery, and a camera screen with an alarm at the end.

The page is in Arabic (RTL) and designed mobile-first.

## Tech

- A single static `index.html` with inline JavaScript, no build step and no backend.
- Tailwind CSS (`tailwind.css`, prebuilt).
- Fonts: IBM Plex Sans Arabic (Google Fonts).
- Media (photos, video, logos) in `media/`.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Best viewed on a phone or in a mobile viewport.

## Project structure

```
index.html     page markup, styles and behavior
tailwind.css   compiled Tailwind utilities
media/         images, poster, video and logos
```

## Notes

- The passcode screen is purely cosmetic; nothing is stored or transmitted.
- Logos and event photos belong to the Marketing Club.
