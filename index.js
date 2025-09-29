function btnclick() {
    a = parseInt(document.getElementById("first-number").value, 10)
    b = parseInt(document.getElementById("second-number").value,10)
    if (isNaN(a) || isNaN(b)) {
        alert("Please enter valid numbers")
        return
    }
    document.getElementById("result").innerText = a + b
}