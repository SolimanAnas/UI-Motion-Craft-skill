# Search visibility and loading

Read this when the screen is public: a landing page, article, product page, documentation, or store. Skip it for screens behind a login.

Motion often damages search visibility by accident, because the content it animates starts out hidden, late, or missing from the HTML.

## Motion rules for public pages

- **Ship content visible.** Put headings, body text, and links in the initial HTML, readable without JavaScript. If a reveal script fails, an element that starts at `opacity: 0` stays blank. Add the hidden start state only after the script has confirmed it can run.
- **Do not fade in the largest element.** The hero heading or image usually sets Largest Contentful Paint, and an invisible element does not count as painted. Animate a decorative layer beside it.
- **Prioritize the hero image.** Use `fetchpriority="high"`, never `loading="lazy"`, and set `width` and `height`.
- **Reserve space.** Transforms do not count toward Cumulative Layout Shift; inserting or resizing content does. Size skeletons, banners, and embeds to their final dimensions.
- **Keep input handlers light.** Update the control first and defer the expensive work, so Interaction to Next Paint stays low.
- **Keep collapsed content in the DOM.** Tabs and accordions should hide their content, not fetch it on click. `hidden="until-found"` and `<details>` also let find-in-page open it.
- **Navigate with real links.** Use `<a href>` even when a transition intercepts the click. Crawlers do not click buttons.
- **Give infinite scroll real page URLs** that are linked and can be opened directly.

## Page essentials

Check what exists before adding anything, and match the framework's own metadata API.

| Item             | What good looks like                                                                                           |
| ---------------- | -------------------------------------------------------------------------------------------------------------- |
| Title            | Unique per page, specific, main topic first. About 50–60 characters usually displays in full.                  |
| Meta description | One or two honest sentences saying what the page offers. It affects clicks, not ranking.                       |
| Headings         | One clear `h1`, then levels in order. Choose them for structure and style them separately.                     |
| Canonical        | An absolute URL pointing to the preferred version of the page.                                                 |
| Language         | Correct `lang` and `dir`. Separate URLs per language, linked with reciprocal `hreflang`.                       |
| Images           | Descriptive `alt` for content, empty `alt` for decoration, modern formats, responsive sizes.                   |
| Social preview   | Open Graph title, description, URL, and an absolute 1200×630 image with alt text.                              |
| Structured data  | JSON-LD that describes content visible on the page. Never invent ratings, reviews, or prices.                  |
| Crawling         | Real 404 status codes, a sitemap of canonical URLs, and no accidental `noindex` or blocked CSS and JavaScript. |

## Claims

Search ranking depends mostly on relevance, content, and links. Report what you changed and measured. Do not promise a ranking, and do not add keyword-stuffed or hidden text.

## Check

1. Disable JavaScript and reload. The main content and links should still be there, or the framework's server rendering needs fixing first.
2. Compare the page source with the rendered DOM for title, canonical, headings, and body text.
3. Record LCP and CLS in a throttled mobile trace before and after the change.
4. Validate structured data with Google's Rich Results Test or the Schema.org validator.

Sources: [Google Search Essentials](https://developers.google.com/search/docs/essentials), [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [Optimize LCP](https://web.dev/articles/optimize-lcp).
