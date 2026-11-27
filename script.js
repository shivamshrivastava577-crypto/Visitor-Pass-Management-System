function login(){

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    if(email != ""
    && password != ""){

        alert("Login Successful");

        window.location.href =
        "dashboard.html";

    }else{

        alert("Please Enter Email and Password");
    }
}



function saveData(){

    let visitorName =
    document.getElementById("name").value;

    let purpose =
    document.getElementById("purpose").value;

    if(visitorName == ""
    || purpose == ""){

        alert("Please Fill All Fields");

        return;
    }

    let visitors =
    JSON.parse(localStorage.getItem("visitors"))
    || [];

    let visitorData = {

        name : visitorName,

        purpose : purpose
    };

    visitors.push(visitorData);

    localStorage.setItem(
        "visitors",
        JSON.stringify(visitors)
    );

    alert("Visitor Added Successfully");

    window.location.href =
    "visitors.html";
}





window.onload = function(){

    let table =
    document.getElementById("tableData");

    if(table){

        let visitors =
        JSON.parse(localStorage.getItem("visitors"))
        || [];

        let data = "";

        visitors.forEach((visitor, index) => {

            data += `

            <tr>

                <td>${index + 101}</td>

                <td>${visitor.name}</td>

                <td>${visitor.purpose}</td>

                <td>

                    <span
                    id="status-${index}"
                    class="approved">

                        Checked In

                    </span>

                </td>

                <td>

                    <button
                    onclick="openPass('${visitor.name}')">

                        View Pass

                    </button>

                </td>

                <td>

                    <button
                    onclick="editVisitor(${index})">

                        Edit

                    </button>

                </td>

                <td>

                    <button
                    onclick="toggleStatus(${index})">

                        Check Out

                    </button>

                </td>

                <td>

                    <button
                    onclick="deleteVisitor(${index})">

                        Delete

                    </button>

                </td>

            </tr>

            `;
        });

        table.innerHTML = data;
    }





    let passName =
    document.getElementById("passName");

    let visitorID =
    document.getElementById("visitorID");

    let qrCode =
    document.getElementById("qrCode");

    let passDate =
    document.getElementById("passDate");

    if(passName){

        let currentVisitor =
        localStorage.getItem("currentVisitor");

        passName.innerText =
        currentVisitor;

        let randomID =
        "VP" + Math.floor(Math.random() * 1000);

        visitorID.innerText =
        "ID : " + randomID;

        qrCode.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="
        + randomID;

        let today = new Date();

        passDate.innerText =
        "Date : " + today.toDateString();
    }





    let totalVisitors =
    document.getElementById("totalVisitors");

    if(totalVisitors){

        let visitors =
        JSON.parse(localStorage.getItem("visitors"))
        || [];

        totalVisitors.innerText =
        visitors.length;
    }
}





function openPass(name){

    localStorage.setItem(
        "currentVisitor",
        name
    );

    window.location.href =
    "pass.html";
}





function deleteVisitor(index){

    let visitors =
    JSON.parse(localStorage.getItem("visitors"))
    || [];

    visitors.splice(index, 1);

    localStorage.setItem(
        "visitors",
        JSON.stringify(visitors)
    );

    location.reload();
}





function editVisitor(index){

    let visitors =
    JSON.parse(localStorage.getItem("visitors"))
    || [];

    let newName =
    prompt(
    "Enter New Visitor Name",
    visitors[index].name
    );

    if(newName != null
    && newName != ""){

        visitors[index].name =
        newName;

        localStorage.setItem(
            "visitors",
            JSON.stringify(visitors)
        );

        location.reload();
    }
}





function toggleStatus(index){

    let status =
    document.getElementById(`status-${index}`);

    if(status.innerText
    == "Checked In"){

        status.innerText =
        "Checked Out";

        status.style.background =
        "red";

    }else{

        status.innerText =
        "Checked In";

        status.style.background =
        "green";
    }
}





function searchVisitor(){

    let input =
    document.getElementById("search")
    .value.toLowerCase();

    let rows =
    document.querySelectorAll("tbody tr");

    rows.forEach((row) => {

        let name =
        row.cells[1]
        .innerText
        .toLowerCase();

        if(name.includes(input)){

            row.style.display = "";

        }else{

            row.style.display = "none";
        }
    });
}





function logout(){

    alert("Logout Successful");

    window.location.href =
    "index.html";
}

function downloadPass(){

    let element =
    document.getElementById("passCard");

    html2pdf()
    .from(element)
    .save("VisitorPass.pdf");
}


function handleEnter(event){

    if(event.key === "Enter"){

        login();
    }
}



