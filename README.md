# Comment Letter Tracker: starter repo

AMIS 3100H, Spring 2027. Your team uses this repo from Assignment 3 to the end of the project. It holds your codebook, your prompts, your classified letters, and a website that shows your results.

**Stuck?** Ask the [Tracker Helper](https://notebook.google.com/notebook/79ac04af-4953-4658-aef8-8f7b3b68c5f5), a chat that answers questions about this repo, GitHub and the assignment sheets. It helps with the mechanics, not the graded work.

## Set it up (once per team, about 10 minutes)

1. **Make your team's copy.** At the top of this page, click **Use this template**, then **Create a new repository**. Name it `tracker-team-XX` (your team number), make it **Public**, and click **Create repository**. One partner does this.
2. **Add your partner.** In your new repo, go to **Settings → Collaborators → Add people** and add your partner's GitHub username.
3. **Turn on the website.** Go to **Settings → Pages**. Under *Build and deployment*, set *Source* to **Deploy from a branch**, choose the **main** branch and the **/ (root)** folder, and click **Save**. The first time can take up to 10 minutes; the **Actions** tab shows a yellow dot while it builds and a green check when it's done. Then the page shows your site's address, something like `https://yourname.github.io/tracker-team-XX/`.
4. **Put your names on it.** Open `site.json`, click the pencil icon, and change `team` and `members`. Click **Commit changes**. Reload your site to see them.

You can do everything in the browser on github.com. You don't need to install anything.

## What goes where

| File or folder | What it is | When you fill it in |
|---|---|---|
| `codebook/codebook_v2.md` | Your codebook: categories, definitions, rules, examples | Assignment 3 |
| `prompts/classify_prompt.md` | The exact prompt you give the AI model | Assignment 4 |
| `prompts/prompt_log.md` | A log of every AI use | Every assignment |
| `data/classified_letters.csv` | One row per letter with your labels | Assignments 4 and 5 |
| `methods.md` | The Methods page of your site | Assignment 6 |
| `site.json` | Your team name, and which columns the site summarizes | Setup, and Assignment 6 |
| `letters/` | The letter files from Carmen (optional) | Whenever you like |
| `index.html`, `doc.html`, `assets/` | The website itself | Leave these alone |

## Your data file

`data/classified_letters.csv` starts with five made-up example rows (EX01 to EX05) so you can see how the site works. They are not real letters: delete them and add your own. Keep one row per letter and these columns:

- `letter_id` (for example `S016`), `commenter`, `date`, `words` and `sec_url`: copy these from the batch's `index.csv`.
- Your label columns, named after your codebook's categories, such as `stance`, `commenter_type` and `arguments`. You can add, rename or remove label columns.
- For a column that can hold several labels, such as `arguments`, separate them with semicolons: `IA; FR`.
- `coded_by`: `human`, `AI`, or `both`.
- `weight`: leave it blank until Assignment 5, when you get each letter's weight. When every row has a weight, the site reports weighted shares for the whole docket.

The easiest way to edit it is in Excel or Google Sheets. Save as **CSV UTF-8**, then upload it to the `data` folder on GitHub (**Add file → Upload files**), replacing the old one.

Then tell the site which columns to chart. In `site.json`, `summary_fields` lists the single-label columns (one chart each), and `multi_fields` lists the several-label columns. The names must match your CSV headers exactly.

## Submitting an assignment

When an assignment is done, mark it with a release, so we can see exactly what you handed in:

1. On your repo's main page, click **Releases → Create a new release**.
2. Under *Choose a tag*, type `a3` (or `a4`, `a5`, `a6`) and click **Create new tag**.
3. Give the release a title, such as "Assignment 3: codebook v2", and click **Publish release**.
4. You land on the release's own page. Copy its address from the browser (it ends in `/releases/tag/a3`) and submit that link on Carmen.

We grade your work from the release, not from the latest version of the repo. To see exactly what we will see, open any file at the release: put `blob/a3/` in front of its path, for example `https://github.com/<your-username>/<your-repo>/blob/a3/codebook/codebook_v2.md`. Check it before the deadline.

You can keep working after a release. Later changes don't affect the tagged version.

## If something looks wrong

- **The site shows an error box.** It names the file it could not load. Check the file name and folder, and that `site.json` points to it.
- **A chart is missing.** The column name in `site.json` must match your CSV header exactly, including capitals and underscores.
- **Strange characters (Ã© and similar).** Save the CSV as *CSV UTF-8*, not plain CSV.
- **Changes don't show.** GitHub takes a minute or two to update the site. Reload the page.
