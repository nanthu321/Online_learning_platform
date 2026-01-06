function popUpMsg(msg, color) {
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
    btn.addEventListener("click", popUpRemove);

    msgDiv.appendChild(msgPara);
    msgDiv.append(btn);
    msgDivContainer.append(msgDiv);
    document.body.appendChild(msgDivContainer);

    if (color === "red") {
        msgDivContainer.id = "backRemoveInRed";
    }

    if (color == "backRemove") {
        msgDivContainer.id = "backRemoveInRed"
    }
}

function popUpRemove() {
    document.querySelector(".msgDivContainer").remove();
}


let chapterContainer = document.getElementById("chapter-container");
let learningSide = document.getElementById("learningSide");
let storedUserDetails = JSON.parse(localStorage.getItem("userDetails"));
let allCourseDetails = JSON.parse(localStorage.getItem("courses"));
let params = new URLSearchParams(window.location.search);
let c_id = params.get("id");
let [userName_key, user] = document.cookie.split("=");
let parser = new DOMParser();

// function loadChapter(index) {
//     index = parseInt(index);
//     let chapter = allCourseDetails[c_id].chapters[index];
//     let iframeSrc = parser.parseFromString(chapter.iframe, "text/html").body.firstElementChild.src;

//     learningSide.innerHTML = `
//             <div class="video-header-section"><h2>${chapter.title}</h2></div>
//             <div class="video-frame">
//                 <iframe width="560" height="315" src="${iframeSrc}" frameborder="0"
//                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//                     allowfullscreen id="iframe"></iframe>
//             </div>
//             <button id="btn-mark-read" onclick="markAsComplete()">
//                 <i class="fa-solid fa-check"></i> Mark as Complete
//             </button>
//         `;
//     highlightCurrentChapter(index);
// }
function loadChapter(index) {
    index = parseInt(index);

    let current = storedUserDetails[user].courses[c_id].chapter;
    let chapter = allCourseDetails[c_id].chapters[index];
    console.log(index,current)
    if (!chapter) return;

    let iframeSrc = parser.parseFromString(chapter.iframe, "text/html").body.firstElementChild.src;

    let locked = index == current;

    learningSide.innerHTML = `
        <div class="video-header-section"><h2>${chapter.title}</h2></div>
        <div class="video-frame">
            <iframe width="560" height="315" src="${iframeSrc}" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen id="iframe"></iframe>
        </div>
        <button id="btn-mark-read" onclick="markAsComplete()">
            <i class="fa-solid fa-check"></i> ${locked ? "Mark as Complete" : "Completed"}
        </button>
    `;

    highlightCurrentChapter(index);
}


function markAsComplete() {
    let current = storedUserDetails[user].courses[c_id].chapter;
    let total = Object.keys(allCourseDetails[c_id].chapters).length;

    if (current < total) {
        storedUserDetails[user].courses[c_id].chapter += 1;
        localStorage.setItem("userDetails", JSON.stringify(storedUserDetails));
        renderChapters();
        loadChapter(storedUserDetails[user].courses[c_id].chapter);
        popUpMsg("You successfully completed this chapter!", "backRemove");
    } else {

        popUpMsg("You have completed the entire course!", "green");
        setTimeout(() => {
            window.location.href = "certificate.html?title=" + allCourseDetails[c_id].title + "&educator=" + allCourseDetails[c_id].educator + "&fullName=" + storedUserDetails[user].fullName;
        }, 2000)

    }
}

function showNextChapter(event) {
    let target = event.target.closest(".chapter");
    if (!target) return;

    if (target.classList.contains("locked")) {
        popUpMsg("This chapter is locked. Complete previous chapters first!", "red");
        return;
    }

    let action = target.dataset.action;
    let index = target.dataset.index;
    if (action) {
        document.getElementById("iframe").src = action;
        highlightCurrentChapter(index);

        learningSide.querySelector(".video-header-section h2").textContent =
            allCourseDetails[c_id].chapters[index].title;
    }
}

function highlightCurrentChapter(index) {
    document.querySelectorAll(".chapter").forEach(ch => ch.classList.remove("active"));
    let current = document.querySelector(`.chapter[data-index="${index}"]`);
    if (current) current.classList.add("active");
}

function renderChapters() {
    chapterContainer.innerHTML = "";
    let current = storedUserDetails[user].courses[c_id].chapter;
    Object.keys(allCourseDetails[c_id].chapters).forEach(key => {
        let idx = parseInt(key);
        let chapter = allCourseDetails[c_id].chapters[idx];
        let src = parser.parseFromString(chapter.iframe, "text/html").body.firstElementChild.src;
        let locked = idx > current;

        chapterContainer.innerHTML += `
                <section class="chapter ${locked ? "locked" : ""}" 
                         data-action="${src}" data-index="${idx}">
                    <a href="javascript:void(0)">
                        <span>${chapter.number}. </span>${chapter.title}
                    </a>
                    ${locked ? '<i class="fa-solid fa-lock"></i>' : ""}
                </section>
            `;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderChapters();
    chapterContainer.addEventListener("click", showNextChapter);
    loadChapter(storedUserDetails[user].courses[c_id].chapter);
});