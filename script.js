// Charger la bibliothèque SheetJS
<script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>

// Lire le fichier Excel
function handleFile(e) {
    const file = e.target.files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // Traiter et afficher les données
        displayData(workbook);
    };
    
    reader.readAsArrayBuffer(file);
}