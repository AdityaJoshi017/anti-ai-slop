# Custom controls — replace the OS look, keep native behavior

Raw browser/OS controls (grey "Choose File", OS-blue dropdown lists, default checkboxes, thick Windows scrollbars, `alert()` boxes) make a styled site look unfinished. Replace them with themed controls **built on the native element** so keyboard, screen-reader, form submission, validation and mobile behavior keep working.

Order of preference:
1. The project's existing component library (shadcn/ui, Radix, React Aria, Headless UI, Ark UI, Melt UI, Vuetify, MUI…) — theme it with tokens.
2. Native element + CSS (progressive enhancement), as below.
3. A hand-built ARIA widget only when 1 and 2 can't do the job — follow the WAI-ARIA Authoring Practices pattern exactly.

All snippets use the token names from `design-system.md`. Adapt to the project.

---

## 1. Select / dropdown

**Closed state — always style it:**
```css
.select {
  appearance: none;
  font: inherit; color: var(--color-ink);
  background: var(--color-surface) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%23666' stroke-width='1.5'%3E%3Cpath d='M2 4l4 4 4-4'/%3E%3C/svg%3E") no-repeat right 0.9rem center;
  border: 1px solid var(--color-border); border-radius: var(--radius-md);
  padding: 0.6rem 2.4rem 0.6rem 0.9rem; min-height: 2.75rem;
  transition: border-color var(--dur-1) var(--ease-standard), box-shadow var(--dur-1) var(--ease-standard);
}
.select:hover { border-color: var(--color-border-strong); }
.select:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
```

**Open list — customizable select (progressive enhancement):**
```css
@supports (appearance: base-select) {
  .select, .select::picker(select) { appearance: base-select; }
  .select::picker-icon { display: none; }               /* we draw our own chevron */
  .select::picker(select) {
    background: var(--color-surface-raised); color: var(--color-ink);
    border: 1px solid var(--color-border); border-radius: var(--radius-md);
    box-shadow: var(--shadow-2); padding: 0.25rem; margin-top: 0.25rem;
  }
  .select option { padding: 0.55rem 0.75rem; border-radius: calc(var(--radius-md) - 2px); }
  .select option:hover, .select option:focus-visible { background: var(--color-surface); }
  .select option:checked { font-weight: 600; }
  .select option::checkmark { content: "✓"; color: var(--color-accent); }
}
```
Browsers without support show the styled closed state and the native list — acceptable. When the open list is central to the product (workspace switcher, account menu, filters), use an accessible listbox/combobox component instead so it looks right everywhere.

Workspace/account switchers are usually better as a **menu button** (button + popover list with avatars, checkmark on current, "Manage workspaces" footer) than as a form `<select>`.

On touch devices the native picker sheet is good UX — keep it; style only the closed state.

## 2. File upload

```html
<div class="upload" data-upload>
  <input id="img" name="image" type="file" accept="image/png,image/jpeg,image/webp" class="visually-hidden">
  <label for="img" class="upload__zone">
    <span class="upload__title">Drop an image here or <u>browse</u></span>
    <span class="upload__hint">PNG, JPEG or WebP · up to 10 MB</span>
  </label>
  <ul class="upload__files" aria-live="polite"></ul>
  <p class="upload__error" role="alert" hidden></p>
</div>
```
```css
.visually-hidden { position:absolute!important; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; border:0; }
.upload__zone {
  display:grid; gap:.25rem; place-items:center; text-align:center; cursor:pointer;
  padding: var(--space-8); border:1.5px dashed var(--color-border-strong); border-radius: var(--radius-lg);
  background: var(--color-surface); color: var(--color-ink-muted);
  transition: border-color var(--dur-2) var(--ease-standard), background-color var(--dur-2) var(--ease-standard);
}
.upload__title { color: var(--color-ink); font-weight: 500; }
.upload__zone:hover, .upload.is-dragging .upload__zone { border-color: var(--color-accent); background: color-mix(in oklch, var(--color-accent) 6%, var(--color-surface)); }
.upload input:focus-visible + .upload__zone { outline: 2px solid var(--color-focus); outline-offset: 3px; }
.upload__files { list-style:none; padding:0; margin: var(--space-3) 0 0; display:grid; gap: var(--space-2); }
.upload__file { display:flex; align-items:center; gap: var(--space-3); padding: var(--space-2) var(--space-3); border:1px solid var(--color-border); border-radius: var(--radius-md); }
.upload__file img { width:40px; height:40px; object-fit:cover; border-radius: var(--radius-sm); }
.upload__error { color: var(--color-danger); }
```
```js
document.querySelectorAll('[data-upload]').forEach((root) => {
  const input = root.querySelector('input[type=file]');
  const zone = root.querySelector('.upload__zone');
  const list = root.querySelector('.upload__files');
  const err = root.querySelector('.upload__error');
  const MAX = 10 * 1024 * 1024;
  const accept = input.accept.split(',').map((s) => s.trim());
  const fmt = (b) => (b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB');
  function render(file) {
    list.innerHTML = '';
    const li = document.createElement('li'); li.className = 'upload__file';
    if (file.type.startsWith('image/')) { const img = new Image(); img.alt = ''; img.src = URL.createObjectURL(file); li.append(img); }
    const name = document.createElement('span'); name.textContent = `${file.name} · ${fmt(file.size)}`; li.append(name);
    const rm = document.createElement('button'); rm.type = 'button'; rm.className = 'btn btn--ghost btn--sm'; rm.style.marginLeft = 'auto'; rm.textContent = 'Remove'; rm.setAttribute('aria-label', `Remove ${file.name}`);
    rm.onclick = () => { input.value = ''; list.innerHTML = ''; input.focus(); };
    li.append(rm); list.append(li);
  }
  function check(file) {
    if (accept.length && !accept.includes(file.type)) return 'That file type isn’t supported. Use PNG, JPEG or WebP.';
    if (file.size > MAX) return `That file is ${fmt(file.size)}. The limit is 10 MB.`;
    return '';
  }
  function handle(files) {
    const file = files[0]; if (!file) return;
    const msg = check(file); err.hidden = !msg; err.textContent = msg;
    if (msg) { input.value = ''; return; }
    render(file);
  }
  input.addEventListener('change', () => handle(input.files));
  ['dragenter', 'dragover'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); root.classList.add('is-dragging'); }));
  ['dragleave', 'drop'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); root.classList.remove('is-dragging'); }));
  zone.addEventListener('drop', (e) => { const dt = new DataTransfer(); [...e.dataTransfer.files].slice(0, 1).forEach((f) => dt.items.add(f)); input.files = dt.files; handle(input.files); });
});
```
The real `<input>` still submits with the form. Keep the existing upload handler; this only replaces presentation. Add upload progress if the upload is async.

## 3. Checkbox, radio, switch

Minimum (one line, themes every native control): `:root { accent-color: var(--color-accent); }`

Custom:
```css
.check { appearance:none; width:1.125rem; height:1.125rem; margin:0; display:inline-grid; place-content:center;
  border:1.5px solid var(--color-border-strong); border-radius: var(--radius-sm); background: var(--color-canvas);
  transition: background-color var(--dur-1), border-color var(--dur-1); }
.check[type=radio] { border-radius: 50%; }
.check::after { content:""; width:.6rem; height:.6rem; transform: scale(0); transition: transform var(--dur-1) var(--ease-out);
  background: var(--color-accent-ink); clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0, 43% 62%); }
.check[type=radio]::after { clip-path: circle(50%); }
.check:checked { background: var(--color-accent); border-color: var(--color-accent); }
.check:checked::after { transform: scale(1); }
.check:indeterminate::after { clip-path: inset(40% 10%); transform: scale(1); }
.check:focus-visible { outline:2px solid var(--color-focus); outline-offset:2px; }
.check:disabled { opacity:.5; cursor:not-allowed; }

.switch { appearance:none; width:2.5rem; height:1.5rem; border-radius:999px; position:relative; margin:0;
  background: var(--color-border-strong); transition: background-color var(--dur-2) var(--ease-standard); }
.switch::after { content:""; position:absolute; inset:.1875rem auto .1875rem .1875rem; aspect-ratio:1; border-radius:50%;
  background: var(--color-canvas); transition: translate var(--dur-2) var(--ease-out); }
.switch:checked { background: var(--color-accent); }
.switch:checked::after { translate: 1rem 0; }
.switch:focus-visible { outline:2px solid var(--color-focus); outline-offset:2px; }
```
`<input type="checkbox" role="switch" class="switch">` for switches. Always pair with a visible `<label>`.

## 4. Range, number, date
```css
input[type=range] { accent-color: var(--color-accent); }          /* quick */
input[type=number]::-webkit-inner-spin-button { appearance: none; } /* if steppers aren't useful */
input[type=number] { appearance: textfield; }
input[type=date]::-webkit-calendar-picker-indicator { opacity:.6; cursor:pointer; }
```
If dates are central (bookings, scheduling), use a themed accessible date picker from the project's library.

## 4b. Buttons (no raw grey `<button>` anywhere)
Every `<button>` — including small utility ones like "Remove", "Cancel", file-chip actions — must use the project's button component or a base style. An unstyled button inside a styled UI is the same tell as a grey "Choose File".
```css
.btn {
  appearance: none; font: inherit; font-weight: 500; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
  min-height: 2.5rem; padding: 0 1rem; border-radius: var(--radius-md); cursor: pointer;
  border: 1px solid var(--color-border-strong); background: var(--color-surface); color: var(--color-ink);
  transition: background-color var(--dur-1) var(--ease-standard), border-color var(--dur-1) var(--ease-standard), scale var(--dur-1) var(--ease-standard);
}
.btn:hover { background: color-mix(in oklch, var(--color-ink) 5%, var(--color-surface)); }
.btn:active { scale: .97; }
.btn:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.btn:disabled { opacity: .5; cursor: not-allowed; scale: 1; }
.btn--primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }
.btn--danger { background: var(--color-danger); border-color: var(--color-danger); color: #fff; }
.btn--ghost { background: transparent; border-color: transparent; }
.btn--sm { min-height: 2rem; padding: 0 .75rem; font-size: .875em; }
```
Give the file chip's remove action `class="btn btn--ghost btn--sm"`.

## 5. Scrollbars
```css
:root { scrollbar-color: var(--color-border-strong) transparent; }
.scroll-area { overflow:auto; scrollbar-width: thin; scrollbar-gutter: stable; overscroll-behavior: contain; }
```
Never hide a scrollbar on content that scrolls.

## 6. Dialogs instead of alert/confirm
```html
<dialog class="dialog" id="confirm-delete" aria-labelledby="cd-title">
  <form method="dialog">
    <h2 id="cd-title">Delete this item?</h2>
    <p>This can’t be undone.</p>
    <menu class="dialog__actions"><button value="cancel" class="btn" autofocus>Cancel</button><button value="ok" class="btn btn--danger">Delete</button></menu>
  </form>
</dialog>
```
```css
.dialog { border:1px solid var(--color-border); border-radius: var(--radius-lg); background: var(--color-surface-raised); color: var(--color-ink); padding: var(--space-6); max-width: min(28rem, 90vw); box-shadow: var(--shadow-2); }
.dialog h2 { margin: 0 0 .5rem; }
.dialog__actions { display: flex; justify-content: flex-end; gap: .5rem; margin: 1.5rem 0 0; padding: 0; }
.dialog::backdrop { background: rgb(0 0 0 / .45); }
.dialog[open] { animation: pop var(--dur-2) var(--ease-out); }
@keyframes pop { from { opacity:0; scale:.96; } }
```
`dialog.showModal()` gives focus trapping, Esc and inert background for free. Read `dialog.returnValue` after `close`.

### 6b. Promise-based alert/confirm that works inside framework modals
Bootstrap 5 (and similar) modals trap focus; a `<dialog>` appended to `<body>` while a modal is open can't receive focus. Append it **inside the open modal** when there is one:
```js
// ui-dialog.js — load once in the base layout
function uiDialog({ title = "", message = "", ok = "OK", cancel = null, danger = false }) {
  return new Promise((resolve) => {
    const d = document.createElement("dialog");
    d.className = "dialog";
    d.setAttribute("aria-labelledby", "ui-dlg-t");
    d.innerHTML = `<form method="dialog"><h2 id="ui-dlg-t"></h2><p></p><menu class="dialog__actions">
      ${cancel ? '<button value="cancel" class="btn" autofocus></button>' : ""}
      <button value="ok" class="btn ${danger ? "btn--danger" : "btn--primary"}" ${cancel ? "" : "autofocus"}></button></menu></form>`;
    d.querySelector("h2").textContent = title; d.querySelector("p").textContent = message;
    if (cancel) d.querySelector('[value="cancel"]').textContent = cancel;
    d.querySelector('[value="ok"]').textContent = ok;
    const host = document.querySelector(".modal.show .modal-content") || document.body; // inside the open modal's focus trap
    host.appendChild(d);
    d.addEventListener("close", () => { resolve(d.returnValue === "ok"); d.remove(); }, { once: true });
    d.showModal();
  });
}
window.uiAlert = (message, title = "") => uiDialog({ title, message });
window.uiConfirm = (message, opts = {}) => uiDialog({ title: opts.title ?? "", message, ok: opts.ok ?? "Confirm", cancel: opts.cancel ?? "Cancel", danger: !!opts.danger });
```
**Conversion rules**
- `alert(msg)` → `uiAlert(msg)` is safe as-is when **nothing after it depends on blocking** (the usual case: a message, then the function ends or the code doesn't care). If later code must wait (a redirect, a reload, a focus move), make the function `async` and use `await uiAlert(msg)` before that code.
- `if (!confirm(msg)) return;` → make the enclosing function `async` and write `if (!(await uiConfirm(msg))) return;`. Check its callers: an `onclick="doThing()"` caller is fine; a caller that uses the return value now gets a Promise.
- `onsubmit="return confirm('…')"` → remove the attribute and intercept once:
  ```js
  document.addEventListener("submit", async (e) => {
    const f = e.target.closest("form[data-confirm]");
    if (!f || f.dataset.confirmed) return;
    e.preventDefault();
    if (await uiConfirm(f.dataset.confirm, { danger: f.hasAttribute("data-danger") })) { f.dataset.confirmed = "1"; f.requestSubmit(e.submitter); }
  });
  ```
  with `<form data-confirm="Place this order?">`. `requestSubmit(e.submitter)` keeps the clicked button's `name/value`.
- `<a href="/delete/1" onclick="return confirm('…')">` → same pattern with `a[data-confirm]` and `location.href = a.href` after confirming.
- `prompt()` → a small `<dialog>` with a labelled input; never chain several prompts.
- Leave third-party library internals alone; wrap them only if their dialogs are visible to users.

## 7. Tooltips instead of `title=`
Prefer a visible label. If an app has hundreds of `title=` hints, don't hand-convert each: add **one tooltip helper** in the base layout that upgrades `[title]` on interactive elements (move the text to `data-tip` + `aria-label` if there's no visible label, show on hover and focus after ~300ms, dismiss on Esc), and keep framework tooltips (`data-bs-toggle="tooltip"`) as they are, themed. If a tooltip is needed, use the Popover API with anchor positioning (enhancement) or the project's tooltip component; show on hover **and** focus, dismiss on Esc, never hide essential info in it.

## 8. Global polish (do once)
```css
:root { accent-color: var(--color-accent); color-scheme: light; /* or "light dark" if themed */ }
::selection { background: color-mix(in oklch, var(--color-accent) 25%, transparent); color: inherit; }
input:autofill, input:-webkit-autofill { -webkit-text-fill-color: var(--color-ink); box-shadow: 0 0 0 100px var(--color-surface) inset; }
input, button, select, textarea { font: inherit; }
:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
```
`color-scheme` makes native parts (scrollbars, form widgets) match light/dark themes.

## 9. QA for controls
Open every dropdown, choose a file (valid, too large, wrong type), drag a file in, check/uncheck/indeterminate, tab through everything, trigger autofill, test with a screen reader label check, test touch (native pickers still work), test forced-colors / high-contrast mode (`@media (forced-colors: active)` — make sure borders and focus remain visible).

## 10. Interface details people feel (from Vercel's Web Interface Guidelines)
Only the ones this skill doesn't cover elsewhere:
- **Links are links.** Navigation uses `<a>`/`<Link>` so Cmd/Ctrl-click and middle-click work; never a `<div>` or `<button>` that navigates.
- **Hit targets** ≥ 24px (44px on touch) even when the icon is smaller; label and checkbox/radio share one target, no dead zones.
- **Mobile inputs** ≥ 16px font (stops iOS zoom on focus). Never disable browser zoom.
- **Forms:** don't block paste or typing (validate and explain instead); keep submit enabled until submission starts; errors next to fields and focus the first error on submit; correct `type`, `inputmode`, `autocomplete`; placeholders show an example ending in "…"; warn before leaving with unsaved changes.
- **Loading:** buttons keep their label and add a spinner; spinners/skeletons appear after ~150–300ms and stay ≥ ~300ms so fast responses don't flicker; skeletons match the final layout.
- **Destructive actions** need a confirm step or an Undo window.
- **State in the URL:** filters, tabs, pagination and open panels survive refresh, share and Back; Back restores scroll position.
- **Sticky headers** never cover the focused element or a linked heading (`scroll-margin-top`).
- **Modals and drawers:** `overscroll-behavior: contain`; touch controls use `touch-action: manipulation`.
- **Typography details:** curly quotes, the "…" character, a non-breaking space between numbers and units (`10&nbsp;MB`), locale-aware dates, numbers and currency.
- **Async updates are announced** (polite `aria-live` for toasts and inline validation).
