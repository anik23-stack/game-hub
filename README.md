# Game Hub

[Play Game Hub](https://anik23-stack.github.io/game-hub/)

Double-click index.html to use the local version. The three folders Game Hub, Chess and Tic Tac Toe should sit side by side. Local game pages include a return button on both the welcome screen and game board.

The hosted version opens the GitHub Pages games directly. Both games have return buttons on their welcome screen and board. Public scores and online rooms use the existing services. Only the games record wins.

The Clockmaker’s Heist runs on Cloudflare. Its hub card and room shortcut open the hosted game, including when the hub is opened locally. The heist uses a room query parameter and has a return button on every screen.

The Last Train Above the Clouds opens on Cloudflare from both versions of the hub. Use its room shortcut to enter a six-character code or start a solo journey. The welcome and pause menus link back to the hub.

## Controls

- Select a game or try Surprise me.
- For online play, open a game and choose Create room. Share the six-character code, invite link or QR code. A second player can use the matching room shortcut on the hub.
- Select either trophy to see live standings. The hub refreshes both lists every 15 seconds while they're visible.
- Turn on Music to play the holiday track. The hub pauses its audio during games. Each game has its own sound setting.

## Project files

Edit index.html for game links, hub.css for layout, art.js for the illustrated scenes and hub.js for interactions and score feeds. GitHub Pages publishes the root of the main branch. Push changes there to update the live hub. The optional command `node build.mjs` copies the site into dist for other hosts. No packages are required.
