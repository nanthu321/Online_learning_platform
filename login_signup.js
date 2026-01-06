function popUpMsg(msg, color, nextPage) {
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
  if (color == "backRemove") {
    msgDivContainer.id = "backRemove"
    msgDivContainer.id = "backRemoveInRed"
  }


}
function popUpRemove(nextPage) {
  document.querySelector(".msgDivContainer")?.remove();
  window.location.href = nextPage;
}

let storedUserDetails = JSON.parse(localStorage.getItem("userDetails")) || {};
// signup
document.getElementById("signup-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  let fullName = document.getElementById("fullName").value.trim();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmPass = document.getElementById("confirmPass").value.trim();

  if (name in storedUserDetails) {
    document.getElementById("name-error").innerText = "User name alreay exist";
    document.getElementById("name-error").style.display = "block";
  }

  else if (password !== confirmPass) {
    document.getElementById("pass-error").innerText = "Passwords do not match";
    document.getElementById("pass-error").style.display = "block";
  }

  else if (!/^[A-Za-z]+$/.test(fullName)) {
    document.getElementById("fullName-error").innerText = "Enter the valid name";
    document.getElementById("fullName-error").style.display = "block";
  }

  else if (password.length >= 8 && (password.includes("@") || password.includes("#")) && password.toLowerCase() != password) {
    password = encrypt(password);
    let user = { fullName, name, email, password, courses: {} };
    storedUserDetails[name] = user;
    localStorage.setItem("userDetails", JSON.stringify(storedUserDetails));
    popUpMsg("Signup successful! Please login.", "backRemove", "login.html");
    event.target.reset();
  }
  else {
    document.getElementById("pass-error").innerText = "Enter the strong password using(A#@a12)";
    document.getElementById("pass-error").style.display = "block";
  }
});


function encrypt(msg) {
  let encrypt = "";
  msg = msg.split("").forEach((chr) => {
    a = chr.charCodeAt() ^ msg.length + 1000000000;
    encrypt += String.fromCharCode(a);
  });
  return encrypt;
}

// login
document.getElementById("login-form")?.addEventListener("submit", (event) => {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let password = document.getElementById("password").value.trim();

  console.log(name,password)
  //admin details : username : admin , password : 123 // Local storage so we can't able to maintain the admin details 
  if(name == "admin" && password == "123"){
    popUpMsg("Login successful!", "backRemove", "admin.html");
    document.cookie = `currentUser=${name}`;
  }
  else{
    password = encrypt(password);
    if (name in storedUserDetails && storedUserDetails[name].password == password) {
      popUpMsg("Login successful!", "backRemove", "users.html");
      document.cookie = `currentUser=${name}`;
    }
    else{
      document.getElementById("login-error").innerText = "Invalid username or password";
      document.getElementById("login-error").style.display = "block";
    }
    }
  });
 
//   if (name in storedUserDetails && storedUserDetails[name].password == password) {
//     if (name.toLowerCase() === "admin") {
//       popUpMsg("Login successful!", "backRemove", "admin.html");
//     }
//     else {
//       popUpMsg("Login successful!", "backRemove", "users.html");
//     }

//     document.cookie = `currentUser=${name}`;
//   }
//   else {
//     document.getElementById("login-error").innerText = "Invalid username or password";
//     document.getElementById("login-error").style.display = "block";
//   }

// });

// forgot-pass-form
document.getElementById("forgot-pass-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  let name = document.getElementById("name").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmPass = document.getElementById("confirmPass").value.trim();
  if (name in storedUserDetails) {
    if (password.length < 8) {
      document.getElementById("pass-error").innerText = "Enter the strong password";
      document.getElementById("pass-error").style.display = "block";
    }

    else if (password !== confirmPass) {
      document.getElementById("pass-error").innerText = "Passwords do not match";
      document.getElementById("pass-error").style.display = "block";
    }
    else {
      storedUserDetails[name].password = password;
      localStorage.setItem("userDetails", JSON.stringify(storedUserDetails));
      popUpMsg("Password Updated successful! Please login.", "backRemove", "login.html");
      event.target.reset();
    }
  }
  else {
    document.getElementById("name-error").innerText = "Invalid user name";
    document.getElementById("name-error").style.display = "block";
  }
});

