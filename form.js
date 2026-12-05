document.getElementById("submit").onclick = function(e) 
{
    let name = document.getElementById("cname").value.trim();
    let code = document.getElementById("ccode").value.trim();
    let email = document.getElementById("email").value.trim();
    let num = document.getElementById("number").value.trim();

    if (name == "" || code == "" || email == "" || num == "") 
    {
        e.preventDefault();
        alert("Please fill all fields!");
    } 
    else 
    {
        alert("Form Submitted Successfully!");
    }
};

document.getElementById("reset").onclick = function(e) 
{
    e.preventDefault();
    document.querySelector("form").reset();
};

function toggleTable() {
            let section = document.getElementById("registeredSection");
            let btn = document.getElementById("toggleViewBtn");
            if (section.style.display === "none") {
                section.style.display = "block";
                btn.textContent = "Hide Registered Colleges";
            } else {
                section.style.display = "none";
                btn.textContent = "View Registered Colleges";
            }
        }