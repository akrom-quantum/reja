console.log("Frontend JS ishlayapti");

function itemTemplate(item) { // was: data
    return `
        <li class="list-group-item list-group-item-action d-flex align-items-center justify-content-between">
            <span class="item-text">${item.reja}</span>
            <div>
                <button data-id="${item._id}" class="edit-me btn btn-secondary btn-sm mr-1" style="border-radius: 20px;">O'zgartirish</button>
                <button data-id="${item._id}" class="delete-me btn btn-danger btn-sm" style="border-radius: 20px;">O'chirish</button>
            </div>
        </li>
    `;
}

let createField = document.getElementById("create-field");

document
    .getElementById("create-form")
    .addEventListener("submit", function (e) {
        e.preventDefault();
        
        axios
            .post("/create-item", { reja: createField.value })
            .then((response) => {
                document
                    .getElementById("item-list")
                    .insertAdjacentHTML("beforeend", itemTemplate(response.data));
            
                    createField.value = "";
                    createField.focus();
                })
            .catch((err) => {
                console.log("Iltimos, qaytadan urinib köring.", err);
        });
});

document.addEventListener("click", function(e) {
    // delete operations
    console.log(e.target);
    if(e.target.classList.contains("delete-me")) {
        // alert("Siz delete tugmasini bosdingiz!");
        if(confirm("Aniq öchirmoqchimisiz?")){
            // alert("Yes deb javob berildi.");

            axios
            .post("/delete-item", {id: e.target.getAttribute("data-id")})
            .then((response) => {
                console.log(response.data);
                e.target.parentElement.parentElement.remove();
            })
            .catch((err) => {
                console.log("Iltimos, qaytadan harakat qiling");
            });
        } else {
            // alert("No deb javob berildi.");
        }
    }

    // edit operations
    if(e.target.classList.contains("edit-me")) {
        alert("Siz edit tugmasini bosdingiz");

        let userInput = prompt("O'zgartirishingizni kiriting", 
            e.target.parentElement.parentElement.querySelector(".item-text").innerHTML);
        if(userInput) {
            // console.log(userInput);
            axios.post("/edit-item", {
                id: e.target.getAttribute("data-id"),
                new_input: userInput,
            }).then(response => {
                console.log(response.data);
                e.target.parentElement.parentElement.querySelector(".item-text").innerHTML = userInput;
            }).catch(err => {

            })
        }
    }
});

document.getElementById("clean-all").addEventListener("click", function () {
    if (!confirm("Hamma rejalarni öchirmoqchimisiz?")) return;

    axios.post("/delete-all", { delete_all: true })
        .then((response) => {
            alert(response.data.state);
            document.location.reload();
        })
        .catch((err) => {
            console.log("Iltimos, qaytadan harakat qiling", err);
        });
});