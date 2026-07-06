let url = "https://fakestoreapi.com/products/";
async function fetchdata(url) {
  try {
    let res = await fetch(url);
    let data = await res.json();
    table(data);
  } catch {
    console.log("error");
  }
}
function table(data) {
  let table = document.getElementById("table");
  data.forEach((element) => {
    let row = document.createElement("tr");
    row.id = "row";
    let td1 = document.createElement("td");
    td1.innerHTML = `<img id="img" src="${element.image}" alt="${element.title}">`;
    // td1.id="img";
    let td2 = document.createElement("td");
    td2.innerHTML = `${element.title}`;
    td2.id = "title";
    let td3 = document.createElement("td");
    td3.innerHTML = `$${element.price}`;
    td3.id = "price";
    row.appendChild(td1);
    row.appendChild(td2);
    row.appendChild(td3);
    table.appendChild(row);
  });
}
fetchdata(url);
