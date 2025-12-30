document.addEventListener('DOMContentLoaded', () => {
    // Elements select karna
    const applyBtn = document.getElementById('applyLink');
    const redirectText = document.getElementById('redirectText');

    // CONFIGURATION: Yahan apna WhatsApp link dalein
    const JOB_LINK = "https://t.me/+u-5HE6RVFVQzMzQ9";
    
    // Button par link set karein
    applyBtn.href = JOB_LINK;

    // --- AUTO REDIRECT LOGIC ---
    let countdown = 5; // Kitne seconds baad redirect hoga

    const timer = setInterval(() => {
        countdown--;
        
        // Text update karna
        if (countdown > 0) {
            redirectText.innerText = `Redirecting in ${countdown}s...`;
        } else {
            // Time khatam hone par
            clearInterval(timer);
            redirectText.innerText = "Redirecting now...";
            
            // Redirect kar dena
            window.location.href = JOB_LINK;
        }
    }, 1000); // Har 1 second mein chalega

    // Agar user khud click kare, toh timer rok dein
    applyBtn.addEventListener('click', () => {
        clearInterval(timer);
    });
});