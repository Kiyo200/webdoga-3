import './style.css';
import { SystemEvent } from './SystemEvent.js';

let events = [
    new SystemEvent("info", "Rendszer indítása", new Date('2025-11-24T08:00:00')),
    new SystemEvent("warn", "Magas memóriahasználat", new Date('2025-11-24T09:15:00')),
    new SystemEvent("error", "Adatbázis kapcsolat megszakadt", new Date('2025-11-24T10:05:00')),
    new SystemEvent("info", "Felhasználói bejelentkezés sikeres", new Date('2025-11-24T10:30:00')),
    new SystemEvent("warn", "CPU terhelés kritikus szinten", new Date('2025-11-24T11:00:00'))
];

function displayEvents() {
    const container = document.getElementById('log-container');
    container.innerHTML = ''; 

    events.forEach(event => {
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry ${event.type}`;
        logEntry.textContent = event.toString();
        container.appendChild(logEntry);
    });
}

document.getElementById('add-btn').addEventListener('click', () => {
    const typeInput = document.getElementById('event-type');
    const descInput = document.getElementById('event-desc');
    const currentTime = new Date();

    try {
        const newEvent = new SystemEvent(typeInput.value, descInput.value, currentTime);
        events.push(newEvent);
        displayEvents();
        descInput.value = '';
    } catch (error) {
        alert("Hiba: " + error.message);
    }
});

displayEvents();