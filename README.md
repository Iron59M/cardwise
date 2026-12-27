# cardwise

cardwise is a free guide to the most popular card games for the family or just yourself for all difficulties.

## Prod

Website is live here:
[Cardwise](https://cardwise-ebon.vercel.app/)

Pushes to `master` do not deploy automatically. Preview deployments still run for other branches.

To publish production from the Vercel dashboard:

1. Open the [cardwise project](https://vercel.com/felixmavir-6364/cardwise).
2. Go to **Deployments** and choose **Create Deployment**.
3. Enter `master` or a specific commit SHA, then create the deployment.

This setting takes effect after `vercel.json` is on `master`.

## Local preview

This site loads the catalog with `fetch`, so open it through a static server rather than as a local file:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Adding or editing games

Game content lives in JSON so new titles can be added without changing app code.

- [`data/games.json`](data/games.json) is the catalog. Copy an existing game object and fill in every field.
- [`data/categories.json`](data/categories.json) is the filter list. Keep `"All games"` first. If a new game uses a new category, add that category here too.

Each game needs these fields:

- `name`, `category`, `players`, `time`, `difficulty`, `deck`
- `emoji`, `color`, `intro`, `win`
- `setup`, `rules`, and `tips` as arrays of strings

`category` should match an entry in `data/categories.json`. `color` must be one of the existing stylesheet names: `rose`, `amber`, `emerald`, `violet`, `sky`, `slate`, `teal`, `indigo`, `pink`, `orange`, `yellow`, `blue`, `lime`, `purple`, or `fuchsia`.
