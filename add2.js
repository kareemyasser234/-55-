let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

// Get total
function getTotal()
{
    if(price.value != ''){
        let result = (+price.value + +taxes.value + +ads.value)- +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    }else{
        total.innerHTML = '';
        total.style.background = '#a00d02';
    }
}

// Creat product
let dataPro;
if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product)
}else{
    dataPro = []
}


// Savwe local storage
submit.onclick = function(){
    let newPro = {
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value.toLowerCase(),

    }
    dataPro.push(newPro)
    localStorage.setItem('product',              JSON.stringify(dataPro)      );
    console.log(newPro)

    clearData()
    showData()
}

// Claear Data
function clearData(){
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

// Read 

function showData(){
    let table = '';
    for(let i = 0; i < dataPro.length;i++){
        table += `
         <tr>
                        <td>${i}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].count}</td>
                        <td>${dataPro[i].category}</td>
        </tr> 
        `;
        console.log(table)
    }

    


    document.getElementById('tbody').innerHTML = table;
}

// Search
let searchMood = 'title';

function getSearchMood(id){
    let search = document.getElementById('search');
    if(id == 'searchTitile'){
        searchMood = 'title';
        search.placeholder = 'Search By Title'
    }else{
        searchMood = 'category';
        search.placeholder = 'Search By Category'

    }
    search.focus()
    search.value = '';
    showData()
}

function searchData(value){
    let table = '';
    if(searchMood == 'title'){
        for(let i = 0; i < dataPro.length;i++){
            if(dataPro[i].title.includes(value.toLowerCase())){
                 table += `
         <tr>
                        <td>${i}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].count}</td>
                        <td>${dataPro[i].category}</td>
        </tr> 
        `;
            }
        }
    }else{
                for(let i = 0; i < dataPro.length;i++){
            if(dataPro[i].category.includes(value.toLowerCase())){
                 table += `
         <tr>
                        <td>${i}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].taxes}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].count}</td>
                        <td>${dataPro[i].category}</td>
        </tr> 
        `;
            }
        }
    }
    document.getElementById('tbody').innerHTML = table;
}

showData()
