// let users = [
//     {
//         id: 1,
//         username: "user_1",
//         email: "user1@example.com",
//         password: "UserPass01",
//         "role": "admin",
//         "birthday": "1997-07-05",
//         "status": "Deactive",
//         "description": "National again month truth. Actually civil table put nearly base."
//     }]
let users = JSON.parse(localStorage.getItem("users")) || []
//B1: Truy van the HTML sang JS va gan su kien 
let form = document.getElementById("main-form")
form.addEventListener("submit", function (e) {
    e.preventDefault()
    //B2: Validate du lieu
    //2.1 Truy van cac the input va the loi de lay du lieu nguoi dung 
    let email = document.getElementById("email").value
    let userName = document.getElementById("username").value
    let password = document.getElementById("password").value
    // The thong bao loi
    let emailError = document.getElementById("emailError")
    let userError = document.getElementById("usernameError")
    let passError = document.getElementById("passwordError")
    // regex.text(string)-test la phuong thuc mac dinh cua regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const usernameRegex = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;
    // console.log("Test regex email", passwordRegex.test(password)); False/ True
    // Reset cac loi sau khi nguoi dung nhap lai 
    emailError.innerText = ''
    userError.innerText = ''
    passError.innerText = ''
    let isValid = true
    if (!emailRegex.test(email)) {
        emailError.innerText = "Email khong hop le"
        isValid = false
    }

    if (!usernameRegex.test(userName)) {
        userError.innerText = "Ten dang nhap khong hop le"
        isValid = false
    }
    if (!passwordRegex.test(password)) {
        passError.innerText = "Mat khau khong hop le"
        isValid = false
    }

    if (isValid) {
        // Tai khoan dang ky thanh cong
        // 1. Tao bien luu tru cac gia tri ma nguoi dung vua dang ky 
        let newUser = {
            id: Date.now(),
            username: userName,
            email: email,
            password: password,
            "role": "user",
            "birthday": "2007-01-01",
            "status": "Active",
            "description": "National again month truth. Actually civil table put nearly base."
        }
        // 2. Them no vao trong mang chua cac users da dang ky 
        users.push(newUser)
        // Dua du lieu len local truoc khi lay ve o dong 1
        localStorage.setItem("users", JSON.stringify(users))
        // 3. Thong bao va chuyen sang trang dang nhap  
        alert("Dang ky tai khoan thanh cong")
        window.location.href = "http://127.0.0.1:5500/project-root-1/pages/signin.html"
    }

})

