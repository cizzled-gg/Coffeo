# Coffeo patch log

Every delivered patch has an id. The page top bar shows the page patch id and the engine patch id, so a screenshot tells which files are live. Sample ZIPs are content; they are listed only when they change.

| Patch | Engine | What changed |
|---|---|---|
| P001 | 1.0.0-alpha.1 | Step 1: ZIP and folder import, validation (spec 0.1), local storage (OPFS), fonts, still image layers, two safe UI properties, text site map, visitor and locked policies |
| P002 | 1.0.0-alpha.1 | Added the tile fit, clearer failure messages ("Nothing was changed"), second sample set (Sunset) |
| P003 | 1.0.0-alpha.2 | Every import failure now shows a message; version in the top bar; cache-busting; guard when the engine does not load |
| P004 | 1.0.0-alpha.3 | Video layers (pause off-screen or hidden tab, still frame under reduced motion, one video at a time), fonts in sample sets, Embers sample set |
| P005 | 1.0.0-alpha.3 | Patch ids shown on the page and in the engine; this log. No behaviour change. |
| P006 | 1.0.0-alpha.4 | Governor v0: watches frame times while a video plays; if more than a quarter of frames are slow for 4 seconds the video freezes on a still frame and retries later (30 s, doubling if it fails again). Optional on-screen readout with ?coffeo-debug. 'Copy performance report' button. |
| P007 | 1.0.0-alpha.5 | Import (ZIP or folder reading, checking, saving) now runs in a background worker (coffeo-worker.js) so big sets cannot freeze the page; falls back to the main thread if workers are unavailable. The performance report shows importMode. |
| P008 | 1.0.0-alpha.6 | Site readability limit: a site can cap how strong Style Set layers may be over a part of the page, in the script tag text (ui.chatbox=.chat-panel{layer-opacity:0-0.5}) or with data-coffeo-max-opacity on the element. Layers are lowered to the cap and the status line says so. Reference pages now cap the chat panel at 0.5. |
| P009 | 1.0.0-alpha.7 | Elements added after the page loads (new cards, chat messages) are themed too. The site names the parts of the page to watch with data-scope="main" on the script tag or data-coffeo-scope on an element; nothing is watched otherwise. Removed elements are forgotten. Reference pages gained Add a card / Remove last card buttons. |
| P010 | page only (engine stays P009) | Removed the Add a card / Remove last card buttons from the reference pages. They were test scaffolding for P009, not part of Coffeo. Engine unchanged. |
| P011 | 1.0.0-alpha.8 | Click sounds (spec 0.1 themes/interactions/interactions.json, press event, sound actions). Sound is off until the site turns it on with Coffeo.sound.enable() from a tap; the choice is remembered. Short clips only (1.5 MB each, 12 per set), at most 4 playing per interaction, cooldown between plays, never louder than 0.8, silent while the tab is hidden or the Governor has frozen the video. Samples now carry sounds; reference pages got a Sound on/off button and ui.button in the site map. |
| P012 | 1.0.0-alpha.9 | Text effects (spec 0.1 themes/text-theme/text-theme.json): a patterned, translucent background behind text with optional motion (drift or pulse), a text colour with opacity, and a selection highlight. Motion uses only transform and opacity, is limited to 8 elements, honours reduced motion, and is paused by the Governor together with the video. The sample sets carry text rules. |
