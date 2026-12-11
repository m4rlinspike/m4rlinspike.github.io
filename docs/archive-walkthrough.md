# Archive / 01 — Story and solutions

This is the author-side guide to the fictional fragments in the static archive. Every name, date, hash fragment, and event in the story is invented. No person, employer, target, vulnerability, or location is described.

## File map

```text
index.html
public/
  about.html
  vault.html
  404.html
  robots.txt
  humans.txt
  assets/
    archive.css
    archive.js
  dp.jpg
docs/
  archive-walkthrough.md
```

## The ten chapters

The surface About copy remains:

> Hello, friend. You don’t know me, but I know you, your patterns, your 3am searches, the mask you wear. I'm not a hacker. I'm a mirror. I'm not sorry.
>
> Well if ur smart enough, then u can find the hidden exploits holoheeeheee!!
>
> Dont panic. Panic carefully.

The displayed `LAST SEEN` time is a fixed fictional timestamp, not a live clock.

1. **000 — The blank label** (`public/assets/archive.js`, open record):

   > The first question was not what the box held. It was why someone had written nothing on its label. I wanted to know who had left the blank line. I kept the label. The paper was new; the box was not.
   >
   > I mistook a record of absence for an invitation.

   The words “I kept the label” are blacked out until hovered, focused, or activated.

2. **001 — The first break** (`public/assets/archive.js`, open record):

   > The first thing I broke was a line in a catalog, not a door. I changed one character in an index I did not own, and an ordinary entry slipped out of view. It returned the next morning. I called that harmless because it came back.
   >
   > A line was moved three places forward. Move it back: `WKH NHB LV WDWWHU`

3. **002 — The person at the desk** (`public/assets/archive.js`, locked record; key: `TATTER`):

   > Someone corrected the entry without asking who changed it. They left a pencil beside the keyboard and a note in the margin: leave room for the next person. I learned their handwriting before I learned their voice. Then the notes stopped. The chair was empty; no one agreed that it had belonged to anyone.

4. **003 — The empty desk** (`public/assets/archive.js`, open record):

   > I returned to the empty desk for months. A final line was left in its margin: it was not a goodbye. The handwriting stopped, but the chair stayed.
   >
   > The last margin is Base64. The pause belongs between the words: `U1RJTExIRVJF`

   “It was not a goodbye” is blacked out until revealed.

5. **004 — The cost of correction** (`public/assets/archive.js`, locked record; key: `STILL HERE`):

   > I made one more correction without checking. A letter was routed into the blank I had made; by the time I noticed, its return path had faded. I lost the only chance I had to answer the person who taught me to leave room. No one punished me. The silence did.

6. **005 — The unsigned copy** (`public/assets/archive.js`, open record):

   > I stopped signing the cards. Then I stopped carrying them. I left no forwarding line, not because I wanted to be found by no one, but because every name I used made someone else answer for me.
   >
   > The next key was not written in this record. The stylesheet kept it in a different alphabet.

7. **006 — What I watch** (`public/assets/archive.js`, locked record; key: `DO NOT ASK`):

   > Leaving did not make me difficult to find. It made my name stop arriving before me. Now I watch the moment before a message is sent, and the quiet after it is erased. I do not keep the words. I do not count the people. The only record I trust is the one I can let go.

8. **007 — The last card** (`public/assets/archive.js`, open record):

   > The last card had three lines. The first was you do not have to be remembered. The second was leave room for the next person. The third was only a mark where a name might have gone.
   >
   > I used to think the missing words were a test. They were just missing.

   The first two lines are blacked out until revealed.

9. **008 — The unlisted room** (`public/assets/archive.js`, hidden record):

   > The room I remember is not a room. It is the space left around a blank line: a place where no one has to sign, answer, or stay. I kept its outline because I once thought every absence needed an explanation.

   Unlock it by clicking the footer’s **UNVERIFIED** control three times in quick succession, or by typing `ARCHIVE`.

10. **009 — The reflection** (`public/assets/archive.js`, final record; opens after 000–008 are found):

    > I said, “I am not a hacker. I am a mirror.” I used it to make distance sound like honesty. But a mirror does not hide the person looking into it. The one I had been watching all along was myself.

The record dates and short file hashes are invented catalog details. The displayed statuses are `VERIFIED`, `UNVERIFIED`, or `PURGED`; access labels such as `LOCKED` and `SEALED` are separate.

## Puzzle walkthrough

1. Open **001**. It says the line was moved three places forward. Caesar-shift `WKH NHB LV WDWWHU` three places backward to read **THE KEY IS TATTER**. Enter `TATTER` in **002**. The chapter text is decoded from Base64 in the browser after the key is accepted.
2. Open **003**. Base64-decode `U1RJTExIRVJF` to get **STILLHERE**. Enter `STILL HERE` in **004**. Spaces are ignored by the form.
3. Open **005** and inspect the root CSS custom property `--archive-hex` in DevTools. It contains the hex bytes `64 6f 20 6e 6f 74 20 61 73 6b`. Decode the bytes as ASCII to get **do not ask**. Enter that in **006**.
4. Find and open every record from **000** through **008**. Open **009** to read the final chapter.

The footer triple-click and the `ARCHIVE` key sequence both reveal record **008**. The HTML comments, portrait alt text, console message, `robots.txt`, and `humans.txt` provide additional story texture and clues.

## Hidden elements and paths

- HTML comments contain these fragments:
  - `index.html`: “I kept the outline of the room after I stopped returning.”
  - `about.html`: “The empty space was the part I remembered correctly.”
  - `vault.html`: “The ninth number is not missing. It is waiting for a witness.”
  - `404.html`: “I used to fill every blank. I do not anymore.”
- The portrait alt text says its margin reads “keep the second copy.”
- The browser console logs: “The stylesheet kept a copy the catalog could not hold.”
- `robots.txt` comments: “If a number seems absent, count the footer three times.”
- `humans.txt` says: “The person who taught me to leave a margin stopped signing their notes. The archive is static: no analytics, remote fonts, or third-party requests. What was not sent is not stored.”
- The 404 page says: “The person who taught me to leave a margin said an absence was not an instruction. I keep forgetting which of us needed to hear that.”
- `--archive-hex` in `public/assets/archive.css` encodes the third key.
- `robots.txt` hints to count the footer three times; `humans.txt` hints at the vanished mentor and the rule about unsent messages.
- Redaction buttons in records 000, 003, and 007 reveal their text on hover, keyboard focus, or activation.
- The tab title changes to `Still here.` while the page is blurred, then returns on focus.
- `public/404.html` continues the story with a fragment about the empty margin.
- The About page’s `LAST SEEN` `<time>` is fixed markup; it is not generated or refreshed.
- Progress is stored only in localStorage keys `archive-found-v1` and `archive-unlisted-v1`. Clear those keys in DevTools to replay.

## Privacy and deployment checklist

- [ ] Keep real names, employer/client names, target details, vulnerability identifiers, private contact details, and real locations out of copy, comments, filenames, and metadata.
- [ ] Inspect image EXIF/XMP/IPTC metadata before publishing. The repository workflow strips image metadata; verify `public/dp.jpg` and any replacement assets after that step.
- [ ] Inspect `git log` and the configured commit author before publishing. GitHub commit author metadata is not anonymized by static-site code.
- [ ] Use only local/system fonts. Do not add font imports, analytics, pixels, embeds, remote images, or third-party scripts.
- [ ] Check built HTML/CSS/JS and browser DevTools Network for requests beyond the site’s own files.
- [ ] Review HTML comments, source maps, filenames, `robots.txt`, `humans.txt`, and the repository itself; all are public, not secret storage.
- [ ] Treat the locks as narrative puzzles, not access control. All JavaScript, encoded chapter text, and localStorage state can be inspected or changed by visitors.
- [ ] Run `npm run assets:strip-metadata`, `npm run opsec:scan`, and `npm run build` before deployment.
