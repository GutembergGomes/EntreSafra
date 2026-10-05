import json
import zipfile
from collections import Counter
from datetime import date, datetime, time
from pathlib import Path

import openpyxl


SOURCE = Path(r"C:\Users\gutem\Downloads\Controle de manutenções EntreSafra NOVO - Editável.xlsm")
OUTPUT = Path(__file__).with_name("workbook_inventory.json")


def serialise(value):
    if isinstance(value, (datetime, date, time)):
        return value.isoformat()
    if value is None or isinstance(value, (str, int, float, bool)):
        return value
    return str(value)


def style_info(cell):
    fill = cell.fill
    font = cell.font
    return {
        "style_id": cell.style_id,
        "number_format": cell.number_format,
        "fill": str(getattr(fill.fgColor, "rgb", None) or getattr(fill.fgColor, "indexed", None)),
        "font_bold": bool(font.bold),
        "font_color": str(getattr(font.color, "rgb", None)) if font.color else None,
        "alignment": {
            "horizontal": cell.alignment.horizontal,
            "vertical": cell.alignment.vertical,
            "wrap": cell.alignment.wrap_text,
        },
    }


def inspect_sheet(ws, cached_ws):
    populated = []
    formulas = []
    style_counts = Counter()
    for row in ws.iter_rows():
        for cell in row:
            if cell.value is None:
                continue
            cached = cached_ws[cell.coordinate].value
            item = {
                "cell": cell.coordinate,
                "value": serialise(cell.value),
                "cached": serialise(cached) if cell.data_type == "f" else None,
                "type": cell.data_type,
                "style": style_info(cell),
            }
            populated.append(item)
            style_counts[str(cell.style_id)] += 1
            if cell.data_type == "f":
                formulas.append(item)

    return {
        "title": ws.title,
        "state": ws.sheet_state,
        "dimensions": ws.calculate_dimension(),
        "max_row": ws.max_row,
        "max_column": ws.max_column,
        "freeze_panes": str(ws.freeze_panes) if ws.freeze_panes else None,
        "auto_filter": ws.auto_filter.ref,
        "merged_cells": [str(r) for r in ws.merged_cells.ranges],
        "hidden_rows": [i for i, d in ws.row_dimensions.items() if d.hidden],
        "hidden_columns": [i for i, d in ws.column_dimensions.items() if d.hidden],
        "column_widths": {k: v.width for k, v in ws.column_dimensions.items() if v.width},
        "row_heights": {str(k): v.height for k, v in ws.row_dimensions.items() if v.height},
        "data_validations": [
            {
                "type": dv.type,
                "formula1": dv.formula1,
                "formula2": dv.formula2,
                "sqref": str(dv.sqref),
            }
            for dv in ws.data_validations.dataValidation
        ],
        "images": len(getattr(ws, "_images", [])),
        "charts": len(getattr(ws, "_charts", [])),
        "style_counts": dict(style_counts),
        "formulas": formulas,
        "cells": populated,
    }


def main():
    workbook = openpyxl.load_workbook(SOURCE, data_only=False, keep_vba=True)
    cached = openpyxl.load_workbook(SOURCE, data_only=True, keep_vba=True)
    with zipfile.ZipFile(SOURCE) as archive:
        zip_entries = archive.namelist()
        vba_entries = [n for n in zip_entries if "vba" in n.lower() or "macro" in n.lower()]

    result = {
        "source": str(SOURCE),
        "sheet_names": workbook.sheetnames,
        "defined_names": [
            {
                "name": item.name,
                "attr_text": item.attr_text,
                "hidden": item.hidden,
            }
            for item in workbook.defined_names.values()
        ],
        "has_vba_archive": workbook.vba_archive is not None,
        "vba_entries": vba_entries,
        "sheets": [
            inspect_sheet(ws, cached[ws.title])
            for ws in workbook.worksheets
        ],
    }
    OUTPUT.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(OUTPUT)


if __name__ == "__main__":
    main()
