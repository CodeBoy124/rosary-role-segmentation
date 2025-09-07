function getText(availableNames, finishedNames) {
  function rndName() {
    const index = Math.floor(Math.random() * availableNames.length);
    const chosenName = availableNames[index];
    if (availableNames.length == 1) {
      availableNames = JSON.parse(JSON.stringify(finishedNames));
      finishedNames = [];
    } else {
      availableNames.splice(index, 1);
    }
    finishedNames.push(chosenName);
    return chosenName;
  }

  let txt = `
Korte tips/hints:
1. Per mysterie is de verdeling als volgt:
 - Persoon 1 kondigt het mysterie aan
 - Persoon 1 (start) en persoon 2 (maakt af) het Onze Vader
 - Persoon 1 (start telkens) en persoon 2 (maakt telkens af) de Weesgegroetjes
 - Persoon 1 doet het Eer aan de Vader...
 - Persoon 2 doet het O mijn Jezus... gebed
2. Kijk zo nodig in het "Dagelijkse rozenkrans" kanaal voor de hele tekst van de slotgebeden

Verdeling:

Martijn: Opening
Koen: Gebedsintenties
<naam> - <naam>: Eerste Glorievolle mysterie (Jezus verijst uit de doden)
<naam> - <naam>: Tweede Glorievolle mysterie (Jezus stijgt op ten hemel)
<naam> - <naam>: Derde Glorievolle mysterie (De Heilige Geest daalt neer over de apostelen)
<naam> - <naam>: Vierde Glorievolle mysterie (Maria wordt met ziel en lichaam in de hemel opgenomen)
<naam> - <naam>: Vijfde Glorievolle mysterie (Maria wordt gekroond tot Koningin van hemel en aarde)
<naam>: Toewijdingsgebed
<naam>: Gebed tot de heilige Geest
<naam>: Gebed tot de Aartsengel Michaël
Martijn: Salve Regina
`.trim();
  const naamCount = 14;

  for (let i = 0; i < naamCount; i++) {
    txt = txt.replace("<naam>", rndName());
  }
  return txt;
}

/** @type {HTMLTextAreaElement} */ const namesElement =
  document.getElementById("names");
/** @type {HTMLPreElement} */ const rolesElement =
  document.getElementById("roles");
/** @type {HTMLButtonElement} */ const rerollElement =
  document.getElementById("reroll");

function rerender() {
  rolesElement.innerText = getText(
    namesElement.value
      .replace(/\r/g, "")
      .split("\n")
      .filter((v) => v.length > 0),
    ["Martijn", "Koen"]
  );
}
namesElement.addEventListener("change", rerender);
rerollElement.addEventListener("click", rerender);

namesElement.value = "";
rerender();
