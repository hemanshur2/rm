export function init() {
  const counters = document.querySelectorAll('.stat-number');
  const speed = 200; // The lower the number, the faster the count

  const startCounter = (counter) => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;

      // Calculate the increment
      const increment = target / speed;

      // If count is less than target, increment and schedule the next frame
      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 1);
      } else {
        counter.innerText = target; // Ensure it ends exactly on target
      }
    };
    updateCount();
  };

  // Use Intersection Observer to trigger the counter only when it's visible
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounter(entry.target);
        observer.unobserve(entry.target); // Stop observing once it has been triggered
      }
    });
  }, {
    threshold: 0.5 // Trigger when 50% of the element is visible
  });

  counters.forEach(counter => {
    observer.observe(counter);
  });
}