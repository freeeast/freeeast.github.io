# Shouwen (Peter) Zheng — Academic Website

An English academic portfolio for PhD applications, built with [al-folio v0.16.3](https://github.com/alshedivat/al-folio/tree/v0.16.3) and Jekyll.

## Content map

| Content | Edit here |
| --- | --- |
| Bio and research interests | `_pages/about.md` |
| Research projects | Add a Markdown file to `_projects/` |
| Publications | `_bibliography/papers.bib` |
| Web CV | `_data/cv.yml` |
| Downloadable CV | `assets/pdf/Peter_Zheng_CV.pdf` |
| Research notes | Add a dated Markdown file to `_posts/` |
| Links and profiles | `_data/socials.yml` |
| Site identity and features | `_config.yml` |

Project and post files are independent content units, so new entries do not require editing page layouts.

## Local preview

The project follows the official al-folio/Jekyll toolchain:

```bash
bundle install
bundle exec jekyll serve --livereload
```

Then open `http://localhost:4000`.

If the system Ruby is older than the version in the deployment workflow, use the included Docker configuration or Ruby 3.3.5.

## GitHub Pages deployment

1. Create a repository named `freeeast.github.io`.
2. Push this project to the repository's `main` branch.
3. In **Settings → Pages**, choose **Deploy from a branch** and select the `gh-pages` branch.
4. The included `.github/workflows/deploy.yml` builds the site and updates `gh-pages` after each push to `main`.

If the repository has a different name, update `url` and `baseurl` in `_config.yml`.

## Theme attribution

This project retains the al-folio MIT license in `LICENSE`. The content in `_pages`, `_projects`, `_posts`, `_bibliography`, and `_data/cv.yml` is customized for Shouwen (Peter) Zheng.
