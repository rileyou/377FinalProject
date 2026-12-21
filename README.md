# RecallCheck

## Project Description
RecallCheck shows grocery shoppers and food recall notices posted by the USDA without having to search for every product they may p
## Target Browsers

Desktop users of Google Chrome, Microsoft Edge and Mozilla Firefox

## Live Website

[RecallCheck](https://377-final-project-ivory.vercel.app)



---

## Developer Manual
[Developer Manual](docs/DeveloperManual.md)

| Location | Role |
| --- | --- |
| `index.js` | Node.js and Express server, USDA request and Supabase queries |
| `public/` | HTML pages, browser JavaScript and shared `style.css` |
| `public/home.js` | Carousel |
| `public/recalls.js` | Search, filtering, chart and watchlist saves |
| `public/about.js` | Saved notices and official links |


### Installation
You need Git, Node.js, npm and a Supabase project.
```sh
git clone https://github.com/rileyou/377FinalProject.git
cd 377FinalProject
npm install
```
The HTML pages load Swiper and Chart.js from a CDN.

#### Supabase

Use the `public.watchlist` table.

| Column | Type | Value |
| --- | --- | --- |
| `id` | bigint | Generated primary key |
| `created_at` | timestamp with time zone | Insertion time |
| `title` | text | Notice title |
| `recall_date` | date | Notice date |
| `url` | text | Official notice URL |


Create a local `.env` file. Replace the placeholders with the project values. 

```dotenv
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_key
```

