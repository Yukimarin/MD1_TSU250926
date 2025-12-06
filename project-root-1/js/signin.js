//Nguoi dung dien thong tin 
// => thanh cong => sang trang dashboar 
// => khong thanh cong thi thong bao cho nguoi dung

// Lay du lieu local 
let users = JSON.parse(localStorage.getItem("users")) || []
console.log(users);

// Truy van cac the can thiet va gan su kien
let form = document.getElementById("main-form")

form.addEventListener("submit", function (e) {
    e.preventDefault()
    let email = document.getElementById("email").value
    let password = document.getElementById("password").value
    // So sanh du lieu nguoi dung nhap voi du lieu local
    // email === users.email
    // forEach(undefine),filter[], findIndex(chi so index), find(tra ve phan tu do), map(tra ve mang boolean)
    let result = users.find((user) => email === user.email && password === user.password)
    console.log(result); // co ket qua hoac la undefinded
    // neu trung thi thong bao thanh cong va chuyen trang
    // Neu khong thanh cong thi thong bao loi 
    if (!result) {
        alert("Dang nhap that bai")
    } else {
        alert("Dang nhap thanh cong")
        window.location.href = "http://127.0.0.1:5500/project-root-1/index.html"
    }
})

