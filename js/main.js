// document.querySelector("#red").onclick = function () {
//     document.querySelector("#demo").style.color = "red";
// }



// document.querySelector("#blue").onclick = function () {
//     document.querySelector("#demo").style.color = "blue";
// }


// document.querySelector("#green").onclick = function () {
//     document.querySelector("#demo").style.color = "green";
// }



document.querySelectorAll(".Adss").forEach(function (result) {
    result.onclick = function (event) {
        document.querySelector("#demo").style.color = result.dataset.color
        document.querySelector("#demo").style.textAlign = result.dataset.align
    }
})





document.querySelector("#myForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var works = document.querySelector("#works").value;
    var myUl = document.querySelector("#myUl");

    if (works.trim() === "") {
        alert("Enter Data");
        return;
    }

    var myLi = document.createElement("li");
    myLi.textContent = works + " ";

    var delBtn = document.createElement("button");
    myLi.className = "d-flex justify-content-between align-items-center my-1";
    delBtn.textContent = "X";
    delBtn.className = "btn btn-danger btn-sm d-fl";
    delBtn.addEventListener("click", function () {
        myLi.remove();
    });

    myLi.append(delBtn);
    myUl.append(myLi);

    document.querySelector("#works").value = "";
});


