


function makeGrid() {
    const gridContainer = document.querySelector(".grid-container");

    for (let i = 0; i <= 4; i++) {
        let row = document.createElement("div");
        row.classList.add("row");
        gridContainer.appendChild(row);
        for (let j = 0; j <= 4; j++) {
            let gridPiece = document.createElement("div");
            gridPiece.classList.add("grid-piece");
            row.appendChild(gridPiece);  
        }
    }   
}

makeGrid();