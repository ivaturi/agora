# Agora

Learn how an economy works on the phone, five minutes at a time, in the order of Thomas Sowell's *Basic Economics*. You see an idea happen before you hear its name. *Agora* (αγορά) is Greek for marketplace.

Live at https://ivaturi.github.io/agora/. Static site: plain JS, no build step, progress in localStorage and, if you connect a token, your own private repository `learning`.

- [Vision, principles and persona](docs/vision.md)
- [Learning log](docs/learning-log.md)
- [Ideas parking lot](docs/ideas.md)
- [Changelog](CHANGELOG.md)

Run locally: `python3 -m http.server` and open it in a browser. The themes and the page where you choose one come from `/themes.css` and `/looks.js` on the launchpad's site (repo `ivaturi.github.io`); without them, Agora shows its built-in simple look. Test after any change: `node tools/test.mjs`.

## How it's put together

- `js/lessons.js`: the lessons, as data. The test checks that no step uses a term before it has been named.
- `js/labs.js`: the things you can change and watch. The test checks that they do what the lessons say.
- `js/lesson.js` plays a lesson. `js/lesson-quizzes.js` holds three quizzes per lesson, `js/test-quizzes.js` those after every third lesson and at the end of the level, in the kinds of question from `js/questions.js`. `js/quizzes.js` puts them in order; `js/quiz.js` plays and lists them.
- For a new version, change the number in `js/app.js`, `index.html` and `CHANGELOG.md`; the test checks that they agree.
- `js/app.js` has home, the list of lessons, the notebook, settings, sync and versions.
- `js/store.js`: progress. It is saved, with the notebook, in the `math/economics` folder of the private repository `learning` by `/learning.js`, which the learning apps share: it is in the launchpad's repository.
- `js/theme.js`: the theme, the texture, the typeface and light or dark, the launchpad's or Agora's own.

A push to `main` runs the test and deploys.

The lessons are in Agora's own words. It isn't connected with the author or publisher of *Basic Economics*.

MIT, see [LICENSE](LICENSE). The Inter font has [its own licence](fonts/Inter-OFL.txt).
