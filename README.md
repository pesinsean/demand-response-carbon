# How much carbon does demand response save?

[![Test](https://github.com/pesinsean/demand-response-carbon/actions/workflows/test.yml/badge.svg)](https://github.com/pesinsean/demand-response-carbon/actions/workflows/test.yml)

Demand response pays customers to use less power when the grid is stretched. This works out how much carbon that saves in each part of the U.S.

**Answer:** not much. One megawatt called for 30 hours a year in the Mid-Atlantic saves about 17 metric tons of CO2e, the same as taking four gasoline cars off the road for a year. The same megawatt is worth about $122,000 a year in PJM's capacity market. Its main value is keeping the lights on.

**[Open the interactive page](https://pesinsean.github.io/demand-response-carbon/)**

[![The demand response and carbon page: one megawatt is worth $122,000 a year and saves 17 metric tons of CO2e, about four cars' worth](docs/screenshot.png)](https://pesinsean.github.io/demand-response-carbon/)

## Background

This grew out of two Duke courses I took: energy systems modeling (ENV 716, fall 2025) and electricity markets (ENV 717, spring 2026). It's a solo project, done after both classes and published in December 2026. There's no original paper to link, and the course assignments aren't included.

## What's here

| File | What it does |
|---|---|
| `data/regions.csv` | Carbon per megawatt-hour in 27 regions, for the plants that respond when demand changes |
| `prepare.py` | Builds that file from EPA's eGRID workbook |
| `build.js` | Copies the data into `carbon.js` |
| `carbon.js` | The model |
| `index.html` | The interactive page. Open it in a browser |
| `tests/carbon.test.js` | Checks the math and every result quoted on the page |

## Method

1. Take the energy a customer doesn't use: megawatts times hours called.
2. Divide by one minus line losses, because power plants have to make a little more than customers use.
3. Multiply by the emission rate of the plants that respond when demand changes (EPA's non-baseload rate), not the average plant.
4. Take away energy used later and anything a backup diesel engine burns.

## Check against published numbers

PJM publishes its own rate for the plants that set the price. In 2022, the latest report I could read, it was 1,041 pounds of CO2 per MWh in peak hours. EPA's non-baseload rate for the Mid-Atlantic, used here, is 1,180.5 pounds of CO2e for 2023, about 13% higher. With PJM's rate the answer drops from 17 to 15 metric tons, so the conclusion holds. The two rates cover different years, areas and gases, so I wouldn't expect a match.

## Run the tests

```bash
node tests/carbon.test.js
```

The tests need Node.js (CI uses version 22) and no packages. To rebuild `data/regions.csv` with `prepare.py`, run `pip install pandas openpyxl` first.

CI also checks the JavaScript with ESLint. To do the same, run `npm ci` and then `npm run lint`.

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
- Check on the emission rate: PJM, 2018-2022 CO2, SO2 and NOx Emission Rates, 2023, https://ftp.pjm.com/-/media/library/reports-notices/special-reports/2023/2022-emissions-report.ashx

Built with Claude.

## License

The code, tests and web page are under the MIT license. See [LICENSE](LICENSE). `data/regions.csv` is built from public domain EPA data. The other figures are facts from the sources listed above.
