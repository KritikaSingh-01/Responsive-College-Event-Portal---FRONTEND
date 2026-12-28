const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const event = document.getElementById("event").value;

    document.getElementById("successMessage").innerHTML =
        "Registration Successful! Welcome " + name + ". You have registered for " + event;
    form.reset();

});

// success message when user fill the form
form.addEventListener("input", function() {
    document.getElementById("successMessage").innerHTML = "";
});