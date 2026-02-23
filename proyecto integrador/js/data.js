// Dentro de data.js (para que Salomon vea cómo funciona)
const fincAppData = {
    bovines: [
        { name: "Lola", weight: 450, race: "Holstein" },
        { name: "Castellana", weight: 500, race: "Lucerna" }
    ],
  healthRecords: [
    { 
        id: 1, 
        cowId: "Lola", 
        treatment: "Vacuna Aftosa", 
        nextDose: "2026-02-23", // Mañana (Saldrá en ROJO)
        isCompleted: false 
    },
    { 
        id: 2, 
        cowId: "Castellana", 
        treatment: "Control Parásitos", 
        nextDose: "2026-02-28", // En 6 días (Saldrá en AMARILLO)
        isCompleted: false 
    }
]
};