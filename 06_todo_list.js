// function addTask(){
//     let input =document.querySelector("taskInput");
//     let task =input.value;
//     if(task === ""){
//         alert("Please enter a task")
//         return;
//     }
//     let li = document.querySelector("li");
//     li.innerText = task;
//     document.getElementById("taskList").appendChild(li);
//     input.value="";
// }
// function addTask() {

//     let input = document.getElementById("taskInput");

//     let task = input.value;

//     if (task === "") {
//         alert("Please enter a task");
//         return;
//     }

//     let li = document.createElement("li");

//     li.innerText = task;

//     document.getElementById("taskList").appendChild(li);

//     input.value = "";

// }


// function addTask() {

//     let input = document.getElementById("taskInput");
//     let list = document.getElementById("taskList");

//     if (input.value == "") {
//         alert("Enter a task");
//         return;
//     }

//     // Create new li
//     let li = document.createElement("li");

//     // Create task text
//     let span = document.createElement("span");
//     span.innerText = input.value;

//     // Delete button
//     let del = document.createElement("button");
//     del.innerText = "Delete";

//     del.onclick = function() {
//         li.remove();
//     };

//     // Up button
//     let up = document.createElement("button");
//     up.innerText = "⬆️";

//     up.onclick = function() {
//         if (li.previousElementSibling) {
//             list.insertBefore(li, li.previousElementSibling);
//         }
//     };

//     // Down button
//     let down = document.createElement("button");
//     down.innerText = "⬇️";

//     down.onclick = function() {
//         if (li.nextElementSibling) {
//             list.insertBefore(li.nextElementSibling, li);
//         }
//     };

//     // Add everything inside li
//     li.appendChild(span);
//     li.appendChild(del);
//     li.appendChild(up);
//     li.appendChild(down);

//     // Add li inside ul
//     list.appendChild(li);

//     input.value = "";

// }






function addTask() {

    // 1. Input ko select kiya
    let input = document.getElementById("taskInput");

    // 2. User ka text liya
    let task = input.value;

    // 3. Empty check kiya
    if (task == "") {
        alert("Enter a task");
        return;
    }

    // 4. New li banaya
    let li = document.createElement("li");

    // 5. Task ka text add kiya
    li.innerText = task;

    // 6. Delete button banaya
    let btn = document.createElement("button");

    btn.innerText = "Delete";
    btn.style.backgroundColor = "red";

    // 7. Delete functionality
    btn.onclick = function() {
        li.remove();
    };

    // 8. Button ko li ke andar add kiya
    li.appendChild(btn);

    // 9. Li ko ul ke andar add kiya
    document.getElementById("taskList").appendChild(li);

    // 10. Input empty kiya
    input.value = "";

} 

