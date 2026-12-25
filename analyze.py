"""Descriptive analysis of NASA NTRS 20230018496, Table 3. Python 3.10+."""
import csv
import json
from pathlib import Path
from statistics import mean, median

ROOT = Path(__file__).resolve().parent


def read_data():
    # Parse only the JSON literal. Never execute JavaScript.
    text = (ROOT / "observations.js").read_text(encoding="utf-8")
    data = json.JSONDecoder().raw_decode(text.split("const observations = ", 1)[1])[0]
    for name, rows in data.items():
        if [r[0] for r in rows] != [13, 353, 596, 880]:
            raise ValueError(f"Unexpected study days for {name}")
        if any(len(r) != 5 or min(r[1:3]) <= 0 for r in rows):
            raise ValueError(f"Invalid observation for {name}")
    return data


def summarize(name, rows):
    gaps = [ground - flight for _, flight, ground, *_ in rows]
    return dict(formulation=name, flight_loss_pp=rows[0][1] - rows[-1][1],
                ground_loss_pp=rows[0][2] - rows[-1][2],
                initial_gap_pp=gaps[0], final_gap_pp=gaps[-1],
                gap_change_pp=gaps[-1] - gaps[0],
                mean_gap_pp=mean(gaps), median_gap_pp=median(gaps))


def export(filename, records):
    with (ROOT / filename).open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=records[0], lineterminator="\n")
        writer.writeheader()
        for row in records:
            writer.writerow({k: round(v, 9) if isinstance(v, float) else v
                             for k, v in row.items()})


def main():
    data = read_data()
    summaries = [summarize(name, rows) for name, rows in data.items()]
    export("paired.csv", summaries)


if __name__ == "__main__":
    main()
