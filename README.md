# The Arrival

A Mandarin and culture starter kit for newly arrived international students in Taiwan.

Final project for the Graduate Institute of Digital Learning and Education, National Taiwan University of Science and Technology.

## What this is

A curated route through the free Mandarin learning material that Taiwanese
public bodies already publish, plus the cultural and administrative context a
new arrival needs in the first month. The site does not teach Mandarin and does
not host anyone else's material. It sequences what exists, in English, and says
what each resource is actually good for.

## Structure

```
index.html              entry point, all nine sections
assets/css/styles.css   single stylesheet
assets/js/data.js       section list and character set, edit content here
assets/js/lessons.js    lesson content (dialogues, words, grammar), edit here
assets/js/app.js        navigation and light/dark theme
assets/js/characters.js  character index: search, filter, audio, strokes
assets/js/culture.js    Culture → Unspoken rules icon grid and dialog (data: SITE_RULES in data.js)
assets/js/lessons-app.js  lesson player: audio, writing pad, progress
assets/js/practice.js   Practice tab: recognition, listening, match all
assets/js/posts.js      blog posts, edit here
assets/js/blog.js      blog list and post pages
.nojekyll               tells GitHub Pages to serve assets/ as-is
```

No build step, no dependencies to install.

`index.html` loads the stylesheet and scripts with a version string
(`?v=2026120302`). After changing any CSS or JS file, change that string on
every link so visitors' browsers fetch the new files instead of a cached copy. Open `index.html` directly or serve
the folder with any static server.

```bash
python3 -m http.server 8000
```

## Deploying to GitHub Pages

1. Push this folder to a repository.
2. Settings → Pages → Source → Deploy from a branch → `main` / root.
3. The `.nojekyll` file is already present, which stops Jekyll from
   interfering with the `assets/` directory.

A free GitHub account publishes Pages only from public repositories. The
GitHub Student Developer Pack lifts that restriction.

## Editing content

Text lives in `index.html`, one `<section class="panel">` per nav item.
The Characters section is a searchable index of every word on the site: all
lesson words, tagged by lesson part (L1.1, L1.2 …), plus the core characters in
`assets/js/data.js` (`SITE_CHARACTERS`, an array of
`[character, meaning, bopomofo, pinyin]`). Adding a lesson word or a core
character adds it to the index automatically; stroke data is fetched per
character at runtime.

The Culture section is a grid of unspoken rules, `SITE_RULES` in
`assets/js/data.js`: one entry per rule with a `slug`, `title` and `body`.
Each card is the rule's line icon above its title, following the author's
icon-set sample; opening a card shows the rule's photo and brief. Files live
in `assets/images/rules/`: `<slug>-icon.png` is the icon (cut from the
icon-set PDF; dark mode inverts it) and `<slug>.jpg` is the optional photo
(an optional `pos` keeps the right part in view when cropped). A rule
without a photo shows its icon in the dialog instead.

Blog posts live in `assets/js/posts.js` as `SITE_POSTS`. Each post has a
`slug`, `title`, `date`, `tags`, `summary` and `body`; the file's header
explains the body format. Posts are listed newest first, and each has its own
link, `#blog/<slug>`. The Blog is the last item in the navigation.

Lessons live in `assets/js/lessons.js` as `SITE_LESSONS`. They follow the
structure of *A Course in Contemporary Chinese* (NTNU Mandarin Training
Center), with original content:

- learning objectives;
- two parts per lesson (L1.1, L1.2), each with a dialogue (對話) in a real
  Taiwan setting and its own numbered vocabulary list (生詞) giving
  traditional characters, bopomofo, pinyin, part of speech and English;
- names (專有名詞) listed separately, and an optional extra word list;
- grammar (語法) presented as function, structures (statement, negative,
  question) and usage;
- a culture note, pair and real-world tasks, practice, and a self-check.

The part-of-speech labels are defined in `SITE_POS` in the same file. Setting
`ready: true` on a lesson makes it selectable.

The Lessons section has a Practice tab with three sets over the words of each
lesson part: 1. Character recognition (character → meaning, meaning →
character, character → pinyin, character → bopomofo), 2. Listening, and
3. Match all, in Practice mode (each word plays once, with feedback) or Test
mode (each word plays twice, results at the end). Best scores are kept in the
learner's browser.

Every word's Strokes button opens a window showing the stroke order one
stroke per box, an animation, and a tracing exercise.

Audio uses the browser's built-in Mandarin voice (Taiwan voice preferred).
To use a real recording for any item, add `audio: "assets/audio/…mp3"` to it;
the site plays the file and falls back to the browser voice if it fails.
Progress is kept in the learner's browser.

All Chinese on the site is in traditional characters, as used in Taiwan, with
both bopomofo (ㄅㄆㄇㄈ) and Hanyu Pinyin as pronunciation guides, and English
for meaning. There is no simplified version. Each lesson item carries `zh`
(traditional characters), `zy` (bopomofo), `py` (pinyin) and `en` (English).

## Design notes

The palette is jade and celadon on a cool off-white. Signal red is reserved
for time-critical content, so it appears only on the residence permit card
and the document-copies warning. Using red as a brand colour would have
spent it. The one exception is the character index,
where readings are coloured by tone (first green, second blue, third amber,
fourth red, neutral grey), following the usual Mandarin teaching convention.

Type is Figtree with Noto Sans TC for Chinese. The route graphic on the
start page runs horizontally above 820px and vertically below it.

## Licensing

All written content is the author's own. Third-party components and their
licences are listed in CREDITS.md and on the site's Credits page.

No content from any commercial textbook is reproduced here.
