const refreshBtn = document.getElementById('refreshBtn');
const playerTable = document.getElementById('playerTable');
const searchInput = document.getElementById('searchInput');
const ctx = document.getElementById('playerChart').getContext('2d');
let chart;

async function loadPlayers() {
  playerTable.innerHTML = '';
  try {
    const res = await fetch('http://127.0.0.1:8000/players'); // لاحقاً استبدل برابط Render
    const players = await res.json();

    const search = searchInput.value.toLowerCase();
    const filtered = players.filter(p => p.name.toLowerCase().includes(search));

    filtered.forEach(player => {
      const staminaColor = player.stamina > 80 ? 'bg-green-400' : player.stamina > 50 ? 'bg-yellow-400' : 'bg-red-400';
      const progressColor = player.progress > 85 ? 'bg-green-400' : player.progress > 70 ? 'bg-yellow-400' : 'bg-red-400';

      const row = document.createElement('tr');
      row.classList.add('hover:bg-gray-700', 'transition', 'duration-200', 'shadow-lg', 'rounded');
      row.innerHTML = `
        <td class="border border-gray-600 px-4 py-2 flex items-center">
          <img src="${player.image}" class="w-12 h-12 rounded mr-2" data-tippy-content="${player.name}"/>
          <span>${player.name}</span>
        </td>
        <td class="border border-gray-600 px-4 py-2" data-tippy-content="Price: ${player.price}">${player.price}</td>
        <td class="border border-gray-600 px-4 py-2">
          <div class="w-full bg-gray-700 rounded h-3">
            <div class="${staminaColor} h-3 rounded" style="width:${player.stamina}%"></div>
          </div>
        </td>
        <td class="border border-gray-600 px-4 py-2">
          <div class="w-full bg-gray-700 rounded h-3">
            <div class="${progressColor} h-3 rounded" style="width:${player.progress}%"></div>
          </div>
        </td>
      `;
      playerTable.appendChild(row);
    });

    tippy('[data-tippy-content]', { animation: 'scale', theme: 'light' });

    const labels = filtered.map(p => p.name);
    const staminaData = filtered.map(p => p.stamina);
    const progressData = filtered.map(p => p.progress);

    if (chart) chart.destroy();
    chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Stamina', data: staminaData, backgroundColor: 'rgba(34,197,94,0.8)' },
          { label: 'Progress', data: progressData, backgroundColor: 'rgba(250,204,21,0.8)' }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { labels: { color: 'white' } } },
        scales: { y: { beginAtZero: true, ticks: { color: 'white' } }, x: { ticks: { color: 'white' } } }
      }
    });

  } catch (error) {
    console.error("Error loading players:", error);
  }
}

refreshBtn.addEventListener('click', loadPlayers);
searchInput.addEventListener('input', loadPlayers);
loadPlayers();