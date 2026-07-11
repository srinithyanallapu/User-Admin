const url = "http://localhost:3000/Users";

let container = document.getElementById("con");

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
fetchData();