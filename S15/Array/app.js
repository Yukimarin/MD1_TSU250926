// Array 
// let season = "Mua xuan"
// let season1 = "Mua he"
// let season2 = "Mua thu"
// console.log(season, season1, season2);

// Array va Object la kieu du lieu phuc tap
// Khoi tao array  
// let mixed = ["Hello", true, 1, null, undefined]
// console.log(mixed);
// let seasons = ["mua xuan", "mua he", "mua thu", "mua dong"]
// let numbers = [1, 2, 3]

// Truy van tung phan tu (Read)
// console.log(numbers[0]); // 1
// console.log(numbers[1]); // 2
// console.log(numbers[2]); // 3
// console.log(numbers[-1]); // undefined
// console.log(numbers[3]);  // undefined

// Truy van tat ca cac phan tu (Real All)
// console.log(numbers[0]); // 1
// console.log(numbers[1]); // 2
// console.log(numbers[2]); // 3
// console.log("Do dai cua mang number la:", numbers.length);

// => Su dung vong lap for
// for (let i = 0; i <= numbers.length - 1; i++) {
//     console.log(numbers[i]);
// }

// let numbers = [1, 2, 3, 4]
// // Create (Tao moi them moi)
// numbers.push(5)
// console.log("Su dung push de them vao cuoi mang", numbers);
// numbers.unshift(10)
// console.log("Su dung unshift de them vao dau mang", numbers);
// numbers[6] = 7
// console.log("Them vao cuoi sau khi gan gia tri", numbers);

// Delete (Xoa)
// numbers.pop()
// console.log("Su dung pop de xoa vao cuoi mang", numbers);
// numbers.shift()
// console.log("Su dung shift de xoa vao dau mang", numbers);

// Update (Sua xoa hoac thay doi gia tri cua 1 phan tu)
// numbers[2] = 30
// console.log("Update lai gia tri", numbers);

// array.splice(index, deleteCount,item) => CUD
// numbers.splice(2, 0, -10)
// console.log("Them vao giua", numbers);
// numbers.splice(2, 2)
// console.log(numbers);

// Bài 1: Viết một chương trình để in các
// ký tự trong một mảng theo thứ tự đảo ngược. 
// Ví dụ, nếu một mảng chứa các ký tự 
// [ ‘c’, ‘s’, ‘c’, ‘2’, ‘6’, ‘1’ ] 
// sau khi thực hiện đảo ngược sẽ là “162csc”

let inputValue = prompt("Nhap vao chuoi bat ky")
// Convert string to array 
let result = inputValue.split("")
// ['H', 'e', 'l', 'l', 'o']
// reverseResult = ['o', 'l', 'l', 'e', 'H'] => olleH

console.log(result.length);// H E L L 0  => O L L E H 

// console.log(result[0]); // H => o
// console.log(result[1]); // E => l
// console.log(result[2]); // L => l
// console.log(result[3]); // L => e
// console.log(result[4]); // 0 => H

let reverseResult = []
for (let i = 0; i < result.length; i++) {
    console.log(result[i]);
    reverseResult.unshift(result[i])
}
console.log(reverseResult);

// Convert array to string

console.log(reverseResult.join(","))











