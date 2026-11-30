# Contributing

Thanks for helping! Bug reports, ideas and pull requests are welcome.

## Found a bug?

1. Try the [Troubleshooting guide](docs/shortcuts.md#troubleshooting) first: most problems come from the iOS shortcut, not from Home Assistant.
2. Still broken? Open a [bug report](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/new?template=bug_report.yml).

## Have an idea or a question?

- Question about setup: ask in [Discussions](https://github.com/Jozwiaczek/iphone-alarms-sync/discussions/categories/q-a).
- Idea: open a [feature request](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/new?template=feature_request.yml). For a bigger change, agree on it in an issue before you write the code.
- Security problem: see [SECURITY.md](SECURITY.md), not a public issue.

## Want to send a pull request?

Looking for a first task? Pick one of the [good first issues](https://github.com/Jozwiaczek/iphone-alarms-sync/labels/good%20first%20issue). Never opened a pull request? The [first-contributions](https://github.com/firstcontributions/first-contributions) tutorial shows the steps.

You need [uv](https://docs.astral.sh/uv/).

1. Fork the repository and clone your fork.
2. `uv sync` installs Home Assistant and the test tools into `.venv`.
3. Make the change and add a test for the new behavior or the fixed bug.
4. `uv run scripts/check.sh` runs the linter and formatter check (ruff), the type check (mypy), the shortcut template check and the tests. Test coverage must stay at 95% or more; the report lists the lines without tests. To fix formatting: `uv run ruff format custom_components scripts tests`.
5. Try it in a real Home Assistant: copy `custom_components/iphone_alarms_sync` into its `config/custom_components` folder and restart it.
6. Open the pull request against `main` and fill in the template. Add screenshots if something visible changes (setup dialog, entities, options).

Optional: `npm install` (needs Node.js) enables Git hooks that run the checks before each commit and check the commit message.

### What happens next

CI runs the same checks. The maintainer reviews the pull request and squash-merges it once the checks pass. Your change ships in the next beta (`vX.Y.Z-beta.N`), then in the next stable release.

## Code

- The integration lives in `custom_components/iphone_alarms_sync`, the tests in `tests`.
- Texts shown to users are in `translations/en.json`. Entity names and icons use the entity key (`translations/en.json`, `icons.json`).
- Keep it small: no options or abstractions that nobody asked for.
- The dashboard card is one file with no build step: `custom_components/iphone_alarms_sync/frontend/iphone-alarms-card.js`. Its tests are in `tests/frontend` (`npm install`, then `node --test tests/frontend/`). To see it, serve the repo root (`python3 -m http.server`) and open `tests/frontend/preview.html`.
- Changed how the card looks? Run `node scripts/card_screenshots.mjs --readme` to update the README pictures, and `node scripts/card_screenshots.mjs` for every state (needs Google Chrome).

## Adding a language

The integration and the dashboard card are translated together, so the whole UI stays in one language. Use the language code Home Assistant uses, such as `de` or `pt-BR`.

**Integration.** Copy `custom_components/iphone_alarms_sync/translations/en.json` to `<code>.json` and translate the values. Keep unchanged:

- the keys and the placeholders (`{phone_id}`, `{subtype}` and the like);
- the names of the shortcuts (Sync, Device Event, Alarm Event) and of their import questions and steps (`Phone ID`, `Server`, `Action`, `Perform action`): they stay in English on the phone.

Home Assistant shows English for a missing key without a warning. `tests/test_translations.py` fails on a missing or extra key and on a changed placeholder.

**Card.** In `frontend/iphone-alarms-card.js`, add a `<code>` block to `STRINGS`, next to `en` and `pl`, with the keys of `en`. A missing key falls back to English, so leave out what reads the same. Dates and day names come from `Intl` in the user's language; only the words around them, such as "Today", need translating. Some entries are functions, for plurals or grammar: see how `pl` does `missing` and `every`.

**Checking.**

- Add a test like `Polish: the card and its editor` to `tests/frontend/card.dom.test.js`, write its snapshot with `node --test --test-update-snapshots tests/frontend/` and read the snapshot through.
- `uv run scripts/check.sh` runs everything, the JS tests included.
- `node scripts/card_screenshots.mjs card-screenshots-<code> --lang=<code>` takes every state of the card in your language. Check the narrow ones (`expanded-dark-180.png`): longer words wrap there first. In the browser preview, add `?lang=<code>` to `tests/frontend/preview.html`.
- In Home Assistant: your profile → **Language**, then open the integration's pages, the card and its editor.

**Pull request.** Title it `🌐 Add <language>`, one language per pull request. If you can, ask a native speaker to review it.

## Pull request title

The pull request is squash-merged, so its title becomes the commit, the version bump and a line in the release notes that users read in Home Assistant. Write it for users, start it with a [gitmoji](https://gitmoji.dev) and keep it at most 72 characters, for example `🐛 Fix next alarm after midnight`. CI checks the title.

One pull request, one change users get: a fix and a feature are two pull requests, so each gets its own line and the right version bump. Tests, docs and refactoring that belong to the change stay in it.

Pick the most specific emoji: it is shown in front of the line. The [gitmoji spec](https://gitmoji.dev/specification) decides the bump.

| Changes something users get | Emoji |
| --- | --- |
| Breaking change (users must redo setup, automations break): major release | 💥 |
| New feature: minor release | ✨ |
| Bug fix, urgent fix, small fix | 🐛 🚑️ 🩹 |
| Look of setup screens and entities | 💄 |
| Texts and wording, a new language | 💬 🌐 |
| Clearer errors and messages | 🥅 |
| Faster, safer | ⚡️ 🔒️ |
| Migration of saved data | 🗃️ |
| Follow a change in Home Assistant or iOS Shortcuts | 👽️ |
| Icons and brand images | 🍱 |
| Deprecate a feature | 🗑️ |
| The integration's own requirement (`manifest.json`) | ⬆️ |

| Changes nothing users get: no release, folded under "Under the hood" | Emoji |
| --- | --- |
| Documentation, README | 📝 |
| Tests | ✅ |
| CI, release tooling, development dependencies | 👷 |
| Development scripts, developer experience | 🔨 🧑‍💻 |
| Refactoring, removing code or files | ♻️ 🔥 |

Use 🔧 only for configuration users get (`hacs.json`, `manifest.json`). Removing a feature is 💥 or 🗑️, not 🔥. To see the notes the next release gets: `node release/gitmoji.js` (after `npm install`).

The maintainer fixes the title on merge if needed.

## Releases

Every push to `main` with a change users get publishes a beta (`vX.Y.Z-beta.N`). A maintainer publishes the stable release by running the **Release** workflow manually; it collects all changes since the last stable release into the release notes and `CHANGELOG.md`. Betas get the same notes. Every release carries `iphone-alarms-sync.zip`: HACS installs it and shows its download count. Nothing is published unless the checks pass.

## Shortcut templates

Anyone can change a template; the maintainer publishes it.

To change one:

1. Edit the template in `shortcuts/*.plist` and run `python3 scripts/shortcuts.py check` (part of `scripts/check.sh` and CI). To catch your own values, list them one per line in `~/.config/iphone-alarms-sync/private.txt`.
2. On a Mac, try it: `python3 scripts/shortcuts.py build --test-phone-id test` signs copies named "… (test)" into `dist/`. Open one, add it and run it. Home Assistant rejects the made-up ID, so nothing changes.
3. Open the pull request. New links are published after the merge.

To publish, on a Mac:

1. `python3 scripts/shortcuts.py build` signs the templates into `dist/`.
2. Open each file, add it with the import questions left empty, then **Share → Copy iCloud Link**.
3. `python3 scripts/shortcuts.py verify <link>…` checks what each link really serves. Only then update the links in `const.py` and the [Shortcuts Setup Guide](docs/shortcuts.md).

### Optional: from the command line

Publishing and testing templates also run from a shell, so a script or an AI agent can do them. You don't need this to contribute. `build` also signs a helper shortcut from `scripts/bridge.py`: open `dist/iPhone Alarms Sync: Bridge.shortcut` once and add it. Its first link asks on the Mac to allow sharing and the clipboard; choose **Always Allow**. Then, with `python3 scripts/shortcuts.py`:

- `install <file>` adds a `.shortcut` file. With [Peekaboo](https://github.com/openclaw/Peekaboo) installed and allowed Accessibility and Screen Recording, it presses **Add Shortcut** (or **Replace**) itself; otherwise press it yourself.
- `link <template>` checks that the installed template matches its source, creates its iCloud link and verifies it.
- `pull <name> [-o file]` saves an installed shortcut as a plist.
- `delete <name>` deletes a shortcut on all your devices and keeps a copy in `dist/deleted/` that `open` adds back.

Each command needs exactly one installed shortcut with that name. Adding a shortcut again keeps the old one under a new name ("… 1"), so delete it. With **Always Allow**, the helper shares and deletes any shortcut without asking, so add it only on your own devices.
