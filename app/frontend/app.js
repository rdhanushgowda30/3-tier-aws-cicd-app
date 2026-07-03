async function loadData() {
  const res = await fetch("http://<EC2_PUBLIC_IP>:3000/data");
  const data = await res.json();
  document.getElementById("output").innerText =
    JSON.stringify(data, null, 2);
}
