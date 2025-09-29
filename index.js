function btnclick() {
    a = parseInt(document.getElementById("first-number").value, 10)
    b = parseInt(document.getElementById("second-number").value,10)
    if (isNaN(a)) {
        alert("Please enter valid number in first input")
        return
    } else if (isNaN(b)) {
        alert("Please enter valid number in second input")
        return
    }
    document.getElementById("result").innerText = a + b
}