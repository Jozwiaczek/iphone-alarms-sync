<p align="center">
  <img src="assets/social-preview.png" alt="iPhone Alarms Sync">
</p>

<h1 align="center">iPhone Alarms Sync</h1>

<p align="center"><strong>Your iPhone alarm. Now a Home Assistant trigger.</strong></p>

<p align="center">
  <a href="https://github.com/Jozwiaczek/iphone-alarms-sync/releases/latest"><img src="https://img.shields.io/github/v/release/Jozwiaczek/iphone-alarms-sync?label=stable" alt="Stable version"></a>
  <a href="docs/reference.md#beta-versions"><img src="https://img.shields.io/badge/dynamic/xml?url=https%3A%2F%2Fgithub.com%2FJozwiaczek%2Fiphone-alarms-sync%2Freleases.atom&query=concat%28%28%2F%2F%2A%5Blocal-name%28%29%3D%27entry%27%5D%2F%2A%5Blocal-name%28%29%3D%27title%27%5D%5Bcontains%28.%2C%27beta%27%29%5D%29%5B1%5D%2C%20substring%28%27none%27%2C%201%2C%204%20%2A%20not%28%28%2F%2F%2A%5Blocal-name%28%29%3D%27entry%27%5D%2F%2A%5Blocal-name%28%29%3D%27title%27%5D%5Bcontains%28.%2C%27beta%27%29%5D%29%5B1%5D%29%29%29&label=beta&color=orange" alt="Beta version"></a>
  <a href="https://github.com/Jozwiaczek/iphone-alarms-sync/releases"><img src="https://img.shields.io/github/downloads/Jozwiaczek/iphone-alarms-sync/total?label=downloads" alt="Downloads"></a>
</p>

<p align="center">New versions come out as a <a href="docs/reference.md#beta-versions">beta</a> first.</p>

<p align="center">
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=Jozwiaczek&repository=iphone-alarms-sync&category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open in the Marketplace"></a>
</p>

Wake up to a warm bedroom. Lights on when the alarm rings.

Works on iPhone, iPad and Mac. One shortcut sends your alarms to Home Assistant when you close the Clock app.

## ✨ What you get

- Every alarm as a device: time, label, repeat days, on or off.
- A Next alarm sensor, to act before you wake up.
- An **Alarm goes off** trigger for one alarm or many.
- Every phone at home, each with its own alarms.
- A dashboard card that looks like the Clock app ([setup](docs/dashboard-card.md)).
- Setup and entities [in your language](custom_components/iphone_alarms_sync/translations/).

The shortcut templates hold no personal data. [Read their source](shortcuts/).

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/card-dark.png">
    <img src="assets/card-light.png" width="390" alt="The iPhone Alarms card: the alarms with their times, labels and repeat days. An Automations row above them. One alarm is open: its snooze, next ring and last events">
  </picture>
</p>

### Which shortcut does what

Sync is required. The event shortcuts are optional.

| Home Assistant gets | Clock app alarms | Sleep \| Wake Up alarm |
|---|---|---|
| Devices, Next alarm | Sync | No |
| Goes off | Sync ([estimated](docs/shortcuts.md#estimated-goes-off))<br>Alarm Event<br>Device Event | Device Event |
| Snoozed, stopped | Alarm Event<br>Device Event | Device Event |
| Wind Down, Bedtime, Waking up | No | Device Event |

Each event is one shortcut copy with its own automation:

- Alarm Event: one alarm, 3 copies per alarm.
- Device Event: any alarm and Sleep, up to 9 copies.

<p align="center">
  <img src="assets/events.png" width="720" alt="One event is one iOS automation. Each alarm has Goes off, Snoozed and Stopped. So do Any alarm and the Wake-Up alarm. The Sleep schedule has Wind Down, Bedtime and Waking up">
</p>

### Good to know

- Sync is one-way. Home Assistant can't change your alarms.
- iOS hides the Sleep | Wake Up alarm from Shortcuts. Only its events come in.
- Sleep Focus on or off? Use the Focus sensor of the [Home Assistant app](https://companion.home-assistant.io/docs/core/sensors/).
- Changes arrive only when a shortcut runs. Set alarms with Siri or a Watch? [Add a trigger](docs/shortcuts.md#more-ways-to-sync).
- iOS turns a one-time alarm off after it rings. Home Assistant shows it until the next sync.
- Next alarm uses Home Assistant's time zone.

## 🚀 Installation

You need Home Assistant 2026.8+ and the Home Assistant app 2026.9.3+. Use an iPhone or iPad with iOS 17+, or a Mac with Shortcuts automations.

### Step 1: Install from the Marketplace

1. Click **Open in the Marketplace** above. Or search for "iPhone Alarms Sync" in Settings → Marketplace.
2. Download "iPhone Alarms Sync".
3. Restart Home Assistant.

On Home Assistant 2026.8–2026.10 the button opens HACS.

### Step 2: Add your phone

[![Add integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=iphone_alarms_sync)

1. Click **Add integration** above. Or go to Settings → Devices & Services → Add Integration → "iPhone Alarms Sync".
2. Pick your Home Assistant app device, or enter a name.
3. Follow the screen. It shows your **Phone ID**, the Sync shortcut and its automation.

Event shortcuts: **Configure → Event Shortcuts Setup**. Every step is in the [Shortcuts Setup Guide](docs/shortcuts.md).

## 🎯 Examples

Warm the bedroom 30 minutes before the next alarm:

```yaml
triggers:
  - trigger: time
    at:
      entity_id: sensor.johns_iphone_next_alarm
      offset: "-00:30:00"
actions:
  - action: climate.set_temperature
    target:
      entity_id: climate.bedroom
    data:
      temperature: 21
```

Turn on the light when an alarm goes off. In the editor, pick the **Alarm goes off** trigger. In YAML:

```yaml
triggers:
  - trigger: iphone_alarms_sync.goes_off
    target:
      entity_id: event.johns_iphone_wake_alarm
actions:
  - action: light.turn_on
    target:
      entity_id: light.bedroom
```

Both work with Sync alone. An event shortcut makes *goes off* exact.

## 🔧 Troubleshooting

Most problems come from the shortcut. See the [Troubleshooting guide](docs/shortcuts.md#troubleshooting).

Reporting a bug? Attach the diagnostics from Settings → Devices & services → iPhone Alarms Sync → ⋮.

Still stuck? Ask in [Q&A](https://github.com/Jozwiaczek/iphone-alarms-sync/discussions/categories/q-a).

## 📚 More

- [Shortcuts Setup Guide](docs/shortcuts.md): every shortcut, step by step
- [Reference](docs/reference.md): entities, triggers, event data, options, removal
- [Beta versions](docs/reference.md#beta-versions)
- [Issues](https://github.com/Jozwiaczek/iphone-alarms-sync/issues)

## 🤝 Contributing

Bug reports, ideas and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

Missing your language? [Add it](CONTRIBUTING.md#adding-a-language).

## ☕ Support

Find it useful? You can support it:

[![GitHub Sponsors](https://img.shields.io/badge/sponsor-30363D?style=for-the-badge&logo=GitHub-Sponsors&logoColor=#EA4AAA)](https://github.com/sponsors/Jozwiaczek) [![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/jozwiaczek)
