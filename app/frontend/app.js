async function loadData() {
  const res = await fetch("http://13.222.243.160:3000/data");
  const data = await res.json();
  document.getElementById("output").innerText =
    JSON.stringify(data, null, 2);
}
