const scenarioSelect = document.querySelector("#scenario");
const query = document.querySelector("#query");
const results = document.querySelector("#results");
const tableHead = results.querySelector("thead");
const tableBody = results.querySelector("tbody");
const status = document.querySelector("#status");

scenarios.forEach(({ title }, index) => {
  scenarioSelect.add(new Option(title, index));
});

function showQuery() {
  query.textContent = scenarios[scenarioSelect.value].query;
  results.hidden = true;
  status.textContent = "";
}

scenarioSelect.addEventListener("change", showQuery);

document.querySelector("#run").addEventListener("click", () => {
  const { columns, rows } = scenarios[scenarioSelect.value];
  tableHead.replaceChildren();
  tableBody.replaceChildren();

  const heading = tableHead.insertRow();
  columns.forEach((name) => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = name;
    heading.append(cell);
  });
  rows.forEach((values) => {
    const row = tableBody.insertRow();
    values.forEach((value) => { row.insertCell().textContent = value; });
  });

  results.hidden = false;
  const selectedTitle = scenarios[scenarioSelect.value].title;
const rowLabel = rows.length === 1 ? "row" : "rows";
status.textContent = `${selectedTitle} — ${rows.length} ${rowLabel} returned.`; `${rows.length} rows returned.`;
});

const experience = [...document.querySelectorAll(".jobs details")];
let previousStates = null;
window.addEventListener("beforeprint", () => {
  previousStates = experience.map((item) => item.open);
  experience.forEach((item) => { item.open = true; });
});
window.addEventListener("afterprint", () => {
  if (previousStates) {
    experience.forEach((item, index) => { item.open = previousStates[index]; });
    previousStates = null;
  }
});
document.querySelector("#print").addEventListener("click", () => window.print());

showQuery();
