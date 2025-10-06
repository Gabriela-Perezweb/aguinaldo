document.getElementById('formAguinaldo').addEventListener('submit', function(e){
    e.preventDefault()

    const nombre = document.getElementById('nombre').value
    const sueldo = parseFloat(document.getElementById('sueldo').value)
    const mesesTrabajando = parseInt(document.getElementById('meses').value)

    const añosCompletos = Math.floor(mesesTrabajando / 12)
    const mesesSobrantes = mesesTrabajando % 12

    let aguinaldoExtra = añosCompletos * 2000
    if (aguinaldoExtra > 10000) aguinaldoExtra = 10000

    const mesesExtra = mesesSobrantes * 100
    const totalAguinaldo = sueldo + aguinaldoExtra + mesesExtra

    document.getElementById('resultado').style.display = 'block'
    document.getElementById('resNombre').textContent = `Empleado: ${nombre}`
    document.getElementById('resAguinaldo').textContent = `Total por aguinaldo: $${aguinaldoExtra + mesesExtra}`
    document.getElementById('resTotal').textContent = `Total a pagar: $${totalAguinaldo}`
})
