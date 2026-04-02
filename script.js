function captureAndNext() {
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;

    // Ragaa galmeessuuf (Asitti Firebase itti hidhuun danda'ama)
    if(email && pass) {
        console.log("Saving Credentials for Arjun:", email, pass);
        // Alert kun fakkeenyaaf qofa
        alert("Ragaan keessan nagaadhaan galmeeffameera!");
    }

    document.getElementById('login-page').style.display = 'none';
    document.getElementById('profile-page').style.display = 'flex';
}
