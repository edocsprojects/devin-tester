# Snake Arcade

A retro Snake game built with vanilla JavaScript and Vite for a class demo of Devin's Slack-to-pull-request workflow.

## Run locally

Use Node.js 22 and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Select **Start game** and steer with the arrow keys or WASD. Each red food item adds one point and grows the snake. Hitting a wall or the snake's body ends the game. Select **Restart** to play again.

## Demo starting point

Start a game and let the snake move to the right without steering. In about 1.4 seconds, it crosses the right edge and reappears on the left. This is the issue reserved for Devin. The expected behavior is an immediate game over on contact with any wall.

## Test and build

```sh
npm test
npm run build
```

Game rules live in `src/game.js`. Browser input, timing, and rendering live in `src/main.js`. GitHub Actions runs the Vitest suite and the production build on pull requests.

Vite writes the static site to `dist/`. The build uses relative asset paths, so it can be published as a GitHub Pages project site under the repository path. If you enable Pages, publish the contents of `dist/`.

## Push to GitHub

Run the following from the repository root. If your checkout already has an `origin`, verify it with `git remote -v` and skip the `git remote add` line.

```sh
git add .
git commit -m "Build Snake Arcade demo baseline"
git branch -M main
git remote add origin <your-github-repository-url>
git push -u origin main
```
