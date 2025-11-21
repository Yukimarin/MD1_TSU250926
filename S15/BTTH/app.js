//  Cho mang chua cac cong viec nha nhu sau 

// Viet chuong trinh cho nguoi dung nhap vao C/R/U/D/E
// thuc hien nhiem vu:
// C- Nguoi dung se them cong viec moi sau do in ket qua
// R- In toan bo cac cong viec dang co
// U- Cap nhat lai trang trai hoan thanh sau do in ket qua
// D- Xoa cong viec khoi danh sach sau do in ket qua
// Chuong trinh se lap lai den khi an E thi thoat 
let todoList = [
    { id: 1, nameTodo: "Quet nha", complete: "Hoan thanh" },
    { id: 2, nameTodo: "Di ngu", complete: "Chua hoan thanh" },
    { id: 3, nameTodo: "Di hoc", complete: "Chua hoan thanh" }
]
// Buoc 1: Cho nguoi dung nhap vao C/R/U/D/E 
// va kiem tra tinh hop le cua du lieu do (validate)
let choice = prompt("Nhap vao C/R/U/D/E").toUpperCase().trim()
//Validate: CRUDE toLowerCase()/ crude/ So (!isNaN)/ chuoi bat ki/
// khoang trang(trim())/ ki tu dac biet(validate email, pass => regex)
// Buoc 2: So sanh du lieu voi CRUDE => switch case
switch (choice) {
    case "C":
        // Buoc 4: Chuc nang C - Them 1 object moi vao trong mang todoList
        // Buoc 4.1: Cho nguoi dung nhap cong viec moi (validate)
        let newNameTodo = prompt("Nhap cong viec ma ban muon them")
        // Validate: Kiem tra trung lap cong viec 
        // Buoc 4.2: Khoi tao bien (object) de luu cong viec moi
        let newTodo = {
            id: Date.now(), // tinh time hien tai - 1/1/1970 => s
            // math.random(0-0.99... *10000=> 0 - 9)
            // id: todoList.length + 1
            // id: Math.floor(Math.random()*10000)
            nameTodo: newNameTodo,
            complete: "Chua hoan thanh"
        }
        // Buoc 4.3: Them cong viec moi newTodo vao trong todoList
        todoList.push(newTodo)
        // Buoc 4.4: In ket qua ra man hinh
        // console.log("-- Danh sach cong viec --");
        // for (let i = 0; i < todoList.length; i++) {
        //     console.log(`${i + 1}. ${todoList[i].nameTodo} - ${todoList[i].complete}`);
        // }
        renderTodoList()
        break;
    case "R":
        // Buoc 3: Chuc nang R - In ket qua
        renderTodoList()
        break;
    case "U":
        // Buoc 5: Chuc nang U
        // Buoc 5.1: Cho nguoi dung nhap vi tri hoac ten cv muon sua (validate)
        let positionUpdate = Number(prompt("Nhap vao vi tri ban muon sua"))
        // Validate: !isNaN, So am  va nho hon length 
        // Buoc 5.2: Truy cap vao doi tuong va thay doi gia tri complete
        todoList[positionUpdate - 1].complete = "Hoan thanh"
        // Buoc 5.3: In ket qua ra man hinh
        // console.log("-- Danh sach cong viec --");
        // for (let i = 0; i < todoList.length; i++) {
        //     console.log(`${i + 1}. ${todoList[i].nameTodo} - ${todoList[i].complete}`);
        // }
        renderTodoList()
        break;
    case "D":
        // Buoc 6: Chuc nang D
        // Buoc 6.1: Cho nguoi dung nhap vi tri hoac ten cv muon xoa (validate)
        // Buoc 6.2: Xoa trong mang todoList sau khi biet vi tri
        // Buoc 6.3: In ket qua ra man hinh
        console.log("Day la D");
        break;
    case "E":
        // Buoc 7: Chuc nang E
        console.log("Day la E");
        break;
    default:
        break;
}

// Ham thuc hien in danh sach
function renderTodoList() {
    console.log("-- Danh sach cong viec --");
    for (let i = 0; i < todoList.length; i++) {
        console.log(`${i + 1}. ${todoList[i].nameTodo} - ${todoList[i].complete}`);
    }
}





