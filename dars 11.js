let display = document.getElementById("display");

function append(value) {
 if(display.value.substring(0,1)=="--"){
    return;
   }else if(display.value.substring(0,1)=="+"){
    return;
   }else if(display.value.substring(0,1)=="*"){
    return;
   }else if(display.value.substring(0,1)=="/"){
    return;
   }
 display.value+=value
}

function clearDisplay() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    alert("Xato ");
  }
}

function negate() {
  if (display.value.startsWith("-")) {
    display.value = display.value.slice(1);
  } else {
    display.value = "-" + display.value;
  }
}

function factorial() {
  let num = parseInt(display.value);
  if (num < 0) return alert("Manfiy son uchun x! yo‘q");
  let res = 1;
  for (let i = 1; i <= num; i++) res *= i;
  display.value = res;
}

function power() {
  display.value += "**";
}
