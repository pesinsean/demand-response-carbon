// How much carbon does a megawatt of demand response save?
(function (root) {
  // DATA START
  // [eGRID region code, name, lb of CO2e per MWh from the plants that respond when demand changes]
  const REGIONS = [["NEWE","New England",889.3],["NYUP","Upstate New York",911.8],["CAMX","California",961.2],["NYCW","New York City",978],["FRCC","Florida",984.4],["AKGD","Alaska, main grid",1085],["SRMV","Lower Mississippi Valley",1149.4],["AZNM","Arizona and New Mexico",1179.1],["RFCE","Mid-Atlantic",1180.5],["ERCT","Texas",1247.5],["SRVC","Virginia and the Carolinas",1293.3],["NYLI","Long Island",1319.4],["SRSO","Georgia and Alabama",1392.3],["SPSO","Oklahoma and nearby",1482.4],["RFCM","Michigan",1517.6],["AKMS","Alaska, rest of state",1553.7],["HIMS","Hawaii, other islands",1608.2],["NWPP","Northwest",1623],["RMPA","Colorado and Wyoming",1628.8],["PRMS","Puerto Rico",1642],["SRTV","Tennessee Valley",1676],["MROE","Eastern Wisconsin",1711.7],["HIOA","Hawaii, Oahu",1764.6],["RFCW","Ohio Valley",1768],["MROW","Upper Midwest",1788.6],["SRMW","Eastern Missouri and southern Illinois",1831.1],["SPNO","Kansas and western Missouri",1904.5]];  // DATA END
  const LB_PER_TON = 2204.62;              // metric ton
  const LOSS = 0.042;                      // share of power lost on the way to customers, U.S. 2023 (EPA)
  const CAR = 4.29;                        // metric tons of CO2e a year from an average gasoline car (EPA)
  const DIESEL = 10506 / 1e6 * 74.14;      // metric tons of CO2 per MWh from a diesel engine: Btu per kWh times kg per million Btu (EIA)
  const PRICE = 333.44, DAYS = 366;        // PJM capacity price, $ per MW-day, June 2027 to May 2028
  const region = code => REGIONS.find(r => r[0] === code);
  // Metric tons saved at power plants for each MWh a customer doesn't use
  const perMWh = code => region(code)[2] / LB_PER_TON / (1 - LOSS);
  // later: share of the energy that customers use at another time instead. diesel: share they replace with their own diesel generators
  function saved({ code = 'RFCE', mw = 1, hours = 30, later = 0, diesel = 0 } = {}) {
    const mwh = mw * hours;
    return mwh * (perMWh(code) * (1 - later) - DIESEL * diesel);
  }
  const cars = tons => tons / CAR;
  const yearRound = (code, mw = 1) => saved({ code, mw, hours: 8760 });
  const capacityValue = (mw = 1) => mw * PRICE * DAYS;
  // Share of backup diesel at which the saving disappears
  const breakEven = (code, later = 0) => perMWh(code) * (1 - later) / DIESEL;

  const api = { REGIONS, LOSS, CAR, DIESEL, PRICE, DAYS, LB_PER_TON, region, perMWh, saved, cars, yearRound, capacityValue, breakEven };
  if (typeof module !== 'undefined') module.exports = api; else root.Carbon = api;
})(this);
