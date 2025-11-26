function calcBMI() {
    const w = parseFloat(document.getElementById("weight").value);
    const h = parseFloat(document.getElementById("height").value);
    const bmiValue = document.getElementById("bmiValue");
    const bmiCategory = document.getElementById("bmiCategory");
    const img = document.getElementById("bmiImage");

    // Reset
    bmiValue.textContent = "";
    bmiCategory.textContent = "";
    img.style.display = "none";

    const bmi = w / (h * h);

    let category = "";
    let imgPath = "";

    if (bmi < 18.5) {
        category = "Underweight";
        imgPath = "underweight.webp";
    } else if (bmi < 25) {
        category = "Normal";
        imgPath = "normal.jpg";
    } else if (bmi < 30) {
        category = "Overweight";
        imgPath = "overweight.webp";
    } else {
        category = "Obese";
        imgPath = "obese.webp";
    }

    bmiValue.textContent = "BMI: " + bmi.toFixed(1);
    bmiCategory.textContent = "Category: " + category;

    img.src = imgPath;
    img.style.display = "block";
}