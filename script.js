const inputTodo = document.getElementById('input-todo');
const addButton = document.getElementById('add-button');
const todos = document.getElementById('todos');

// 21. เราจะต้อง load ข้อมูลขึ้นมาใหม่ทุกครั้งที่กด refresh เราจึงต้องดึงค่าจาก localstorage มาใส่ในตัวแปร todosArray 
// แต่ถ้าเป็นการ run รอบแรกที่ยังไม่มีข้อมูลใน localStorage แล้วเราพยายามดึงค่าที่ไม่มีอยู่มามันจะเกิด error ได้เราจึงต้องใส่ || [] ข้างหลังการ load ค่าจาก localStorage
let todosArray = []// 22. ให้เปลี่ยนโค้ดเป็น localstorage ที่ todosArray
renderTodo();

addButton.addEventListener('click',()=>{
    // 1. ดึงค่าจาก inputTodo เพื่อนำไปใส่ในตัวแปร โดยใช้ .value

    // 2. สร้าง object todoObj เพื่อเก็บค่า Todo ที่ดึงมาจาก inputTodo และ ค่า check
    // todoObj = {
    //     task: ???,
    //     check:false
    // }

    // 3. นำ object ไปเพิ่มใน array โดยใช้ push()

    // 4. ให้บันทึกข้อมูลลง localStorage โดยแปลงค่าจาก Array เป็น String โดยใช้ JSON.stringify และ ตั้งชื่อ Key ที่จะใช้เก็บค่าหลังจากที่แปลง Array เป็น String 

    // 5. เคลียร์ค่า inputTodo

    // 6. เรียก function renderTodo() เพื่อ update หน้าจอ
});

function renderTodo(){
    todos.innerHTML = "";
    todosArray.forEach((items,index)=>{
        const todoElement = document.createElement("div");
    
        const inputCheckbox = document.createElement("input");
        inputCheckbox.type = "checkbox";

        inputCheckbox.addEventListener('change',()=>{
            // 7. เรียก function toggleTodo() เพื่อเปลี่ยนค่า check ใน Object ที่อยู่ใน Array

            // 10 เรียก function renderTodo() เพื่อ update หน้าจอใหม่
        });

        // 11. กำหนดค่า checked ของ checkbox ใหม่ว่า มีค่าเปลี่ยนแปลงเป็นถูกกด หรือ ไม่ถูกกดผ่านการใช้ items.check

        // 12. นำ checkbox ไปใส่ใน todoElement โดยใช้ appendChild()

        const taskText = document.createElement("p");

        // 13. กำหนดข้อความ ใน Element <p> โดยการใช้ .textContent = ค่าที่ต้องการแสดงของ items

        // 14. นำ taskText ไปใส่ใน todoElement โดยใช้ appendChild()
        
        const delButton = document.createElement("button");
        delButton.textContent = "delete";

        delButton.addEventListener('click',()=>{
            // 15. เรียก ใช้ function delTodo() เพื่อลบ todo ใน Array index นั้นออกจาก localStorage และ ลบออกจาก Array ด้วย

            // 18. เรียก function renderTodo() เพื่อ update หน้าจอหลังจากลบ
        });

        // 19. นำ delButton ไปใส่ใน todoElement โดยใช้ appendChild()
    
        todoElement.classList.add("todo");

        // 20. นำ todoElement ไปใส่ใน div เปล่าที่สร้างไว้ใน todolist.html โดยใช้ appendChild()
    });
}

function toggleTodo(index){
    // 8. สลับค่า check ของ Object ที่อยู่ใน Array โดยเปลี่ยนค่า check ของ index ที่รับมาผ่าน parameter จาก true -> false หรือ จาก false -> true

    // 9. ให้บันทึกข้อมูลลง localStorage โดยแปลงค่าจาก Array เป็น String โดยใช้ JSON.stringify และ ใช้ Key เดียวกันกับที่สร้างขึ้นในข้อที่ 4.
}

function delTodo(index){
    // 16. ลบข้อมูลตำแหน่ง index ที่รับเข้ามาออกจาก todosArray โดยใช้ splice() โดยต้องใส่ parameter ให้ splice() สองค่า คือ อยากลบ index ไหน กับ ลบกี่ครั้ง

    // 17. ให้บันทึกข้อมูลลง localStorage โดยแปลงค่าจาก Array เป็น String โดยใช้ JSON.stringify และ ใช้ Key เดียวกันกับที่สร้างขึ้นในข้อที่ 4
}
