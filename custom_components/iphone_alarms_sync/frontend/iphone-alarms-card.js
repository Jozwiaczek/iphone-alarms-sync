// iPhone Alarms card: a read-only list of the alarms that iPhone Alarms Sync
// keeps, laid out like the Alarms tab of the iOS Clock app.
// Plain web component, no build step: Home Assistant loads this file as is.

const DOMAIN = "iphone_alarms_sync";
const CARD = "iphone-alarms-card";
const EDITOR = "iphone-alarms-card-editor";
const PREVIEW_LIMIT = 5;
const DAY_MS = 86400000;
const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
// In the order the card shows them.
const BOOLEANS = ["show_disabled", "show_last_events", "show_automations"];
// Every option, in the editor's order. Each one can be a Jinja2 template.
export const OPTIONS = ["title", "devices", ...BOOLEANS];
// Entity and the text key of its event name.
const ALARM_EVENTS = [
  ["last_event_goes_off_at", "went_off"],
  ["last_event_snoozed_at", "snoozed"],
  ["last_event_stopped_at", "stopped"],
];
// The phone's event entities, in the order the Automations row lists them, before the alarms.
const PHONE_SUBJECTS = ["any_alarm", "wakeup_alarm", "sleep"];
const ALARM_KEYS = ["alarm_id", "next_occurrence_datetime", "last_occurrence_datetime", ...ALARM_EVENTS.map(([key]) => key)];
// A "goes off" from the phone this close after the scheduled time confirms that ring.
const CONFIRM_WINDOW_MS = 5 * 60000;
// Every text the card shows, by language. A language or key missing here falls back to English.
const STRINGS = {
  en: {
    description: "Your iPhone alarms, the way the Clock app shows them.",
    title: "Title",
    title_helper: "Leave empty for a more compact card.",
    devices: "Phones or alarms",
    devices_helper: "Pick phones (all their alarms) or single alarms. Leave empty to show every alarm.",
    show_disabled: "Show alarms that are off",
    show_disabled_helper: "Shown grayed out, with a crossed-out clock.",
    show_automations: "Show automations",
    show_automations_helper: "A row above the alarms with automations and scripts of the phone and its alarms.",
    show_last_events: "Show last events of an alarm",
    show_last_events_helper: "Tap an alarm to see when it last went off, was snoozed or stopped.",
    every_day: "Every day",
    weekdays: "Weekdays",
    weekends: "Weekends",
    // day: the weekday's full name; i: 0 for Monday.
    every: (day) => `Every ${day}`,
    and: "and",
    today: "Today",
    yesterday: "Yesterday",
    tomorrow: "Tomorrow",
    alarm: "Alarm",
    alarm_on: "On",
    alarm_off: "Off",
    went_off: "Went off",
    snoozed: "Snoozed",
    stopped: "Stopped",
    snooze: "Snooze",
    allowed: "Allowed",
    not_allowed: "Not allowed",
    next_ring: "Next ring",
    last_events: "Last events",
    none_yet: "None yet",
    estimated: "estimated",
    show_all_entities: "Show all entities",
    automations: "Automations",
    loading: "Loading…",
    load_error: "Couldn't load automations.",
    script: "Script",
    automation_off: "Off",
    no_automations: "No automations use this phone or its alarms.",
    // Named like the phone's event entities.
    any_alarm: "Any alarm",
    wakeup_alarm: "Wake-Up alarm",
    sleep: "Sleep",
    // Device triggers on the phone, which don't say which of the above they use.
    other: "Other",
    show_all: (n) => `Show all (${n})`,
    show_less: "Show less",
    retry: "Try again",
    no_phones: "No phones yet. Add one in Settings → Devices & services → iPhone Alarms Sync.",
    no_match: "No alarms match this card's filters.",
    no_alarms: "No alarms yet. Run the Sync shortcut on your phone.",
    missing: (n) => (n === 1 ? "1 selected device no longer exists." : `${n} selected devices no longer exist.`),
    templates: "Use a template for",
    templates_helper: 'A ticked option gets a Jinja2 template field. The variable "user" is the name of the person viewing the card.',
    // option: the setting's label; error: what Home Assistant said.
    template_error: (option, error) => `The "${option}" template failed: ${error}`,
    template_type: (option) => `The "${option}" template returns a value of the wrong type. See the card's documentation.`,
  },
  pl: {
    description: "Twoje budziki z iPhone'a, tak jak pokazuje je aplikacja Zegar.",
    title: "Tytuł",
    title_helper: "Zostaw puste, aby karta była bardziej zwarta.",
    devices: "Telefony lub budziki",
    devices_helper: "Wybierz telefony (wszystkie ich budziki) albo pojedyncze budziki. Zostaw puste, aby pokazać wszystkie budziki.",
    show_disabled: "Pokaż wyłączone budziki",
    show_disabled_helper: "Wyszarzone, z przekreślonym zegarem.",
    show_automations: "Pokaż automatyzacje",
    show_automations_helper: "Wiersz nad budzikami z automatyzacjami i skryptami telefonu oraz budzików.",
    show_last_events: "Pokaż ostatnie zdarzenia budzika",
    show_last_events_helper: "Dotknij budzika, aby zobaczyć, kiedy ostatnio zadzwonił, przeszedł w drzemkę albo został zatrzymany.",
    every_day: "Codziennie",
    weekdays: "Dni robocze",
    weekends: "Weekendy",
    // "Co" takes the accusative, which Intl doesn't give.
    every: (day, i) => `Co ${["poniedziałek", "wtorek", "środę", "czwartek", "piątek", "sobotę", "niedzielę"][i]}`,
    and: "i",
    today: "Dziś",
    yesterday: "Wczoraj",
    tomorrow: "Jutro",
    alarm: "Budzik",
    alarm_on: "Włączony",
    alarm_off: "Wyłączony",
    went_off: "Zadzwonił",
    snoozed: "Odłożony",
    stopped: "Zatrzymany",
    snooze: "Drzemka",
    allowed: "Dozwolona",
    not_allowed: "Niedozwolona",
    next_ring: "Następny dzwonek",
    last_events: "Ostatnie zdarzenia",
    none_yet: "Jeszcze brak",
    estimated: "szacowane",
    show_all_entities: "Pokaż wszystkie encje",
    automations: "Automatyzacje",
    loading: "Wczytywanie…",
    load_error: "Nie udało się wczytać automatyzacji.",
    script: "Skrypt",
    automation_off: "Wyłączona",
    no_automations: "Żadna automatyzacja nie używa tego telefonu ani jego budzików.",
    any_alarm: "Dowolny budzik",
    wakeup_alarm: "Budzik pobudki",
    sleep: "Sen",
    other: "Inne",
    show_all: (n) => `Pokaż wszystkie (${n})`,
    show_less: "Pokaż mniej",
    retry: "Spróbuj ponownie",
    no_phones: "Brak telefonów. Dodaj telefon w Ustawienia → Urządzenia oraz usługi → iPhone Alarms Sync.",
    no_match: "Żaden budzik nie pasuje do filtrów tej karty.",
    templates: "Użyj szablonu dla",
    templates_helper: "Zaznaczona opcja dostaje pole na szablon Jinja2. Zmienna „user” to imię osoby, która ogląda kartę.",
    template_error: (option, error) => `Szablon „${option}” nie działa: ${error}`,
    template_type: (option) => `Szablon „${option}” zwraca wartość złego typu. Zajrzyj do dokumentacji karty.`,
    no_alarms: "Brak budzików. Uruchom skrót Sync na telefonie.",
    missing: (n) =>
      ({
        one: "1 wybrane urządzenie już nie istnieje.",
        few: `${n} wybrane urządzenia już nie istnieją.`,
      })[new Intl.PluralRules("pl").select(n)] ?? `${n} wybranych urządzeń już nie istnieje.`,
  },
  de: {
    description: "Deine iPhone-Wecker, so wie die Uhr-App sie zeigt.",
    title: "Titel",
    title_helper: "Leer lassen für eine kompaktere Karte.",
    devices: "Telefone oder Wecker",
    devices_helper: "Wähle Telefone (alle ihre Wecker) oder einzelne Wecker. Leer lassen, um alle Wecker zu zeigen.",
    show_disabled: "Ausgeschaltete Wecker zeigen",
    show_disabled_helper: "Ausgegraut, mit durchgestrichener Uhr.",
    show_automations: "Automationen zeigen",
    show_automations_helper: "Eine Zeile über den Weckern mit Automationen und Skripten des Telefons und seiner Wecker.",
    show_last_events: "Letzte Ereignisse eines Weckers zeigen",
    show_last_events_helper: "Tippe auf einen Wecker, um zu sehen, wann er zuletzt geklingelt hat, auf Schlummern gestellt oder gestoppt wurde.",
    every_day: "Täglich",
    weekdays: "Wochentags",
    weekends: "Am Wochenende",
    // Every weekday name is masculine.
    every: (day) => `Jeden ${day}`,
    and: "und",
    today: "Heute",
    yesterday: "Gestern",
    tomorrow: "Morgen",
    alarm: "Wecker",
    alarm_on: "Ein",
    alarm_off: "Aus",
    went_off: "Geklingelt",
    snoozed: "Geschlummert",
    stopped: "Gestoppt",
    snooze: "Schlummern",
    allowed: "Erlaubt",
    not_allowed: "Nicht erlaubt",
    next_ring: "Nächstes Klingeln",
    last_events: "Letzte Ereignisse",
    none_yet: "Noch keine",
    estimated: "geschätzt",
    show_all_entities: "Alle Entitäten zeigen",
    automations: "Automationen",
    loading: "Wird geladen…",
    load_error: "Automationen konnten nicht geladen werden.",
    script: "Skript",
    automation_off: "Aus",
    no_automations: "Keine Automation nutzt dieses Telefon oder seine Wecker.",
    any_alarm: "Beliebiger Wecker",
    wakeup_alarm: "Aufwachwecker",
    sleep: "Schlaf",
    other: "Andere",
    show_all: (n) => `Alle zeigen (${n})`,
    show_less: "Weniger zeigen",
    retry: "Erneut versuchen",
    no_phones: "Noch keine Telefone. Füge eines hinzu unter Einstellungen → Geräte & Dienste → iPhone Alarms Sync.",
    no_match: "Kein Wecker passt zu den Filtern dieser Karte.",
    no_alarms: "Noch keine Wecker. Führe den Kurzbefehl Sync auf deinem Telefon aus.",
    missing: (n) => (n === 1 ? "1 gewähltes Gerät existiert nicht mehr." : `${n} gewählte Geräte existieren nicht mehr.`),
    templates: "Vorlage verwenden für",
    templates_helper: "Eine angehakte Option bekommt ein Feld für eine Jinja2-Vorlage. Die Variable „user“ ist der Name der Person, die die Karte ansieht.",
    template_error: (option, error) => `Die Vorlage „${option}“ ist fehlgeschlagen: ${error}`,
    template_type: (option) => `Die Vorlage „${option}“ gibt einen Wert vom falschen Typ zurück. Siehe die Dokumentation der Karte.`,
  },
};

/** The card's texts in a language, such as "pl" or "en-GB", and the locale for its dates. */
export function strings(language) {
  const own = STRINGS[language] ?? STRINGS[language?.split("-")[0]];
  // Dates follow the texts, so one line never mixes two languages.
  return { ...STRINGS.en, ...own, locale: own ? language : "en-US" };
}

// The editor form gets no `hass`; Home Assistant puts the user's language on <html lang>.
const editorStrings = () => strings(document.documentElement.lang);

/** Whether an option's value is a Jinja2 template: any text for `devices` and the switches, text with {{ or {% for the title. */
export function isTemplate(key, value) {
  return typeof value === "string" && (key !== "title" || /\{[{%]/.test(value));
}

/** Check the card config and fill in the defaults. Throws on a wrong type. Templates pass unless `templates` is false. */
export function validateConfig(config, templates = true) {
  if (!config || typeof config !== "object" || Array.isArray(config)) {
    throw new Error("Invalid configuration");
  }
  const kept = (key) => templates && isTemplate(key, config[key]);
  if (!kept("title") && config.title !== undefined && typeof config.title !== "string") {
    throw new Error("'title' must be text");
  }
  const devices = kept("devices") ? config.devices : (config.devices ?? []);
  if (!kept("devices") && (!Array.isArray(devices) || devices.some((id) => typeof id !== "string"))) {
    throw new Error("'devices' must be a list of device IDs");
  }
  for (const key of BOOLEANS) {
    if (!kept(key) && config[key] !== undefined && typeof config[key] !== "boolean") {
      throw new Error(`'${key}' must be true or false`);
    }
  }
  return {
    ...config,
    devices,
    ...Object.fromEntries(BOOLEANS.map((key) => [key, kept(key) ? config[key] : (config[key] ?? true)])),
  };
}

const TRUE = ["1", "true", "yes", "on", "enable"];
const FALSE = ["0", "false", "no", "off", "disable"];

/** A template's result read the way Home Assistant reads its own config (cv.boolean, cv.ensure_list). */
function coerce(key, value) {
  if (value === undefined || value === null) return undefined;
  // A title like "2026" comes back as a number; an empty one means no title.
  if (key === "title") return value === "" ? undefined : String(value);
  // An empty text is what `phones[user]` gives for someone not in the map: a wrong type, so no alarm shows.
  if (key === "devices") return typeof value === "string" && value ? [value] : value;
  if (typeof value === "number") return value !== 0;
  const text = typeof value === "string" ? value.trim().toLowerCase() : value;
  return TRUE.includes(text) ? true : FALSE.includes(text) ? false : value;
}

/**
 * The config with each template's result in its place, and the options whose result is wrong.
 * `results` maps an option to `{ result }` or `{ error }`. An option without a usable result takes its default,
 * except `devices`, which shows no alarm: a "just my phone" template that fails must not show everyone's.
 * Each error is [option, Home Assistant's message], or [option, null] for a result of the wrong type.
 */
export function resolveConfig(config, results) {
  const resolved = { ...config };
  const errors = [];
  for (const key of OPTIONS) {
    if (!isTemplate(key, config[key])) continue;
    const answer = results[key] ?? {};
    let { error } = answer;
    let value = coerce(key, answer.result);
    if (error === undefined) {
      try {
        validateConfig({ [key]: value }, false);
      } catch {
        // A wrong type: the card says so in the user's language.
        error = null;
      }
    }
    if (error !== undefined) {
      errors.push([key, error]);
      value = undefined;
    }
    resolved[key] = value;
  }
  const done = validateConfig(resolved, false);
  if (errors.some(([key]) => key === "devices")) done.devices = null;
  return { config: done, errors };
}

/** The repeat text iOS shows under an alarm: "Every day", "Weekdays", "Tue and Wed". */
export function describeRepeat(days, t = strings()) {
  const set = new Set(days ?? []);
  const picked = WEEK.flatMap((day, i) => (set.has(day) ? [i] : []));
  const key = picked.join("");
  if (picked.length === 7) return t.every_day;
  if (key === "01234") return t.weekdays;
  if (key === "56") return t.weekends;
  // 1 January 2024 was a Monday.
  const name = (i, weekday) => new Date(Date.UTC(2024, 0, 1 + i)).toLocaleDateString(t.locale, { timeZone: "UTC", weekday });
  if (picked.length === 1) return t.every(name(picked[0], "long"), picked[0]);
  const short = picked.map((i) => name(i, "short"));
  if (short.length === 2) return `${short[0]} ${t.and} ${short[1]}`;
  return short.join(", ");
}

/** Time settings of the user's profile, as Home Assistant itself applies them. */
export function timeContext(hass, now = new Date()) {
  const locale = hass.locale ?? {};
  const format = locale.time_format;
  let h12 = format === "12";
  if (format !== "12" && format !== "24") {
    const language = format === "system" ? undefined : locale.language;
    const cycle = new Intl.DateTimeFormat(language, { hour: "numeric" }).resolvedOptions().hourCycle;
    h12 = cycle === "h11" || cycle === "h12";
  }
  const timeZone = locale.time_zone === "server" ? hass.config?.time_zone : undefined;
  return { h12, timeZone, now, t: strings(locale.language) };
}

/** Clock time, as the Clock app writes it: "07:35" or "7:35 AM". */
export function formatClock(hour, minute, ctx) {
  const mm = String(minute).padStart(2, "0");
  if (!ctx.h12) return { time: `${String(hour).padStart(2, "0")}:${mm}`, period: "" };
  return { time: `${hour % 12 || 12}:${mm}`, period: hour < 12 ? "AM" : "PM" };
}

function parts(date, timeZone) {
  const out = {};
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  });
  for (const { type, value } of fmt.formatToParts(date)) out[type] = Number(value);
  return out;
}

const dayNumber = (p) => Date.UTC(p.year, p.month - 1, p.day) / DAY_MS;

function parseTime(value) {
  if (!value || value === "unknown" || value === "unavailable") return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * When an alarm last rang: the phone's "goes off" event, or else the time it was
 * set to ring, which Home Assistant only estimates. Null before either.
 */
export function lastRing(goesOffValue, scheduledValue) {
  const confirmed = parseTime(goesOffValue);
  const scheduled = parseTime(scheduledValue);
  if (scheduled && !(confirmed && confirmed >= scheduled - CONFIRM_WINDOW_MS)) return { at: scheduled, estimated: true };
  return confirmed ? { at: confirmed, estimated: false } : null;
}

/** A moment near now, short: "07:35", "Yesterday 07:35", "Tomorrow 07:35", "Mon 07:35" or "Nov 12". */
export function formatEventTime(value, ctx, withToday = false) {
  const date = parseTime(value);
  if (!date) return null;
  const at = parts(date, ctx.timeZone);
  const days = dayNumber(parts(ctx.now, ctx.timeZone)) - dayNumber(at);
  const clock = formatClock(at.hour, at.minute, ctx);
  const time = clock.period ? `${clock.time} ${clock.period}` : clock.time;
  const { t } = ctx;
  const options = { timeZone: ctx.timeZone };
  if (days === 0) return withToday ? `${t.today} ${time}` : time;
  if (days === 1) return `${t.yesterday} ${time}`;
  if (days === -1) return `${t.tomorrow} ${time}`;
  if (Math.abs(days) < 7) return `${date.toLocaleDateString(t.locale, { ...options, weekday: "short" })} ${time}`;
  return date.toLocaleDateString(t.locale, { ...options, month: "short", day: "numeric" });
}

/** Phones and alarms from the registries; rebuilt only when they change. */
export function buildIndex(hass) {
  const devices = hass.devices ?? {};
  const byDevice = new Map();
  for (const entity of Object.values(hass.entities ?? {})) {
    if (entity.platform !== DOMAIN || !entity.device_id || !entity.translation_key) continue;
    if (!byDevice.has(entity.device_id)) byDevice.set(entity.device_id, {});
    byDevice.get(entity.device_id)[entity.translation_key] = entity.entity_id;
  }
  const phones = new Map();
  const alarms = new Map();
  for (const [id, entities] of byDevice) {
    const device = devices[id];
    if (!device) continue;
    const name = device.name_by_user || device.name || "";
    if (device.model === "Alarm") alarms.set(id, { id, phoneId: device.via_device_id, name, entities });
    else phones.set(id, { id, name, entities, alarms: [] });
  }
  for (const alarm of alarms.values()) phones.get(alarm.phoneId)?.alarms.push(alarm);
  return { phones, alarms };
}

function readAlarm(alarm, states, t) {
  const state = states[alarm.entities.alarm_id];
  const attrs = state?.attributes;
  if (!attrs || state.state === "unavailable" || !Number.isInteger(attrs.hour)) return null;
  return {
    key: alarm.id,
    entities: alarm.entities,
    label: attrs.label || t.alarm,
    hour: attrs.hour,
    minute: attrs.minute ?? 0,
    enabled: attrs.enabled !== false,
    allowsSnooze: attrs.allows_snooze !== false,
    repeat: attrs.repeats ? describeRepeat(attrs.repeat_days, t) : "",
    lastRing: lastRing(states[alarm.entities.last_event_goes_off_at]?.state, states[alarm.entities.last_occurrence_datetime]?.state),
  };
}

/** What the card shows: phones with their alarms, after the config's filters. */
export function selectAlarms(index, config, states, t = strings()) {
  const picked = new Map();
  let missing = 0;
  const pick = (phoneId, whole, alarmId) => {
    if (!picked.has(phoneId)) picked.set(phoneId, { whole: false, alarmIds: new Set() });
    const entry = picked.get(phoneId);
    entry.whole ||= whole;
    if (alarmId) entry.alarmIds.add(alarmId);
  };
  // null: a failed `devices` template, which shows nothing.
  if (config.devices?.length === 0) for (const id of index.phones.keys()) pick(id, true);
  for (const id of config.devices ?? []) {
    const alarm = index.alarms.get(id);
    if (index.phones.has(id)) pick(id, true);
    else if (alarm && index.phones.has(alarm.phoneId)) pick(alarm.phoneId, false, id);
    else missing += 1;
  }
  const groups = [];
  for (const [phoneId, { whole, alarmIds }] of picked) {
    const phone = index.phones.get(phoneId);
    const alarms = phone.alarms
      .filter((alarm) => whole || alarmIds.has(alarm.id))
      .map((alarm) => readAlarm(alarm, states, t))
      .filter((alarm) => alarm && (config.show_disabled || alarm.enabled))
      .sort((a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute) || a.label.localeCompare(b.label));
    groups.push({ phone, whole, alarms });
  }
  groups.sort((a, b) => a.phone.name.localeCompare(b.phone.name));
  return { groups, missing };
}

/** Automations and scripts on the related list, sorted by name; gone ones dropped. */
export function relatedItems(ids, states) {
  return ids
    .filter((id) => states[id])
    .map((id) => ({
      id,
      name: states[id].attributes?.friendly_name || id,
      // A script is "off" whenever it is not running; only automations get turned off.
      off: id.startsWith("automation.") && states[id].state === "off",
      script: id.startsWith("script."),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

const escape = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const LIST_ICON = "M7,5H21V7H7V5M7,13V11H21V13H7M4,4.5A1.5,1.5 0 0,1 5.5,6A1.5,1.5 0 0,1 4,7.5A1.5,1.5 0 0,1 2.5,6A1.5,1.5 0 0,1 4,4.5M4,10.5A1.5,1.5 0 0,1 5.5,12A1.5,1.5 0 0,1 4,13.5A1.5,1.5 0 0,1 2.5,12A1.5,1.5 0 0,1 4,10.5M7,19V17H21V19H7M4,16.5A1.5,1.5 0 0,1 5.5,18A1.5,1.5 0 0,1 4,19.5A1.5,1.5 0 0,1 2.5,18A1.5,1.5 0 0,1 4,16.5Z";
// The arrow in a row icon's corner: whether the row is open.
const BADGE = `<g class="badge"><circle cx="25.5" cy="25.5" r="6"/><path d="M23 24.5l2.5 2.5 2.5-2.5"/></g>`;
// One icon for two facts: the clock says whether the alarm is on, the arrow in its corner whether the row is open.
const clockIcon = (state, label) =>
  `<svg class="status ${state}" viewBox="0 0 32 32" ` +
  (label ? `role="img" aria-label="${escape(label)}"><title>${escape(label)}</title>` : `aria-hidden="true">`) +
  `<path class="bells" d="M4.5 9.5a5.5 5.5 0 0 1 6-6M27.5 9.5a5.5 5.5 0 0 0-6-6"/>` +
  `<circle class="face" cx="16" cy="17" r="10"/>` +
  `<path class="hands" d="M16 11.5V17l3.5 2.5"/>` +
  `<path class="slash" d="M5 5l22 24"/>${BADGE}</svg>`;
// The phone row's icon, with the same arrow as the clock.
const phoneIcon = () =>
  `<svg class="status" viewBox="0 0 32 32" aria-hidden="true">` +
  `<rect x="9" y="4" width="14" height="24" rx="3.5"/><path d="M14 8h4"/>${BADGE}</svg>`;
const clockHtml = ({ time, period }) => `${escape(time)}${period ? `<span class="period">${period}</span>` : ""}`;

const STYLE = `
:host { display: block; }
ha-card { overflow: hidden; container-type: inline-size; }
.content { padding-block: 4px 12px; }
.title { margin: 0; padding: 16px 16px 0; font-size: 1.5rem; font-weight: 700; line-height: 1.2; color: var(--primary-text-color); }
/* The phone's name leads its section, above its Automations row. */
.phone { padding: 20px 16px 2px; font-size: 1.125rem; font-weight: 600; line-height: 1.3; overflow-wrap: anywhere; color: var(--primary-text-color); }
.section { padding-inline: 16px; }
.item { border-bottom: 1px solid var(--divider-color); }
.section:last-child .item:last-child { border-bottom: 0; }
.row { display: flex; align-items: center; gap: 12px; width: 100%; margin: 0; padding: var(--iphone-alarms-row-padding, 10px 0 12px); border: 0; background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; border-radius: 6px; }
.main { flex: 1; min-width: 0; }
.time { display: block; font-size: var(--iphone-alarms-time-size, 2.5rem); font-weight: var(--iphone-alarms-time-weight, 300); line-height: 1.1; font-variant-numeric: tabular-nums; letter-spacing: -0.01em; color: var(--primary-text-color); }
.period { margin-inline-start: 3px; font-size: 0.45em; font-weight: 400; }
.subtitle { display: flex; align-items: center; gap: 6px; margin-top: 4px; overflow: hidden; font-size: 0.9375rem; line-height: 1.35; white-space: nowrap; flex-wrap: wrap; color: var(--primary-text-color); }
.subtitle span { overflow: hidden; text-overflow: ellipsis; }
.subtitle .last { flex-basis: 100%; font-size: 0.8125rem; color: var(--secondary-text-color); }
/* One line, quieter than the phone's name and the alarms: a way in, not a heading. */
.phone-row .row { padding: 8px 0; }
.phone-row .time { font-size: 0.9375rem; font-weight: 400; letter-spacing: 0; color: var(--secondary-text-color); }
.phone-row .status { width: 28px; height: 28px; margin-inline-end: 4px; }
.phone-row .subtitle { display: none; }
.off .main { opacity: var(--iphone-alarms-disabled-opacity, 0.45); }
.status { flex: none; width: 36px; height: 36px; overflow: visible; fill: none; stroke: var(--secondary-text-color); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.status.on { --clock: var(--iphone-alarms-on-color, #34c759); }
.status.on .bells { stroke: var(--clock); }
.status.on .face { fill: var(--clock); stroke: var(--clock); }
.status.on .hands { stroke: #fff; }
.status .slash { display: none; }
.status.off .slash { display: inline; }
.status .badge circle { fill: var(--ha-card-background, var(--card-background-color, #fff)); stroke: var(--divider-color); stroke-width: 1.5; }
.status .badge path { stroke: var(--primary-text-color); stroke-width: 1.75; transform-box: view-box; transform-origin: 25.5px 25.75px; transition: transform 0.2s; }
[aria-expanded="true"] .status .badge path { transform: rotate(180deg); }
.details { margin: 0 0 14px; padding: 12px 14px 4px; border-radius: 12px; font-size: 0.875rem; line-height: 1.35; color: var(--secondary-text-color); background: var(--iphone-alarms-panel-color, rgba(127, 127, 127, 0.1)); }
.details p { margin: 4px 0 10px; }
.info { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px 16px; margin: 0 0 10px; }
.info dt { color: var(--secondary-text-color); }
.info dd { margin: 0; overflow-wrap: anywhere; color: var(--primary-text-color); }
.label { display: flex; align-items: baseline; gap: 8px; margin: 16px 0 2px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em; overflow-wrap: anywhere; }
.label .group { flex: 1; min-width: 0; }
.label .count { flex: none; font-weight: 500; font-variant-numeric: tabular-nums; }
.automation, .more, .link { display: flex; align-items: center; gap: 8px; width: 100%; margin: 0; padding: 11px 0; border: 0; border-bottom: 1px solid var(--divider-color); background: none; color: var(--primary-text-color); font: inherit; font-size: 0.9375rem; text-align: start; cursor: pointer; }
.automation .text { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; }
.automation .name, .link .name { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.automation.disabled .name { opacity: 0.5; }
.automation::after, .link::after { content: ""; flex: none; width: 6px; height: 6px; margin-inline-end: 4px; border: solid var(--secondary-text-color); border-width: 2px 2px 0 0; transform: rotate(45deg); }
:host([dir="rtl"]) .automation::after, :host([dir="rtl"]) .link::after { transform: rotate(-135deg); }
.tag { flex: none; font-size: 0.75rem; color: var(--secondary-text-color); }
.more, .link { border-bottom: 0; color: var(--primary-color); }
.more + .link { border-top: 1px solid var(--divider-color); }
.link svg { flex: none; width: 18px; height: 18px; fill: currentColor; }
.details > :last-child { border-bottom: 0; }
.empty { padding: 16px; color: var(--secondary-text-color); }
.warning { margin: 12px 16px 0; padding: 8px 12px; border-radius: 8px; font-size: 0.8125rem; color: var(--primary-text-color); background: rgba(var(--rgb-warning-color, 255, 166, 0), 0.15); }
@container (max-width: 300px) {
  .time { font-size: var(--iphone-alarms-time-size, 2rem); }
  .subtitle { font-size: 0.8125rem; white-space: normal; }
  .subtitle span { overflow: visible; }
  /* Too narrow for two columns: each label above its value. */
  .info { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .info dd { margin-bottom: 8px; }
  /* A name gets the whole line, its tag goes under it. */
  .automation .text { flex-direction: column; align-items: flex-start; gap: 2px; }
  .automation .name, .link .name { white-space: normal; overflow-wrap: anywhere; }
}
@media (prefers-reduced-motion: reduce) { .status .badge path { transition: none; } }
`;

const FIELDS = {
  title: { selector: { text: {} } },
  devices: { selector: { device: { multiple: true, filter: { integration: DOMAIN } } } },
  ...Object.fromEntries(BOOLEANS.map((name) => [name, { default: true, selector: { boolean: {} } }])),
};

// A title being typed can lose its {{ for a moment: `picked`, what the editor last had ticked, keeps it a template.
const templated = (config, picked) => OPTIONS.filter((name) => picked.includes(name) || isTemplate(name, config[name]));

/** The editor's ha-form for a config: an option that is a template gets a Jinja2 editor in place of its usual field. */
export function editorForm(config, picked = []) {
  const t = editorStrings();
  const templates = templated(config, picked);
  return {
    schema: [
      ...OPTIONS.map((name) => (templates.includes(name) ? { name, selector: { template: {} } } : { name, ...FIELDS[name] })),
      { name: "templates", selector: { select: { multiple: true, options: OPTIONS.map((value) => ({ value, label: t[value] })) } } },
    ],
    // `templates` isn't saved: which options are templates is read from them.
    data: { ...config, templates },
    computeLabel: (schema) => editorStrings()[schema.name],
    computeHelper: (schema) => editorStrings()[`${schema.name}_helper`],
  };
}

/** The config after the editor's form changed to `value`: a newly picked option becomes a template of what it was, an unpicked one its default. */
export function editorChange(config, value, picked = []) {
  const { templates = [], ...next } = value;
  const before = templated(config, picked);
  for (const key of OPTIONS) {
    const was = before.includes(key);
    if (templates.includes(key) && !was) next[key] = toTemplate(key, config[key]);
    else if (!templates.includes(key) && was) delete next[key];
  }
  return next;
}

function toTemplate(key, value) {
  if (key === "title") return `{{ '${(value ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'")}' }}`;
  // A JSON list of text is also a Jinja2 list.
  if (key === "devices") return `{{ ${JSON.stringify(value ?? [])} }}`;
  return `{{ ${value ?? true} }}`;
}

// shortcut: Home Assistant defines ha-form only once one of its own forms has loaded; a tile card's editor loads it.
async function loadForm() {
  if (customElements.get("ha-form")) return;
  const helpers = await window.loadCardHelpers?.();
  const tile = await helpers?.createCardElement({ type: "tile", entity: "sun.sun" });
  await tile?.constructor.getConfigElement?.();
  await customElements.whenDefined("ha-form");
}

class IPhoneAlarmsCardEditor extends HTMLElement {
  setConfig(config) {
    // A config from elsewhere, such as the YAML editor, says by itself which options are templates.
    if (JSON.stringify(config) !== JSON.stringify(this._sent)) this._picked = [];
    this._config = config;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) this._form.hass = hass;
  }

  async connectedCallback() {
    await loadForm();
    this._render();
  }

  _render() {
    if (!this._config || !customElements.get("ha-form")) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        const config = editorChange(this._config, ev.detail.value, this._picked);
        this._picked = ev.detail.value.templates ?? [];
        this._sent = config;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    Object.assign(this._form, { hass: this._hass, ...editorForm(this._config, this._picked) });
  }
}

class IPhoneAlarmsCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement(EDITOR);
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    // ha-card stays for the card's whole life, so what card-mod adds to it survives renders.
    this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card><div class="content"></div></ha-card>`;
    this._content = this.shadowRoot.querySelector(".content");
    this._expanded = null;
    this._showAll = false;
    this._related = null;
    this._request = 0;
    this._seen = [];
    this._templates = "";
    this._results = {};
    this._subscriptions = null;
    this._generation = 0;
    this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
  }

  setConfig(config) {
    this._config = validateConfig(config);
    // The editor's preview sets the config on every key: subscribe again only when a template changed.
    const templates = JSON.stringify(this._templateList());
    if (templates !== this._templates) {
      this._unsubscribe();
      this._templates = templates;
      this._results = {};
    }
    // New options may need data the open row never loaded, so start closed.
    this._expanded = null;
    this._related = null;
    this._request += 1;
    this._seen = [];
    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  get hass() {
    return this._hass;
  }

  connectedCallback() {
    this._update();
  }

  // Dashboards detach and reattach cards when they rebuild columns: the results stay until new ones come.
  disconnectedCallback() {
    this._unsubscribe();
  }

  /** The options that are templates, as [key, template]. An empty template means the option's default. */
  _templateList() {
    return OPTIONS.filter((key) => isTemplate(key, this._config[key]) && this._config[key].trim()).map((key) => [key, this._config[key]]);
  }

  _subscribe() {
    const generation = ++this._generation;
    const set = (key, value) => {
      if (generation !== this._generation) return;
      this._results = { ...this._results, [key]: value };
      this._update();
    };
    this._subscriptions = this._templateList().map(([key, template]) =>
      this._hass.connection
        .subscribeMessage(
          (msg) => {
            // Warnings, such as an unknown entity, come with a result after them.
            if (msg.error === undefined) set(key, { result: msg.result });
            else if (msg.level === "ERROR") set(key, { error: msg.error });
          },
          { type: "render_template", template, variables: { user: this._hass.user?.name }, report_errors: true },
        )
        .catch((err) => {
          set(key, { error: err?.message ?? String(err) });
          return null;
        }),
    );
  }

  _unsubscribe() {
    this._generation += 1;
    for (const subscription of this._subscriptions ?? []) subscription.then((unsubscribe) => unsubscribe?.()).catch(() => {});
    this._subscriptions = null;
  }

  getCardSize() {
    const row = this._options?.show_automations ? 1 : 0;
    const alarms = this._view?.groups.reduce((sum, group) => sum + group.alarms.length + 1 + row, 0) ?? 3;
    return 1 + alarms;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  _update() {
    const hass = this._hass;
    if (!hass || !this._config) return;
    const templates = this._templateList();
    if (templates.length && this.isConnected && !this._subscriptions) this._subscribe();
    // Before every template's first answer the card would show the wrong alarms for a moment.
    if (templates.some(([key]) => !this._results[key])) return;
    if (this._config !== this._resolvedConfig || this._results !== this._resolvedResults) {
      this._resolvedConfig = this._config;
      this._resolvedResults = this._results;
      ({ config: this._options, errors: this._optionErrors } = resolveConfig(this._config, this._results));
      const logged = JSON.stringify(this._optionErrors);
      // Other templates answer again (a title with now() every minute): log each error once.
      if (logged !== this._logged) for (const [key, error] of this._optionErrors) console.warn(`iphone-alarms-card: the ${key} template`, error ?? "returns a value of the wrong type");
      this._logged = logged;
      this._seen = [];
    }
    if (hass.entities !== this._entities || hass.devices !== this._devices) {
      this._entities = hass.entities;
      this._devices = hass.devices;
      this._index = buildIndex(hass);
      this._seen = [];
    }
    const ctx = timeContext(hass);
    const today = parts(ctx.now, ctx.timeZone).day;
    // Render only when something this card shows has changed: HA replaces the
    // state object of an entity when it changes, so comparing references is enough.
    const seen = [hass.locale, ctx.timeZone, today, hass.user?.is_admin, ...this._watched().map((id) => hass.states[id])];
    if (seen.length === this._seen.length && seen.every((item, i) => item === this._seen[i])) return;
    this._seen = seen;
    this._render(ctx);
  }

  _watched() {
    const ids = [];
    for (const phone of this._index.phones.values()) {
      for (const alarm of phone.alarms) for (const key of ALARM_KEYS) if (alarm.entities[key]) ids.push(alarm.entities[key]);
    }
    for (const [, related] of this._related?.groups ?? []) ids.push(...related);
    return ids;
  }

  _onClick(ev) {
    const target = ev.composedPath().find((el) => el instanceof HTMLElement && el.dataset?.action);
    if (!target) return;
    const { action, key } = target.dataset;
    if (action === "toggle") this._toggle(key);
    else if (action === "more") {
      this._showAll = true;
      this._refresh();
    } else if (action === "less") {
      this._showAll = false;
      this._refresh();
      // The list got shorter under the pointer: bring "Show all" back into view, with focus on it.
      this._content.querySelector('[data-action="more"]')?.focus();
    } else if (action === "retry") {
      this._load(key);
      this._refresh();
      // "Try again" is gone while loading: keep the keyboard on the row it belongs to.
      [...this._content.querySelectorAll('[data-action="toggle"]')].find((el) => el.dataset.key === key)?.focus();
    } else if (action === "open") {
      this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: key }, bubbles: true, composed: true }));
    } else if (action === "device") {
      window.history.pushState(null, "", `/config/devices/device/${key}`);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }
  }

  _refresh() {
    this._seen = [];
    this._update();
  }

  _toggle(key) {
    this._request += 1;
    this._showAll = false;
    this._related = null;
    this._expanded = this._expanded === key ? null : key;
    // Only the Automations row lists automations; an alarm has nothing to look up.
    if (this._index.phones.has(this._expanded)) this._load(key);
    this._refresh();
  }

  async _load(key) {
    const request = ++this._request;
    this._related = { key, status: "loading" };
    let related;
    try {
      related = { key, status: "done", groups: await this._lookup(key) };
    } catch (err) {
      related = { key, status: "error" };
    }
    // A late reply for a row the user already closed. A detached card keeps it:
    // dashboards detach and reattach cards when they rebuild columns.
    if (request !== this._request) return;
    this._related = related;
    this._refresh();
  }

  /** Everything that uses a phone, as [key, ids]: by its event entities, by each alarm the card shows, then "other". */
  async _lookup(phoneId) {
    const search = async (type, id) => {
      const result = await this._hass.callWS({ type: "search/related", item_type: type, item_id: id });
      return [...(result.automation ?? []), ...(result.script ?? [])];
    };
    const phone = this._index.phones.get(phoneId);
    // shortcut: the alarms shown when the row opens; one synced later shows once the row is opened again.
    const alarms = this._view.groups.find((group) => group.phone.id === phoneId)?.alarms ?? [];
    const subjects = PHONE_SUBJECTS.filter((subject) => phone.entities[subject]);
    // The phone's device search also finds device triggers, which name no entity: those go under "Other".
    const [all, ...found] = await Promise.all([
      search("device", phoneId),
      ...subjects.map((subject) => search("entity", phone.entities[subject])),
      ...alarms.map((alarm) => search("device", alarm.key)),
    ]);
    const seen = new Set();
    // The phone's subjects don't repeat each other; an automation on two alarms is under both.
    const groups = [...subjects, ...alarms.map((alarm) => alarm.key)].map((key, i) => {
      const ids = i < subjects.length ? found[i].filter((id) => !seen.has(id)) : found[i];
      for (const id of ids) seen.add(id);
      return [key, ids];
    });
    return [...groups, ["other", all.filter((id) => !seen.has(id))]];
  }

  _render(ctx) {
    const { _options: config, _hass: hass } = this;
    const { t } = ctx;
    this._view = selectAlarms(this._index, config, hass.states, t);
    const { groups, missing } = this._view;
    const keys = new Set();
    let body = "";
    let shown = 0;
    for (const group of groups) {
      let rows = "";
      // All of a phone's automations in one row, on top like Sleep | Wake Up in the Clock app.
      // It stays when no alarm is shown, since the phone's own automations still run.
      if (config.show_automations) {
        keys.add(group.phone.id);
        rows += this._item(group.phone.id, "phone-row", escape(t.automations), "", phoneIcon(), () =>
          this._automations(group, ctx) + this._deviceLink(group.phone.id, t),
        );
      }
      for (const alarm of group.alarms) {
        keys.add(alarm.key);
        shown += 1;
        const subtitle = [alarm.label, alarm.repeat].filter(Boolean).join(" · ");
        const ring = alarm.lastRing;
        const last = ring
          ? [t.went_off, formatEventTime(ring.at, ctx, true), ring.estimated && `· ${t.estimated}`].filter(Boolean).join(" ")
          : "";
        const status = alarm.enabled ? clockIcon("on", t.alarm_on) : clockIcon("off", t.alarm_off);
        rows += this._item(
          alarm.key,
          alarm.enabled ? "" : "off",
          clockHtml(formatClock(alarm.hour, alarm.minute, ctx)),
          `<span>${escape(subtitle)}</span>${last ? ` <span class="last">${escape(last)}</span>` : ""}`,
          status,
          () => this._alarmDetails(alarm, ctx),
        );
      }
      if (!rows) continue;
      // A phone with nothing to show gets no heading either.
      if (groups.length > 1) body += `<div class="phone">${escape(group.phone.name)}</div>`;
      body += `<section class="section">${rows}</section>`;
    }
    if (this._expanded && !keys.has(this._expanded)) this._expanded = null;
    if (!this._index.phones.size) {
      body = `<div class="empty">${escape(t.no_phones)}</div>`;
    } else if (!shown) {
      const empty = config.devices?.length !== 0 || groups.some((group) => group.alarms.length) ? t.no_match : t.no_alarms;
      body += `<div class="empty">${escape(empty)}</div>`;
    }
    // Only an admin can fix the dashboard; everyone else gets the fallback without the noise.
    const errors = hass.user?.is_admin ? this._optionErrors : [];
    const warnings = [...errors.map(([key, error]) => (error === null ? t.template_type(t[key]) : t.template_error(t[key], error))), ...(missing ? [t.missing(missing)] : [])];
    const warning = warnings.map((text) => `<div class="warning">${escape(text)}</div>`).join("");
    const title = config.title ? `<h1 class="title">${escape(config.title)}</h1>` : "";
    const active = this.shadowRoot.activeElement;
    const focused = active?.dataset;
    // An automation on two alarms has two buttons with the same key: keep the one that had focus.
    const twins = () => [...this._content.querySelectorAll(`[data-action="${focused.action}"]`)].filter((el) => el.dataset.key === focused.key);
    const nth = focused?.action ? twins().indexOf(active) : -1;
    this._content.innerHTML = `${title}${warning}${body}`;
    if (focused?.action === "more" && this._showAll) {
      // "Show all" is gone after the render: go on with the first automation it revealed.
      this._content.querySelectorAll(".automation")[PREVIEW_LIMIT]?.focus();
    } else if (focused?.action) {
      const now = twins();
      (now[nth] ?? now[0])?.focus();
    }
  }

  _item(key, cls, time, subtitle, status, details) {
    const open = this._expanded === key;
    return (
      `<div class="item ${cls}"><button class="row" data-action="toggle" data-key="${escape(key)}" aria-expanded="${open}"${open ? ' aria-controls="details"' : ""}>` +
      `<span class="main"><span class="time">${time}</span><span class="subtitle">${subtitle}</span></span>` +
      `${status}</button>` +
      (open ? `<div class="details" id="details">${details()}</div>` : "") +
      `</div>`
    );
  }

  _alarmDetails(alarm, ctx) {
    const states = this._hass.states;
    const { t } = ctx;
    const key = alarm.key;
    // Only what the row doesn't show already.
    const info = [
      [t.snooze, alarm.allowsSnooze ? t.allowed : t.not_allowed],
      [t.next_ring, formatEventTime(states[alarm.entities.next_occurrence_datetime]?.state, ctx, true)],
    ];
    if (this._options.show_last_events) {
      const last = ALARM_EVENTS.map(([entityKey, label]) => [t[label], formatEventTime(states[alarm.entities[entityKey]]?.state, ctx)]);
      info.push(...(last.some(([, when]) => when) ? last : [[t.last_events, t.none_yet]]));
    }
    let html = `<dl class="info">${info
      .filter(([, value]) => value)
      .map(([label, value]) => `<dt>${escape(label)}</dt><dd>${escape(value)}</dd>`)
      .join("")}</dl>`;
    return html + this._deviceLink(key, t);
  }

  // Last in a panel, after what the panel is about. The device page is under Settings, which only admins can open.
  _deviceLink(key, t) {
    if (!this._hass.user?.is_admin) return "";
    return `<button class="link" data-action="device" data-key="${escape(key)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${LIST_ICON}"/></svg><span class="name">${escape(t.show_all_entities)}</span></button>`;
  }

  /** The Automations row's list, a label over each group, "Show all" counting across groups. */
  _automations(group, ctx) {
    const { t } = ctx;
    const key = group.phone.id;
    const related = this._related?.key === key ? this._related : { status: "loading" };
    if (related.status === "loading") return `<p>${escape(t.loading)}</p>`;
    if (related.status === "error") {
      return `<p>${escape(t.load_error)}</p><button class="more" data-action="retry" data-key="${escape(key)}">${escape(t.retry)}</button>`;
    }
    const found = new Map(related.groups);
    // Alarm labels come from the alarms as shown now: a renamed alarm is renamed here, a hidden one drops out.
    const labels = [
      ...PHONE_SUBJECTS.map((subject) => [subject, t[subject]]),
      ...group.alarms.map((alarm) => {
        const { time, period } = formatClock(alarm.hour, alarm.minute, ctx);
        return [alarm.key, `${time}${period ? ` ${period}` : ""} · ${alarm.label}`];
      }),
      ["other", t.other],
    ];
    const groups = labels
      .filter(([id]) => found.has(id))
      .map(([id, label]) => [label, relatedItems(found.get(id), this._hass.states)])
      .filter(([, items]) => items.length);
    const total = groups.reduce((sum, [, items]) => sum + items.length, 0);
    if (!total) return `<p>${escape(t.no_automations)}</p>`;
    let left = this._showAll ? total : PREVIEW_LIMIT;
    let html = "";
    for (const [label, items] of groups) {
      if (left <= 0) break;
      // The count tells how much a group cut by the preview holds.
      html += `<div class="label"><span class="group">${escape(label)}</span><span class="count">${items.length}</span></div>`;
      for (const item of items.slice(0, left)) {
        html +=
          `<button class="automation${item.off ? " disabled" : ""}" data-action="open" data-key="${escape(item.id)}">` +
          `<span class="text"><span class="name">${escape(item.name)}</span>` +
          (item.script ? `<span class="tag">${escape(t.script)}</span>` : "") +
          (item.off ? `<span class="tag">${escape(t.automation_off)}</span>` : "") +
          `</span></button>`;
      }
      left -= items.length;
    }
    if (total > PREVIEW_LIMIT) {
      html += this._showAll
        ? `<button class="more" data-action="less" data-key="${escape(key)}">${escape(t.show_less)}</button>`
        : `<button class="more" data-action="more" data-key="${escape(key)}">${escape(t.show_all(total))}</button>`;
    }
    return html;
  }
}

if (!customElements.get(EDITOR)) customElements.define(EDITOR, IPhoneAlarmsCardEditor);
if (!customElements.get(CARD)) {
  customElements.define(CARD, IPhoneAlarmsCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: CARD,
    name: "iPhone Alarms",
    // Read when the picker opens, after Home Assistant has set the language.
    get description() {
      return editorStrings().description;
    },
    preview: true,
    documentationURL: "https://github.com/Jozwiaczek/iphone-alarms-sync/blob/main/docs/dashboard-card.md",
  });
}
