document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const email = document.querySelector('input[type="email"]');
    const password = document.querySelector('input[type="password"]');

    form.addEventListener('submit', (e) => {
        if(email.value.trim() === "" || password.value.trim() === ""){
            e.preventDefault(); 
            alert("Please fill in both email and password!");
        } else {
            alert("Login successful!");
        }
    });
});
