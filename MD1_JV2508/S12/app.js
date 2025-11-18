// Bien (variables)
// Cu phap: Tu khoa khai bao bien + ten bien = gia tri khoi tao ban dau
// Phan biet var/let/const
// 1. Khai bao lai => var
// var a = 5
// var a = 10
// console.log("Gia tri cua a la:", a);
// 2. Gan lai gia tri (var, let)
// let b = 5
// b = 15
// console.log("Gia tri cua b la:", b);
// 3. Hoisting(ES6)- dua moi khai bao len tren cung - var
// console.log("Truoc khi khai bao bien c", c);
// var c = 20
// console.log("Sau khi khai bao bien c", c);
// ket luan: var;let; const => Nen su dung "let" de quan ly hon va co the thay doi gia tri

// Quy tac dat ten bien: nen la tieng Anh va co y nghia, camelCase
// let fullName = "Tran Minh Cuong"
// console.log(fullName);
// Tim hieu ve quy tac dat ten snake_case va kebap-case

// Cac kieu du lieu nguyen thuy trong JS (7)
// string,number, boolean,undefined, null, symbol,bigInt
// let fullName = "Tran Minh Cuong"
// let age = 18
// let man = false
// let phone
// Giao vien: Tran Minh Cuong, Tuoi: 18, Man: Khong, So dien thoai: undefined
// Template String (String Literal - ES6)
// console.log(`Giao vien: ${fullName}
// Tuoi: ${age}
// So dien thoai: ${phone}`);

// Input va Output
// Ep kieu tu chuoi (string) => number: 3 cach : parseInt(so nguyen), +, Number, parseFloat(so thuc)
// let age = parseFloat(prompt("Nhap tuoi cua ban la:"))
// console.log(age);

// Control Statement (Cac cau lenh dieu khien)
// Cau lenh re nhanh
// let a = 10
// let b = "10"
// console.log("So sanh 3 dau bang", a === b); //False
// console.log("So sanh 2 dau bang", a == b); //True

// Toan tu logic && va ||
// console.log("Su dung toan tu &&", 5 > 3 && 2 < 4); // True
// console.log("Su dung toan tu ||", 5 < 3 || 2 < 4); // True

// Menh de if ..else
// let number = Number(prompt("Moi ban nhap vao so nguyen"))
// if (number % 2 === 0) {
//     console.log("Day la so chan")
// } else {
//     console.log("Day la so le")
// }
// Toan tu 3 ngoi
// Syntax(Cu phap): condition ? logic dung(logic trong if) : logic sai (logic trong else)
// number % 2 === 0 ? console.log("Day la so chan") : console.log("Day la so le");

// Menh de dieu kien if... else if... else
// Phan loai hoc sinh >8.5 - gioi, >7 kha, >5 trung binh, <5 yeu
// score = Number(prompt("Moi ban nhap diem so:"))
// if (score >= 8.5 && score <= 10) {
//     console.log("Loai gioi");
// } else if (score >= 7 && score < 8.5) {
//     console.log("Loai kha");
// } else if (score >= 5 && score < 7) {
//     console.log("Loai trung binh");
// } else if (score >= 0 && score < 5) {
//     console.log("Loai Yeu");
// } else {
//     console.log("Du lieu khong hop le");
// }
// Trong else ban chat dieu kien la gi:cac truogn hop con lai

// Switch case
// Kiem tra thang nguoi dung nhap vao la mua gi
let month = 7;
// if (0 < month && month <= 3) {
//     console.log("Day la mua xuan");
// } else if (4 <= month && month <= 6) {
//     console.log("Day la mua he");
// } else {
//     console.log("Khong phai la mua trong nam");
// }
// switch (month) {
//     case 1:
//     case 2:
//     case 3:
//         console.log("Day la mua xuan");
//         break;
//     case 4:
//     case 5:
//     case 6:
//         console.log("Day la mua ha");
//         break;
//     case 7:
//     case 8:
//     case 9:
//         console.log("Day la mua thu");
//         break;
//     case 10:
//     case 11:
//     case 12:
//         console.log("Day la mua dong");
//         break;
//     default:
//         console.log("Khong phai la mua trong nam");
//         break;
// }
// Phan biet if else va switch case. khi nao dung if else va khi nao thi dung switch case

// Vong lap: lap lai doan logic code nao do giong nhau
// For...loop (Khoi tao bien dem, Dieu kien ket thuc vong lap, Buoc nhay)
// Break va continue
// break dung de ket thuc vong lap ngay lap tuc
// continue dung de bo qua va lap tiep lan lap tiep theo
// for (let i = 0; i < 10; i++) {
//     if (i === 5) {
//         continue;
//     }
//     console.log(`Lan lap thu ${i + 1}`, i);
// }

// While (): kiem tra dieu kien truoc khi lap
// VD: He thong se cho so ngau nhien
// Viet chuong trinh cho nguoi dung nhap so,
// Neu so do lon hon so he thong thi thong  bao so lon hon
// Neu so do nho hon so he thong thi thong bao nho hon
// So doan trung voi so he thong thi thong bao Bingo
// Mo hinh IPO (Input _ Process _ Output)
// Buoc 1: Nhap so can doan
// let number = 68;
// // Buoc 2: Tao bien dieu kien de kiem tra vong lap while
// let check = true
// // Buoc 3: Su dung vong lap while
// while (check) {
//     // Buoc 4: Cho nguoi dung nhap so can doan
//     let inputValue = Number(prompt("Nhap so muon doan"));
//     // 4.1 Kiem tra dieu kien neu lon hon => thong bao lon hon
//     if (inputValue > number) {
//         console.log("So ban doan lon hon");
//     } else if (inputValue < number) {
//         // 4.2 Kiem tra dieu kien neu nho hon => thong bao nho hon
//         console.log("So ban doan nho hon");
//     } else {
//         // 4.3 Kiem tra dieu kien neu bang => thong bao Bingo
//         console.log("Bingo");
//         // 4.3.1: Su dung break de thoat khoi chuong trinh
//         check = false
//     }
// }

// Hiển thị ra 20 số đầu tiên trong dãy fibonacci .
//     0   1    1            2            3     5 8 13 21 34 55
//L1: fn  sN   fN+sN=temp
//L2:     fN     sN       fN+sN=temp
//L3:            fN          sN       fN+sN=temp

// Su dung vong for 
// Buoc 1: Khoi tao 2 bien = 0 va 1 
// let firstNumber = 0
// let secondeNumber = 1
// // Buoc 2: Su dung vong lap for 
// for (let i = 0; i < 20; i++) {
//     console.log(`Lan lap thu ${i + 1}`, firstNumber);
//     // 2.1 Khoi tao bien tam 
//     let temp = firstNumber + secondeNumber
//     // 2.2 Hoan doi gia tri cua firstNumber va secondNumber
//     firstNumber = secondeNumber
//     secondeNumber = temp
// }
// Su dung vong lap while
let count = 20
let firstNumber = 0
let secondeNumber = 1
let i = 0
while (i < count) {
    console.log(`Lan lap thu ${i + 1}`, firstNumber);
    let temp = firstNumber + secondeNumber
    firstNumber = secondeNumber
    secondeNumber = temp
    i++
}

// do while: lap 1 lan sau do moi kiem tra dieu
// do {
//     //logic code
// } while (condition);






