// main.js
// Optional later - for advanced features like Intersection Observer

console.log("ConcreteOS Landing initialized.");

/* 
 * Advanced (Optional but Smart)
 * Only load video when visible - left here as a snippet for later upgrade
 */
/*
document.addEventListener("DOMContentLoaded", function() {
    const video = document.querySelector('video');
    if (video && 'IntersectionObserver' in window) {
        // Remove autoplay to control it manually via observer
        // video.removeAttribute('autoplay');
        
        const videoObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    video.play();
                } else {
                    video.pause();
                }
            });
        });
        videoObserver.observe(video);
    }
});
*/
