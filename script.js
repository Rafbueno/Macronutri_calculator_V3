document.getElementById("calculateBtn").addEventListener("click", calculateMacros);
document.getElementById("themeToggle").addEventListener("click", toggleTheme);

// ---------------------- THEME TOGGLE -----------------------
function toggleTheme() {
  document.body.classList.toggle("dark");
  document.getElementById("themeToggle").textContent =
    document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
}

// ---------------------- MACRO CALCULATOR -------------------
function calculateMacros() {
  const weight = parseFloat(document.getElementById("weight").value);
  const goal = document.getElementById("goal").value;
  const activity = parseFloat(document.getElementById("activity").value);
  const meals = parseInt(document.getElementById("mealCount").value);

  if (isNaN(weight) || weight <= 0) {
    alert("Please enter a valid weight.");
    return;
  }

  let bmr = 24 * weight;
  let calories = bmr * activity;

  if (goal === "lose") calories *= 0.8;
  if (goal === "gain") calories *= 1.2;

  const proteinGrams = Math.round((calories * 0.3) / 4);
  const carbGrams = Math.round((calories * 0.4) / 4);
  const fatGrams = Math.round((calories * 0.3) / 9);

  generateChart(proteinGrams, carbGrams, fatGrams);
  displayNumbers(calories, proteinGrams, carbGrams, fatGrams);
  generateMeals(meals, proteinGrams, carbGrams, fatGrams);

  document.getElementById("result").style.display = "block";
}

// ---------------------- PIE CHART --------------------------
function generateChart(p, c, f) {
  const canvas = document.getElementById("macroChart");
  const ctx = canvas.getContext("2d");

  const total = p + c + f;
  let start = 0;

  const colors = ["#ff6b6b", "#4d96ff", "#ffd93d"];
  const values = [p, c, f];

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  values.forEach((val, i) => {
    const slice = (val / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(100, 100);
    ctx.arc(100, 100, 80, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
    start += slice;
  });
}

// ---------------------- DISPLAY NUMBERS ---------------------
function displayNumbers(cal, p, c, f) {
  document.getElementById("macroNumbers").innerHTML = `
    <h3>Daily Macros</h3>
    <p><strong>Calories:</strong> ${Math.round(cal)} kcal</p>
    <p><strong>Protein:</strong> ${p}g</p>
    <p><strong>Carbs:</strong> ${c}g</p>
    <p><strong>Fats:</strong> ${f}g</p>
  `;
}

// ---------------------- DYNAMIC MEALS ------------------------
function generateMeals(count, p, c, f) {
  const container = document.getElementById("meals");
  container.innerHTML = "";

  const suggestions = [
    { protein: "Eggs, Greek Yogurt", carbs: "Oats, Granola", fats: "Nuts, Seeds" },
    { protein: "Chicken, Tuna", carbs: "Rice, Quinoa", fats: "Olive Oil, Avocado" },
    { protein: "Beef, Cottage Cheese", carbs: "Pasta, Potatoes", fats: "Cheese, Nut Butter" },
    { protein: "Tofu, Lentils", carbs: "Beans, Couscous", fats: "Tahini, Walnuts" }
  ];

  const perMeal = {
    p: Math.round(p / count),
    c: Math.round(c / count),
    f: Math.round(f / count),
  };

  for (let i = 0; i < count; i++) {
    const s = suggestions[i % suggestions.length];
    const mealDiv = document.createElement("div");
    mealDiv.className = "meal";

    mealDiv.innerHTML = `
      <h4>Meal ${i + 1}</h4>
      <p><strong>Protein:</strong> ${perMeal.p}g (${s.protein})</p>
      <p><strong>Carbs:</strong> ${perMeal.c}g (${s.carbs})</p>
      <p><strong>Fats:</strong> ${perMeal.f}g (${s.fats})</p>
    `;

    container.appendChild(mealDiv);
  }
}

