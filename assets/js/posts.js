/* Blog posts. Add a post by copying one entry and editing it.
   Newest posts show first, sorted by date, so order here does not matter.

   slug     short id used in the link, e.g. #blog/welcome. Lowercase, no spaces.
   title    post title
   date     "YYYY-MM-DD"
   tags     a few short labels
   summary  one or two sentences for the post list
   body     a list of paragraphs. A line starting "## " is a heading, and
            lines starting "- " become a bulleted list. Simple HTML such as
            <strong> or <a href="…"> works inside a paragraph. */

window.SITE_POSTS = [
  {
    slug: "welcome",
    title: "Welcome to The Arrival",
    date: "2026-12-01",
    tags: ["About"],
    summary: "What this site is for, what is on it, and what this blog will cover.",
    body: [
      "The Arrival is a starter kit for international students in their first months in Taipei. It puts the free Mandarin material that Taiwan already publishes into a sensible order, and adds the practical and cultural context that nobody explains on day one.",
      "## What is on the site",
      "- <strong>Arrival</strong>: the paperwork in the order it unlocks, from residence permit to bank account.",
      "- <strong>Lessons</strong>: five short lessons built around real situations, with audio, bopomofo and a Practice tab for recognition, listening and a match-all test.",
      "- <strong>Characters</strong> and <strong>Phrases</strong>: stroke-order practice and the phrases you need first.",
      "- <strong>Culture</strong> and <strong>Resources</strong>: everyday norms, and the free sources worth your time.",
      "## What this blog is for",
      "Notes on settling in that do not fit a lesson or a checklist: what worked, what did not, and what is worth knowing before you need it. New posts appear here as they are written.",
      "Everything on this site is free. If something here is wrong or out of date, corrections are welcome."
    ]
  }
];
