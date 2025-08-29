
greet();

// greeting
function greet(){
    let username = prompt("Please enter your name:");
    document.getElementById("username").innerText = username; 
}

function validateform() {
    document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let name = document.getElementById("name-input").value;
    let email = document.getElementById("email").value;
    let gender = document.getElementById("gender").value;
    let message = document.getElementById("message").value;
    let now = new Date();

    if (name === "" || email === "" || gender === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    document.getElementById('result').innerHTML = `
        <strong>Current time:</strong> ${now.toString()}<br><br>
        <strong>Name:</strong> ${name}<br>
        <strong>Email:</strong> ${email}<br>
        <strong>Gender:</strong> ${gender}<br>
        <strong>Message:</strong> ${message}
    `;
    alert ("Thank you! " + name + " Form submitted successfully!");
});

}
