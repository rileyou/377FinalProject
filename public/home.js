async function loadRecalls() {
  await fetch('/api/recalls')
    .then((result) => result.json())
    .then((resultJson) => {
      console.log('Result JSON', resultJson);
      const container = document.getElementById('recallContainer');
      resultJson.slice(0, 5).forEach((recall) => {
        const title = document.createElement('h3');
        title.className = 'swiper-slide';
        title.textContent = recall['field_title'];

        container.appendChild(title);
      });
      new Swiper(container, {
        createElements: true,
        navigation: true,
        autoHeight: true
      });
    });
}

window.onload = loadRecalls;
