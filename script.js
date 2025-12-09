function appendValue(v) {
    document.getElementById("display").value += v;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    try {
        let r = eval(document.getElementById("display").value);
        document.getElementById("display").value = r;
    } catch {
        document.getElementById("display").value = "Error";
    }
}
