
document.addEventListener('DOMContentLoaded', () => {
 
    const orderButtons = document.querySelectorAll('.order-btn');
    orderButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.textContent = "Ordered "; 
            button.style.backgroundColor = 'green'; 
            button.style.color = 'white';
        });
    });

    
   const exploreBtn = document.querySelector('.explore-btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            alert('Welcome to our product collection! ');
        });
    }
});


    

