// ===== BURNDOWN CHART =====
const ctx = document.getElementById('burndownChart');

if (ctx) {
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4', 'Semana 5', 'Semana 6'],
      datasets: [
        {
          label: 'Tarefas Planejadas',
          data: [20, 16, 12, 8, 4, 0],
          borderColor: '#bacca4',
          borderWidth: 2,
          fill: false,
          tension: 0.3
        },
        {
          label: 'Tarefas Restantes',
          data: [20, 18, 15, 12, 6, 2],
          borderColor: '#018790',
          borderWidth: 3,
          fill: false,
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: { color: '#fff' }
        },
        title: {
          display: false
        }
      },
      scales: {
        x: {
          ticks: { color: '#fff' },
          grid: {
             color: 'rgba(255,255,255,0.08)', // linhas suaves e visíveis
             borderDash: [2, 2] // deixa pontilhado leve (opcional)
            }
        },
        y: {
          ticks: { color: '#fff' },
          grid: {
             color: 'rgba(255,255,255,0.08)', // linhas suaves e visíveis
             borderDash: [2, 2] // deixa pontilhado leve (opcional)
            }
        }
      }
    }
  });
}

// ======== MODULO 2 ========
// ======== SIMULAÇÃO DE SENSORES IOT ========

// Gera valores aleatórios dentro de um intervalo
function randomValue(min, max) {
  return (Math.random() * (max - min) + min).toFixed(1);
}

// Inicializa arrays de dados
const timeLabels = [];
const tempData = [];
const energyData = [];
const occupData = [];

const maxPoints = 10;

// Configura os gráficos
const tempCtx = document.getElementById('tempChart');
const energyCtx = document.getElementById('energyChart');
const occupCtx = document.getElementById('occupChart');

let tempChart, energyChart, occupChart;

if (tempCtx && energyCtx && occupCtx) {
  tempChart = new Chart(tempCtx, {
    type: 'line',
    data: { labels: timeLabels, datasets: [{
      label: 'Temperatura (°C)',
      data: tempData,
      borderColor: '#7dad93',
      borderWidth: 2,
      fill: false,
      tension: 0.4
    }]},
    options: chartOptions()
  });

  energyChart = new Chart(energyCtx, {
    type: 'line',
    data: { labels: timeLabels, datasets: [{
      label: 'Energia (kWh)',
      data: energyData,
      borderColor: '#018790',
      borderWidth: 2,
      fill: false,
      tension: 0.4
    }]},
    options: chartOptions()
  });

  occupChart = new Chart(occupCtx, {
    type: 'line',
    data: { labels: timeLabels, datasets: [{
      label: 'Ocupação (%)',
      data: occupData,
      borderColor: '#bacca4',
      borderWidth: 2,
      fill: false,
      tension: 0.4
    }]},
    options: chartOptions()
  });

  // Atualiza dados a cada 2 segundos
  setInterval(updateSensors, 2000);
}

// Função genérica de opções de gráfico
function chartOptions() {
  return {
    responsive: true,
    scales: {
      x: { ticks: { color: '#fff' }, grid: { 
         color: 'rgba(255,255,255,0.08)', // linhas suaves e visíveis 
         borderDash: [2, 2] // deixa pontilhado leve (opcional)
        } },
      y: { ticks: { color: '#fff' }, grid: {
         color: 'rgba(255,255,255,0.08)', // linhas suaves e visíveis
         borderDash: [2, 2] // deixa pontilhado leve (opcional)
        } }
    },
    plugins: { legend: { labels: { color: '#fff' } } }
  };
}

// Atualiza sensores
function updateSensors() {
  const now = new Date().toLocaleTimeString().split(' ')[0];

  // Gera novos valores
  const temp = randomValue(170, 220);
  const energy = randomValue(25, 40);
  const occup = randomValue(30, 95);

  // Atualiza caixas de texto
  document.getElementById('tempValue').textContent = `${temp} °C`;
  document.getElementById('energyValue').textContent = `${energy} kWh`;
  document.getElementById('occupValue').textContent = `${occup}%`;

  // Empurra dados novos nos gráficos
  addData(tempChart, now, temp);
  addData(energyChart, now, energy);
  addData(occupChart, now, occup);
}

// Adiciona novo ponto nos gráficos
function addData(chart, label, value) {
  if (chart.data.labels.length >= maxPoints) {
    chart.data.labels.shift();
    chart.data.datasets[0].data.shift();
  }
  chart.data.labels.push(label);
  chart.data.datasets[0].data.push(value);
  chart.update();
}
