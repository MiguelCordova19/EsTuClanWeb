/* ================================================================
   EsTuClan - tools.js
   Lógica de herramientas: calculadora promedio, contador palabras,
   generador contraseñas, calculadora edad, conversor unidades
   ================================================================ */

"use strict";

// ---------------------------------------------------------------
// CALCULADORA DE PROMEDIO
// ---------------------------------------------------------------
function initCalculadoraPromedio() {
    const container = document.getElementById("calculo-promedio");
    if (!container) return;

    let rows = 3;
    renderRows();

    function renderRows() {
        const tbody = container.querySelector("tbody");
        tbody.innerHTML = "";
        for (let i = 0; i < rows; i++) {
            const tr = document.createElement("tr");
            tr.innerHTML = `
        <td><input type="text" class="form-control" placeholder="Materia ${i + 1}" id="materia-${i}" /></td>
        <td><input type="number" class="form-control" placeholder="0-100" min="0" max="100" id="nota-${i}" /></td>
        <td><input type="number" class="form-control" placeholder="1" min="0.1" max="10" step="0.1" value="1" id="peso-${i}" /></td>`;
            tbody.appendChild(tr);
        }
    }

    container.querySelector("#add-row").addEventListener("click", () => {
        rows++;
        renderRows();
    });

    container.querySelector("#remove-row").addEventListener("click", () => {
        if (rows > 1) { rows--; renderRows(); }
    });

    container.querySelector("#calc-btn").addEventListener("click", () => {
        let sumaNotas = 0, sumaPesos = 0, valid = true;
        for (let i = 0; i < rows; i++) {
            const nota = parseFloat(document.getElementById(`nota-${i}`).value);
            const peso = parseFloat(document.getElementById(`peso-${i}`).value) || 1;
            if (isNaN(nota)) { valid = false; continue; }
            sumaNotas += nota * peso;
            sumaPesos += peso;
        }
        if (sumaPesos === 0 || !valid) {
            showResult(container, "⚠️ Ingresa al menos una nota válida", "", "warning");
            return;
        }
        const promedio = (sumaNotas / sumaPesos).toFixed(2);
        const letra = promedio >= 90 ? "A" : promedio >= 80 ? "B" : promedio >= 70 ? "C" : promedio >= 60 ? "D" : "F";
        showResult(container, promedio, `Calificación: ${letra} — ${promedio >= 60 ? "¡Aprobado! ✅" : "Reprobado ❌"}`);
    });
}

// ---------------------------------------------------------------
// CONTADOR DE PALABRAS
// ---------------------------------------------------------------
function initContadorPalabras() {
    const textarea = document.getElementById("texto-input");
    if (!textarea) return;

    function updateStats() {
        const text = textarea.value;
        const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
        const chars = text.length;
        const charsNoSpace = text.replace(/\s/g, "").length;
        const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
        const paragraphs = text.split(/\n\s*\n/).filter(s => s.trim()).length || (text.trim() ? 1 : 0);
        const readTime = Math.max(1, Math.ceil(words / 200));

        document.getElementById("cnt-palabras").textContent = words;
        document.getElementById("cnt-chars").textContent = chars;
        document.getElementById("cnt-chars-no").textContent = charsNoSpace;
        document.getElementById("cnt-oraciones").textContent = sentences;
        document.getElementById("cnt-parrafos").textContent = paragraphs;
        document.getElementById("cnt-lectura").textContent = readTime + " min";
    }

    textarea.addEventListener("input", updateStats);
    document.getElementById("clear-text")?.addEventListener("click", () => {
        textarea.value = "";
        updateStats();
    });
    document.getElementById("copy-text")?.addEventListener("click", () => {
        navigator.clipboard.writeText(textarea.value);
        showToast("Texto copiado al portapapeles ✅");
    });
    updateStats();
}

// ---------------------------------------------------------------
// GENERADOR DE CONTRASEÑAS
// ---------------------------------------------------------------
function initGeneradorContrasenas() {
    const output = document.getElementById("password-output");
    if (!output) return;

    const lengthInput = document.getElementById("pwd-length");
    const lengthLabel = document.getElementById("pwd-length-label");
    const btnGenerate = document.getElementById("btn-generate");
    const btnCopy = document.getElementById("btn-copy-pwd");
    const strengthBar = document.getElementById("strength-bar");
    const strengthText = document.getElementById("strength-text");

    const CHARS = {
        upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        lower: "abcdefghijklmnopqrstuvwxyz",
        numbers: "0123456789",
        symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?"
    };

    lengthInput.addEventListener("input", () => {
        lengthLabel.textContent = lengthInput.value;
    });

    function generatePassword() {
        const len = parseInt(lengthInput.value);
        const useUp = document.getElementById("use-upper").checked;
        const useLow = document.getElementById("use-lower").checked;
        const useNum = document.getElementById("use-numbers").checked;
        const useSym = document.getElementById("use-symbols").checked;

        let charset = "";
        let pwd = "";
        if (useUp) { charset += CHARS.upper; pwd += randomChar(CHARS.upper); }
        if (useLow) { charset += CHARS.lower; pwd += randomChar(CHARS.lower); }
        if (useNum) { charset += CHARS.numbers; pwd += randomChar(CHARS.numbers); }
        if (useSym) { charset += CHARS.symbols; pwd += randomChar(CHARS.symbols); }

        if (!charset) { output.value = "Selecciona al menos una opción"; return; }

        while (pwd.length < len) pwd += randomChar(charset);
        pwd = pwd.split("").sort(() => Math.random() - 0.5).join("").slice(0, len);

        output.value = pwd;
        updateStrength(pwd);
    }

    function randomChar(str) {
        return str[Math.floor(Math.random() * str.length)];
    }

    function updateStrength(pwd) {
        let score = 0;
        if (pwd.length >= 8) score++;
        if (pwd.length >= 12) score++;
        if (pwd.length >= 16) score++;
        if (/[A-Z]/.test(pwd)) score++;
        if (/[a-z]/.test(pwd)) score++;
        if (/[0-9]/.test(pwd)) score++;
        if (/[^A-Za-z0-9]/.test(pwd)) score++;

        const levels = [
            { label: "Muy débil", color: "#EF4444" },
            { label: "Débil", color: "#F97316" },
            { label: "Regular", color: "#EAB308" },
            { label: "Fuerte", color: "#22C55E" },
            { label: "Muy fuerte", color: "#10B981" }
        ];
        const idx = Math.min(Math.floor(score / 1.5), 4);
        const lvl = levels[idx];
        if (strengthBar) {
            strengthBar.style.width = ((idx + 1) / 5 * 100) + "%";
            strengthBar.style.background = lvl.color;
        }
        if (strengthText) { strengthText.textContent = lvl.label; strengthText.style.color = lvl.color; }
    }

    btnGenerate.addEventListener("click", generatePassword);
    btnCopy?.addEventListener("click", () => {
        if (!output.value) return;
        navigator.clipboard.writeText(output.value);
        showToast("Contraseña copiada ✅");
    });

    generatePassword(); // Generate on load
}

// ---------------------------------------------------------------
// CALCULADORA DE EDAD
// ---------------------------------------------------------------
function initCalculadoraEdad() {
    const btn = document.getElementById("calc-edad-btn");
    if (!btn) return;

    btn.addEventListener("click", () => {
        const input = document.getElementById("fecha-nacimiento");
        if (!input.value) { showResult(document.querySelector(".tool-box"), "⚠️ Ingresa tu fecha de nacimiento", "", "warning"); return; }

        const dob = new Date(input.value);
        const today = new Date();
        if (dob > today) { showResult(document.querySelector(".tool-box"), "⚠️ Fecha inválida", "", "warning"); return; }

        let years = today.getFullYear() - dob.getFullYear();
        let months = today.getMonth() - dob.getMonth();
        let days = today.getDate() - dob.getDate();

        if (days < 0) {
            months--;
            days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        }
        if (months < 0) { years--; months += 12; }

        const totalDays = Math.floor((today - dob) / 86400000);
        const totalMonths = years * 12 + months;
        const totalWeeks = Math.floor(totalDays / 7);

        const resultDiv = document.getElementById("edad-result");
        if (resultDiv) {
            resultDiv.style.display = "block";
            resultDiv.innerHTML = `
        <div class="result-box" style="animation:fadeInUp .35s ease;">
          <div class="result-value">${years} años</div>
          <div class="result-label">${months} meses y ${days} días</div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:20px;text-align:center;">
          <div style="background:#F1F5F9;border-radius:12px;padding:16px;">
            <div style="font-size:1.4rem;font-weight:700;color:#4F46E5;">${totalMonths.toLocaleString()}</div>
            <div style="font-size:.85rem;color:#64748B;">Meses totales</div>
          </div>
          <div style="background:#F1F5F9;border-radius:12px;padding:16px;">
            <div style="font-size:1.4rem;font-weight:700;color:#06B6D4;">${totalWeeks.toLocaleString()}</div>
            <div style="font-size:.85rem;color:#64748B;">Semanas totales</div>
          </div>
          <div style="background:#F1F5F9;border-radius:12px;padding:16px;">
            <div style="font-size:1.4rem;font-weight:700;color:#F59E0B;">${totalDays.toLocaleString()}</div>
            <div style="font-size:.85rem;color:#64748B;">Días totales</div>
          </div>
        </div>`;
        }
    });
}

// ---------------------------------------------------------------
// CONVERSOR DE UNIDADES
// ---------------------------------------------------------------
function initConversorUnidades() {
    const categorySelect = document.getElementById("unit-category");
    if (!categorySelect) return;

    const conversions = {
        longitud: {
            label: "Longitud",
            units: { metro: 1, kilómetro: 1000, centímetro: 0.01, milímetro: 0.001, pulgada: 0.0254, pie: 0.3048, yarda: 0.9144, milla: 1609.344 }
        },
        peso: {
            label: "Peso/Masa",
            units: { kilogramo: 1, gramo: 0.001, miligramo: 0.000001, libra: 0.453592, onza: 0.0283495, tonelada: 1000 }
        },
        temperatura: {
            label: "Temperatura",
            units: { celsius: "C", fahrenheit: "F", kelvin: "K" }
        },
        velocidad: {
            label: "Velocidad",
            units: { "m/s": 1, "km/h": 0.277778, "mph": 0.44704, "nudos": 0.514444 }
        },
        area: {
            label: "Área",
            units: { "m²": 1, "km²": 1000000, "cm²": 0.0001, "hectárea": 10000, "acre": 4046.856, "pie²": 0.092903 }
        },
        volumen: {
            label: "Volumen",
            units: { litro: 1, mililitro: 0.001, "m³": 1000, galón: 3.78541, "pinta (US)": 0.473176, "taza": 0.236588 }
        },
        tiempo: {
            label: "Tiempo",
            units: { segundo: 1, minuto: 60, hora: 3600, día: 86400, semana: 604800, mes: 2592000, año: 31536000 }
        }
    };

    function populateUnits() {
        const cat = conversions[categorySelect.value];
        const fromSel = document.getElementById("unit-from");
        const toSel = document.getElementById("unit-to");
        [fromSel, toSel].forEach(sel => {
            sel.innerHTML = "";
            Object.keys(cat.units).forEach(u => {
                const opt = document.createElement("option");
                opt.value = opt.textContent = u;
                sel.appendChild(opt);
            });
        });
        if (toSel.options.length > 1) toSel.selectedIndex = 1;
    }

    function convert() {
        const val = parseFloat(document.getElementById("unit-value").value);
        const from = document.getElementById("unit-from").value;
        const to = document.getElementById("unit-to").value;
        const cat = conversions[categorySelect.value];
        const resultEl = document.getElementById("unit-result");

        if (isNaN(val)) { if (resultEl) resultEl.textContent = "—"; return; }

        let result;
        if (categorySelect.value === "temperatura") {
            if (from === to) { result = val; }
            else if (from === "celsius" && to === "fahrenheit") result = val * 9 / 5 + 32;
            else if (from === "celsius" && to === "kelvin") result = val + 273.15;
            else if (from === "fahrenheit" && to === "celsius") result = (val - 32) * 5 / 9;
            else if (from === "fahrenheit" && to === "kelvin") result = (val - 32) * 5 / 9 + 273.15;
            else if (from === "kelvin" && to === "celsius") result = val - 273.15;
            else if (from === "kelvin" && to === "fahrenheit") result = (val - 273.15) * 9 / 5 + 32;
        } else {
            const base = val * cat.units[from];
            result = base / cat.units[to];
        }

        if (resultEl) resultEl.textContent = parseFloat(result.toFixed(6)).toLocaleString("es-ES");
        const unitLabel = document.getElementById("unit-to-label");
        if (unitLabel) unitLabel.textContent = to;
    }

    categorySelect.addEventListener("change", () => { populateUnits(); convert(); });
    document.getElementById("unit-value")?.addEventListener("input", convert);
    document.getElementById("unit-from")?.addEventListener("change", convert);
    document.getElementById("unit-to")?.addEventListener("change", convert);

    populateUnits();
    convert();
}

// ---------------------------------------------------------------
// HELPER: showResult
// ---------------------------------------------------------------
function showResult(container, value, label, type) {
    let el = container.querySelector(".dynamic-result");
    if (!el) {
        el = document.createElement("div");
        el.className = "dynamic-result";
        container.appendChild(el);
    }
    if (type === "warning") {
        el.innerHTML = `<div class="alert alert-error" style="margin-top:20px;">⚠️ ${value}</div>`;
    } else {
        el.innerHTML = `<div class="result-box"><div class="result-value">${value}</div><div class="result-label">${label}</div></div>`;
    }
}

// ---------------------------------------------------------------
// HELPER: showToast
// ---------------------------------------------------------------
function showToast(msg) {
    const toast = document.createElement("div");
    toast.style.cssText = `
    position:fixed;bottom:24px;right:24px;z-index:9999;
    background:#10B981;color:#fff;padding:12px 22px;
    border-radius:10px;font-weight:600;font-size:.9rem;
    box-shadow:0 4px 20px rgba(0,0,0,.2);
    animation:fadeInUp .3s ease;`;
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// ---------------------------------------------------------------
// INIT ALL TOOLS
// ---------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    initCalculadoraPromedio();
    initContadorPalabras();
    initGeneradorContrasenas();
    initCalculadoraEdad();
    initConversorUnidades();
});
