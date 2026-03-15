// =======================
// Student Announcement Board
// =======================

let messages = JSON.parse(localStorage.getItem("messages")) || [];
let userRole = "";

/* ===== LOGIN ===== */
function login() {
    let username = document.getElementById("username").value;
    let role = document.getElementById("role").value;

    if (username === "") {
        alert("Enter your name");
        return;
    }

    userRole = role;

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainSystem").style.display = "block";

    displayMessages();
}

/* ===== LOGOUT ===== */
function logout() {
    location.reload();
}

/* ===== POST MESSAGE ===== */
function postMessage() {

    let title = document.getElementById("title").value;
    let message = document.getElementById("message").value;
    let fileInput = document.getElementById("photo");

    if (title === "" || message === "") {
        alert("Fill all fields");
        return;
    }

    let file = fileInput.files[0];

    if (file) {

        let reader = new FileReader();

        reader.onload = function(e){

            let newMessage = {
                title: title,
                message: message,
                file: e.target.result,
                type: file.type,
                status: "Active",
                date: new Date().toLocaleDateString()
            };

            messages.push(newMessage);
            localStorage.setItem("messages", JSON.stringify(messages));
            displayMessages();

        };

        reader.readAsDataURL(file);

    } else {

        let newMessage = {
            title: title,
            message: message,
            file: "",
            type: "",
            status: "Active",
            date: new Date().toLocaleDateString()
        };

        messages.push(newMessage);
        localStorage.setItem("messages", JSON.stringify(messages));
        displayMessages();
    }

    document.getElementById("title").value = "";
    document.getElementById("message").value = "";
    document.getElementById("photo").value = "";
}

/* ===== DISPLAY MESSAGES ===== */
function displayMessages(){

    let list = document.getElementById("messageList");
    list.innerHTML = "";

    let active = 0;
    let archived = 0;

    messages.forEach((m,index)=>{

        if(m.status === "Active") active++;
        else archived++;

        let li = document.createElement("li");

        if(m.status === "Archived") li.classList.add("archived");

        let buttons = "";

        if(userRole === "admin"){
            buttons = `
            <button onclick="archiveMessage(${index})">Archive</button>
            <button onclick="deleteMessage(${index})">Delete</button>
            `;
        }

        let attachment = "";

        if(m.file){

            if(m.type.startsWith("image")){
                attachment = `<br><img src="${m.file}">`;
            }
            else if(m.type === "application/pdf"){
                attachment = `<br><a href="${m.file}" target="_blank">📄 Open PDF</a>`;
            }
            else{
                attachment = `<br><a href="${m.file}" download>Download File</a>`;
            }

        }

        li.innerHTML = `
        <strong>${m.title}</strong> (${m.date})<br>
        ${m.message}<br>
        ${attachment}<br>
        ${buttons}
        `;

        list.appendChild(li);

    });

    document.getElementById("total").textContent = messages.length;
    document.getElementById("active").textContent = active;
    document.getElementById("archived").textContent = archived;
}

/* ===== DELETE ===== */
function deleteMessage(index){

    if(confirm("Delete this message?")){
        messages.splice(index,1);
        localStorage.setItem("messages",JSON.stringify(messages));
        displayMessages();
    }

}

/* ===== ARCHIVE ===== */
function archiveMessage(index){

    messages[index].status = "Archived";
    localStorage.setItem("messages",JSON.stringify(messages));
    displayMessages();

}

/* ===== SEARCH ===== */
function searchMessage(){

    let search = document.getElementById("search").value.toLowerCase();

    document.querySelectorAll("#messageList li").forEach(item =>{

        if(item.textContent.toLowerCase().includes(search)){
            item.style.display="block";
        }
        else{
            item.style.display="none";
        }

    });

}