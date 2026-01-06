let userCourseSection = document.getElementById("user-course-card-section");
let myCourseSection = document.getElementById("my-course-card-section");
let all_courses = JSON.parse(localStorage.getItem("courses")) || {};
let storedUserDetails = JSON.parse(localStorage.getItem("userDetails")) || {};
let [userName_key, user] = document.cookie.split("=");
let userCourseKey = Object.keys(storedUserDetails[user].courses);
console.log(userCourseKey);
if (userCourseSection) {
    for (let course in all_courses) {
        if(!userCourseKey.includes(course)){
        let child = `<div class="course-card" id=${all_courses[course].id}>
                                <img src="${all_courses[course].img}" alt="Course image" class="course-img">
                                <p class="course-name">${all_courses[course].title}</p>
                                <p class="educator-name">${all_courses[course].educator}</p>
                                <div class="prize-rating-div">
                                    <span class="rating">★★★★★</span>
                                    <span class="prize">$${all_courses[course].price}</span>
                                </div>
                                <button class="btn-publish" onclick="entroll_course('${all_courses[course].id}')">Enroll course</button>
                            </div>`;
        userCourseSection.innerHTML += child;
    }
}
}

function entroll_course(c_id) {
    window.location.href = "payment_page.html?id=" + c_id;
}

if (myCourseSection) {
    for (let course in all_courses) {
        if (course in storedUserDetails[user].courses) {
            let child = `<div class="course-card" id=${all_courses[course].id}>
                                <img src="${all_courses[course].img}" alt="Course image" class="course-img">
                                <p class="course-name">${all_courses[course].title}</p>
                                <p class="educator-name">${all_courses[course].educator}</p>
                                <div class="prize-rating-div">
                                    <span class="rating" style="visibility:hidden">★★★★★</span>
                                    <span class="prize" style="visibility:hidden">$${all_courses[course].price}</span>
                                </div>
                                <button class="btn-publish" onclick="learn_course('${all_courses[course].id}')">Learn</button>
                            </div>`;
            myCourseSection.innerHTML += child;
        }
    }
}

function learn_course(c_id) {
    window.location.href = "learning_page.html?id=" + c_id;
}