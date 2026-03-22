let input = document.querySelector("#input");
let submit = document.querySelector(".add");
let taskDiv = document.querySelector(".tasks");


let modal = document.querySelector("#modal");
let closeModal = document.querySelector("#closeModal");

// Show modal function
function showModal() {
    modal.classList.remove("hidden");
}

// Close modal on click
closeModal.onclick = function () {
    modal.classList.add("hidden");
};


submit.onclick = function () {

    if (input.value.trim() === "") {
        showModal();
        return;
    }

    // Create Task
    let div = document.createElement("div");
    div.className = "bg-white p-2 flex justify-between items-center border border-gray-300 cursor-pointer hover:bg-gray-100 transition";
    div.textContent = input.value;

    // Task Complete
    div.onclick = function () {
        div.classList.toggle("opacity-50");
    };

    // Create Delete Button
    let del = document.createElement("i");
    del.className = "fa-solid fa-trash bg-red-500 text-white text-xs px-2 py-1 cursor-pointer";

    // Delete Button
    del.onclick = function (e) {
        div.remove();
    };

    div.appendChild(del);
    taskDiv.appendChild(div);

    input.value = "";
};