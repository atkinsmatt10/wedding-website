# Nicole & Matt’s wedding archive

[View the wedding archive](https://www.nicolematt.com/)

The archived invitation, schedule, FAQ and photo album are in `site/`. The browser loads the images, fonts, CSS and gallery script from that directory. No database, API keys or build step are needed.

## Local preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory site` and open [the local preview](http://127.0.0.1:8000/).

## Hosting

Vercel publishes only `site/`. The repository’s `vercel.json` selects the static output directory and sets the response headers. Keep scripts, styles, fonts and images local so the content security policy allows them.

The RSVP form and dynamic routes are retired. The [former Next.js site](https://github.com/atkinsmatt10/wedding-website/tree/b3cedb0c0302406f0ec0077817e60b046857ee6a) is available in Git history.
