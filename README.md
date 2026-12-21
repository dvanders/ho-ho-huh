# Ho Ho Huh?

A Christmas party game for an LG TV, 2 to 8 players, with phones as controllers. It is about how
one sentence can mean several things.

A Mac runs the game (`server.js`, no dependencies). The TV app opens the game from the Mac, and
phones on the same Wi-Fi join by scanning the QR code.

## Play

    ./play.sh              # start, and open it on the TV (DEVICE=c5 for the other one)

First player to join is the host and moves the game along; the TV remote works too (OK = next,
left/right = pick a game, down = sound, back twice = leave). The Mac must stay on, plugged in, lid open.

## Games

| Game | What happens |
|---|---|
| Heard it on the sleigh | A text chat appears. Say what the reply means to you. The reveal shows three clear versions: kind, just information, not happy |
| Say it with jingle | One player says a sentence with a secret meaning; the rest guess |
| Robot Santa | An experiment: the speaker tries to hide the feeling. If a feeling was hidden, a "one week later" rewrite follows |
| Re-gift that sentence | Rewrite a sentence that came out wrong (clear and direct, no dig), then vote. An elf adds a patronizing one |
| Hold your reindeer | Someone says something you could take badly. Write a question that checks what they meant |
| Now or later? | A tricky moment. Say it now, take ten minutes, or wait for a calm day? |
| The full stocking | All of them |

How each person tends to read messages is shown only on their own phone. There are no points and no winner. On the TV, only the
best-liked rewrites get a name.

## Change it

All sentences are in `content.js`. They were reviewed once by a second model (Gemini) for digs, vague asks and
talking down; about half of the everyday items started as its drafts and were edited by hand. To install on a TV in Developer Mode: `./deploy.sh`.

Fonts: Titan One and Nunito (SIL Open Font License). QR codes: qrcode-generator (MIT).

## The voice

The host speaks with Kokoro, a neural voice that runs on the Mac (needs `uv`). To set it up, download
`kokoro-v1.0.onnx` and `voices-v1.0.bin` from the kokoro-onnx project's "model-files-v1.0" release
into `voice/`. Without them the Mac's built-in voice is used. `VOICE=am_michael ./play.sh` picks another voice.
