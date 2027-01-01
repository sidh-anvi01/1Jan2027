
function showMessage() {

    let name = document.getElementById("username").value;

    if (name === "") {
        document.getElementById("result").innerHTML =
            "Please enter your name";
    } 
    else {
        document.getElementById("result").innerHTML =
            "Hello " + name + "! Welcome to JavaScript.";
    }

}
