// search_by_category.addEventListener('click',()=>{
//     search.setAttribute('placeholder','Search By Category')
// })
// search_by_category.addEventListener('click',function(){
//     search.setAttribute('placeholder','Search By Category')
// })

// terminer l event pour choisir entre les deux mode de recherche
// const cal= () => {
//     total.value = String(price.value + ads.value - discount.value)
//     total.style.backgroundColor = 'rgb(5, 69, 10)'

// }















// create.addEventListener('click',()=>{
//     if(title.value !== '' && price.value !== ''){
//         let newProduct={
//             title:title.value,
//             price:price.value,
//             taxes:taxes.value,
//             ads:ads.value,
//             discount:discount.value,
//             total:(+price.value + +taxes.value - +discount.value).toFixed(2),
//             count:count.value,
//             category:category.value
//         }

// }
// else{
//     alert('Empty Input')
// }
// })






















"use strict";
localStorage.clear(); // Clear localStorage for testing purposes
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
let deleteAll = document.getElementById("deleteAll");
let search_by_title = document.getElementById("bytitle");
let search_by_category = document.getElementById("bycategory");
var id = 0;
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
function create() {
  if (
    title.value !== "" &&
    price.value !== "" &&
    count.value !== "" &&
    category.value !== "" &&
    taxes.value !== "" &&
    ads.value !== "" &&
    discount.value !== "" ) 
    {
     localStorage.newProduct = JSON.stringify ({
      title: title.value,
      price: price.value,
      taxes: taxes.value,
      ads: ads.value,
      discount: discount.value,
      total: total.value,
      count: count.value,
      category: category.value,
    });
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    count.value = "";
    category.value = "";
    total.value = "Total: ";
    total.style.backgroundColor = "rgb(241, 127, 131)";
    affiche_apres_creation();
  }
  else {
    alert("Please fill all fields");
  }
}
ads.addEventListener("input", get_total);
price.addEventListener("input", get_total);
taxes.addEventListener("input", get_total);
discount.addEventListener("input", get_total);
creat.addEventListener("click", create)

function affiche_apres_creation() {
  if (localStorage.newProduct) {
    id+=1;
    let product = JSON.parse(localStorage.newProduct);
    var tr = document.createElement("tr");
    document.body.appendChild(tr);
    document.querySelector("body").appendChild(tr);
    document.querySelector("table").appendChild(tr);
    tr.style.cssText = "text-align: center; font-size: 20px; color: white;";
    tr.innerHTML = `
        <td>${id}</td>
        <td>${product.title}</td>
        <td>${product.price}</td>
        <td>${product.taxes}</td>
        <td>${product.ads}</td>
        <td>${product.discount}</td>
        <td>${product.total}</td>
        <td>${product.count}</td>
        <td>${product.category}</td>
    `;
}
}






// function displayData(data) {
//   data = JSON.parse(localStorage.products);
//   let id = true
//   for(let i=0;i<data.length;i++){
//     var tr=document.createElement("tr")
//     for(key in data[i]){
//     if(id == true){
//       tr.innerHTML = `
//     <td>${i}</td>`
//     id = false; 
//      tr.style.cssText = "text-align: center; font-size: 20px; color: white;";
//     }
//     else{
//       tr.innerHTML=`<td>${data[i][key]}</td>`
//       tr.style.cssText = "text-align: center; font-size: 20px; color: white;";
//     }
//   }  
//     document.querySelector("table").appendChild(tr)
//     id = true
//   }
// }







//  function affiche_apres_creation() {
//   if (localStorage.newProduct) {
//     id+=1;
//     let product = JSON.parse(localStorage.key);
//     var tr = document.createElement("tr");
//     document.body.appendChild(tr);
//     document.querySelector("body").appendChild(tr);
//     document.querySelector("table").appendChild(tr);
//     tr.style.cssText = "text-align: center; font-size: 20px; color: white;";
//     tr.innerHTML = `
//         <td>${id}</td>
//         <td>${product.title}</td>
//         <td>${product.price}</td>
//         <td>${product.taxes}</td>
//         <td>${product.ads}</td>
//         <td>${product.discount}</td>
//         <td>${product.total}</td>
//         <td>${product.count}</td>
//         <td>${product.category}</td>
//     `;
// }
// }







// function create() {
//   if (
//     title.value !== "" &&
//     price.value !== "" &&
//     count.value !== "" &&
//     category.value !== "" &&
//     taxes.value !== "" &&
//     ads.value !== "" &&
//     discount.value !== "" ) 
//     {
//       var key = title.value
//      localStorage.key = JSON.stringify ({
//       title: title.value,
//       price: price.value,
//       taxes: taxes.value,
//       ads: ads.value,
//       discount: discount.value,
//       total: total.value,
//       count: count.value,
//       category: category.value,
//     });
//     title.value = "";
//     price.value = "";
//     taxes.value = "";
//     ads.value = "";
//     discount.value = "";
//     count.value = "";
//     category.value = "";
//     total.value = "Total: ";
//     total.style.backgroundColor = "rgb(241, 127, 131)";
//     affiche_apres_creation();
//   }
//   else {
//     alert("Please fill all fields");
//   }
// }