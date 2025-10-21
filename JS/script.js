// let items = document.querySelectorAll("li");
// items.forEach(item => {
//     console.log(item.textContent(li));
// });

// let fruits = ["Apple", "Banana", "Mango"];
// for(let i = 0; i < fruits.length; i++){
//     console.log(fruits(i));
// }

// let fruit = ["Apple", "Banana", "Mango"];
// for(let fruits of fruit){
//     console.log(fruits);
// }

// let fruitss = ["Apple", "Banana", "Mango"];

// let items = document.querySelectorAll("li");

//     for(let i = 0; i < items.length; i++){
//         console.log(items[i].textContent);

//     }
// for(let item of items){
//     console.log(item.textContent);
// }

// items.forEach(item, index => {
//     console.log(index, item.textContent);
// });

addItem.onclick = function(){
    let textbox = document.getElementById("textbox")
    let container = document.getElementById("container")
    let li = document.createElement("li");
    li.textContent = textbox.value;
    container.appendChild(li);

}

highlightAll.onclick = function(){
    ali = document.querySelectorAll("li");
    for (content of ali) {
        content.style = "color: pink;";
    }
}

removeAll.onclick = function() {
    ali = document.querySelectorAll("li");
    for (content of ali) {
        content.remove();
    }
}

