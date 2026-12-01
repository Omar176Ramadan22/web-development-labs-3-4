# CSE343 Web Development — Labs 3 & 4 (JavaScript Applications)

Omar Ramadan Kassem — 24P0376

| Lab | Folder | Description |
|-----|--------|-------------|
| Lab 3 | [`lab3/`](lab3) | Interactive calculator (HTML, CSS, JavaScript) |
| Lab 4 | [`lab4/`](lab4) | Todo app written in TypeScript and compiled to JavaScript |

## Lab 3 — Interactive Calculator

A calculator for basic operations: addition, subtraction, multiplication, division and remainder (%).

- **DOM:** the display and buttons are selected once with `getElementById` / `querySelectorAll`.
- **Events:** every button uses `addEventListener` (no inline handlers).
- **Logic:** small functions — `addNumber`, `chooseOperation`, `calculate`, `clearCalculator`, `deleteNumber`.
- Supports chained operations (`5 + 3 + 2 = 10`), decimals, AC (clear), DEL (backspace) and shows `Error` on division by zero.

**Run:** open `lab3/index.html` in a browser.

## Lab 4 — Todo App (TypeScript)

- Add todos with the **Add** button or **Enter**
- Tick a todo to mark it completed; delete it with the bin icon
- **Double-click** a todo to edit it — **Enter** saves, **Esc** cancels
- Filter by **All / Active / Completed**
- Live "items left" counter, **Clear completed** and **Clear all**
- Todos are saved in `localStorage`, so they survive a page refresh

Written in `app.ts` using a `TodoApp` class, a `Todo` interface, a `Filter` union type, getters, arrow functions, template literals, destructuring, spread and the `map` / `filter` array methods. `tsc` compiles it to `app.js`, which `index.html` loads.

**Run:** open `lab4/index.html` in a browser (the compiled `app.js` is included).

**Rebuild after editing `app.ts`:**

```bash
cd lab4
npm install
npx tsc
```
