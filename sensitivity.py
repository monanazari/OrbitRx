"""Endpoint perturbations, in percentage points of label strength."""
from analyze import read_data, summarize, export


def sensitivity(name, rows):
    stats = summarize(name, rows)
    # Opposite shifts at the endpoints maximize each linear contrast.
    flight_radius = rows[0][3] + rows[-1][3]
    radius = flight_radius + rows[0][4] + rows[-1][4]
    flight = stats['flight_loss_pp']
    gap = stats['gap_change_pp']
    return dict(formulation=name, flight=flight, flight_low=flight-flight_radius,
                flight_high=flight+flight_radius, excess=gap,
                excess_low=gap-radius, excess_high=gap+radius)


if __name__ == '__main__':
    export('sensitivity.csv', [sensitivity(k, v) for k, v in read_data().items()])
