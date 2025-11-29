// B1: Tao ra du lieu mau 
let students = [
    { id: 1, name: "Tran Minh Cuong", age: 18, class: "1A" },
    { id: 2, name: "Nguyen Xuan Bach", age: 21, class: "1A" },
];
// CRUD
// B2. In du lieu (R) 
function renderStudent() {
    // B2.1: Truy xuat the tBody sang JS 
    let tBody = document.getElementById("table-body")
    // console.log("Truoc khi chay vong lap", tBody.textContent);
    // Xoa du lieu cu 
    tBody.innerHTML = ''
    // B2.2: In du lieu 
    students.forEach((student) => {
        // B2.2.1: Tao the tr
        let tr = document.createElement('tr')
        // B2.2.2: Them du lieu cho the tr
        tr.innerHTML = `<tr>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.class}</td>
        <td>
        <div class="action-buttons">
            <button class="btn-edit">Sửa</button>
            <button id=${student.id} class="btn-delete">Xóa</button>
        </div>
        </td>
        </tr>`
        // B2.2.3: Them tr vao trong tBody
        tBody.appendChild(tr)
    })
    // console.log("Sau khi chay vong lap", tBody.textContent);
}
renderStudent()

// B3: Them moi 1 sinh vien 
// B3.1 Truy xuat nut Them sang js
let btnAdd = document.getElementById("btn-add")
// B3.2 Gan su kien click cho nut Them
btnAdd.addEventListener('click', function (e) {
    e.preventDefault() // Ngan chăn mạc dinh cua form 
    // B3.2.1: Truy xuat cac the input de lay du lieu
    let nameValue = document.getElementById("name").value
    let ageValue = document.getElementById("age").value
    let classValue = document.getElementById("class").value
    // B3.2.2: Validate du lieu
    if (!nameValue || !ageValue || !classValue) {
        console.log("Nhap du thong tin di");
        return
    } else {
        // B3.2.3: Tao ra bien luu sinh vien moi
        let newStudent = {
            id: Math.floor(Math.random() * 100), // unique
            name: nameValue,
            age: Number(ageValue),
            class: classValue
        }
        // B3.2.4: Them sinh vien moi vao trong mang students
        students.push(newStudent)
        // B3.2.5: In lai du lieu 
        renderStudent()
        // Chua xoa du lieu trong input 
        // nameValue=''
        // ageValue=''
        // classValue=''
        document.getElementById("name").value = ''
        document.getElementById("age").value = ''
        document.getElementById("class").value = ''
        // Tai sao cach duoi duoc, cach tren khong duoc
    }
})

// B4 va B5
let tBody = document.getElementById("table-body")
tBody.addEventListener("click", function (e) {
    //B4: Xoa
    if (e.target.classList.contains("btn-delete")) {
        // console.log(e.target.id);
        let deleteID = Number(e.target.id)
        // Xoa phan tu trong mang => index => ?
        // Xoa phan tu co id la 2 trong mang students => index
        let findIndex = students.findIndex((student) => student.id === deleteID)
        // console.log(findIndex);
        students.splice(findIndex, 1)
        // In lai du lieu 
        renderStudent()
    }
    //B5: Sua 
    if (e.target.classList.contains("btn-edit")) {
        console.log("Chuc nang sua");
    }
})