# Ho Ho Huh?

A Christmas party game for 2 to 8 players. The question is on the TV; everyone answers on their own
phone. It is about how one short sentence ("Fine." "Noted." "Are you going to finish that?") can mean
several things, and what to say when you can't tell which one was meant.

There are no points and no winner.

![A round on the TV](docs/screen.jpg)

![The eight characters](docs/cast.jpg)

## Two ways to run it

| | On Cloudflare | On a Mac |
|---|---|---|
| You need | A free Cloudflare account | A Mac that stays on while you play |
| Phones | Can join from anywhere | Must be on the same Wi-Fi |
| Voice | Cloudflare's, with a daily limit | Runs on the Mac, no limit |

Either way you need [Node.js](https://nodejs.org) and a big screen: any computer browser shown full screen, or an
LG webOS TV. (Wrangler, Cloudflare's tool, needs Node 22 or newer; the Mac server needs 18 or newer.) Players
install nothing: they scan the QR code on the screen with their phones.

First get the code:

    git clone https://github.com/dvanders/ho-ho-huh.git
    cd ho-ho-huh

### On Cloudflare

    cd cloud
    npx wrangler login       # opens a browser to sign in to Cloudflare
    npx wrangler deploy      # prints your game's address

Open that address with `/tv` on the end (`https://<your address>/tv`) on the big screen.

Each screen gets its own room with a five-letter code, which is inside the QR code. Only that screen and the
host's phone can move the game along.

What it stores: names and answers are kept with the room and wiped within about two days of the last screen
leaving. Every sentence the host reads aloud, including ones players write, is sent to Cloudflare's Workers AI to be
turned into speech, and the recording is kept until it has gone two weeks unused. The voice is limited to about the
free daily allowance; past that the game goes on without a voice until the next day. Anyone who has your address can
open a room and use up that allowance.

### On a Mac

    ./play.sh --no-tv

Then open the `TV:` address it prints on the big screen. The server has no dependencies. The voice is better with
one extra download: see [The voice](#the-voice).

### In a browser

Press the up arrow once so the browser lets the game speak. The arrow keys and Enter stand in for the TV remote.

### On an LG TV

Put the TV in Developer Mode, install LG's
[webOS CLI](https://webostv.developer.lge.com/develop/tools/cli-installation) (`npm i -g @webos-tools/cli`)
and register the TV with `ares-setup-device`. The scripts below need a Mac. They install a small launcher app:

    DEVICE=<the name you gave the TV> ./play.sh                                # game on this Mac
    DEVICE=<the name you gave the TV> GAME_URL=https://<your address> ./deploy.sh   # game on Cloudflare

The first one also opens the game. After the second, open "Ho Ho Huh?" from the TV's apps.

## Play

You need at least two players. The first to join is the host and moves the game along. The TV remote works too:
OK = next (press twice to skip a round in progress), left/right = pick a game, up = repeat the voice, down = sound,
back twice = leave.

## Games

| Game | What happens |
|---|---|
| Heard it on the sleigh | A text chat appears. Say what the reply means to you. The reveal shows how differently people read it, and three clear versions: kind, just information, not happy |
| Say it with jingle | One player gets a little story and a feeling, and says one sentence. The rest guess what is going on |
| Robot Santa | An experiment: the speaker tries to hide the feeling. If a feeling was hidden, a "one week later" rewrite follows |
| Re-gift that sentence | Rewrite a sentence that came out wrong: clear and direct, no dig, no talking down. Then vote. An elf sneaks in a patronizing one |
| Hold your reindeer | Someone says something you could take badly. Write a question that checks what they meant |
| Now or later? | A tricky moment. Say it now, take ten minutes, or wait for a calm day? |
| Our family phrase | The last round of the full game: vote for one check-in question to use for real over the holidays |
| The full stocking | A bit of everything, about 20 minutes |

## Change it

- **Sentences and situations** are in `content.js`, `more.js`, `stories.js` and `context.js`. To try a change
  without a TV or phones, start the server, open `/tv` in one browser tab and join as players from others (use private
  windows or different browsers, so each counts as a separate player).
- **Rules** are in `game.js`, shared by `server.js` (on a Mac) and `cloud/worker.js` (on Cloudflare).
- **Screens** are plain HTML and JavaScript in `public/`. The TV page sticks to
  what the webOS 22 browser (Chromium 87) understands; it has been tested on one LG TV, whose browser is Chromium 132.
- **Pictures.** The puppets, the snowy set and the title are built by a Blender script, `art/puppets.py`,
  and packed by `art/build.sh` (needs Blender 5, ImageMagick and `cwebp`). Each puppet is a strip of
  eight frames for each action (idle, walk, cheer, wave, think); `public/puppets.js` moves them, like stop motion. The characters are original.

## The voice

On a Mac, the host speaks with [Kokoro](https://github.com/thewh1teagle/kokoro-onnx), a neural voice that runs
locally (needs [`uv`](https://docs.astral.sh/uv/)). To set it up, download `kokoro-v1.0.onnx` and
`voices-v1.0.bin` from that project's "model-files-v1.0" release into `voice/`. Without them the
Mac's built-in voice is used. `VOICE=am_michael ./play.sh` picks another voice.

## How it was made

The code, the sentences and the pictures were written with an AI model (Claude), directed
and play-tested by a family over a few evenings. The sentences were reviewed once by a second model
(Gemini) for digs, vague asks and talking down. Nobody with clinical training has reviewed the content;
treat it as a party game, not as advice.

## Licence

The game is under the MIT licence: see `LICENSE`.

Bundled work by others keeps its own licence:

- Fonts: Titan One and Nunito, SIL Open Font License 1.1. See `licenses/`.
- QR codes: QR Code Generator for JavaScript by Kazuhiko Arase, MIT (`public/qrcode.js`).
  "QR Code" is a registered trademark of Denso Wave Incorporated.
