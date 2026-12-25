const study = {
  "molecules": {
    "4927": {
      "name": "Promethazine",
      "cid": 4927,
      "mw": 284.428,
      "clogp": 4.239400000000003,
      "tpsa": 6.48,
      "hbd": 0,
      "hba": 3
    },
    "31307": {
      "name": "Triamcinolone",
      "cid": 31307,
      "mw": 394.4390000000001,
      "clogp": 0.6205000000000003,
      "tpsa": 115.06000000000002,
      "hbd": 4,
      "hba": 6
    },
    "135398513": {
      "name": "Acyclovir",
      "cid": 135398513,
      "mw": 225.208,
      "clogp": -1.3317999999999997,
      "tpsa": 119.05,
      "hbd": 3,
      "hba": 6
    },
    "2764": {
      "name": "Ciprofloxacin",
      "cid": 2764,
      "mw": 331.34700000000004,
      "clogp": 1.5833,
      "tpsa": 74.57000000000001,
      "hbd": 2,
      "hba": 4
    },
    "6436": {
      "name": "Triamcinolone Acetonide",
      "cid": 6436,
      "mw": 434.50400000000013,
      "clogp": 2.4188000000000005,
      "tpsa": 93.06000000000002,
      "hbd": 2,
      "hba": 6
    }
  },
  "outcomes": [
    {
      "formulation": "Promethazine suppository",
      "flight": 13.700000000000003,
      "flight_low": 12.780000000000003,
      "flight_high": 14.620000000000003,
      "excess": 8.300000000000011,
      "excess_low": 6.690000000000011,
      "excess_high": 9.91000000000001
    },
    {
      "formulation": "Triamcinolone cream",
      "flight": 6.0,
      "flight_low": 5.1,
      "flight_high": 6.9,
      "excess": 2.200000000000003,
      "excess_low": 0.4000000000000028,
      "excess_high": 4.000000000000003
    },
    {
      "formulation": "Acyclovir tablet",
      "flight": 12.299999999999997,
      "flight_low": 11.299999999999997,
      "flight_high": 13.299999999999997,
      "excess": 5.199999999999989,
      "excess_low": 3.3599999999999888,
      "excess_high": 7.0399999999999885
    },
    {
      "formulation": "Ciprofloxacin tablet",
      "flight": 17.099999999999994,
      "flight_low": 16.299999999999994,
      "flight_high": 17.899999999999995,
      "excess": 3.200000000000003,
      "excess_low": 1.2300000000000029,
      "excess_high": 5.170000000000003
    }
  ],
  "mapping": {
    "Promethazine suppository": 4927,
    "Triamcinolone cream": 31307,
    "Acyclovir tablet": 135398513,
    "Ciprofloxacin tablet": 2764
  },
  "results": [
    {
      "cream": 31307,
      "outcome": "flight",
      "descriptor": "mw",
      "rho": -0.2,
      "omit_min": -0.5,
      "omit_max": 1.0
    },
    {
      "cream": 31307,
      "outcome": "flight",
      "descriptor": "clogp",
      "rho": 0.6,
      "omit_min": 0.5,
      "omit_max": 0.5
    },
    {
      "cream": 31307,
      "outcome": "flight",
      "descriptor": "tpsa",
      "rho": -0.6,
      "omit_min": -0.5,
      "omit_max": -0.5
    },
    {
      "cream": 31307,
      "outcome": "flight",
      "descriptor": "hbd",
      "rho": -0.8,
      "omit_min": -1.0,
      "omit_max": -0.5
    },
    {
      "cream": 31307,
      "outcome": "flight",
      "descriptor": "hba",
      "rho": -0.7378647873726218,
      "omit_min": -0.8660254037844387,
      "omit_max": -0.5
    },
    {
      "cream": 31307,
      "outcome": "excess",
      "descriptor": "mw",
      "rho": -0.8,
      "omit_min": -1.0,
      "omit_max": -0.5
    },
    {
      "cream": 31307,
      "outcome": "excess",
      "descriptor": "clogp",
      "rho": 0.4,
      "omit_min": -0.5,
      "omit_max": 1.0
    },
    {
      "cream": 31307,
      "outcome": "excess",
      "descriptor": "tpsa",
      "rho": -0.4,
      "omit_min": -1.0,
      "omit_max": 0.5
    },
    {
      "cream": 31307,
      "outcome": "excess",
      "descriptor": "hbd",
      "rho": -0.8,
      "omit_min": -1.0,
      "omit_max": -0.5
    },
    {
      "cream": 31307,
      "outcome": "excess",
      "descriptor": "hba",
      "rho": -0.6324555320336759,
      "omit_min": -1.0,
      "omit_max": 0.0
    },
    {
      "cream": 6436,
      "outcome": "flight",
      "descriptor": "mw",
      "rho": -0.2,
      "omit_min": -0.5,
      "omit_max": 1.0
    },
    {
      "cream": 6436,
      "outcome": "flight",
      "descriptor": "clogp",
      "rho": 0.0,
      "omit_min": -0.5,
      "omit_max": 0.5
    },
    {
      "cream": 6436,
      "outcome": "flight",
      "descriptor": "tpsa",
      "rho": -0.6,
      "omit_min": -0.5,
      "omit_max": -0.5
    },
    {
      "cream": 6436,
      "outcome": "flight",
      "descriptor": "hbd",
      "rho": -0.31622776601683794,
      "omit_min": -0.5,
      "omit_max": 0.0
    },
    {
      "cream": 6436,
      "outcome": "flight",
      "descriptor": "hba",
      "rho": -0.7378647873726218,
      "omit_min": -0.8660254037844387,
      "omit_max": -0.5
    },
    {
      "cream": 6436,
      "outcome": "excess",
      "descriptor": "mw",
      "rho": -0.8,
      "omit_min": -1.0,
      "omit_max": -0.5
    },
    {
      "cream": 6436,
      "outcome": "excess",
      "descriptor": "clogp",
      "rho": 0.2,
      "omit_min": -1.0,
      "omit_max": 0.5
    },
    {
      "cream": 6436,
      "outcome": "excess",
      "descriptor": "tpsa",
      "rho": -0.4,
      "omit_min": -1.0,
      "omit_max": 0.5
    },
    {
      "cream": 6436,
      "outcome": "excess",
      "descriptor": "hbd",
      "rho": -0.31622776601683794,
      "omit_min": -0.8660254037844387,
      "omit_max": 0.8660254037844387
    },
    {
      "cream": 6436,
      "outcome": "excess",
      "descriptor": "hba",
      "rho": -0.6324555320336759,
      "omit_min": -1.0,
      "omit_max": 0.0
    }
  ]
};
