// Function (Ham): giam thieu cac tac vu lap di lap lai
// 1. Buit-in Function (Ham xay dung san)
// prompt(), alert(), typeof(), push(), pop()
// Syntax: splice(index,deleteCount, newItem) // arrar.splice(1,1,"")
// 2 Defined Function (Ham tu dinh nghia)
// 2.1 Declaration Function (Hoisting)
// Khoi tao ham
// function sayHello() {
//     console.log("Xin chao Viet Nam");
// }
// // Thuc thi
// sayHello()
// // 2.2 Expresion Function
// let sayHi = function () {
//     console.log("Xin chao Nhat Ban");
// }
// sayHi()
// 2.3 Arrow Function (ES6)=> ve tim hieu them

// Tham so va doi so (Parameter va Argument)
// Khoi tao
// Tham so la bien tham gia vao qua trinh khoi tao
// let sum = function (a, b) {
//     console.log(a);
//     console.log(b);
//     console.log(a + b);
// }
// Thuc thi
// Doi so la gia tri truyen vao khi thuc thi ham
// sum(3, 5)

// Tu khoa return 

// Mot so ham lam viec voi mang 
let arr = [1, 2, 3, 4]
//Output: [1,4,9,16]
// map() va forEach() - cau hoi Phong van 
// for (let i = 0; i < arr.length; i++) {
//     arr[i] = arr[i] * arr[i]
// }
// console.log(arr);
// Giong: Deu duyet qua cac phan tu trong mang
// map(): tra ve(tao ra) mang moi 
let resultMap = arr.map(function (element, a) {
    return a
})
console.log(resultMap);

// forEach(): tra ve undefined
let resultEach = arr.forEach(function (e) {
    console.log(e);
})
// In du lieu ra ngoai man hinh

// find(), findIndex(), filter(), indexOf(), include()
// reduce()- de cuoi cung 
















