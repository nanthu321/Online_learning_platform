export function popUpMsg(msg, color,nextPage) {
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
export function popUpRemove(nextPage) {
    document.querySelector(".msgDivContainer")?.remove();
    window.location.href = nextPage;
  }