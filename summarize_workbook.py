import json
from pathlib import Path


inventory = json.loads(Path("workbook_inventory.json").read_text(encoding="utf-8"))
lines = []
for sheet in inventory["sheets"]:
    lines.append(f"\n### {sheet['title']} | {sheet['dimensions']} | formulas={len(sheet['formulas'])} | images={sheet['images']} | charts={sheet['charts']}")
    by_row = {}
    for cell in sheet["cells"]:
        row = int("".join(ch for ch in cell["cell"] if ch.isdigit()))
        value = cell["value"]
        if isinstance(value, str):
            value = value.replace("\n", " / ").replace("\r", "")
            if len(value) > 120:
                value = value[:117] + "..."
        by_row.setdefault(row, []).append(f"{cell['cell']}={value}")
    for row, cells in sorted(by_row.items()):
        lines.append(f"R{row}: " + " | ".join(cells))

Path("workbook_rows.txt").write_text("\n".join(lines), encoding="utf-8")
print("workbook_rows.txt")
