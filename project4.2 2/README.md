# project4.2

Express + EJS record store site, backed by NeDB (a flat-file database).

## Run locally

```bash
npm install
npm start
```

Open http://localhost:4946

## Routes

| Path | What it is |
|---|---|
| `/` | Record feed, reads from `database.txt` |
| `/project4.2` | Home / landing page |
| `/project4.2/cart` | Cart |
| `/project4.2/favorites` | Favorites |
| `/project4.2/fever` | Fever |
| `/project4.2/trueblue` | True Blue |
| `/project4.2/shazam` | Shazam |
| `/project4.2/mystore` | Same feed as `/` |
| `/post/:id` | Single record |
| `/search?searchTerm=` | Search |

## Environment variables

| Variable | Default | Notes |
|---|---|---|
| `PORT` | `4946` | Hosts set this automatically. |
| `DATA_DIR` | project folder | Where `database.txt` and `uploads/` live. |

## Deploying

Push to GitHub, then in DigitalOcean: **Create → App → pick the repo**. It
autodetects Node and runs `npm start`. Nothing else to configure — `PORT` is
injected for you.

**Important caveat about data.** NeDB writes posts to `database.txt` on disk,
and uploads go to a folder on disk. App Platform's filesystem is ephemeral —
it resets on every deploy and restart. The records committed to `database.txt`
will always be there, but anything added through the live site disappears on
the next restart.

If posts need to survive, pick one of:

- **Droplet + volume** — attach a persistent volume, set `DATA_DIR` to the
  mount point.
- **A hosted database** — swap NeDB for MongoDB Atlas or DO's managed
  Postgres. Bigger change, but the durable answer.

If the site is a portfolio piece where the seeded records are the point,
App Platform as-is is fine.

## Fonts

The original used Graphik and Neue Montreal **trial** files — fine locally,
not licensed for a public site. Those ~1,200 files are removed. The CSS now
loads [Switzer](https://www.fontshare.com/fonts/switzer) (free for commercial
use, close match to both). To go back to the originals once licensed, replace
the `@import` at the top of `public/style.css` with `@font-face` blocks and
swap `'Switzer'` back.
