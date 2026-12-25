# Ho Ho Huh?

**A Christmas party game about what people *really* mean.** For 2 to 8 players: the question is on the TV, and
everyone answers on their own phone.

You text your brother, "I'm cooking Christmas dinner this year." He answers: "Do you need help?"

Is he offering to join in? Just checking? Or saying you can't manage it alone? Everyone picks what they would have
heard, and then the TV shows who picked what. Usually you don't agree, and that is the game.

![A round on the TV](docs/screen.jpg)

## What it is about

Short sentences like "Fine.", "Noted." or "Are you going to finish that?" can be kind, neutral or annoyed. The person
speaking knows which one they mean, so it feels obvious to them. The person listening has to guess, and a wrong guess
can start an argument that nobody wanted. It can happen in any family, and it's worse by text, where there is no voice
or face to help.

The game lets you laugh about that together, and practise two small habits:

- **When you speak:** say what you mean, clearly and kindly, instead of hoping it comes across.
- **When you listen:** if you can't tell how something was meant, ask before you react.

There are no points, no winner and no right answers about what a message "really" meant. A full game takes about 20
minutes, and ends with the group choosing one check-in question to use for real, such as "Quick check: are you upset
with me?"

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

The host's phone has a Players button at the top, on every screen. It removes a player (they can join again) or ends the
game and goes back to the start.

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

## The research behind it

The ideas in the rounds line up with a few findings from psychology. The numbers refer to the list below.

- **We think we are clearer than we are.** People who said ambiguous sentences out loud, trying to get one meaning
  across, expected to be understood more often than they were [1]. The same goes for tone in e-mail [2]. *(Heard it on
  the sleigh, Say it with jingle)*
- **Being close can make us overconfident.** In one study, people said ambiguous phrases, each with four possible
  meanings, to their spouse and to strangers. They overestimated how well they had got the meaning across more with
  their spouse [3]. *(Heard it on the sleigh, Say it with jingle)*
- **Asking works better than guessing.** Across 25 experiments, trying to imagine another person's point of view did
  not reliably make people better at reading them. Finding out by talking with them did [4]. *(Hold your reindeer, Our
  family phrase)*
- **Assuming the worst goes along with conflict.** A review of 41 studies found that children who read hostile intent
  into what others do tend to be more aggressive [5]. That is a link, not proof that one causes the other. *(Hold your
  reindeer)*
- **Hiding a feeling has a cost.** In pairs of women who had just met, one hiding her emotions disrupted communication and
  raised the other person's blood pressure [6]. People who hide their feelings habitually report lower well-being [7],
  and autistic adults describe masking as exhausting [8]. *(Robot Santa, which is there to show that hiding doesn't
  work well, not to teach it)*
- **But you don't have to say everything at once.** Students who were good at both showing *and* holding back emotion,
  as the situation asked, were less distressed by the end of their second year [9]. *(Now or later?)*

**What this does not show.** These studies support the ideas, not this game: nobody has tested whether playing it
changes how people talk to each other. Many were lab experiments. Some of them were
looked up after the rounds were designed, to check the ideas against.

1. Keysar B, Henly AS (2002). Speakers' overestimation of their effectiveness. *Psychological Science* 13(3):207–212.
   [doi:10.1111/1467-9280.00439](https://doi.org/10.1111/1467-9280.00439)
2. Kruger J, Epley N, Parker J, Ng ZW (2005). Egocentrism over e-mail: can we communicate as well as we think?
   *Journal of Personality and Social Psychology* 89(6):925–936.
   [doi:10.1037/0022-3514.89.6.925](https://doi.org/10.1037/0022-3514.89.6.925)
3. Savitsky K, Keysar B, Epley N, Carter T, Swanson A (2011). The closeness-communication bias: increased egocentrism
   among friends versus strangers. *Journal of Experimental Social Psychology* 47:269–273.
   [doi:10.1016/j.jesp.2010.09.005](https://doi.org/10.1016/j.jesp.2010.09.005)
4. Eyal T, Steffel M, Epley N (2018). Perspective mistaking: accurately understanding the mind of another requires
   getting perspective, not taking perspective. *Journal of Personality and Social Psychology* 114(4):547–571.
   [doi:10.1037/pspa0000115](https://doi.org/10.1037/pspa0000115)
5. Orobio de Castro B, Veerman JW, Koops W, Bosch JD, Monshouwer HJ (2002). Hostile attribution of intent and
   aggressive behavior: a meta-analysis. *Child Development* 73(3):916–934.
   [doi:10.1111/1467-8624.00447](https://doi.org/10.1111/1467-8624.00447)
6. Butler EA, Egloff B, Wilhelm FH, Smith NC, Erickson EA, Gross JJ (2003). The social consequences of expressive
   suppression. *Emotion* 3(1):48–67. [doi:10.1037/1528-3542.3.1.48](https://doi.org/10.1037/1528-3542.3.1.48)
7. Gross JJ, John OP (2003). Individual differences in two emotion regulation processes: implications for affect,
   relationships, and well-being. *Journal of Personality and Social Psychology* 85(2):348–362.
   [doi:10.1037/0022-3514.85.2.348](https://doi.org/10.1037/0022-3514.85.2.348)
8. Hull L, Petrides KV, Allison C, Smith P, Baron-Cohen S, Lai MC, Mandy W (2017). "Putting on my best normal": social
   camouflaging in adults with autism spectrum conditions. *Journal of Autism and Developmental Disorders*
   47(8):2519–2534. [doi:10.1007/s10803-017-3166-5](https://doi.org/10.1007/s10803-017-3166-5)
9. Bonanno GA, Papa A, Lalande K, Westphal M, Coifman K (2004). The importance of being flexible: the ability to both
   enhance and suppress emotional expression predicts long-term adjustment. *Psychological Science* 15(7):482–487.
   [doi:10.1111/j.0956-7976.2004.00705.x](https://doi.org/10.1111/j.0956-7976.2004.00705.x)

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
