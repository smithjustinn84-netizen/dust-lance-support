# Dust Lance

[![Kite, Bull and Pike crossing Kestrel Basin](img/company.webp)](https://smithjustinn84-netizen.github.io/dust-lance-support/)

Command three mechs in short, real-time battles on iPhone and iPad. Pause at Switchback, put Bull in the line of fire and send Kite around the ridge. When the enemy turns, Pike has a clear shot. Six contracts cross Kestrel Basin and four more the frozen moon Lantern, with three battlefields each.

[Watch the fight](https://smithjustinn84-netizen.github.io/dust-lance-support/#battle) · [Join the TestFlight beta](https://smithjustinn84-netizen.github.io/dust-lance-support/#beta) · [Read the playing guide](https://smithjustinn84-netizen.github.io/dust-lance-support/guide/) · [Meet the team](https://smithjustinn84-netizen.github.io/dust-lance-support/team/)

## Get help

For private beta feedback, take a screenshot in the game and share it through TestFlight. For a public report, [check existing issues](https://github.com/smithjustinn84-netizen/dust-lance-support/issues) or [open an issue](https://github.com/smithjustinn84-netizen/dust-lance-support/issues/new). Include your device, OS version, contract and battlefield, what you expected and what happened. Leave out personal details.

[Privacy policy and beta removal](https://smithjustinn84-netizen.github.io/dust-lance-support/privacy/#beta)

## Work on the website

This repository contains the public site and issue tracker. GitHub Pages serves the files from `main` without a build step. A push to that branch publishes the site.

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open [the local site](http://127.0.0.1:8000/). Check the home page, [guide](guide/index.html), [team](team/index.html) and [privacy page](privacy/index.html) at phone and desktop widths.

- Don't edit `guide/` here. It is made from the game's guide by `dust-lance-godot/guide/website.py` in the dustlance repository, with its own styles, and running that again replaces the folder.
- Keep the headers of the other three pages in sync, and run that script after changing them. When changing [style.css](style.css), bump the stylesheet query on those three pages to avoid stale cached styles.
- The same script renews the framed screenshots, the story picture and the Switchback clip. `dust-lance-godot/guide/README.md` in the dustlance repository has the commands. Write the picture descriptions in [index.html](index.html) by hand.
- The Play button over the clip covers the game's own Pause button. When the fight screen changes, check its place in `.phone button`.
- Test Play, Pause and Resume in the Switchback clip. With reduced motion enabled the clip should wait for Play.
- Swipe the screenshots, then open one and try the arrow keys and Escape. [gallery.js](gallery.js) enhances ordinary image links.
- Check the beta and removal forms without submitting real addresses. Local previews use the live Google Form.

## Maintain the beta list

Both forms post to **Dust Lance beta** in Google Forms. The owner can review submissions under **Responses**. Keep the email field (`entry.847928032`) and request field (`entry.595278182`, exactly `Join` or `Remove`) in sync on the home and privacy pages. Keep responses private.

Before sending TestFlight invitations, exclude anyone whose latest request was Remove and delete their earlier answers.

Barlow is licensed under the [SIL Open Font License](fonts/OFL.txt). Game art and text © 2026 Justin Smith.
