//Get data to log
const logAspects = [
    { name: "Brawn", source: "neutral", type: "atribute", level: 2, text: "placeholder"},
    { name: "Agility", source: "neutral", type: "atribute", level: 2, text: "placeholder"},
    { name: "Intelect", source: "neutral", type: "atribute", level: 2, text: "placeholder"},
    { name: "Amnesia", source: "memonic", type: "memo", level: 2, text: "placeholder"},
    { name: "Cogitate", source: "memonic", type: "meo", level: 2, text: "placeholder"},
  ];
  
  // Create a row to put data.
  window.onload = function() {
    const aspectList = document.querySelector("#aspect-table tbody");
  
    logAspects.forEach(record => {
      const row = document.createElement("tr");
  
      // Then create cells to fill the rows filled with the infromation from logAspects
      for (let key in record) {
        const cell = document.createElement("td");
        cell.textContent = record[key];
        row.appendChild(cell);
      }
  
      aspectList.appendChild(row);
    });
  };
  