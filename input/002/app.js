const container = document.getElementById('container');

async function loadData() {
  container.textContent = 'Laen andmeid…';

  try {
    const response = await fetch('./data.json');

    if (!response.ok) {
      throw new Error(`HTTP viga: ${response.status}`);
    }

    const data = await response.json();

    if (data.length === 0) {
      container.textContent = 'Andmeid ei leitud.';
      return;
    }

    container.innerHTML = '';

    data.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card';

      const title = document.createElement('h2');
      title.textContent = item.name;

      const desc = document.createElement('p');
      desc.textContent = item.description;

      card.appendChild(title);
      card.appendChild(desc);
      container.appendChild(card);
    });

  } catch (err) {
    container.textContent = 'Andmete laadimine ebaõnnestus. Kontrolli konsooli.';
    console.error(err);
  }
}

loadData();
