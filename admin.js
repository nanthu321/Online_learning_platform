function popUpMsg(msg, color,nextPage) {
    let msgDivContainer = document.createElement("div");
    msgDivContainer.className = "msgDivContainer";
  
    let msgDiv = document.createElement("div");
    msgDiv.className = "msgDiv";
    msgDiv.id = color;
  
    let msgPara = document.createElement("p");
    msgPara.className = "msgPara";
    msgPara.innerText = msg;
  
    let btn = document.createElement("button");
    btn.className = "btnOk";
    btn.innerText = "Ok";
    btn.addEventListener("click", () => popUpRemove(nextPage));
  
    msgDiv.appendChild(msgPara);
    msgDiv.append(btn);
    msgDivContainer.append(msgDiv);
    document.body.appendChild(msgDivContainer);
  
    if (color === "red") {
        msgDivContainer.id = "backRemove";
    }
    if(color == "backRemove"){
      msgDivContainer.id = "backRemove"
      msgDivContainer.id = "backRemoveInRed"
  }
  
    
  }

function popUpRemove(nextPage) {
    document.querySelector(".msgDivContainer")?.remove();
    window.location.href = nextPage;
  }

let addCourseForm = document.getElementById("addCourseForm");

if (addCourseForm) {
    addCourseForm.addEventListener("submit", (event) => {
        event.preventDefault();
        let id = JSON.parse(localStorage.getItem("id")) || 1;

        let course = {
            id: "c_" + id,
            price: document.getElementById("coursePrice").value,
            title: document.getElementById("courseTitle").value,
            category: document.getElementById("category").value,
            educator: document.getElementById("courseEducator").value,
            description: document.getElementById("courseDesp").value,
            img: "images/python_course.png",
            chapters: {}
        };

        let courses = JSON.parse(localStorage.getItem("courses")) || {};
        courses["c_" + id] = course;

        id++;
        localStorage.setItem("id", JSON.stringify(id));

        localStorage.setItem("courses", JSON.stringify(courses));

        event.target.reset();
        popUpMsg("Course added successfully!","backRemove","admin.html");
    });
}



// admin-course-card-section
let adminCourseSection = document.getElementById("admin-course-card-section");

if (adminCourseSection) {
    let courses = JSON.parse(localStorage.getItem("courses")) || {};

    for (let key in courses) {
        let child = `<div class="course-card" id=${courses[key].id}>
                                <img src="${courses[key].img}" alt="Course image" class="course-img">
                                <p class="course-name">${courses[key].title}</p>
                                <p class="educator-name">${courses[key].educator}</p>
                                <div class="prize-rating-div">
                                    <span class="rating">★★★★★</span>
                                    <span class="prize">$${courses[key].price}</span>
                                </div>
                                <button class="btn-publish" onclick=publish(${courses[key].id})>Add chapters</button>
                            </div>`;
        adminCourseSection.innerHTML += child
    }
}
function publish(i_d) {
    window.location.href = "add_chapters.html?id=" + i_d.id;
}

