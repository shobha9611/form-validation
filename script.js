var nameError = document.getElementById("name-error");
var phoneError = document.getElementById("phone-error");
var emailError = document.getElementById("email-error");
var msgError = document.getElementById("msg-error");
var submitError = document.getElementById("submit-error");

function validateName(){
    var name = document.getElementById("contact-name").value.trim();

    if(name.length == 0){
        nameError.innerHTML = "Name is required";
        return false;
    }

    // Better full name validation
    if(!/^[A-Za-z]{2,}\s[A-Za-z]{2,}$/.test(name)){
        nameError.innerHTML = "Enter full name (First Last)";
        return false;
    }

    nameError.innerHTML = '<i class="fa fa-check-circle"></i>';
    return true;
}

function validatePhone(){
    var phone = document.getElementById("contact-phone").value.trim();

    if(phone.length === 0){
        phoneError.innerHTML = "Phone is required";
        return false;
    }

    if(!/^[0-9]{10}$/.test(phone)){
        phoneError.innerHTML = "Phone must be 10 digits";
        return false;
    }

    phoneError.innerHTML = '<i class="fa fa-check-circle"></i>';
    return true;
}

function validateEmail(){
    var email = document.getElementById("contact-email").value.trim();

    if(email.length === 0){
        emailError.innerHTML = "Email is required";
        return false;
    }

    // Correct email validation
    if(!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/.test(email)){
        emailError.innerHTML = "Invalid email format";
        return false;
    }

    emailError.innerHTML = '<i class="fa fa-check-circle"></i>';
    return true;
}

function validateMsg(){
    var msg = document.getElementById("contact-Message").value.trim();
    var required = 30;
    var left = required - msg.length;

    if(left > 0){
        msgError.innerHTML = left + " more characters required";
        return false;
    }

    msgError.innerHTML = '<i class="fa fa-check-circle"></i>';
    return true;
}

function validateForm(){
    if(!validateName() || !validatePhone() || !validateEmail() || !validateMsg()){
        submitError.style.display = "block";
        submitError.innerHTML = "Please fix the errors to submit";
        setTimeout(() => submitError.style.display = "none", 3000);
        return false;
    }

    submitError.style.display = "block";
    submitError.innerHTML = "Data saved successfully!";
    setTimeout(() => submitError.style.display = "none", 3000);

    return true;
}
