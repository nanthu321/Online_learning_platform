// import { popUpMsg, popUpRemove } from "./popup.js";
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
  
document.addEventListener("DOMContentLoaded", () => {
    let params = new URLSearchParams(window.location.search);
    let id = params.get("id");

    let courses = JSON.parse(localStorage.getItem("courses")) || {};
    let orderSummary = document.getElementById('order-summary');

    if (id && courses[id]) {
        let course = courses[id];
        let summary = `<div class="section-header">
                            <h2 class="section-title">Order summary</h2>
                        </div>
                       
                            <div class="course-details-container">
                                <div class="course-details">
                                    <div class="courseImg">
                                        <img src="${course.img}">
                                        <div class="headings">
                                            <p id="courseTitlte">${course.title}</p>
                                            <p id="educator-name"><span>By </span>${course.educator}</p>
                                        </div>
                                    </div>
                                    <div class="prizeDiv">
                                        <p>${course.price}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="prize-details-container">
                                <div class="prize-details">
                                    <div class="courseImg">
                                        <div class="headings">
                                            <p style="font-size: 1.2rem;font-weight: 800;">Total</p>
                                        </div>
                                    </div>
                                    <div class="prizeDiv">
                                        <p id="totalPrize">${course.price}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="button-div">
                                <button type="button" class="btn-cancel" onclick="user_home();">Cancel</button>
                                <button type="submit" class="btn-purchase" onclick="purchase('${course.id}')">Complete Purchase</button>
                            </div> 
                        `;
        orderSummary.innerHTML = summary;
    }
});

function user_home() {
    window.location.href = "users.html";
}

function purchase(course_id) {
    let [key, user] = document.cookie.split("=");
    let storedUserDetails = JSON.parse(localStorage.getItem("userDetails"));

    let newcourses = {
        "courseId": course_id,
        "chapter": 1
    }
    storedUserDetails[user].courses[course_id] = newcourses;
    localStorage.setItem("userDetails", JSON.stringify(storedUserDetails));

    popUpMsg("The course purchase successful!","backRemove","users.html");
    // window.location.href = "users.html"

}