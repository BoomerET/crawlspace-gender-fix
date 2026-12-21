const MODULE_ID = "crawlspace-gender-fix";
const FIELD = "system.details.gender";
const CHOICES = ["Male", "Female", "Other"];

// Fires for every ActorSheetV2 render, including the CrawlSpace crawler sheet.
// Hooking the base class keeps this working even if the system's own class names change.
Hooks.on("renderActorSheetV2", (app, element) => {
  if (game.system.id !== "crawlspace") return;
  if (app.document?.type !== "crawler") return;

  const root = element instanceof HTMLElement ? element : element?.[0];
  const input = root?.querySelector(`input[name="${FIELD}"]`);
  if (!input) return; // already replaced, or the Character tab isn't drawn yet

  const current = app.document._source.system?.details?.gender ?? "";

  const select = document.createElement("select");
  select.name = FIELD;
  select.classList.add(MODULE_ID);
  select.disabled = !app.isEditable;
  select.add(new Option("", ""));
  for (const choice of CHOICES) select.add(new Option(choice, choice, false, current === choice));

  input.replaceWith(select);

  const label = select.closest("label")?.querySelector("span");
  if (label) label.textContent = "Gender";
});

Hooks.once("ready", () => console.log(`${MODULE_ID} | ready`));
