// src/js/blog.js

export function init() {
  const container = document.querySelector('.my-shuffle-container');
  
  // If the container isn't on the page, exit
  if (!container) {
    return;
  }

  // Initialize Shuffle.js
  const shuffleInstance = new Shuffle(container, {
    itemSelector: '.blog-grid-item',
    sizer: '.my-sizer-element', // Can be an empty element or one of the grid items
    gutterWidth: 24 // Corresponds to Bootstrap's g-4 class (1.5rem * 16px)
  });

  const filterButtons = document.querySelectorAll('.filter-btn');

  // Add click event listeners to filter buttons
  filterButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      const group = event.currentTarget.getAttribute('data-group');
      
      // Remove 'active-filter' from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active-filter'));
      
      // Add 'active-filter' to the clicked button
      event.currentTarget.classList.add('active-filter');
      
      // Filter the grid
      shuffleInstance.filter(group);
    });
  });

  // Update shuffle layout on window resize
  window.addEventListener('resize', () => {
    shuffleInstance.update();
  });
}