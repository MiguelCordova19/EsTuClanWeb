/* ================================================================
   EsTuClan - tests.js
   Lógica de tests: inteligencia, personalidad, carrera
   ================================================================ */

"use strict";

// ---------------------------------------------------------------
// TEST DE INTELIGENCIA (IQ-style)
// ---------------------------------------------------------------
const iqQuestions = [
    {
        q: "¿Qué número sigue en la serie: 2, 4, 8, 16, ___?",
        opts: ["24", "32", "64", "30"], answer: 1
    },
    {
        q: "Si PERRO es a CANINO, entonces GATO es a:",
        opts: ["Felino", "Bovino", "Ovino", "Equino"], answer: 0
    },
    {
        q: "¿Cuál es el número impar en esta lista? 2, 4, 6, 7, 8",
        opts: ["2", "4", "7", "8"], answer: 2
    },
    {
        q: "Un granjero tiene 17 ovejas. Todas menos 9 mueren. ¿Cuántas quedan?",
        opts: ["8", "9", "17", "0"], answer: 1
    },
    {
        q: "Completa la analogía: Libro : Biblioteca :: Cuadro : ___",
        opts: ["Galería", "Hospital", "Escuela", "Biblioteca"], answer: 0
    },
    {
        q: "Si 5 máquinas hacen 5 artículos en 5 minutos, ¿cuántos minutos tardan 100 máquinas en hacer 100 artículos?",
        opts: ["100", "50", "5", "1"], answer: 2
    },
    {
        q: "¿Cuál figura sigue en la secuencia? ○ △ □ ○ △ ___",
        opts: ["○", "△", "□", "◇"], answer: 2
    },
    {
        q: "¿Cuántos meses del año tienen 28 días?",
        opts: ["1", "2", "6", "12"], answer: 3
    },
    {
        q: "Ana es más alta que Bea. Bea es más alta que Carla. ¿Quién es la más baja?",
        opts: ["Ana", "Bea", "Carla", "Son iguales"], answer: 2
    },
    {
        q: "Un reloj marca las 3:15. ¿Cuántos grados hay entre los manecillas?",
        opts: ["0°", "7.5°", "37.5°", "45°"], answer: 1
    }
];

const personalityQuestions = [
    { q: "En una reunión de grupo, normalmente tú:", opts: ["Lideras la discusión", "Participas cuando te lo piden", "Observas y escuchas", "Compartes tus ideas con pocos"] },
    { q: "Al tomar decisiones importantes:", opts: ["Confías en tu intuición", "Analizas todos los datos disponibles", "Consultas con personas de confianza", "Sigues las normas establecidas"] },
    { q: "Tu lugar de trabajo ideal sería:", opts: ["Dinámico y con nuevos retos cada día", "Ordenado y con procedimientos claros", "Colaborativo con buen ambiente de equipo", "Tranquilo donde puedas concentrarte"] },
    { q: "Cuando enfrentas un problema difícil:", opts: ["Lo atacas de frente inmediatamente", "Planificas cada paso antes de actuar", "Pides ayuda a alguien con más experiencia", "Buscas múltiples soluciones creativas"] },
    { q: "¿Qué valoras más en las personas?", opts: ["La honestidad directa", "La inteligencia y lógica", "La empat\u00eda y calidez", "La creatividad e innovación"] },
    { q: "En tu tiempo libre prefieres:", opts: ["Actividades sociales con amigos", "Leer o aprender algo nuevo", "Deportes o actividades al aire libre", "Proyectos creativos o artísticos"] },
    { q: "Cuando te dan una tarea:", opts: ["Empiezas inmediatamente sin plan", "Haces un plan detallado primero", "Preguntas si hay alguien que pueda ayudar", "Buscas la forma más innovadora de hacerla"] },
    { q: "Frente a los errores:", opts: ["Los superas rápido y sigues adelante", "Los analizas para no repetirlos", "Te afecta mucho lo que pensarán otros", "Los ves como oportunidades de aprendizaje"] }
];

const careerQuestions = [
    { q: "¿Qué actividad disfrutas más?", opts: ["Resolver acertijos matemáticos", "Ayudar a otras personas", "Crear cosas con mis manos", "Escribir o narrar historias", "Organizar eventos o proyectos", "Experimentar con ciencia y tecnología"] },
    { q: "¿Qué materia escolar te resulta más interesante?", opts: ["Matemáticas o Física", "Biología o Química", "Arte o Música", "Historia o Literatura", "Economía o Administración", "Informática o Tecnología"] },
    { q: "¿Cómo prefieres trabajar?", opts: ["Solo, de forma independiente", "Con un equipo colaborativo", "Atendiendo al público", "Trabajando en proyectos creativos", "Dirigiendo a otras personas", "En laboratorio o entorno técnico"] },
    { q: "¿Qué tipo de problemas te gusta resolver?", opts: ["Problemas lógicos y abstractos", "Problemas humanos y sociales", "Problemas prácticos y manuales", "Problemas de comunicación", "Problemas de organización y gestión", "Problemas técnicos o científicos"] },
    { q: "¿Qué valoras más en un trabajo?", opts: ["Salario alto", "Ayudar a la sociedad", "Libertad creativa", "Reconocimiento público", "Liderazgo y responsabilidad", "Innovación y descubrimiento"] },
    { q: "¿Cuál es tu mayor habilidad natural?", opts: ["Calcular y analizar datos", "Escuchar y empat\u00eazar", "Construir o diseñar", "Comunicar ideas", "Planificar y organizar", "Investigar y experimentar"] }
];

// ---------------------------------------------------------------
// Generic Quiz Engine
// ---------------------------------------------------------------
class QuizEngine {
    constructor(config) {
        this.questions = config.questions;
        this.onFinish = config.onFinish;
        this.container = config.container;
        this.current = 0;
        this.answers = [];
        this.render();
    }

    render() {
        if (this.current >= this.questions.length) {
            this.onFinish(this.answers);
            return;
        }
        const q = this.questions[this.current];
        const pct = Math.round((this.current / this.questions.length) * 100);
        const letters = ["A", "B", "C", "D", "E", "F"];

        this.container.innerHTML = `
      <div class="quiz-progress">
        <span style="font-size:.85rem;color:#64748B;white-space:nowrap;">Pregunta ${this.current + 1}/${this.questions.length}</span>
        <div class="progress-bar-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
        <span style="font-size:.85rem;color:#4F46E5;font-weight:600;">${pct}%</span>
      </div>
      <p class="quiz-question">${q.q}</p>
      <div class="quiz-options">
        ${q.opts.map((opt, i) => `
          <button class="quiz-option" data-index="${i}">
            <span class="option-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>`).join("")}
      </div>`;

        this.container.querySelectorAll(".quiz-option").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = parseInt(btn.dataset.index);
                this.answers.push(idx);
                // Highlight selected
                this.container.querySelectorAll(".quiz-option").forEach(b => b.disabled = true);
                btn.classList.add("selected");
                setTimeout(() => {
                    this.current++;
                    this.render();
                }, 380);
            });
        });
    }
}

// ---------------------------------------------------------------
// IQ SCORE CALCULATOR
// ---------------------------------------------------------------
function calcIQ(answers) {
    let correct = 0;
    answers.forEach((a, i) => {
        if (iqQuestions[i] && a === iqQuestions[i].answer) correct++;
    });
    return { correct, total: iqQuestions.length, iq: 70 + correct * 13 };
}

function showIQResult(container, { correct, total, iq }) {
    const level = iq >= 130 ? "Superdotado 🌟" : iq >= 120 ? "Muy superior 🏆" : iq >= 110 ? "Superior 🎯" : iq >= 90 ? "Promedio alto ✅" : "Promedio 📊";
    container.innerHTML = `
    <div class="result-box" style="margin-bottom:24px;">
      <div class="result-value">IQ ~ ${iq}</div>
      <div class="result-label">${level} — ${correct}/${total} respuestas correctas</div>
    </div>
    <p style="text-align:center;color:#64748B;font-size:.9rem;margin-bottom:20px;">
      ⚠️ Este test es con fines educativos y entretenimiento. No es una evaluación clínica oficial.
    </p>
    <div style="text-align:center;">
      <button onclick="location.reload()" class="btn btn-outline">🔄 Repetir test</button>
    </div>`;
}

// ---------------------------------------------------------------
// PERSONALITY RESULT
// ---------------------------------------------------------------
function showPersonalityResult(container, answers) {
    const dominant = answers.reduce((acc, a) => {
        acc[a] = (acc[a] || 0) + 1;
        return acc;
    }, {});
    const type = parseInt(Object.keys(dominant).sort((a, b) => dominant[b] - dominant[a])[0]);

    const profiles = [
        { name: "El Líder 🦁", desc: "Eres decisivo, proactivo y natural. Te adaptas rápidamente y no temes los retos.", careers: "Administración, Derecho, Política, Emprendimiento" },
        { name: "El Analista 🔬", desc: "Eres metódico, lógico y detallista. Tus decisiones se basan en datos y hechos.", careers: "Ingeniería, Finanzas, Programación, Investigación" },
        { name: "El Colaborador 🤝", desc: "Eres empático, trabajas bien en equipo y valoras las relaciones interpersonales.", careers: "Psicología, Medicina, Educación, Trabajo Social" },
        { name: "El Creativo 🎨", desc: "Tienes una mente única y original. Ves el mundo de forma diferente y piensas fuera de la caja.", careers: "Diseño, Arte, Publicidad, Arquitectura, Escritura" }
    ];
    const profile = profiles[type] || profiles[0];

    container.innerHTML = `
    <div class="result-box" style="margin-bottom:24px;">
      <div class="result-value">${profile.name}</div>
      <div class="result-label">${profile.desc}</div>
    </div>
    <div style="background:#EEF2FF;border-radius:16px;padding:22px;margin-bottom:20px;">
      <h3 style="font-size:1rem;font-weight:700;color:#3730A3;margin-bottom:8px;">🎯 Carreras afines a tu perfil:</h3>
      <p style="color:#4338CA;font-size:.95rem;">${profile.careers}</p>
    </div>
    <div style="text-align:center;">
      <button onclick="location.reload()" class="btn btn-outline">🔄 Repetir test</button>
    </div>`;
}

// ---------------------------------------------------------------
// CAREER RESULT
// ---------------------------------------------------------------
function showCareerResult(container, answers) {
    const votes = {};
    const careerMap = [
        ["Ingeniería", "Matemáticas aplicadas", "Estadística"],
        ["Medicina", "Psicología", "Trabajo Social", "Enfermería"],
        ["Arquitectura", "Diseño Industrial", "Artes"],
        ["Periodismo", "Literatura", "Comunicación", "Publicidad"],
        ["Administración de Empresas", "Contaduría", "Economía", "Marketing"],
        ["Ingeniería en Sistemas", "Informática", "Biotecnología", "Física"]
    ];
    answers.forEach(a => {
        const key = a % careerMap.length;
        votes[key] = (votes[key] || 0) + 1;
    });
    const top3 = Object.entries(votes).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const topCareers = top3.map(([k]) => careerMap[k]).flat().slice(0, 5);

    container.innerHTML = `
    <div class="result-box" style="margin-bottom:24px;">
      <div style="font-size:1.5rem;font-weight:800;margin-bottom:8px;">🎓 Tu perfil vocacional</div>
      <div style="opacity:.9;">Basado en tus respuestas, estas carreras encajan con tu personalidad</div>
    </div>
    <div style="margin-bottom:20px;">
      ${topCareers.map((c, i) => `
        <div style="display:flex;align-items:center;gap:12px;padding:14px 18px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;margin-bottom:10px;">
          <span style="background:linear-gradient(135deg,#4F46E5,#06B6D4);color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.85rem;flex-shrink:0;">${i + 1}</span>
          <span style="font-weight:600;color:#1E293B;">${c}</span>
        </div>`).join("")}
    </div>
    <p style="text-align:center;color:#94A3B8;font-size:.85rem;margin-bottom:20px;">
      Este test es orientativo. Consulta con un orientador vocacional para mayor precisión.
    </p>
    <div style="text-align:center;">
      <button onclick="location.reload()" class="btn btn-outline">🔄 Repetir test</button>
    </div>`;
}

// ---------------------------------------------------------------
// INIT
// ---------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const quizArea = document.getElementById("quiz-area");
    if (!quizArea) return;

    const testType = quizArea.dataset.test;

    if (testType === "iq") {
        new QuizEngine({
            questions: iqQuestions,
            container: quizArea,
            onFinish: (answers) => showIQResult(quizArea, calcIQ(answers))
        });
    }
    else if (testType === "personality") {
        new QuizEngine({
            questions: personalityQuestions,
            container: quizArea,
            onFinish: (answers) => showPersonalityResult(quizArea, answers)
        });
    }
    else if (testType === "career") {
        new QuizEngine({
            questions: careerQuestions,
            container: quizArea,
            onFinish: (answers) => showCareerResult(quizArea, answers)
        });
    }
});
