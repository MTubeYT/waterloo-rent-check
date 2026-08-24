(() => {
  const money = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
  const cfg = window.WRC_CONFIG || {};

  const BASE_MONTHLY = { shared: 960, basement: 1200, studio: 1020, apartment: 2120 };
  const TERM_FACTOR = { fall: 1.05, winter: 1.0, spring: 0.78 };
  const DISTANCE_FACTOR = { under5: 1.08, "5to15": 1.04, "15to30": 0.98, over30: 0.9 };
  const MARKET_REFERENCES = {"preston-house":{"name":"Preston House","snapshot":"Current public price: $1,150 private room","url":"/buildings/preston-house.html"},"icon-waterloo":{"name":"ICON Waterloo","snapshot":"Current rooms around $1,149–$1,350","url":"/buildings/icon-waterloo.html"},"society-145":{"name":"Society 145","snapshot":"Current whole-unit asks around $2,250–$2,400","url":"/buildings/society-145.html"},"king-street-towers":{"name":"King Street Towers","snapshot":"Official from $750; current ensuite asks ~$1,200","url":"/buildings/king-street-towers.html"},"myrez-on-lester":{"name":"MyRez on Lester","snapshot":"Official private rooms $1,060–$1,350","url":"/buildings/myrez-on-lester.html"},"wcri-fenwick":{"name":"WCRI Fenwick","snapshot":"All-inclusive shared rooms from $949","url":"/buildings/wcri-fenwick.html"},"wcri-cck":{"name":"WCRI CCK","snapshot":"All-inclusive rooms $759–$869","url":"/buildings/wcri-cck.html"},"linden-village":{"name":"Linden Village","snapshot":"Current promo rooms $622–$795","url":"/buildings/linden-village.html"},"275-larch":{"name":"275 Larch Street","snapshot":"Rooms from $800; 2BR units ~$1,875–$2,350","url":"/buildings/275-larch.html"},"bridgeport-house":{"name":"Bridgeport House","snapshot":"Private $1,030; shared option $699","url":"/buildings/bridgeport-house.html"}};


  function estimate(input) {
    let midpoint = BASE_MONTHLY[input.housingType];
    midpoint *= TERM_FACTOR[input.term];
    midpoint *= DISTANCE_FACTOR[input.distance];
    if (input.privateBathroom) midpoint *= 1.08;
    if (input.utilitiesIncluded) midpoint *= 1.07;
    if (input.furnished) midpoint *= 1.04;
    if (input.parking) midpoint *= 1.06;
    midpoint = Math.round(midpoint / 5) * 5;
    const low = Math.round((midpoint * .9) / 5) * 5;
    const high = Math.round((midpoint * 1.1) / 5) * 5;
    const ratio = input.askingRent / midpoint;
    let verdict, description;
    if (ratio < .65) {
      verdict = "Suspiciously cheap";
      description = "The price is far below this beta benchmark. Verify the unit, person offering it, and paperwork before sending money.";
    } else if (ratio <= .88) {
      verdict = "Great deal";
      description = "The asking price is comfortably below this beta benchmark for a comparable setup.";
    } else if (ratio <= 1.06) {
      verdict = "Fair";
      description = "The asking price sits close to this beta benchmark. Building quality and exact location can justify differences.";
    } else if (ratio <= 1.2) {
      verdict = "Pricey";
      description = "The asking price is above this beta benchmark. You may have room to negotiate or compare alternatives.";
    } else {
      verdict = "Very expensive";
      description = "The asking price is well above this beta benchmark. Compare similar units before committing.";
    }
    return { midpoint, low, high, difference: input.askingRent - midpoint, verdict, description };
  }

  function track(name, params = {}) {
    if (typeof window.gtag === "function") window.gtag("event", name, params);
  }

  const form = document.querySelector("#rent-checker");
  const result = document.querySelector("#result");
  if (form && result) {
    const params = new URLSearchParams(location.search);
    const requestedBuilding = params.get("building");
    if (requestedBuilding && form.elements.building) form.elements.building.value = requestedBuilding;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const askingRent = Number(fd.get("rent"));
      if (!Number.isFinite(askingRent) || askingRent <= 0) return;
      const data = estimate({
        askingRent,
        housingType: fd.get("type"),
        term: fd.get("term"),
        distance: fd.get("distance"),
        privateBathroom: fd.get("privateBathroom") === "on",
        utilitiesIncluded: fd.get("utilitiesIncluded") === "on",
        furnished: fd.get("furnished") === "on",
        parking: fd.get("parking") === "on"
      });
      result.querySelector("[data-verdict]").textContent = data.verdict;
      result.querySelector("[data-description]").textContent = data.description;
      result.querySelector("[data-range]").textContent = `${money.format(data.low)}–${money.format(data.high)}`;
      result.querySelector("[data-mid]").textContent = `midpoint ${money.format(data.midpoint)}/mo`;
      result.querySelector("[data-asking]").textContent = money.format(askingRent);
      result.querySelector("[data-diff]").textContent = data.difference === 0 ? "On benchmark" : `${data.difference > 0 ? "+" : "−"}${money.format(Math.abs(data.difference))}/mo`;
      result.querySelector("[data-impact]").textContent = data.difference === 0 ? "$0" : `${data.difference > 0 ? "+" : "−"}${money.format(Math.abs(data.difference) * 4)}`;
      const building = fd.get("building");
      const buildingLine = result.querySelector("[data-building-line]");
      if (buildingLine) buildingLine.textContent = building && building !== "other" ? `Building selected: ${form.elements.building.options[form.elements.building.selectedIndex].text}. The estimate above is still a broad Waterloo benchmark; use the current public asking-price snapshot below as a second comparison.` : "Building-specific community pricing will replace the generic benchmark once enough comparable submissions are collected.";
      const marketRef = result.querySelector("[data-market-reference]");
      if (marketRef) {
        const ref = MARKET_REFERENCES[building];
        if (ref) {
          marketRef.hidden = false;
          marketRef.querySelector("[data-market-copy]").textContent = ref.snapshot;
          marketRef.querySelector("[data-market-link]").href = ref.url;
          marketRef.querySelector("[data-market-link]").textContent = `See ${ref.name} comparables →`;
        } else {
          marketRef.hidden = true;
        }
      }
      result.hidden = false;
      result.scrollIntoView({ behavior: "smooth", block: "start" });
      track("rent_check", { building, term: fd.get("term"), housing_type: fd.get("type") });
    });
  }

  const squareOne = document.querySelectorAll("[data-square-one]");
  squareOne.forEach(a => { a.href = cfg.squareOneUrl || "https://www.squareone.ca/tenant/canada"; a.addEventListener("click", () => track("outbound_tenant_insurance")); });
  const contract = document.querySelectorAll("[data-contract-check]");
  contract.forEach(a => { a.href = cfg.contractCheckUrl || "https://contractcheck.ca/"; a.addEventListener("click", () => track("outbound_lease_review")); });
  document.querySelectorAll("[data-affiliate-note]").forEach(el => {
    el.textContent = cfg.affiliateEnabled ? "Square One currently provides a $10 account credit if you purchase an eligible tenant insurance policy through our link. We may earn a referral fee." : "External services are optional. Referral monetization can be enabled after partner approval.";
  });

  document.querySelectorAll("[data-track]").forEach(el => el.addEventListener("click", () => track(el.dataset.track)));
})();
