function btnclick() {
    a = parseFloat(document.getElementById("first-number").value, 10)
    b = parseFloat(document.getElementById("second-number").value,10)
    if (isNaN(a) && isNaN(b)) {
        alert("Please enter valid numbers")
        return
    } else if (isNaN(a)) {
        alert("Please enter valid number in first input")
        return
    } else if (isNaN(b)) {
        alert("Please enter valid number in second input")
        return
    }
    document.getElementById("result").innerText = a + b
}