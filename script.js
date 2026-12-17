(function () {
  "use strict";

  var GLASS = 250;
  var SPOON = 15;
  var TEASPOON = 5;
  var CUP = 240;
  var OZ = 28.349523125;
  var LB = 453.59237;

  var INGREDIENTS = [
    { id: "maka-pszenna", name: "Mąka pszenna", group: "Mąki", g250: 160 },
    { id: "maka-zytnia", name: "Mąka żytnia", group: "Mąki", g250: 140 },
    { id: "maka-razowa", name: "Mąka razowa", group: "Mąki", g250: 145 },
    { id: "maka-orkisz", name: "Mąka orkiszowa", group: "Mąki", g250: 140 },
    { id: "maka-krupczatka", name: "Mąka krupczatka", group: "Mąki", g250: 200 },
    { id: "maka-ziemniaczana", name: "Mąka ziemniaczana", group: "Mąki", g250: 200 },
    { id: "maka-kukurydziana", name: "Mąka kukurydziana", group: "Mąki", g250: 150 },
    { id: "platki", name: "Płatki owsiane", group: "Zboża", g250: 90 },
    { id: "ryz", name: "Ryż suchy", group: "Zboża", g250: 190 },
    { id: "kasza-manna", name: "Kasza manna", group: "Zboża", g250: 180 },
    { id: "kasza-gryczana", name: "Kasza gryczana", group: "Zboża", g250: 175 },
    { id: "kasza-jaglana", name: "Kasza jaglana", group: "Zboża", g250: 200 },
    { id: "kasza-jeczmienna", name: "Kasza jęczmienna", group: "Zboża", g250: 200 },
    { id: "bulgur", name: "Bulgur", group: "Zboża", g250: 160 },
    { id: "kuskus", name: "Kuskus", group: "Zboża", g250: 180 },
    { id: "makaron", name: "Makaron suchy", group: "Zboża", g250: 180 },
    { id: "bulka", name: "Bułka tarta", group: "Sypkie", g250: 120 },
    { id: "cukier", name: "Cukier kryształ", group: "Sypkie", g250: 220 },
    { id: "puder", name: "Cukier puder", group: "Sypkie", g250: 160 },
    { id: "brazowy", name: "Cukier brązowy", group: "Sypkie", g250: 220 },
    { id: "sol", name: "Sól drobna", group: "Sypkie", g250: 300 },
    { id: "kakao", name: "Kakao", group: "Sypkie", g250: 100 },
    { id: "proszek", name: "Proszek do pieczenia", group: "Sypkie", g250: 200 },
    { id: "soda", name: "Soda oczyszczona", group: "Sypkie", g250: 230 },
    { id: "cynamon", name: "Cynamon", group: "Sypkie", g250: 130 },
    { id: "kokos", name: "Wiórki kokosowe", group: "Sypkie", g250: 80 },
    { id: "migdaly", name: "Migdały", group: "Sypkie", g250: 150 },
    { id: "orzechy", name: "Orzechy włoskie", group: "Sypkie", g250: 100 },
    { id: "rodzynki", name: "Rodzynki", group: "Sypkie", g250: 150 },
    { id: "mak", name: "Mak", group: "Sypkie", g250: 180 },
    { id: "drozdze-suche", name: "Drożdże instant", group: "Sypkie", g250: 150, extras: [
      { id: "saszetka", grams: 7, one: "saszetka", few: "saszetki", many: "saszetek" }
    ] },
    { id: "woda", name: "Woda", group: "Płyny", g250: 250 },
    { id: "mleko", name: "Mleko", group: "Płyny", g250: 250 },
    { id: "smietanka", name: "Śmietanka 30%", group: "Płyny", g250: 240 },
    { id: "smietana", name: "Śmietana 18%", group: "Płyny", g250: 250 },
    { id: "jogurt", name: "Jogurt naturalny", group: "Płyny", g250: 250 },
    { id: "maslanka", name: "Maślanka", group: "Płyny", g250: 250 },
    { id: "olej", name: "Olej", group: "Płyny", g250: 230 },
    { id: "oliwa", name: "Oliwa", group: "Płyny", g250: 230 },
    { id: "miod", name: "Miód", group: "Płyny", g250: 350 },
    { id: "maslo", name: "Masło", group: "Tłuszcze", g250: 225, extras: [
      { id: "kostka", grams: 200, one: "kostka", few: "kostki", many: "kostek" }
    ] },
    { id: "margaryna", name: "Margaryna", group: "Tłuszcze", g250: 225 },
    { id: "ser", name: "Ser biały", group: "Nabiał", g250: 240 },
    { id: "jajko", name: "Jajko M", group: "Sztuki", gPiece: 50, pieceHint: "1 szt. ≈ 50 g bez skorupki" },
    { id: "zolko", name: "Żółtko", group: "Sztuki", gPiece: 18, pieceHint: "1 szt. ≈ 18 g" },
    { id: "balko", name: "Białko", group: "Sztuki", gPiece: 33, pieceHint: "1 szt. ≈ 33 g" },
    { id: "drozdze-swieze", name: "Drożdże świeże", group: "Sztuki", gPiece: 100, pieceHint: "1 kostka = 100 g" }
  ];

  function ingredientById(id) {
    for (var i = 0; i < INGREDIENTS.length; i++) {
      if (INGREDIENTS[i].id === id) return INGREDIENTS[i];
    }
    return null;
  }

  function unitsFor(ing) {
    var list = [{ id: "g", label: "gramy" }];
    if (ing && ing.g250) {
      list.push(
        { id: "ml", label: "mililitry" },
        { id: "szklanka", label: "szklanki (250 ml)" },
        { id: "lyzka", label: "łyżki (15 ml)" },
        { id: "lyzeczka", label: "łyżeczki (5 ml)" },
        { id: "kubek", label: "kubki US (240 ml)" }
      );
    }
    if (ing && ing.gPiece) {
      list.push({ id: "sztuka", label: ing.group === "Sztuki" && ing.id === "drozdze-swieze" ? "kostki (100 g)" : "sztuki" });
    }
    (ing && ing.extras || []).forEach(function (ex) {
      list.push({ id: "x:" + ex.id, label: ex.one + " (" + ex.grams + " g)" });
    });
    list.push(
      { id: "uncja", label: "uncje (28,35 g)" },
      { id: "funt", label: "funty (453,6 g)" }
    );
    return list;
  }

  function extraByUnit(ing, unitId) {
    if (!ing || unitId.indexOf("x:") !== 0) return null;
    var key = unitId.slice(2);
    var extras = ing.extras || [];
    for (var i = 0; i < extras.length; i++) {
      if (extras[i].id === key) return extras[i];
    }
    return null;
  }

  function toGrams(ing, qty, unitId) {
    if (!ing) return { ok: false, error: "Wybierz składnik z listy." };
    if (!(qty > 0) || qty > 100000) return { ok: false, error: "Podaj ilość większą od zera." };
    var perMl = ing.g250 ? ing.g250 / GLASS : 0;
    if (unitId === "g") return { ok: true, grams: qty };
    if (unitId === "uncja") return { ok: true, grams: qty * OZ };
    if (unitId === "funt") return { ok: true, grams: qty * LB };
    if (unitId === "sztuka") {
      if (!ing.gPiece) return { ok: false, error: "Ten składnik nie ma przeliczenia na sztuki." };
      return { ok: true, grams: qty * ing.gPiece };
    }
    var extra = extraByUnit(ing, unitId);
    if (extra) return { ok: true, grams: qty * extra.grams };
    if (!perMl) return { ok: false, error: "Ten składnik licz na wagę albo na sztuki." };
    if (unitId === "ml") return { ok: true, grams: qty * perMl };
    if (unitId === "szklanka") return { ok: true, grams: qty * ing.g250 };
    if (unitId === "lyzka") return { ok: true, grams: qty * perMl * SPOON };
    if (unitId === "lyzeczka") return { ok: true, grams: qty * perMl * TEASPOON };
    if (unitId === "kubek") return { ok: true, grams: qty * perMl * CUP };
    return { ok: false, error: "Nieznana jednostka." };
  }

  function fromGrams(ing, grams, unitId) {
    if (!(grams >= 0)) return null;
    var probe = toGrams(ing, 1, unitId);
    if (!probe.ok || !(probe.grams > 0)) return null;
    return grams / probe.grams;
  }

  function parseQty(raw) {
    var s = String(raw == null ? "" : raw).trim().replace(/\s/g, "").replace(",", ".");
    if (!s) return { ok: false, error: "Podaj ilość." };
    if (/^\d+\.$/.test(s)) s = s.slice(0, -1);
    if (!/^\d+(\.\d+)?$/.test(s)) return { ok: false, error: "Ilość musi być liczbą, np. 1,5." };
    var n = Number(s);
    if (!(n > 0) || n > 100000) return { ok: false, error: "Podaj liczbę większą od zera." };
    return { ok: true, value: n };
  }

  function digitsFor(n) {
    var a = Math.abs(n);
    if (a >= 100) return 0;
    if (a >= 10) return 1;
    return 2;
  }

  function roundTo(n) {
    var d = digitsFor(n);
    var f = Math.pow(10, d);
    return Math.round(n * f) / f;
  }

  function formatAmount(n) {
    if (!isFinite(n)) return "—";
    var r = roundTo(n);
    var d = digitsFor(n);
    return r.toLocaleString("pl-PL", { maximumFractionDigits: d, minimumFractionDigits: 0 });
  }

  function plural(n, one, few, many) {
    var r = roundTo(n);
    var abs = Math.abs(r);
    if (Math.abs(abs - Math.round(abs)) > 1e-8) return few;
    var int = Math.round(abs);
    if (int === 1) return one;
    var mod10 = int % 10;
    var mod100 = int % 100;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  var UNIT_WORDS = {
    ml: ["mililitr", "mililitry", "mililitrów"],
    szklanka: ["szklanka", "szklanki", "szklanek"],
    lyzka: ["łyżka", "łyżki", "łyżek"],
    lyzeczka: ["łyżeczka", "łyżeczki", "łyżeczek"],
    kubek: ["kubek", "kubki", "kubków"],
    uncja: ["uncja", "uncje", "uncji"],
    funt: ["funt", "funty", "funtów"],
    sztuka: ["sztuka", "sztuki", "sztuk"]
  };

  function unitPhrase(ing, qty, unitId) {
    var words = UNIT_WORDS[unitId];
    if (unitId === "sztuka" && ing && ing.id === "drozdze-swieze") {
      words = ["kostka", "kostki", "kostek"];
    }
    var extra = extraByUnit(ing, unitId);
    if (extra) words = [extra.one, extra.few, extra.many];
    if (!words) return formatAmount(qty);
    return formatAmount(qty) + " " + plural(qty, words[0], words[1], words[2]);
  }

  function equivalents(ing, grams) {
    var ids = ["ml", "szklanka", "lyzka", "lyzeczka", "kubek", "uncja"];
    if (ing.gPiece) ids.push("sztuka");
    (ing.extras || []).forEach(function (ex) { ids.push("x:" + ex.id); });
    var rows = [];
    ids.forEach(function (id) {
      var qty = fromGrams(ing, grams, id);
      if (qty == null) return;
      var label = id === "ml" ? "Objętość" : id === "uncja" ? "Uncje" : "Miara";
      if (id === "szklanka") label = "Szklanki";
      if (id === "lyzka") label = "Łyżki";
      if (id === "lyzeczka") label = "Łyżeczki";
      if (id === "kubek") label = "Kubki US";
      if (id === "sztuka") label = "Sztuki";
      var extra = extraByUnit(ing, id);
      if (extra) label = extra.one.charAt(0).toUpperCase() + extra.one.slice(1);
      rows.push({ label: label, text: unitPhrase(ing, qty, id) });
    });
    return rows;
  }

  function exampleRecipe() {
    return {
      name: "Naleśniki",
      base: "4",
      target: "4",
      lines: [
        { ing: "maka-pszenna", qty: "150", unit: "g" },
        { ing: "mleko", qty: "300", unit: "ml" },
        { ing: "jajko", qty: "2", unit: "sztuka" },
        { ing: "olej", qty: "1", unit: "lyzka" }
      ]
    };
  }

  var api = {
    INGREDIENTS: INGREDIENTS,
    ingredientById: ingredientById,
    unitsFor: unitsFor,
    toGrams: toGrams,
    fromGrams: fromGrams,
    parseQty: parseQty,
    formatAmount: formatAmount,
    equivalents: equivalents,
    unitPhrase: unitPhrase
  };

  if (typeof document === "undefined") {
    globalThis.Miarka = api;
    return;
  }

  var KEY_CONV = "miarka.v1.conv";
  var KEY_DRAFT = "miarka.v1.draft";
  var KEY_RECIPES = "miarka.v1.recipes";

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function fillSelect(select, ingredients, selectedId) {
    select.replaceChildren();
    var current = null;
    var groupEl = null;
    ingredients.forEach(function (ing) {
      if (ing.group !== current) {
        current = ing.group;
        groupEl = document.createElement("optgroup");
        groupEl.label = ing.group;
        select.appendChild(groupEl);
      }
      var opt = document.createElement("option");
      opt.value = ing.id;
      opt.textContent = ing.name;
      groupEl.appendChild(opt);
    });
    if (selectedId && ingredientById(selectedId) && select.querySelector('option[value="' + selectedId + '"]')) {
      select.value = selectedId;
    }
  }

  function filteredIngredients(query) {
    var q = query.trim().toLocaleLowerCase("pl");
    if (!q) return INGREDIENTS.slice();
    return INGREDIENTS.filter(function (ing) {
      return ing.name.toLocaleLowerCase("pl").indexOf(q) !== -1 || ing.group.toLocaleLowerCase("pl").indexOf(q) !== -1;
    });
  }

  var convIng = document.getElementById("conv-ing");
  var convFilter = document.getElementById("conv-filter");
  var convQty = document.getElementById("conv-qty");
  var convUnit = document.getElementById("conv-unit");
  var convError = document.getElementById("conv-error");
  var outG = document.getElementById("out-g");
  var outCaption = document.getElementById("out-caption");
  var outEq = document.getElementById("out-eq");

  function setError(el, message) {
    if (!message) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = message;
  }

  function renderUnits(select, ing, preferred) {
    var units = unitsFor(ing);
    var keep = preferred || select.value;
    select.replaceChildren();
    units.forEach(function (unit) {
      var opt = document.createElement("option");
      opt.value = unit.id;
      opt.textContent = unit.label;
      select.appendChild(opt);
    });
    if (keep && select.querySelector('option[value="' + keep + '"]')) select.value = keep;
  }

  function renderConv() {
    var list = filteredIngredients(convFilter.value);
    var previous = convIng.value;
    fillSelect(convIng, list, previous);
    if (!list.length) {
      convUnit.replaceChildren();
      outG.textContent = "—";
      outCaption.textContent = "Brak składnika o tej nazwie.";
      outEq.replaceChildren();
      setError(convError, "Nie ma takiego składnika. Wyczyść szukanie albo wybierz z listy.");
      return;
    }
    var ing = ingredientById(convIng.value);
    renderUnits(convUnit, ing, convUnit.value);
    var parsed = parseQty(convQty.value);
    if (!parsed.ok) {
      outG.textContent = "—";
      outCaption.textContent = "";
      outEq.replaceChildren();
      setError(convError, parsed.error);
      return;
    }
    var result = toGrams(ing, parsed.value, convUnit.value);
    if (!result.ok) {
      outG.textContent = "—";
      outCaption.textContent = "";
      outEq.replaceChildren();
      setError(convError, result.error);
      return;
    }
    setError(convError, "");
    outG.textContent = formatAmount(result.grams);
    outCaption.textContent = unitPhrase(ing, parsed.value, convUnit.value) + " · " + ing.name;
    outEq.replaceChildren();
    equivalents(ing, result.grams).forEach(function (row) {
      if (row.text === unitPhrase(ing, parsed.value, convUnit.value) && convUnit.value !== "g") return;
      var li = document.createElement("li");
      var k = document.createElement("span");
      k.className = "k";
      k.textContent = row.label;
      li.appendChild(k);
      li.appendChild(document.createTextNode(row.text));
      outEq.appendChild(li);
    });
    saveJson(KEY_CONV, { ing: ing.id, qty: convQty.value, unit: convUnit.value, filter: convFilter.value });
  }

  convFilter.addEventListener("input", renderConv);
  convIng.addEventListener("change", function () {
    var ing = ingredientById(convIng.value);
    renderUnits(convUnit, ing, "g");
    renderConv();
  });
  convQty.addEventListener("input", renderConv);
  convUnit.addEventListener("change", renderConv);
  document.getElementById("conv-form").addEventListener("submit", function (e) {
    e.preventDefault();
    renderConv();
  });

  var recipeName = document.getElementById("recipe-name");
  var recipeBase = document.getElementById("recipe-base");
  var recipeTarget = document.getElementById("recipe-target");
  var recipeFactor = document.getElementById("recipe-factor");
  var recipeLines = document.getElementById("recipe-lines");
  var recipeError = document.getElementById("recipe-error");
  var scaledList = document.getElementById("scaled-list");
  var recipeStatus = document.getElementById("recipe-status");
  var savedList = document.getElementById("saved-list");
  var savedEmpty = document.getElementById("saved-empty");
  var lineSeq = 0;

  function addLine(data) {
    data = data || { ing: "maka-pszenna", qty: "", unit: "g" };
    var id = ++lineSeq;
    var wrap = document.createElement("div");
    wrap.className = "line";
    wrap.dataset.line = String(id);

    var top = document.createElement("div");
    top.className = "line-top";
    var lab = document.createElement("span");
    lab.className = "line-label";
    lab.id = "line-label-" + id;
    lab.textContent = "Składnik";
    var remove = document.createElement("button");
    remove.type = "button";
    remove.className = "ghost icon";
    remove.textContent = "Usuń";
    remove.setAttribute("aria-label", "Usuń składnik");
    remove.addEventListener("click", function () {
      wrap.remove();
      renderRecipe();
    });
    top.appendChild(lab);
    top.appendChild(remove);

    var ingSelect = document.createElement("select");
    ingSelect.setAttribute("aria-labelledby", lab.id);
    fillSelect(ingSelect, INGREDIENTS, data.ing);

    var split = document.createElement("div");
    split.className = "split";
    var qtyInput = document.createElement("input");
    qtyInput.type = "text";
    qtyInput.inputMode = "decimal";
    qtyInput.autocomplete = "off";
    qtyInput.spellcheck = false;
    qtyInput.value = data.qty || "";
    qtyInput.setAttribute("aria-label", "Ilość");
    var unitSelect = document.createElement("select");
    unitSelect.setAttribute("aria-label", "Jednostka");
    renderUnits(unitSelect, ingredientById(ingSelect.value), data.unit);

    ingSelect.addEventListener("change", function () {
      renderUnits(unitSelect, ingredientById(ingSelect.value), "g");
      renderRecipe();
    });
    qtyInput.addEventListener("input", renderRecipe);
    unitSelect.addEventListener("change", renderRecipe);

    split.appendChild(qtyInput);
    split.appendChild(unitSelect);
    wrap.appendChild(top);
    wrap.appendChild(ingSelect);
    wrap.appendChild(split);
    recipeLines.appendChild(wrap);
  }

  function readLines() {
    return Array.prototype.map.call(recipeLines.querySelectorAll(".line"), function (wrap) {
      var selects = wrap.querySelectorAll("select");
      var input = wrap.querySelector("input");
      return { ing: selects[0].value, qty: input.value, unit: selects[1].value };
    });
  }

  function currentDraft() {
    return {
      name: recipeName.value,
      base: recipeBase.value,
      target: recipeTarget.value,
      lines: readLines()
    };
  }

  function renderRecipe() {
    var base = parseQty(recipeBase.value);
    var target = parseQty(recipeTarget.value);
    var factor = base.ok && target.ok ? target.value / base.value : null;
    recipeFactor.textContent = factor ? "× " + formatAmount(factor) : "× —";

    var lines = readLines();
    var problems = [];
    if (!base.ok) problems.push("Porcje w przepisie: " + base.error);
    if (!target.ok) problems.push("Docelowe porcje: " + target.error);

    scaledList.replaceChildren();
    var copyRows = [];
    var any = false;
    lines.forEach(function (line, index) {
      if (!String(line.qty).trim()) return;
      any = true;
      var ing = ingredientById(line.ing);
      var parsed = parseQty(line.qty);
      if (!parsed.ok) {
        problems.push("Składnik " + (index + 1) + ": " + parsed.error);
        return;
      }
      var grams = toGrams(ing, parsed.value, line.unit);
      if (!grams.ok) {
        problems.push(ing.name + ": " + grams.error);
        return;
      }
      if (!factor) return;
      var scaledQty = parsed.value * factor;
      var scaledGrams = grams.grams * factor;
      var measure = line.unit === "g"
        ? formatAmount(scaledGrams) + " g"
        : unitPhrase(ing, scaledQty, line.unit) + " · " + formatAmount(scaledGrams) + " g";
      var li = document.createElement("li");
      var strong = document.createElement("strong");
      strong.textContent = ing.name;
      var sub = document.createElement("span");
      sub.className = "sub";
      sub.textContent = measure;
      li.appendChild(strong);
      li.appendChild(sub);
      scaledList.appendChild(li);
      copyRows.push(ing.name + ": " + measure);
    });

    if (!any) problems.push("Dodaj choć jedną ilość.");
    setError(recipeError, problems[0] || "");
    if (!scaledList.children.length && !problems.length) {
      var empty = document.createElement("li");
      empty.textContent = "Uzupełnij ilości, a lista przeliczy się sama.";
      scaledList.appendChild(empty);
    }

    var saved = saveJson(KEY_DRAFT, currentDraft());
    if (!saved) recipeStatus.textContent = "Nie udało się zapisać szkicu w przeglądarce.";
    renderRecipe.copyRows = problems.length ? [] : copyRows;
    renderRecipe.factor = factor;
  }

  function applyDraft(draft) {
    recipeName.value = draft.name || "";
    recipeBase.value = draft.base || "4";
    recipeTarget.value = draft.target || "4";
    recipeLines.replaceChildren();
    var lines = draft.lines && draft.lines.length ? draft.lines : [{ ing: "maka-pszenna", qty: "", unit: "g" }];
    lines.forEach(function (line) { addLine(line); });
    renderRecipe();
  }

  function loadRecipes() {
    var list = loadJson(KEY_RECIPES, []);
    return Array.isArray(list) ? list : [];
  }

  function renderSaved() {
    var recipes = loadRecipes();
    savedList.replaceChildren();
    savedEmpty.hidden = recipes.length > 0;
    recipes.forEach(function (recipe) {
      var li = document.createElement("li");
      var info = document.createElement("div");
      info.className = "grow";
      var title = document.createElement("p");
      title.textContent = recipe.name || "Bez nazwy";
      var meta = document.createElement("p");
      meta.className = "muted";
      meta.textContent = (recipe.lines ? recipe.lines.length : 0) + " składników · " + (recipe.base || "?") + " → " + (recipe.target || "?") + " porcji";
      info.appendChild(title);
      info.appendChild(meta);
      var open = document.createElement("button");
      open.type = "button";
      open.className = "ghost";
      open.textContent = "Otwórz";
      open.addEventListener("click", function () {
        applyDraft(recipe);
        recipeStatus.textContent = "Wczytano przepis.";
      });
      var del = document.createElement("button");
      del.type = "button";
      del.className = "ghost";
      del.textContent = "Usuń";
      del.addEventListener("click", function () {
        var next = loadRecipes().filter(function (item) { return item.id !== recipe.id; });
        if (!saveJson(KEY_RECIPES, next)) {
          recipeStatus.textContent = "Nie udało się usunąć przepisu. Pamięć przeglądarki jest zablokowana.";
          return;
        }
        renderSaved();
        recipeStatus.textContent = "Usunięto przepis.";
      });
      li.appendChild(info);
      li.appendChild(open);
      li.appendChild(del);
      savedList.appendChild(li);
    });
  }

  document.getElementById("add-line").addEventListener("click", function () {
    addLine({ ing: "cukier", qty: "", unit: "g" });
    var inputs = recipeLines.querySelectorAll("input");
    if (inputs.length) inputs[inputs.length - 1].focus();
    renderRecipe();
  });

  document.getElementById("example-recipe").addEventListener("click", function () {
    applyDraft(exampleRecipe());
    recipeStatus.textContent = "Wstawiono przykładowe naleśniki na 4 porcje.";
  });

  recipeName.addEventListener("input", renderRecipe);
  recipeBase.addEventListener("input", renderRecipe);
  recipeTarget.addEventListener("input", renderRecipe);
  document.getElementById("recipe-form").addEventListener("submit", function (e) {
    e.preventDefault();
  });

  document.getElementById("save-recipe").addEventListener("click", function () {
    renderRecipe();
    if (!recipeError.hidden) {
      recipeStatus.textContent = "Popraw przepis, zanim go zapiszesz.";
      return;
    }
    var draft = currentDraft();
    var recipes = loadRecipes();
    recipes.unshift({
      id: String(Date.now()),
      name: draft.name.trim() || "Bez nazwy",
      base: draft.base,
      target: draft.target,
      lines: draft.lines.filter(function (line) { return String(line.qty).trim(); })
    });
    recipes = recipes.slice(0, 30);
    if (!saveJson(KEY_RECIPES, recipes)) {
      recipeStatus.textContent = "Nie udało się zapisać. Pamięć przeglądarki jest pełna albo zablokowana.";
      return;
    }
    renderSaved();
    recipeStatus.textContent = "Zapisano w tej przeglądarce.";
  });

  document.getElementById("copy-list").addEventListener("click", function () {
    var button = this;
    var rows = renderRecipe.copyRows || [];
    if (!rows.length) {
      recipeStatus.textContent = "Nie ma czego kopiować.";
      return;
    }
    var name = recipeName.value.trim() || "Przepis";
    var text = name + " (" + recipeTarget.value.trim() + " porcji, było " + recipeBase.value.trim() + ")\n" + rows.map(function (row) {
      return "- " + row;
    }).join("\n");
    function done(ok) {
      var previous = button.textContent;
      button.textContent = ok ? "Skopiowano" : "Nie skopiowano";
      recipeStatus.textContent = ok ? "Lista jest w schowku." : "Schowek jest niedostępny. Zaznacz listę ręcznie.";
      setTimeout(function () { button.textContent = previous; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  });

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-999px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    area.remove();
    return ok;
  }

  var tableBody = document.getElementById("table-body");
  var tableFilter = document.getElementById("table-filter");
  var tableEmpty = document.getElementById("table-empty");

  function cellAmount(ing, unitId) {
    if (!ing.g250) return "—";
    var grams = toGrams(ing, 1, unitId);
    return grams.ok ? formatAmount(grams.grams) + " g" : "—";
  }

  function renderTable() {
    var q = tableFilter.value.trim().toLocaleLowerCase("pl");
    tableBody.replaceChildren();
    var shown = 0;
    INGREDIENTS.forEach(function (ing) {
      if (q && ing.name.toLocaleLowerCase("pl").indexOf(q) === -1 && ing.group.toLocaleLowerCase("pl").indexOf(q) === -1) return;
      shown += 1;
      var tr = document.createElement("tr");
      var name = document.createElement("th");
      name.scope = "row";
      name.textContent = ing.name;
      if (ing.pieceHint) {
        var hint = document.createElement("span");
        hint.className = "hint";
        hint.textContent = ing.pieceHint;
        name.appendChild(hint);
      }
      tr.appendChild(name);
      ["szklanka", "lyzka", "lyzeczka"].forEach(function (unitId) {
        var td = document.createElement("td");
        td.textContent = cellAmount(ing, unitId);
        tr.appendChild(td);
      });
      tableBody.appendChild(tr);
    });
    tableEmpty.hidden = shown !== 0;
  }

  tableFilter.addEventListener("input", renderTable);

  var tabs = Array.prototype.slice.call(document.querySelectorAll("[role='tab']"));
  function activateTab(id) {
    tabs.forEach(function (tab) {
      var on = tab.id === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { activateTab(tab.id); });
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
      event.preventDefault();
      var next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      tabs[next].focus();
      activateTab(tabs[next].id);
    });
  });

  var savedConv = loadJson(KEY_CONV, null);
  fillSelect(convIng, INGREDIENTS, savedConv && savedConv.ing);
  if (savedConv && savedConv.filter) convFilter.value = savedConv.filter;
  renderUnits(convUnit, ingredientById(convIng.value), savedConv && savedConv.unit);
  if (savedConv && savedConv.qty) convQty.value = savedConv.qty;
  renderConv();

  var draft = loadJson(KEY_DRAFT, null);
  applyDraft(draft && draft.lines ? draft : exampleRecipe());
  renderSaved();
  renderTable();
})();
