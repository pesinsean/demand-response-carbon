"""Pulls the non-baseload CO2e rate for each eGRID region into data/regions.csv.

Run: python prepare.py eGRID2023.xlsx   (EPA's eGRID 2023 workbook, revision 2, sheet SRL23)
"""
import sys
import pandas as pd

NAMES = {
    "AKGD": "Alaska, main grid", "AKMS": "Alaska, rest of state", "AZNM": "Arizona and New Mexico", "CAMX": "California", "ERCT": "Texas",
    "FRCC": "Florida", "HIMS": "Hawaii, other islands", "HIOA": "Hawaii, Oahu", "MROE": "Eastern Wisconsin", "MROW": "Upper Midwest",
    "NEWE": "New England", "NWPP": "Northwest", "NYCW": "New York City", "NYLI": "Long Island", "NYUP": "Upstate New York", "PRMS": "Puerto Rico",
    "RFCE": "Mid-Atlantic", "RFCM": "Michigan", "RFCW": "Ohio Valley", "RMPA": "Colorado and Wyoming", "SPNO": "Kansas and western Missouri",
    "SPSO": "Oklahoma and nearby", "SRMV": "Lower Mississippi Valley", "SRMW": "Eastern Missouri and southern Illinois",
    "SRSO": "Georgia and Alabama", "SRTV": "Tennessee Valley", "SRVC": "Virginia and the Carolinas",
}
s = pd.read_excel(sys.argv[1], sheet_name="SRL23", header=1)
s = s[s.SUBRGN.isin(NAMES)]
out = pd.DataFrame({"code": s.SUBRGN, "name": s.SUBRGN.map(NAMES), "nonbaseload_lb_per_mwh": s.SRNBC2E.round(1), "average_lb_per_mwh": s.SRC2ERTA.round(1)})
out.sort_values("nonbaseload_lb_per_mwh").to_csv("data/regions.csv", index=False)
print(len(out), "regions")
