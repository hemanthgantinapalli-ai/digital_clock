function updateClock() {
      let now = new Date();

      // Time
      let hours = now.getHours().toString().padStart(2, '0');
      let minutes = now.getMinutes().toString().padStart(2, '0');
      let seconds = now.getSeconds().toString().padStart(2, '0');
      document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;

      // Date
      let options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      let today = now.toLocaleDateString(undefined, options);
      document.getElementById('date').textContent = today;
    }

    setInterval(updateClock, 1000);
    updateClock(); // run once immediately