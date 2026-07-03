async function loadData() {
  const res = await fetch("http://13.222.243.160:3000/cricketers");
  const data = await res.json();

  let html = `
    <table border="1" cellpadding="10">
      <tr>
        <th>Name</th>
        <th>Country</th>
        <th>Runs</th>
        <th>Wickets</th>
      </tr>
  `;

  data.forEach(player => {
    html += `
      <tr>
        <td>${player.name}</td>
        <td>${player.country}</td>
        <td>${player.runs}</td>
        <td>${player.wickets}</td>
      </tr>
    `;
  });

  html += "</table>";

  document.getElementById("output").innerHTML = html;
}
