const hoverSound = new Audio('sounds\\gta_san_andreas.mp3'); // Put your hover MP3 filename here
  const clickSound = new Audio('sounds\\Click.mp3'); // Put your click MP3 filename here

  // Adjust volume levels (from 0.0 to 1.0)
  hoverSound.volume = 0.6; // 40% volume for hover
  clickSound.volume = 0.7; // 70% volume for click

  // 2. Attach events to all interactive links and buttons
  document.addEventListener('DOMContentLoaded', () => {
    const interactiveElements = document.querySelectorAll('a, button, .footer-col ul li a, .social-links a');

    interactiveElements.forEach((element) => {
      // Play hover MP3
      element.addEventListener('mouseenter', () => {
        hoverSound.currentTime = 0; // Resets sound so it plays instantly if hovered rapidly
        hoverSound.play().catch(error => {
          // Prevents errors if browser blocks autoplay before user interaction
        });
      });

      // Play click MP3
      element.addEventListener('click', () => {
        clickSound.currentTime = 0; // Resets sound to start
        clickSound.play().catch(error => {
          // Handles any browser restriction errors gracefully
        });
      });
    });
  });