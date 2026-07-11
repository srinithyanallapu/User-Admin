const url = "http://localhost:3000/Users";

let container = document.getElementById("container");

async function fetchData() {
  let res = await fetch(url);
  try {
    if (!res.ok) {
      throw new Error("Data not fetching");
    }
    let data = await res.json();
    showdata(data);
  } catch (error) {
    console.log(error);
  }
}

function showdata(data) {
  let card = document.createElement("div");
  card.id = "card";
  card.innerHTML =  `
    ${data.map((element) => `
      <div class="user-card">
        <p><b>Id:</b> ${element.id}</p>
        <p><b>Name:</b> ${element.Name}</p>
        <p><b>Phone:</b> ${element.PhoneNum}</p>
        <p><b>Branch:</b> ${element.Branch}</p>

        <button id="editbtn" onclick="EditData(${element.id})">Edit</button>
        <button id="deletebtn" onclick="DeleteData(${element.id})">Delete</button>
      </div>
    `).join("")}
  `;data
    // .map((element) => {
    //   return `
    //     <p>Id : ${element.id}</p>
    //     <p>Name : ${element.Name}</p>
    //     <p>PhoneNumber: ${element.PhoneNum}</p>
    //     <p>Branch : ${element.Branch}</p>
    //     <button id='editbtn' onclick=EditData(${element.id})>Edit</button>
    //     <button id='deletebtn' onclick=DeleteData(${element.id})>Delete</button>
    //     <br><br>`;
    // })
    // .join(" ");
  container.appendChild(card);
}

async function DeleteData(id) {
  // console.log(id);
  let res = await fetch(`http://localhost:3000/Users/${id}`, {
    method: "DELETE",
  });
  try {
    if (!res.ok) {
      throw new Error("Data Not Deleted");
    }
    alert("data Deleted");
  } catch (error) {}
}

async function EditData(id) {

    document.getElementById("inputcon").style.display = "block";
  let userid = document.getElementById("id");
  let username = document.getElementById("Name");
  let userphonenumber = document.getElementById("number");
  let userbranch = document.getElementById("Branch");
  let res = await fetch(`http://localhost:3000/Users/${id}`);
  try {
    if (!res.ok) {
      throw new Error("Data Not Deleted");
    }
    let data = await res.json();
    userid.value = data.id;
    username.value = data.Name;
    userphonenumber.value = data.PhoneNum;
    userbranch.value = data.Branch;
  } catch (error) {}
}

async function savedata() {
  let userid = document.getElementById("id").value;
  let username = document.getElementById("Name").value;
  let userphonenumber = document.getElementById("number").value;
  let userbranch = document.getElementById("Branch").value;
  let opt = {
    Name: username,
    PhoneNum: userphonenumber,
    Branch: userbranch,
  };
  let StudentMethod = userid ? "PUT" : "POST";
  let url = userid
    ? `http://localhost:3000/Users/${userid}`
    : "http://localhost:3000/Users";
  let res = await fetch(url, {
    method: StudentMethod,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(opt),
  });
  try {
    if (!res.ok) {
      throw new Error("Data Not Updated");
    }
    alert("data Updated Successfully");
  } catch (error) {}
}
function showForm() {
    document.getElementById("inputcon").style.display = "block";
// document.getElementById("addUser").style.display="none"
    document.getElementById("id").value = "";
    document.getElementById("Name").value = "";
    document.getElementById("number").value = "";
    document.getElementById("Branch").value = "";
}
addEventListener("DOMContentLoaded", fetchData);
// fetchData();
