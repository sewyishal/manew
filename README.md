# ማነው? · Who is it?

[Play ማነው? on the web](https://manew-dun.vercel.app)

An Amharic-first party game for **3–20 players sharing one phone**. Everyone gets the same secret word except the imposters. Give a clue that proves you know the word without giving it away. If you're an imposter, listen closely and bluff.

The game starts in Amharic. Tap **EN** for English. The settings menu controls language, sound, vibration and discussion time.

## እንዴት ይጫወታል?

ያለ ኢንተርኔት ለመጫወት የተዘጋጀውን `index.html` ፋይል ብቻ ወደ ስልክዎ ይቅዱና በአሳሽ ይክፈቱት።

1. **ጨዋታ ጀምር** ይጫኑ። የተጫዋቾቹን ስም ያስገቡ። የአስመሳዮችን ብዛትና የቃላት ምድብ ይምረጡ።
2. ስልኩን በተራ ያቀባብሉ። እያንዳንዱ ተጫዋች ካርዱን ተጭኖ በመያዝ ብቻውን ይመልከት። ካርዱን ሲለቅ ሚስጥሩ ይደበቃል።
3. ቃሉን ሳይናገሩ በተራ ፍንጭ ይስጡ። ከዚያም ተወያይተው አስመሳይ ነው ብለው ለጠረጠሩት ተጫዋች በሚስጥር ድምፅ ይስጡ።

ሁሉም አስመሳዮች ከጨዋታው ሲወጡ ቡድኑ ያሸንፋል። የቀሩት አስመሳዮች ቁጥር ከሌሎቹ ተጫዋቾች ጋር እኩል ሲሆን ወይም ሲበልጥ አስመሳዮቹ ያሸንፋሉ።

## Play offline

If you already have the built `index.html`, copy **just that file** to your device. Double-click it on a computer or choose **Open with** in your phone's file manager and select a browser that runs JavaScript in local HTML files. Some file previews show only a static page.

The file contains the game, word lists, artwork, fonts and font license. Play needs no server, account or internet connection. If you're starting from the repository, [build the file](#build-from-source) first.

## Rules

1. **Set up the group.** Keep the numbered players or tap a name to edit it. Names must be unique. Choose at least one imposter. Imposters must start in the minority, so two require at least five players.
2. **Pick a deck.** Choose **ሁሉም (All)** for a random draw from all 192 built-in words, or choose Food, Culture, Cities, Animals, Celebrities, Objects, Professions or your own list. Custom words stay separate from All.
3. **Deal privately.** Pass the phone to the named player. Hold the card to see the secret word or the imposter role. Only imposters see **ፍንጭ (Hint)**. All imposters in the same game get the same hint. Release to hide the card, then tap **Next player**. On a keyboard, focus the card and hold Space or Enter.
4. **Give clues.** A randomly chosen active player starts each round. Take turns giving one clue each without saying the word, then discuss. The timer defaults to three minutes and can be set from 30 seconds to 10 minutes. Pause it, add a minute at zero or start voting early.
5. **Vote in private.** Each active player locks in one vote for someone else. After the last vote, everyone can look at the result. The player with the most votes leaves the game and stays silent.
6. **Resolve ties.** Everyone still in the game votes again, choosing only among the tied leaders. If the runoff also ties, nobody leaves. Start a fresh discussion with the same word.

**The group wins** when every imposter is out. **The imposters win** as soon as they equal or outnumber the other remaining players. Otherwise, continue with the same word and surviving players. **Play again** deals new roles and draws from the unused words in the selected deck. When the pool runs out, it refills and avoids the previous word. Reloading clears this history.

### Custom words and hints

Enter at least two different words or phrases, up to 40 characters each, separated by commas or new lines. Optionally add a hint of up to 48 characters after a vertical bar, as in `ጀበና | ከሙቀት ጋር ይያያዛል`. Your own hint appears as written. For plain entries the game reuses the built-in bilingual hint when it recognizes a word. Otherwise it gives a clue about the word’s length or spelling.

### Privacy on a shared phone

Keep the screen to yourself during your turn. The card hides on release or loss of focus. Leaving a ballot clears the unsubmitted choice. The game counts votes in aggregate and keeps names, custom words and settings in tab memory. Reloading clears the session, including any game in progress.

## Build from source

The build and tests have been run with Node.js 22.20.0. They use Node's standard library, so there are no packages to install. Run the build from the project root.

```sh
node build.js
```

This creates or replaces the root `index.html`. Open it directly in a browser. Edit the files under `src/` and rebuild after changes. The generated HTML is ignored by Git.

## Tests

Run the rules test directly against the source. It checks both winning paths across supported group sizes and imposter counts, plus ties, validation, replay and word lists.

```sh
node tests/rules.js
```

For the mobile flow, build first and use an installed Chrome browser. The browser scripts look for `C:/Program Files/Google/Chrome/Application/chrome.exe` by default. If Chrome is elsewhere, set the `CHROME_PATH` environment variable to the executable's full path.

```sh
node build.js
node tests/phone.js
```

The phone test opens the local build in headless Chrome with a temporary profile. It exercises touch reveals, handoffs, voting, ties and replay at mobile sizes and writes PNG captures to `tests/`. Check sound and vibration on a physical device that supports them.

### Optional screenshot review

Run these commands in order after building, with the same Chrome setup.

```sh
node tests/review.js
node tests/sheets.js
```

The first script captures 42 game states per language under `Review/screens/`. Open `Review/index.html` locally to browse them. The second checks the gallery and writes seven overview images to `Review/sheets/`. The generated captures and archives stay local.

## Project structure

| Path | Purpose |
| --- | --- |
| [build.js](build.js) | Inlines the source and assets into the single playable file |
| [src/template.html](src/template.html) and [src/style.css](src/style.css) | Page structure, responsive layout and motion |
| [src/game.js](src/game.js) | Random deals, rounds, vote counting, runoffs and win conditions |
| [src/ui.js](src/ui.js) | Bilingual screens, private handoffs, timer, sound and vibration |
| [src/words.js](src/words.js) | Amharic and English words and hints grouped by deck |
| [src/art.js](src/art.js) and `src/*.svg` | Icons, deck illustrations, card artwork, logo, friends and woven trim |
| `src/*.ttf` and [src/OFL.txt](src/OFL.txt) | Bundled variable fonts and their license |
| [tests/](tests/) | Rules tests, browser tests and screenshot tools |
| [Review/index.html](Review/index.html) | Local gallery viewer for the optional screenshot review |

## Fonts and artwork

**Noto Sans Ethiopic** and **Noto Serif Ethiopic** are copyright 2022 [The Noto Project Authors](https://github.com/notofonts/ethiopic). Both are distributed under the [SIL Open Font License 1.1](src/OFL.txt). The build includes the copyright and license text in the HTML.

The ማነው? wordmark, friends illustration, ጥበብ-inspired trim, playing cards and deck illustrations were created for this game using SVG and CSS. The browser synthesizes the sound cues with Web Audio.
