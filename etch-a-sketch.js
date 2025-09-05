
function makeGrid(size) {
    if (size > 100) {
        return RangeError("Grid is too large");
    }

    const gridContainer = document.querySelector("#grid-container");

    for (let i = 0; i < size; i++) {
        let row = document.createElement("div");
        row.classList.add("row");
        gridContainer.appendChild(row);
        for (let j = 0; j < size; j++) {
            let gridPiece = document.createElement("div");
            gridPiece.classList.add("grid-piece");
            row.appendChild(gridPiece);  
            gridPiece.addEventListener("mouseover", () => {
                gridPiece.classList.add("colored-piece");
            })
        }
    }   
}

function restartGrid() {
    let size = prompt("Choose your grid size (1-100): ");
    while(!Number.isInteger(Number(size)) || (size < 1 || size > 100)) {
        if(size === null) {
            return;
        }
        size = prompt("Invalid input: choose a number between 1-100");
    }
    const gridContainer = document.querySelector("#grid-container");
    while(gridContainer.lastChild) {
        gridContainer.removeChild(gridContainer.lastChild);
    }
    makeGrid(size);
}

const restartButton = document.querySelector("#restart");
restartButton.addEventListener("click", restartGrid);

makeGrid(16);






