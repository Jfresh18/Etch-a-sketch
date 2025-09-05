
const ColorMode = {
    BLACK: "black",
    COLOR: "color"
};

const Mode = {
    SHADING: "shading",
    SOLID: "solid"
};

let currentColor = ColorMode.BLACK;
let currentMode = Mode.SHADING;
let currentSize = 16;

function makeGrid() {
    if (currentSize > 100 || currentSize < 1) {
        throw RangeError("Invalid grid size");
    }

    const gridContainer = document.querySelector("#grid-container");

    for (let i = 0; i < currentSize; i++) {
        let row = document.createElement("div");
        row.classList.add("row");
        gridContainer.appendChild(row);
        for (let j = 0; j < currentSize; j++) {
            let gridPiece = document.createElement("div");
            gridPiece.classList.add("grid-piece");
            row.appendChild(gridPiece);  

            gridPiece.addEventListener("mouseover", () => {
                handleDrawing(gridPiece);
            })
        }   
    }
}

function handleDrawing(gridPiece) {
    if(!gridPiece.classList.contains("colored-piece")) {
        
        switch(currentMode) {
        case Mode.SHADING:
            if(currentColor === ColorMode.COLOR) {
                gridPiece.style.backgroundColor = 
                `rgb(${(Math.random() * 255)}, ${(Math.random() * 255)}, ${(Math.random() * 255)}, ${0.10})`
            }
            else {
                gridPiece.style.backgroundColor = `rgb(0, 0, 0, ${0.10})`
            }
            break;
        
        case Mode.SOLID:
            if(currentColor === ColorMode.COLOR) {
                gridPiece.style.backgroundColor = 
                `rgb(${(Math.random() * 255)}, ${(Math.random() * 255)}, ${(Math.random() * 255)}, 1)`
            }
            else {
                gridPiece.style.backgroundColor = `rgb(0, 0, 0, 1)`
            }
            break;
        }
        gridPiece.classList.add("colored-piece");
    }
    else if(gridPiece.style.opacity === "1") {
        return;
    }
    else {
        let opacity = gridPiece.style.backgroundColor.match(/0\.[1-9]/);
        opacity = Number(opacity) + 0.1;
        const newColor = gridPiece.style.backgroundColor.replace(/0\.[1-9]/, opacity.toString());
        gridPiece.style.backgroundColor = newColor;
    }
}

function rmGrid() {
    const gridContainer = document.querySelector("#grid-container");
    while(gridContainer.lastChild) {
        gridContainer.removeChild(gridContainer.lastChild);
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
    rmGrid();
    currentSize = size;
    makeGrid(currentSize, currentMode, currentColor);
}

function changeMode(modeButton) {
    rmGrid();
    switch(modeButton.className) {
        case "color-mode-button": 
            currentColor = modeButton.id;
            break;
        case 'mode-button': 
            currentMode = modeButton.id;
            break;
    }

    makeGrid();
}

let modeButtons = document.querySelectorAll(".mode-button, .color-mode-button");

modeButtons.forEach(modeButton => {
    modeButton.addEventListener("click", () => {
        changeMode(modeButton);
    })
})

const restartButton = document.querySelector("#restart");
restartButton.addEventListener("click", restartGrid);

makeGrid();