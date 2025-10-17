// ZutatenZirkus - Drachenatem JavaScript

// Variable für die Portionsmenge
let portionsmenge = 4;

// Ausgabe der Variable mit alert()
alert("Aktuelle Portionsmenge: " + portionsmenge);

// Zusätzliche Funktionalität für die Zukunft
document.addEventListener('DOMContentLoaded', function() {
    console.log('ZutatenZirkus - Drachenatem geladen!');
    console.log('Portionsmenge:', portionsmenge);
    
    // Referenz zum Portionen-Input-Feld
    const portionsInput = document.getElementById('portions');
    
    // Event Listener für Änderungen am Portionen-Input
    portionsInput.addEventListener('change', function() {
        portionsmenge = parseInt(this.value);
        console.log('Neue Portionsmenge:', portionsmenge);
    });
});
