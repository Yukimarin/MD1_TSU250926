// 1 Truy van the HTML sang JS 
// id, class, tagname, querySelector, querySelectorAll
let divE = document.getElementById("container")

// 2. Content
// innerHTML. innerText, textContent
// divE.innerHTML = `<ol class="list-item">
//         <li class="item">Item 1</li>
//         <li class="item">Item 2</li>
//         <li class="item">Item 3</li>
//       </ol>`
// console.log("Su dung innerHTML", divE.innerHTML);

// 3. Attribute (camelCase)
// divE.style.backgroundColor = 'blue'

// 4. Dom Traversal
// Truy van tu trong ra ngoai
// console.log(divE.parentElement.parentElement);
// Truy van tu ngoai vao trong
// console.log(divE.children[0].children[1]);

// 5. Create Element và appendChild
// let p = document.createElement('p')
// // console.log(p);
// p.textContent = 'Day la the p'
// p.setAttribute('class', 'item')
// // element.setAttribute(attribute,value)
// // element.getAttribute(attribute) = value
// divE.appendChild(p)

// Event
// let btnAdd = document.getElementById("btn-add")

//C1:
// btnAdd.onclick = function () {
//     console.log("I luv u chiu chiu");
// }

//C2:
// btnAdd.addEventListener("click", function () {
//     console.log("Chia tay dei");
// })






