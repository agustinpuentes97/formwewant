// Estructura de preguntas
const questions = [
  // BLOQUE 1: Identidad y mensaje
  { id: 1, text: "El mensaje de mi marca es claro para cualquier persona que llega por primera vez.", dimension: "Claridad de marca", block: 1 },
  { id: 2, text: "Tengo bien definido qué me diferencia de otras marcas similares.", dimension: "Claridad de marca", block: 1 },
  { id: 3, text: "El tono de comunicación es consistente en todos los canales.", dimension: "Claridad de marca", block: 1 },
  { id: 4, text: "El contenido refleja los valores reales del negocio.", dimension: "Claridad de marca", block: 1 },
  { id: 5, text: "Siento que lo que comunicamos coincide con lo que ofrecemos.", dimension: "Claridad de marca", block: 1 },
  
  // BLOQUE 2: Objetivos y estrategia
  { id: 6, text: "Tengo objetivos claros para mi comunicación digital.", dimension: "Enfoque estratégico", block: 2 },
  { id: 7, text: "Sé qué acción quiero que realicen mis clientes al ver mi contenido.", dimension: "Enfoque estratégico", block: 2 },
  { id: 8, text: "Mis publicaciones responden a una estrategia y no solo a la improvisación.", dimension: "Enfoque estratégico", block: 2 },
  { id: 9, text: "Puedo medir si la comunicación está funcionando.", dimension: "Enfoque estratégico", block: 2 },
  
  // BLOQUE 3: Canales y presencia digital
  { id: 10, text: "Tengo definidos los canales principales donde comunica mi marca.", dimension: "Uso de canales", block: 3 },
  { id: 11, text: "Los canales que uso son adecuados para mi tipo de negocio.", dimension: "Uso de canales", block: 3 },
  { id: 12, text: "Mantengo una presencia activa y regular.", dimension: "Uso de canales", block: 3 },
  { id: 13, text: "Cada canal cumple una función clara (venta, información, comunidad, etc.).", dimension: "Uso de canales", block: 3 },
  
  // BLOQUE 4: Organización y gestión
  { id: 14, text: "Planifico el contenido con anticipación.", dimension: "Gestión y procesos", block: 4 },
  { id: 15, text: "Tengo algún sistema para organizar ideas, publicaciones o campañas.", dimension: "Gestión y procesos", block: 4 },
  { id: 16, text: "Publicar contenido no me genera estrés ni desorden.", dimension: "Gestión y procesos", block: 4 },
  { id: 17, text: "Puedo sostener la comunicación en el tiempo.", dimension: "Gestión y procesos", block: 4 },
  
  // BLOQUE 5: Contenido y valor
  { id: 18, text: "El contenido que comparto aporta valor a mis clientes.", dimension: "Valor comunicacional", block: 5 },
  { id: 19, text: "Comunico claramente mis productos o servicios.", dimension: "Valor comunicacional", block: 5 },
  { id: 20, text: "Uso diferentes formatos (imagen, video, texto, historias, etc.).", dimension: "Valor comunicacional", block: 5 },
  { id: 21, text: "Recibo consultas o interacciones a partir del contenido.", dimension: "Valor comunicacional", block: 5 },
  
  // BLOQUE 6: Resultados y percepción
  { id: 22, text: "La comunicación impacta positivamente en las ventas o consultas.", dimension: "Impacto en el negocio", block: 6 },
  { id: 23, text: "Mis clientes entienden bien lo que hago.", dimension: "Impacto en el negocio", block: 6 },
  { id: 24, text: "Siento que la comunicación acompaña el crecimiento del negocio.", dimension: "Impacto en el negocio", block: 6 },
  
  // Preguntas abiertas opcionales
  { id: 25, text: "¿Qué sentís que hoy funciona mejor en tu comunicación?", dimension: "Reflexión", block: 7, open: true },
  { id: 26, text: "¿Qué es lo que más te cuesta sostener?", dimension: "Reflexión", block: 7, open: true },
  { id: 27, text: "¿Qué te gustaría mejorar en los próximos 3 a 6 meses?", dimension: "Reflexión", block: 7, open: true }
];

const scaleOptions = [
  { value: 1, label: "Muy en desacuerdo / Nunca" },
  { value: 2, label: "En desacuerdo / Raramente" },
  { value: 3, label: "Intermedio / A veces" },
  { value: 4, label: "De acuerdo / Frecuentemente" },
  { value: 5, label: "Totalmente de acuerdo / Siempre" }
];

let currentQuestionIndex = 0;
let answers = {};
let openAnswers = {};

// Cargar respuestas guardadas
function loadSavedAnswers() {
  const saved = localStorage.getItem('diagnosticAnswers');
  const savedOpen = localStorage.getItem('diagnosticOpenAnswers');
  if (saved) {
    answers = JSON.parse(saved);
  }
  if (savedOpen) {
    openAnswers = JSON.parse(savedOpen);
  }
}

// Guardar respuestas
function saveAnswers() {
  localStorage.setItem('diagnosticAnswers', JSON.stringify(answers));
  localStorage.setItem('diagnosticOpenAnswers', JSON.stringify(openAnswers));
}

// Iniciar diagnóstico
function startDiagnostic() {
  loadSavedAnswers();
  currentQuestionIndex = 0;
  showQuestion(0);
}

// Mostrar pregunta
function showQuestion(index) {
  if (index < 0 || index >= questions.length) return;

  currentQuestionIndex = index;
  const question = questions[index];
  
  document.getElementById('questionNumber').textContent = `Pregunta ${index + 1} de ${questions.length}`;
  document.getElementById('dimensionLabel').textContent = question.dimension;
  document.getElementById('questionText').textContent = question.text;
  
  const progress = ((index + 1) / questions.length) * 100;
  document.getElementById('progressFill').style.width = progress + '%';

  // Mostrar/ocultar botón anterior
  document.getElementById('prevBtn').style.display = index > 0 ? 'block' : 'none';

  // Si es pregunta abierta
  if (question.open) {
    document.getElementById('optionsContainer').style.display = 'none';
    document.getElementById('openQuestionContainer').style.display = 'block';
    document.getElementById('openQuestionLabel').textContent = question.text;
    document.getElementById('openQuestionTextarea').value = openAnswers[question.id] || '';
    document.getElementById('nextBtn').disabled = false;
  } else {
    document.getElementById('optionsContainer').style.display = 'block';
    document.getElementById('openQuestionContainer').style.display = 'none';
    
    // Crear opciones
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';
    
    scaleOptions.forEach(option => {
      const div = document.createElement('div');
      div.className = 'option';
      if (answers[question.id] == option.value) {
        div.classList.add('selected');
      }
      div.innerHTML = `
        <span class="option-value">${option.value}</span>
        <span class="option-label">${option.label}</span>
      `;
      div.onclick = () => selectOption(option.value);
      container.appendChild(div);
    });

    document.getElementById('nextBtn').disabled = !answers[question.id];
  }

  // Cambiar texto del botón en la última pregunta
  if (index === questions.length - 1) {
    document.getElementById('nextBtn').textContent = 'Ver resultados';
  } else {
    document.getElementById('nextBtn').textContent = 'Siguiente';
  }

  // Mostrar pantalla de pregunta
  document.getElementById('welcomeScreen').classList.remove('active');
  document.getElementById('questionScreen').classList.add('active');
  document.getElementById('resultsScreen').classList.remove('active');
}

// Seleccionar opción
function selectOption(value) {
  const question = questions[currentQuestionIndex];
  answers[question.id] = value;
  saveAnswers();

  // Actualizar UI
  document.querySelectorAll('.option').forEach(opt => {
    opt.classList.remove('selected');
  });
  event.target.closest('.option').classList.add('selected');
  document.getElementById('nextBtn').disabled = false;
}

// Siguiente pregunta
function nextQuestion() {
  const question = questions[currentQuestionIndex];
  
  // Guardar respuesta abierta si existe
  if (question.open) {
    const textarea = document.getElementById('openQuestionTextarea');
    if (textarea.value.trim()) {
      openAnswers[question.id] = textarea.value.trim();
    } else {
      delete openAnswers[question.id];
    }
    saveAnswers();
  }

  if (currentQuestionIndex === questions.length - 1) {
    showResults();
  } else {
    showQuestion(currentQuestionIndex + 1);
  }
}

// Pregunta anterior
function previousQuestion() {
  if (currentQuestionIndex > 0) {
    // Guardar respuesta abierta antes de cambiar
    const question = questions[currentQuestionIndex];
    if (question.open) {
      const textarea = document.getElementById('openQuestionTextarea');
      if (textarea.value.trim()) {
        openAnswers[question.id] = textarea.value.trim();
      } else {
        delete openAnswers[question.id];
      }
      saveAnswers();
    }
    showQuestion(currentQuestionIndex - 1);
  }
}

// Calcular scores
function calculateScores() {
  const dimensions = {
    "Claridad de marca": [],
    "Enfoque estratégico": [],
    "Uso de canales": [],
    "Gestión y procesos": [],
    "Valor comunicacional": [],
    "Impacto en el negocio": []
  };

  questions.forEach(q => {
    if (!q.open && answers[q.id]) {
      if (dimensions[q.dimension]) {
        dimensions[q.dimension].push(parseInt(answers[q.id]));
      }
    }
  });

  const scores = {};
  Object.keys(dimensions).forEach(dim => {
    if (dimensions[dim].length > 0) {
      const sum = dimensions[dim].reduce((a, b) => a + b, 0);
      const max = dimensions[dim].length * 5;
      scores[dim] = Math.round((sum / max) * 100);
    } else {
      scores[dim] = 0;
    }
  });

  return scores;
}

// Obtener estado de dimensión
function getDimensionStatus(score) {
  if (score <= 40) return { class: 'critical', label: 'Área crítica' };
  if (score <= 70) return { class: 'development', label: 'Área en desarrollo' };
  return { class: 'solid', label: 'Área sólida' };
}

// Mostrar resultados
function showResults() {
  const scores = calculateScores();
  const dimensionNames = Object.keys(scores);
  const dimensionValues = Object.values(scores);
  const globalScore = Math.round(dimensionValues.reduce((a, b) => a + b, 0) / dimensionValues.length);
  const globalStatus = getDimensionStatus(globalScore);

  // Actualizar score global
  document.getElementById('globalScore').textContent = globalScore;
  document.getElementById('globalStatus').textContent = globalStatus.label;

  // Mostrar dimensiones
  const grid = document.getElementById('dimensionsGrid');
  grid.innerHTML = '';
  dimensionNames.forEach((name, index) => {
    const score = scores[name];
    const status = getDimensionStatus(score);
    const card = document.createElement('div');
    card.className = `dimension-card ${status.class}`;
    card.innerHTML = `
      <h4>${name}</h4>
      <div class="dimension-score">${score}/100</div>
      <div class="dimension-status ${status.class}">${status.label}</div>
    `;
    grid.appendChild(card);
  });

  // Crear gráficos
  createCharts(dimensionNames, dimensionValues);

  // Mostrar recomendaciones
  showRecommendations(scores);

  // Mostrar pantalla de resultados
  document.getElementById('welcomeScreen').classList.remove('active');
  document.getElementById('questionScreen').classList.remove('active');
  document.getElementById('resultsScreen').classList.add('active');
}

// Crear gráficos
function createCharts(labels, values) {
  const colors = {
    critical: '#ef4444',
    development: '#f59e0b',
    solid: '#10b981'
  };

  const backgroundColors = values.map(v => {
    if (v <= 40) return colors.critical;
    if (v <= 70) return colors.development;
    return colors.solid;
  });

  // Destruir gráficos anteriores - CORREGIDO: verificar que existan y tengan método destroy
  if (window.radarChart && typeof window.radarChart.destroy === 'function') {
    window.radarChart.destroy();
  }
  if (window.barChart && typeof window.barChart.destroy === 'function') {
    window.barChart.destroy();
  }
  if (window.trafficChart && typeof window.trafficChart.destroy === 'function') {
    window.trafficChart.destroy();
  }

  // Gráfico Radar
  const radarCtx = document.getElementById('radarChart').getContext('2d');
  window.radarChart = new Chart(radarCtx, {
    type: 'radar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Nivel actual',
        data: values,
        backgroundColor: 'rgba(35, 35, 35, 0.2)',
        borderColor: 'rgb(35, 35, 35)',
        borderWidth: 2,
        pointBackgroundColor: 'rgb(35, 35, 35)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(35, 35, 35)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: {
            stepSize: 20
          }
        }
      },
      plugins: {
        legend: {
          display: true,
          position: 'bottom'
        }
      }
    }
  });

  // Gráfico de Barras
  const barCtx = document.getElementById('barChart').getContext('2d');
  window.barChart = new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Puntaje',
        data: values,
        backgroundColor: backgroundColors,
        borderColor: backgroundColors,
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      indexAxis: 'y',
      scales: {
        x: {
          beginAtZero: true,
          max: 100,
          ticks: {
            stepSize: 20
          }
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });

  // Gráfico Semáforo
  const trafficCtx = document.getElementById('trafficChart').getContext('2d');
  window.trafficChart = new Chart(trafficCtx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Estado',
        data: values,
        backgroundColor: backgroundColors,
        borderColor: backgroundColors,
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            stepSize: 20
          }
        }
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const value = context.parsed.y;
              let status = '';
              if (value <= 40) status = 'Área crítica';
              else if (value <= 70) status = 'Área en desarrollo';
              else status = 'Área sólida';
              return `${status} - ${value}/100`;
            }
          }
        }
      }
    }
  });
}

// Mostrar recomendaciones
function showRecommendations(scores) {
  const container = document.getElementById('recommendationsContainer');
  container.innerHTML = '<h3>Recomendaciones Estratégicas</h3>';

  const recommendations = [];

  if (scores['Enfoque estratégico'] < 50) {
    recommendations.push({
      title: 'Trabajar definición de objetivos',
      text: 'Es importante definir objetivos claros y acciones concretas por canal. Esto te permitirá medir el impacto real de tu comunicación.'
    });
  }

  if (scores['Gestión y procesos'] < 50) {
    recommendations.push({
      title: 'Implementar sistema de planificación',
      text: 'Un sistema simple de planificación mensual puede reducir el estrés y mejorar la consistencia de tu comunicación.'
    });
  }

  if (scores['Claridad de marca'] < 50) {
    recommendations.push({
      title: 'Revisar mensaje central',
      text: 'Trabajar en la claridad del mensaje y la propuesta de valor ayudará a que tu audiencia te entienda mejor.'
    });
  }

  if (scores['Uso de canales'] < 50) {
    recommendations.push({
      title: 'Optimizar presencia digital',
      text: 'Definir canales principales y sus funciones específicas puede mejorar la eficiencia de tu comunicación.'
    });
  }

  if (scores['Valor comunicacional'] < 50) {
    recommendations.push({
      title: 'Mejorar calidad del contenido',
      text: 'Enfocarse en contenido que aporte valor real a tus clientes puede aumentar significativamente el engagement.'
    });
  }

  if (scores['Impacto en el negocio'] < 50) {
    recommendations.push({
      title: 'Conectar comunicación con resultados',
      text: 'Alinear la comunicación con objetivos de negocio concretos puede mejorar el impacto en ventas y consultas.'
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      title: 'Excelente trabajo',
      text: 'Tu comunicación está en un buen nivel. Continúa manteniendo la consistencia y monitoreando los resultados para seguir mejorando.'
    });
  }

  recommendations.forEach(rec => {
    const div = document.createElement('div');
    div.className = 'recommendation-item';
    div.innerHTML = `
      <h4>${rec.title}</h4>
      <p>${rec.text}</p>
    `;
    container.appendChild(div);
  });
}

// Descargar PDF
async function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  const scores = calculateScores();
  const dimensionNames = Object.keys(scores);
  const dimensionValues = Object.values(scores);
  const globalScore = Math.round(dimensionValues.reduce((a, b) => a + b, 0) / dimensionValues.length);
  const globalStatus = getDimensionStatus(globalScore);

  let yPos = 20;

  // Título
  doc.setFontSize(20);
  doc.setTextColor(17, 24, 39);
  doc.text('Diagnóstico de Comunicación Digital', 105, yPos, { align: 'center' });
  yPos += 10;

  doc.setFontSize(12);
  doc.setTextColor(107, 114, 128);
  doc.text('Resultados del cuestionario', 105, yPos, { align: 'center' });
  yPos += 15;

  // Score global
  doc.setFontSize(16);
  doc.setTextColor(35, 35, 35);
  doc.text('Puntaje Global', 105, yPos, { align: 'center' });
  yPos += 8;

  doc.setFontSize(32);
  doc.text(`${globalScore}/100`, 105, yPos, { align: 'center' });
  yPos += 8;

  doc.setFontSize(12);
  doc.setTextColor(107, 114, 128);
  doc.text(globalStatus.label, 105, yPos, { align: 'center' });
  yPos += 20;

  // Dimensiones
  doc.setFontSize(14);
  doc.setTextColor(17, 24, 39);
  doc.text('Resultados por Dimensión', 20, yPos);
  yPos += 10;

  dimensionNames.forEach((name, index) => {
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }

    const score = scores[name];
    const status = getDimensionStatus(score);
    
    doc.setFontSize(12);
    doc.setTextColor(17, 24, 39);
    doc.text(name, 20, yPos);
    
    doc.setFontSize(14);
    doc.text(`${score}/100`, 180, yPos);
    
    doc.setFontSize(10);
    doc.setTextColor(107, 114, 128);
    doc.text(status.label, 20, yPos + 6);
    
    yPos += 15;
  });

  // Respuestas abiertas
  const hasOpenAnswers = Object.keys(openAnswers).length > 0;
  if (hasOpenAnswers) {
    yPos += 10;
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFontSize(14);
    doc.setTextColor(17, 24, 39);
    doc.text('Reflexiones', 20, yPos);
    yPos += 10;

    questions.filter(q => q.open).forEach(q => {
      if (openAnswers[q.id]) {
        if (yPos > 250) {
          doc.addPage();
          yPos = 20;
        }

        doc.setFontSize(11);
        doc.setTextColor(17, 24, 39);
        const lines = doc.splitTextToSize(q.text, 170);
        doc.text(lines, 20, yPos);
        yPos += lines.length * 5 + 3;

        doc.setFontSize(10);
        doc.setTextColor(55, 65, 81);
        const answerLines = doc.splitTextToSize(openAnswers[q.id], 170);
        doc.text(answerLines, 25, yPos);
        yPos += answerLines.length * 5 + 8;
      }
    });
  }

  // Recomendaciones
  yPos += 10;
  if (yPos > 250) {
    doc.addPage();
    yPos = 20;
  }

  doc.setFontSize(14);
  doc.setTextColor(17, 24, 39);
  doc.text('Recomendaciones', 20, yPos);
  yPos += 10;

  // Capturar gráficos y agregarlos al PDF
  try {
    const radarCanvas = document.getElementById('radarChart');
    if (radarCanvas) {
      const radarImg = radarCanvas.toDataURL('image/png');
      doc.addImage(radarImg, 'PNG', 20, yPos, 170, 100);
      yPos += 110;

      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
    }

    const barCanvas = document.getElementById('barChart');
    if (barCanvas) {
      const barImg = barCanvas.toDataURL('image/png');
      doc.addImage(barImg, 'PNG', 20, yPos, 170, 100);
    }
  } catch (e) {
    console.log('Error al capturar gráficos:', e);
  }

  // Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(107, 114, 128);
    doc.text('Diagnóstico desarrollado por wewant', 105, 285, { align: 'center' });
    doc.text(`Página ${i} de ${pageCount}`, 105, 290, { align: 'center' });
  }

  // Descargar
  doc.save(`diagnostico-comunicacion-${new Date().toISOString().split('T')[0]}.pdf`);
}

// Cargar respuestas al iniciar
loadSavedAnswers();

// Si hay respuestas guardadas, permitir continuar
if (Object.keys(answers).length > 0) {
  const welcomeScreen = document.getElementById('welcomeScreen');
  const continueBtn = document.createElement('button');
  continueBtn.className = 'btn-secondary';
  continueBtn.style.marginTop = '1rem';
  continueBtn.textContent = 'Continuar donde lo dejaste';
  continueBtn.onclick = () => {
    const firstUnanswered = questions.findIndex(q => !q.open && !answers[q.id]);
    if (firstUnanswered >= 0) {
      showQuestion(firstUnanswered);
    } else {
      showResults();
    }
  };
  welcomeScreen.querySelector('.welcome-screen').appendChild(continueBtn);
}

