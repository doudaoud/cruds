// "use strict";
//localStorage.clear(); // Clear localStorage for testing purposes
let title = document.getElementsByTagName("input")[0];
let price = document.getElementsByTagName("input")[1];
let taxes = document.getElementsByTagName("input")[2];
let ads = document.getElementsByTagName("input")[3];
let discount = document.getElementsByTagName("input")[4];
let total = document.getElementsByTagName("input")[5];
let count = document.getElementsByTagName("input")[6];
let category = document.getElementsByTagName("input")[7];
let creat = document.getElementById("create");
let search = document.getElementById("search");
let deleteAll = document.getElementById("deleteall");
let search_by_title = document.getElementById("bytitle");
let search_by_category = document.getElementById("bycategory");
let span = document.getElementById("span");
let table = document.querySelector("table");
var mood = "create";
// event pour choisir entre les deux mode de recherche
search_by_title.onclick = () => {
  search.setAttribute("placeholder", "Search By Title");
};
search_by_category.addEventListener("click", () => {
  search.setAttribute("placeholder", "Search By Category");
});

function get_total() {
  if (
    price.value != "" &&
    ads.value != "" &&
    taxes.value != "" &&
    discount.value != ""
  ) {
    total.value =
      "total: " +
      String(
        Number(ads.value) +
          Number(taxes.value) +
          Number(price.value) -
          Number(discount.value)
      ) +
      "da";
    total.style.color = "white";
    total.style.backgroundColor = "rgb(5, 69, 10)";
  } else if (
    price.value != "" &&
    ads.value != "" &&
    taxes.value != "" &&
    discount.value == ""
  ) {
    total.value =
      "total: " +
      String(Number(ads.value) + Number(taxes.value) + Number(price.value)) +
      "da";
    total.style.color = "white";
    total.style.backgroundColor = "rgb(5, 69, 10)";
  } else if (price.value == "" || ads.value == "" || taxes.value == "") {
    total.value = "Total: ";
    total.style.backgroundColor = "rgb(241, 127, 131)";
  }
}
ads.addEventListener("input", get_total);
price.addEventListener("input", get_total);
taxes.addEventListener("input", get_total);
discount.addEventListener("input", get_total);
var data;
if (localStorage.products == null) {
  data = [];
} else {
  data = JSON.parse(localStorage.products);
  deleteAll.style.display = "block";
  span.innerHTML = ` ${data.length} `;
  displayData(data);
}
deleteAll.onclick = () => {
  localStorage.clear();
  data = [];
  span.innerHTML = `${0}`;
  while (table.rows.length > 1) {
    table.deleteRow(1);
  }
  console.log("hello");
  deleteAll.style.cssText = "display:none;";
};
creat.onclick = () => {
  if (
    title.value !== "" &&
    price.value !== "" &&
    count.value !== "" &&
    category.value !== "" &&
    taxes.value !== "" &&
    ads.value !== "" &&
    discount.value !== ""
  ) {
    var product = {
      title: title.value,
      price: price.value,
      taxes: taxes.value,
      ads: ads.value,
      discount: discount.value,
      total: total.value,
      count: count.value,
      category: category.value,
    };
    data.push(product);
    localStorage.setItem("products", JSON.stringify(data));
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    count.value = "";
    category.value = "";
    total.value = "Total: ";
    total.style.backgroundColor = "rgb(241, 127, 131)";
    displayData(data);
    deleteAll.style.display = "block";
    span.innerHTML = ` ${data.length} `;
  } else {
    alert("il faut donner tout les information");
  }
};
function displayData(d) {
  let table = document.querySelector("table");

  while (table.rows.length > 1) {
    table.deleteRow(1);
  }
  for (let i = 0; i < d.length; i++) {
    let product = d[i];
    let tr = document.createElement("tr");
    tr.style.cssText = "text-align: center; font-size: 20px; color: white;";

    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${product.title}</td>
      <td>${product.price}</td>
      <td>${product.taxes}</td>
      <td>${product.ads}</td>
      <td>${product.discount}</td>
      <td>${product.total}</td>
      <td>${product.count}</td>
      <td>${product.category}</td>
      <td><button onclick =" deletee(${i}) "class ='delete'>DELETE</button></td>
      <td><button onclick = "updatee(${i})" class ='update'>UPDATE</button></td>
    `;
    table.appendChild(tr);
  }
}
function deletee(i) {
  data.splice(i, 1);
  localStorage.setItem("products", JSON.stringify(data));
  displayData(data);
  if (data.length == 0) {
    deleteAll.style.display = "none";
  }
}
function updatee(i) {
  product = data[i];
  title.value = product.title;
  price.value = product.price;
  taxes.value = product.taxes;
  ads.value = product.ads;
  discount.value = product.discount;
  count.value = product.count;
  // total.value = product.total;
  category.value = product.category;
  get_total();
  // total.style.backgroundColor = " rgb(5, 69, 10)";
  // total.style.color = 'white'
  creat.innerHTML = "UPDATE";
  if (
    title.value != "" &&
    price.value != "" &&
    taxes.value != "" &&
    ads.value != "" &&
    discount.value != "" &&
    count.value != "" &&
    category.value != ""
  ) {
    creat.onclick = () => {
      product.title = title.value;
      product.price = price.value;
      product.taxes = taxes.value;
      product.ads = ads.value;
      product.discount = discount.value;
      product.count = count.value;
      product.category = category.value;
      product.total = total.value;
      data[i] = product;
      localStorage.setItem("products", JSON.stringify(data));
      creat.innerHTML = "CREATE";
      title.value = "";
      price.value = "";
      taxes.value = "";
      ads.value = "";
      discount.value = "";
      count.value = "";
      category.value = "";
      displayData(data);
      creat.onclick = () => {
        if (
          title.value !== "" &&
          price.value !== "" &&
          count.value !== "" &&
          category.value !== "" &&
          taxes.value !== "" &&
          ads.value !== "" &&
          discount.value !== ""
        ) {
          var product = {
            title: title.value,
            price: price.value,
            taxes: taxes.value,
            ads: ads.value,
            discount: discount.value,
            total: total.value,
            count: count.value,
            category: category.value,
          };
          data.push(product);
          localStorage.setItem("products", JSON.stringify(data));
          title.value = "";
          price.value = "";
          taxes.value = "";
          ads.value = "";
          discount.value = "";
          count.value = "";
          category.value = "";
          total.value = "Total: ";
          total.style.backgroundColor = "rgb(241, 127, 131)";
          displayData(data);
          deleteAll.style.display = "block";
          span.innerHTML = ` ${data.length} `;
        } else {
          alert("il faut donner tout les information");
        }
      };
    };
  } else {
    alert("il faut donner tout les information");
  }
}

function recherche_titre(data) {
  if (search.value != "") {
    var rtitle = [];
    for (let i = 0; i < data.length; i++) {
      if (data[i].title == search.value) {
        rtitle.push(data[i]);
      }
    }
    displayData(rtitle);
    deleteAll.style.display = "none";
  } else {
    alert("tu peux pas chercher un truc vide ");
  }
}
search_by_title.onclick = () => {
  recherche_titre(data);
};
search.oninput = () => {
  if (search.value == "") {
    displayData(data);
    deleteAll.style.display = "block";
  }
};
function recherche_category(data) {
  if (search.value != "") {
    var rtitle = [];
    for (let i = 0; i < data.length; i++) {
      if (data[i].category == search.value) {
        rtitle.push(data[i]);
      }
    }
    displayData(rtitle);
    deleteAll.style.display = "none";
  } else {
    alert("tu peux pas chercher un truc vide ");
  }
  
  };
  search_by_category.onclick = ()=>{
    recherche_category(data)
  }

