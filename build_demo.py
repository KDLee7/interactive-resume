"""Run the example SQL against SQLite and export browser-ready sample results."""

import json
from pathlib import Path
import sqlite3

project = Path(__file__).resolve().parent
setup, *examples = (project / "support_queries.sql").read_text(encoding="utf-8").split("-- demo: ")
scenarios = []

with sqlite3.connect(":memory:") as database:
    database.executescript(setup)
    for example in examples:
        title, query = example.strip().split("\n", 1)
        cursor = database.execute(query)
        scenarios.append({
            "title": title,
            "query": query,
            "columns": [column[0] for column in cursor.description],
            "rows": cursor.fetchall(),
        })

(project / "query-results.js").write_text(
    "const scenarios = " + json.dumps(scenarios, indent=2) + ";\n", encoding="utf-8"
)
