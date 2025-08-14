document.getElementById("gen").addEventListener("click", function () {
    let shape = document.querySelector('input[name="shape"]:checked');
    let numberInput = document.getElementById('number');
    if (!shape) {
        alert("Please select a shape!");
        return;
    }
    if (!numberInput.value || numberInput.value <= 0) {
        alert("Please enter a valid number of shapes!");
        return;
    }
    let shapeType = shape.value;
    let count = parseInt(numberInput.value);
    let container = document.querySelector('.fin');
    let fixedColor = "#3498db";
    let i = 0;
    let interval = setInterval(() => {
        if (i >= count) {
            clearInterval(interval);
            return;
        }
        let div = document.createElement("div");
        if (shapeType === "circle") {
            div.style.width = "80px";
            div.style.height = "80px";
            div.style.borderRadius = "50%";
        } 
        else if (shapeType === "rectangle") {
            div.style.width = "120px";
            div.style.height = "80px";
        } 
        else if (shapeType === "square") {
            div.style.width = "80px";
            div.style.height = "80px";
        }
        div.style.backgroundColor = fixedColor;
        div.style.margin = "10px";
        container.appendChild(div);
        i++;
    }, 500);
});
