let display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    if (display.value === "") return;
    let result = eval(display.value);
    display.value = (isFinite(result)) ? result : "Error";
  } catch {
    display.value = "Error";
  }
}

//  Keyboard Support
document.addEventListener("keydown", (e) => {
  if ("0123456789+-*/.%".includes(e.key)) appendValue(e.key);
  else if (e.key === "Enter") calculate();
  else if (e.key === "Backspace") deleteLast();
  else if (e.key === "Escape") clearDisplay();
});



