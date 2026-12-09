# Changelog

## [v1.7.3](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.7.2...v1.7.3) (2026-12-09)

### 🐛 Fixes and improvements

- 🐛 Remove alarms in Home Assistant when none are left on the phone ([#81](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/81))

<details>
<summary>🧰 Under the hood (1)</summary>

- 📝 Point to the Focus sensor for Sleep Focus again ([#80](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/80))

</details>

## [v1.7.2](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.7.1...v1.7.2) (2026-12-01)

### 🐛 Fixes and improvements

- 💄 Show icons for alarm triggers and events ([#68](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/68))
- 🌐 Add German ([#75](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/75))

<details>
<summary>🧰 Under the hood (7)</summary>

- 📝 Explain how to fix "Unknown action" after an app update ([#69](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/69))
- 📝 Point to the Home Assistant app's Focus sensor for Sleep Focus ([#70](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/70))
- 📝 Shorter README that shows what each shortcut gives ([#71](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/71))
- 📝 Add an Add integration button to the README ([#72](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/72))
- 📝 Explain an empty action list in Shortcuts ([#74](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/74))
- 👷 Bump the python group with 2 updates ([#73](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/73))
- 👷 Bump cross-spawn to 7.1.2 to fix a security alert ([#77](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/77))

</details>

## [v1.7.1](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.7.0...v1.7.1) (2026-11-30)

### 🐛 Fixes and improvements

- 🔧 Install from a release zip so the Marketplace counts downloads ([#60](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/60))
- 💬 Point Siri users to more sync triggers in setup ([#66](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/66))

<details>
<summary>🧰 Under the hood (4)</summary>

- 📝 Show more ways to sync alarms set with Siri or Watch ([#62](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/62))
- 📝 Show the current beta in the README ([#61](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/61))
- 📝 Explain that Sync can't see the Sleep | Wake Up alarm ([#63](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/63))
- 📝 Link to the translations instead of listing languages ([#67](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/67))

</details>

## [v1.7.0](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.6.0...v1.7.0) (2026-11-26)

### ✨ New features

- ✨ Add a dashboard card that lists your iPhone alarms ([#51](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/51))
- ✨ Show when each alarm last went off on the alarms card ([#54](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/54))
- ✨ List every automation of a phone and its alarms in one Automations row ([#56](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/56))
- ✨ Let alarms card options come from Jinja2 templates ([#58](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/58))

### 🐛 Fixes and improvements

- 🌐 Show the integration and its dashboard card in Polish ([#52](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/52))
- 🗑️ Drop the Sleep | Wake Up row from the alarms card ([#53](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/53))
- 🐛 Show automations that use the whole phone on the alarms card ([#55](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/55))

<details>
<summary>🧰 Under the hood (6)</summary>

- 📝 Show what the integration offers at the top of the README ([#47](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/47))
- 👷 Stop commenting on every pull request in a release ([#48](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/48))
- 👷 Comment the release version on pull requests again ([#49](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/49))
- 🔥 Remove the unused Snooze time number: iOS never shared it ([#50](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/50))
- 📝 Explain timeouts caused by a stuck Home Assistant app connection ([#57](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/57))
- 👷 Number betas per version instead of per workflow run ([#59](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/59))

</details>

## [v1.6.0](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.5.0...v1.6.0) (2026-11-24)

### ✨ New features

- ✨ Fire an estimated goes off for each alarm without event shortcuts ([#37](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/37))

### 🐛 Fixes and improvements

- 🔒️ Limit the release workflow token to read access by default ([#40](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/40))
- 🌐 Recognize repeat days from iPhones set to any language ([#44](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/44))
- 🩹 Name alarm devices by label so new entity IDs keep no stale time ([#46](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/46))

<details>
<summary>🧰 Under the hood (7)</summary>

- 📝 Explain in the README what each shortcut gives you ([#35](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/35))
- 📝 Say that Mac works too, in the README and setup screens ([#36](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/36))
- 📝 Point README readers to Q&A and the contributing guide ([#38](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/38))
- 📝 Shorten the README and move the reference to its own page ([#39](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/39))
- ✅ Test every setup and options step ([#42](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/42))
- 👷 Write release notes for Home Assistant and bump by the gitmoji spec ([#41](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/41))
- 📝 Explain XPC errors and VPN helper shortcuts in troubleshooting ([#45](https://github.com/Jozwiaczek/iphone-alarms-sync/pull/45))

</details>

## [v1.5.0](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.4.1...v1.5.0) (2026-11-16 22:02)

### ✨ New Features
- Expose alarm settings as attributes on the ID sensor (#14) ([#14](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/14)) [[83596415825cced6f526e701fd4eaf244dcc588b](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/83596415825cced6f526e701fd4eaf244dcc588b)]
- Add alarm event entities and "Alarm goes off" triggers [[a7697242829c31ed1504c439cf604477ff9a75d1](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/a7697242829c31ed1504c439cf604477ff9a75d1)]
- Add diagnostics download and clearer issue forms (#23) ([#23](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/23)) [[803cad0a04653c24f7c9d77ae24cb0baabec6ea5](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/803cad0a04653c24f7c9d77ae24cb0baabec6ea5)]

### 🐛 Bug Fixes
- Reject malformed alarms from the Sync shortcut [[da1f0c4b53626bac3eca5b6ff13ffdd002d0def0](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/da1f0c4b53626bac3eca5b6ff13ffdd002d0def0)]
- Point shortcut errors to the right step [[1c6b2c50a63fd37630fb0998206b17f03aafa1a6](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/1c6b2c50a63fd37630fb0998206b17f03aafa1a6)]
- Fix empty Home Wi-Fi stopping shortcuts (#27) ([#27](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/27)) [[d74deb0efa2882e08f102c7343ba8c462fcba036](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/d74deb0efa2882e08f102c7343ba8c462fcba036)]

### 💄 UI/UX Updates
- Show readable times and names in Events History [[2ed206484fc0168c6356df2ee0be4246527e3330](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/2ed206484fc0168c6356df2ee0be4246527e3330)]
- Put alarm IDs first and shorten the setup screens [[d3544fef95f05fd58e315e571775508edc84a132](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/d3544fef95f05fd58e315e571775508edc84a132)]

### 🔧 Configuration
- Add beta release channel (#17) ([#17](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/17)) [[85c6254674358e28f2ff09d5b3aaff3e835afb4f](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/85c6254674358e28f2ff09d5b3aaff3e835afb4f)]
- Fix release time, CI bump level and install step [[42eefc2fd7812b1032586098b82cfbb5fba28247](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/42eefc2fd7812b1032586098b82cfbb5fba28247)]

### 📝 Documentation
- Add contributing guide and issue and PR templates [[ff7f9634c7f8924103c3a4cdfb5e937f083dfc65](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/ff7f9634c7f8924103c3a4cdfb5e937f083dfc65)]
- Make contributing simpler and protect main (#21) ([#21](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/21)) [[3a6a02d4b8eacb8b2334d5a87f34f412a6608a47](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/3a6a02d4b8eacb8b2334d5a87f34f412a6608a47)]
- Load AGENTS.md in Claude Code ([#26](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/26)) [[875e983c27a50b57d80b452a9ee1f4cc9232f8f9](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/875e983c27a50b57d80b452a9ee1f4cc9232f8f9)]

### 💚 CI/CD
- Gate releases on passing checks [[8110dd9e7b79cbad609d3627f4baa9864f13b34b](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/8110dd9e7b79cbad609d3627f4baa9864f13b34b)]

### 🔥 Removals
- Remove the duplicate strings file and unused release zip [[03be9c9a9f7157aceaed61fdafa38e954eb90fbe](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/03be9c9a9f7157aceaed61fdafa38e954eb90fbe)]

### ✅ Tests
- Cover device triggers, snooze time and the no-data repair [[dc50740e929f34608f885b907d2ca2ea78ccd657](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/dc50740e929f34608f885b907d2ca2ea78ccd657)]

### ⬆️ Dependencies Upgraded
- Update QR code library to segno 1.6.6 (#28) ([#28](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/28)) [[d64250c5e316a0d569f57af0de56a8f428c7211c](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/d64250c5e316a0d569f57af0de56a8f428c7211c)]
- Update dependencies (#32) ([#32](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/32)) [[8234caef5e79b028ced66c6c166dc58a10b62026](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/8234caef5e79b028ced66c6c166dc58a10b62026)]
- Bump picomatch from 2.3.1 to 2.3.2 (#34) ([#34](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/34)) [[9e239f012b772cbdc9a3f364816c60d2abf45156](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/9e239f012b772cbdc9a3f364816c60d2abf45156)]
- Bump lodash from 4.17.21 to 4.18.1 (#33) ([#33](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/33)) [[6a76cfb621ac71278f296e4fe87a8a0f716dcebe](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/6a76cfb621ac71278f296e4fe87a8a0f716dcebe)]

### 💬 Text & Literals
- Name entities in plain English and add icons [[ceb93636fd5281dace20eb803c08ae86fc2ee155](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/ceb93636fd5281dace20eb803c08ae86fc2ee155)]
- Show bug form checkboxes as plain text (#24) ([#24](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/24)) [[d48ecf232bb83879540a1221ea77119ab000c554](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/d48ecf232bb83879540a1221ea77119ab000c554)]

### 🔨 Development Scripts
- Add one check script for hooks, CI and contributors [[f8b4736e606216bd58a83ec056a5ccba03225501](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/f8b4736e606216bd58a83ec056a5ccba03225501)]
- Manage and publish iOS shortcuts from the command line (#25) ([#25](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/25)) [[ce791019aaf61baf4bf414d0a11a11a1e04a504c](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/ce791019aaf61baf4bf414d0a11a11a1e04a504c)]

## [v1.4.1](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.4.0...v1.4.1) (2026-11-13 20:11)

### 🐛 Bug Fixes
- Fix Edit Device changes lost on reload ([#16](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/16)) [[3910fe70911629cad20b71f4d2cf64b67cc1b5a5](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/3910fe70911629cad20b71f4d2cf64b67cc1b5a5)]

## [v1.4.0](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.3.0...v1.4.0) (2026-11-08 22:11)

### ✨ New Features
- Replace missed-event repair with a sensor ([#13](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/13)) [[7115599cbd7f5147c25041f3b5b9e2e606533a2d](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/7115599cbd7f5147c25041f3b5b9e2e606533a2d)]

## [v1.3.0](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.2.5...v1.3.0) (2026-11-08 19:11)

### ✨ New Features
- Warn when an alarm event is missing ([#10](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/10)) [[e10dfb5f5725dbee44477b397abad2e2485cbb4d](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/e10dfb5f5725dbee44477b397abad2e2485cbb4d)]
- Add optional Home Wi-Fi check to shortcuts ([#11](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/11)) [[b237312ff209b9162c9e0a88b74d6a5f1bde4424](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/b237312ff209b9162c9e0a88b74d6a5f1bde4424)]

## [v1.2.5](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.2.4...v1.2.5) (2026-11-08 16:11)

### 🔧 Configuration
- Fix changelog links ([#9](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/9)) [[1c2771410827c63b79592f46b9ccb92c6e89b827](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/1c2771410827c63b79592f46b9ccb92c6e89b827)]

## [v1.2.4](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.2.3...v1.2.4) (2026-11-08 12:11)

### ⬆️ Dependencies Upgraded
- Upgrade GitHub Actions to Node 24 versions (#7) ([#7](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/7)) [[bded7f52f74f8c541dc88ed02febe4a8b307ff80](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/bded7f52f74f8c541dc88ed02febe4a8b307ff80)]

## [v1.2.3](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.2.2...v1.2.3) (2026-11-08 12:11)

### 🐛 Bug Fixes
- Fix next alarm, deleted alarms and duplicate phone setup (#6) ([#6](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/6)) [[172056c3e0fd9886e19724e6696811781ed5a76a](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/172056c3e0fd9886e19724e6696811781ed5a76a)]

## [v1.2.2](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.2.1...v1.2.2) (2026-11-08 12:11)

### 💄 UI/UX Updates
- Add brand assets for Marketplace (#5) ([#5](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/5)) [[30b8b055cae1d51a15596a000ecaf4f7d4a359d1](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/30b8b055cae1d51a15596a000ecaf4f7d4a359d1)]

## [v1.2.1](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.2.0...v1.2.1) (2026-11-07 23:11)

### 🐛 Bug Fixes
- Fix Phone ID error and device registry deprecations [[2872f75f829a35c1f61342fc4a7783cc926d0ad2](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/2872f75f829a35c1f61342fc4a7783cc926d0ad2)]

## [v1.2.0](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.1.8...v1.2.0) (2026-11-06 15:11)

### ✨ New Features
- Detect broken shortcuts after HA app update ([#1](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/1)) ([#2](https://github.com/Jozwiaczek/iphone-alarms-sync/issues/2)) [[fb2ba221bfd608a74ded1c210a4dbfccebd0f74a](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/fb2ba221bfd608a74ded1c210a4dbfccebd0f74a)]

## [v1.1.8](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.1.7...v1.1.8) (2026-01-05 10:01)

### 🐛 Bug Fixes
- Use event field in device event [[3597c707c1dd258368b0712e90d0588fc8b32091](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/3597c707c1dd258368b0712e90d0588fc8b32091)]

## [v1.1.7](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.1.6...v1.1.7) (2026-01-05 00:01)

### 🐛 Bug Fixes
- Fix device event service [[c4f3d58fb47b76b8899b8881342c342fa4179666](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/c4f3d58fb47b76b8899b8881342c342fa4179666)]

## [v1.1.6](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.1.5...v1.1.6) (2026-01-04 23:01)

### 🔧 Configuration
- Update shortcut links [[31b6a62d8dc138208f485ddd7c430497d328c295](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/31b6a62d8dc138208f485ddd7c430497d328c295)]

### 🩹 Simple Fixes
- Fix device event KeyError [[4fb4ee5f3675b2f062ef15cc1fd000443129f022](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/4fb4ee5f3675b2f062ef15cc1fd000443129f022)]

## [v1.1.5](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.1.4...v1.1.5) (2026-01-04 23:01)

### 💄 UI/UX Updates
- Update branding [[c287a98004dc90c0ff6cad54e3361582ed0f7610](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/c287a98004dc90c0ff6cad54e3361582ed0f7610)]

### 🔧 Configuration
- Update shortcut URLs [[fee57d38a579e5a6ea2ab15d0bf59eda86ffe1a9](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/fee57d38a579e5a6ea2ab15d0bf59eda86ffe1a9)]
- Update shortcuts [[e6c4f625badc83c1a4cac27e5c1efe3ce8f51ae3](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/e6c4f625badc83c1a4cac27e5c1efe3ce8f51ae3)]

## [v1.1.4](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.1.3...v1.1.4) (2026-01-04 22:01)

### 📝 Documentation
- Update license badge in README to GPL-3.0 [[2b776357bab43b29e8122b8f67ff994d8e5f0f23](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/2b776357bab43b29e8122b8f67ff994d8e5f0f23)]

## [v1.1.3](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.1.2...v1.1.3) (2026-01-04 21:01)

### ♻️ Code Refactoring
- Consolidate event services [[fcbd59167481997ae6882e232a2b89ecfaf1c836](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/fcbd59167481997ae6882e232a2b89ecfaf1c836)]

### 🔧 Configuration
- Add funding [[f2c6875ec00a4bfb25956e282c3230014ecba979](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/f2c6875ec00a4bfb25956e282c3230014ecba979)]

### 📝 Documentation
- Clarify QR scan device [[6bafc09dbdb0f250d00f3ac9f9beaa05bcdecf4e](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/6bafc09dbdb0f250d00f3ac9f9beaa05bcdecf4e)]
- Improve README [[6289b6992765faa4985e73c93b2340fd829e0a6e](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/6289b6992765faa4985e73c93b2340fd829e0a6e)]
- Improve README [[deffc777f4852820e45ea814869740edbf36ff39](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/deffc777f4852820e45ea814869740edbf36ff39)]

## [v1.1.2](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.1.1...v1.1.2) (2026-01-04 14:01)

### 📝 Documentation
- Add GPL-3.0 license [[efb06c0cff1d4c30824a30dad9b7f9ae890122e6](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/efb06c0cff1d4c30824a30dad9b7f9ae890122e6)]

## [v1.1.1](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.1.0...v1.1.1) (2026-01-04 11:01)

### ♻️ Code Refactoring
- Refactor release system with full gitmoji support [[ac99262b833dc6e3ca0181b4b5939cdb42a153fb](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/ac99262b833dc6e3ca0181b4b5939cdb42a153fb)]
- Refactor changelog format [[a40f87631eebecf818db60629b0e6bf7ef05c0d4](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/a40f87631eebecf818db60629b0e6bf7ef05c0d4)]

### 🧑‍💻 Developer Experience
- Improve cursor rules structure [[123936c0c5787f0b7b25d803897afea60da4e9df](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/123936c0c5787f0b7b25d803897afea60da4e9df)]

## [v1.1.0](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.0.6...v1.1.0) (2026-01-04 11:06)

### ✨ New Features
- Enhance release config with custom templates and issue resolution [[5c3db3d](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/5c3db3d77060e21c2d9b9adc60bd3b80049c3b5a)]

## [v1.0.6](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.0.5...v1.0.6) (2026-01-04 10:40)

### 🔧 Configuration
- Remove releaseNotes template from changelog configuration [[0dc605c](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/0dc605c9f274be0c74b6625e5d2f4bbfb6f1a0ff)]

## [v1.0.5](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.0.4...v1.0.5) (2026-01-04 10:20)

### ♻️ Code Refactoring
- Use semantic-release for changelog [[b6cef27](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/b6cef2772d63cac633ac90c88f774ddbf8792118)]

## [v1.0.4](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.0.3...v1.0.4) (2026-01-03 23:50)

### 🔧 Configuration
- Fix changelog config [[858d032](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/858d032ae71f738dd5ded61d12268bb29fa210e1)]

## [v1.0.3](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.0.2...v1.0.3) (2026-01-03 23:42)

### 🔧 Configuration
- Enhance changelog config [[65327d1](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/65327d164421e7b9da73ea3251088e3a0f4549c5)]

## [v1.0.2](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.0.1...v1.0.2) (2026-01-03 23:20)

### ♻️ Code Refactoring
- Replace custom changelog script [[5154296](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/515429652bb43f2a9bcf8432300c71e3ef5dc205)]

## [v1.0.1](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/v1.0.0...v1.0.1) (2026-01-03 23:07)

### 🏗️ Architectural Changes
- Refactor release system [[60aec5d](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/60aec5d4153447c5e0221116a49338b1304c3c75)]

### ♻️ Code Refactoring
- Replace gitmoji-changelog with semantic-release [[969a5c1](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/969a5c1d9a27cb078f95a175df84ba4660ecc564)]
- Refactor workflow execution [[b8a74a6](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/b8a74a653471572cd030773bb397c9685adfb2d6)]

### 💚 CI/CD
- Fix CI release [[8b349a1](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/8b349a1b097181e4f5031ee9369e7a2238626d8b)]

## [v1.0.0](https://github.com/Jozwiaczek/iphone-alarms-sync/compare/8f5af8a...v1.0.0) (2026-01-03 22:32)

### ✨ New Features
- Add device trigger labels and filter [[9aba919](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/9aba9192882ae5c20b3a01076c3d74f0a0a040fe)]
- Add Alarm ID sensor [[60dce52](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/60dce527cf8c5003c4d93840a8efbba0702e5aca)]
- Update native_value properties to return datetime objects instead of strings [[52d4465](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/52d4465f7416a91e11c5e9d28502909b2ec21740)]
- Set default mode for Snooze Number entity to "box" [[c7664bb](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/c7664bb472d6dd44fe1c7c26f8188d9e55c55c2c)]
- Add iCloud shortcut link with QR code [[44a9f07](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/44a9f0743bbb9bd048bc41c78f795f6a4addb3d4)]
- Add Snooze Time number entity [[c86d433](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/c86d433c38c51c37b2c01b3ae99aa98d5fe23d7a)]
- Add sleep events [[6c0c20e](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/6c0c20e10f7e0809a86259043ed5b2774f3fb129)]
- Improve alarm ID display and docs [[8869d5e](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/8869d5e95fa1f7b86f982f3b3f7a2fc1dd5b26fb)]
- Add Wake-Up/Any services and UUID parsing [[4f00424](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/4f004245c849e0eb7e5ff977cdb7f68d5083c354)]
- Add alarm event shortcuts [[53b1039](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/53b1039b084f80f564b699d9c2e15a950209c7e9)]
- Add alarm datetime sensors [[e01a684](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/e01a6842501813740ce0dcaa4e45bcf3607db7d2)]
- Add sync disabled alarms option [[c511bf8](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/c511bf855a48695b9c1d764513573defad6a5da0)]
- Enhance device configuration flow [[556fbfd](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/556fbfdfa21de898dd8dbabda41053f19cb2eff2)]
- Simplify device registration flow [[bc6bf53](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/bc6bf530da735a8368d80d824f4618be47f2412c)]
- Add iPhone alarms sync [[5946b9a](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/5946b9aa6f3b5e51dfc5372f6450fddae68d57b9)]

### 🏗️ Architectural Changes
- Multi-entry architecture [[540447b](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/540447b8468998eef946115bc4b7d286f75224c9)]
- Add release system [[6833de8](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/6833de8b991562eda0ce52da09bf8e1b91dc74c1)]

### ♻️ Code Refactoring
- Refactor sensors structure [[179405f](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/179405f8db7c1071060f77552e46dcd7841aaade)]
- Refactor to single config entry [[92c9e8f](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/92c9e8f9d9db16967509bdc048409421aad34173)]
- Improve registration flow [[512cf0d](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/512cf0daaddf3d1727e7b8e165d9094a15597a08)]
- Use gitmoji-changelog-action [[11f4286](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/11f428622df186955a79170c293f3f4bbc6a9041)]

### 🐛 Bug Fixes
- Fix next alarm recalculation [[42e788e](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/42e788e815e651d99a7204d4b1796f733d366346)]
- Fix entity_description reference [[e8b7aa0](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/e8b7aa09dd1300bd87652795c334741352703e71)]
- Fix snooze time display [[b814bcb](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/b814bcb0e20865485cb3e30f11adab3df1c4aa69)]
- Fix recursion in alarm event handlers [[7d26aa6](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/7d26aa6877352fe936efd842a9ecc74476d123ed)]
- Fix unavailable states during sync [[d5c2dae](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/d5c2daee1a958675fcd019e7a0aebfb8fec5bd72)]
- Fix datetime timezone errors [[706c738](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/706c738bf43ed0b55a575f0c7f8b1278562bcd69)]
- Fix alarms sync [[2699a97](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/2699a9778f7a4615f86be7fc1322d77300425bdf)]
- Fix sensor unavailable state [[2582f97](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/2582f97d6c51c80ebf5c6cdb3e32444d7d410b50)]
- Fix device registry API [[4aa7f51](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/4aa7f51a0ca3ebd200587a3f2f2464cbf866e02c)]
- Fix device relation [[4baa86e](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/4baa86ecb37b11464fcd8e2d28a9dfea33df9d7a)]
- Fix options flow error [[8186d83](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/8186d834803c55b6589e69a7d62250d88a96fcd0)]
- Fix integration setup [[3f4b231](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/3f4b23104100d75af2a30d86508e76a86535d32f)]
- Fix custom name input [[9fc77cc](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/9fc77cc32b1f5265cd84a2262e7e2798b845e061)]
- Fix CI changelog generation [[a813779](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/a813779d643f7bdd9eebd995b65b71383ae039eb)]

### 💄 UI/UX Updates
- Hide empty Next/Last Occurrence [[11fa0d1](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/11fa0d1877ad589ea79b25da16e4510f8319e8e3)]
- Change Alarm ID label to ID [[e47da20](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/e47da205902f6b9a8453a63286e04b91e04cf469)]
- Add shortcut import instructions [[7fa5b02](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/7fa5b02e33e6ebb0d22d8317da2d93302a853583)]
- Improve config form [[b45f3a6](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/b45f3a63f13926d4b40b1747e0f7fbd276bbc853)]

### 🔧 Configuration
- Refactor IPhoneAlarmsSyncSensor to use entity_description consistently [[c56b62d](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/c56b62d0ac4c5bacc4bb233fbf3c88556a4f5b4f)]
- Fix ruff errors and add pre-commit hooks [[898b851](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/898b851c8820286f7124b02d0ef0f78a85b7d2b8)]
- Refactor imports in iPhone alarms sync component [[45e27e9](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/45e27e993a64198befb7f4cb32b144985e74b20e)]
- Update manifest for iPhone alarms sync component [[2efc1c4](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/2efc1c46a32c2a6cc08a4bd38916b1c1ff0236e3)]
- Enhance iPhone alarms sync component [[d3b3be3](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/d3b3be37c68daf5d7cd6c84b4ee68b07ae8f33b5)]
- Update validate workflow [[7af08d6](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/7af08d667f5bd03c8b6cd77fe9afa63d83e671cb)]
- Update workflows [[27797c5](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/27797c59801a4cbff760a2d3109d40c8186045b0)]
- Update config [[8f57b02](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/8f57b02bd806c020b87db60590da3d2b845b664e)]

### 📝 Documentation
- Add detailed iOS Shortcuts setup instructions [[cb12df0](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/cb12df06b627a3b8e110301a22a0995438b7ab3d)]
- Simplify shortcut setup docs [[f2eb8d9](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/f2eb8d9c6962f8539b28e81d276c704d28f9c886)]

### 💚 CI/CD
- Fix CI workflow [[d235763](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/d235763b2d4540b5cc9d715f660a44f997636e8d)]
- Fix CI workflow [[1750e00](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/1750e00260581ada3c40f6b2b73b26e34a2d96d1)]

### 🗑️ Removals
- Remove general .cursorrules file [[2865a1f](https://github.com/Jozwiaczek/iphone-alarms-sync/commit/2865a1f2006b7f4c2526451c1d11a49b5a942103)]
