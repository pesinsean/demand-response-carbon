# How much carbon does demand response save?

Demand response pays customers to use less power when the grid is stretched. This works out how much carbon that saves in each part of the U.S.

**Answer:** not much. One megawatt called for 30 hours a year in the Mid-Atlantic saves about 17 metric tons of CO2e, the same as taking four gasoline cars off the road for a year. The same megawatt is worth about $122,000 a year in PJM's capacity market. Its main value is keeping the lights on.

**[Open the interactive page](https://claude.ai/artifact/UDoBfUfvEZibGozSoV3wQo)**

## What's here

| File | What it does |
|---|---|
| `data/regions.csv` | Carbon per megawatt-hour in 27 regions, for the plants that respond when demand changes |
| `prepare.py` | Builds that file from EPA's eGRID workbook |
| `build.js` | Copies the data into `carbon.js` |
| `carbon.js` | The model |
| `index.html` | The interactive page. Open it in a browser |
| `tests/carbon.test.js` | Checks the math and every result quoted on the page |

## Run the tests

```bash
node tests/carbon.test.js
```

## Assumptions and limits

- 30 hours is how long PJM called on demand response in summer 2025. Other years and programs differ.
- Every megawatt promised is delivered. PJM says 67% was in summer 2025.
- 4.2% of power is lost on the way to customers.
- Energy used later comes from equally dirty plants, so it cancels the saving.
- EPA's non-baseload rates are yearly averages. EPA also has a more detailed tool, AVERT, that works by the hour.
- The value of never building a new power plant, or of using more wind and solar, isn't counted.
- The dollar value is the capacity price only, before any costs.

## Sources

- Regional rates and line losses: EPA eGRID2023, revision 2, https://www.epa.gov/egrid/detailed-data
- Hours called and share delivered: PJM, Load Management and PRD Event Performance problem statement, November 2025
- Capacity price: PJM 2028/2029 auction report ($333.44 per megawatt-day for 2027/2028)
- Carbon from one car: EPA Greenhouse Gas Equivalencies Calculator
- Diesel engines: EIA Electric Power Annual, Table 8.2 (10,506 Btu per kWh, 2023), and EIA carbon factors

The idea comes from two Duke courses Sean Pesin took, on energy systems modeling (ENV 716, fall 2025) and electricity markets (ENV 717, spring 2026). Sean and Claude built this together from public data afterward. The course assignments aren't included.
