function verificar() {
    let i = window.document.querySelector('input#idade')
    let a = window.document.querySelector('input#altura')
    let p = window.document.querySelector('input#peso')
    let resp = window.document.querySelector('div#resp')
    idade = Number(i.value)
    altura = Number(a.value)
    peso = Number(p.value)
    let IMC = peso / (altura * 2)
    //window.alert(`Idade ${idade}, Altura ${altura}, Peso ${peso} e com imc de ${IMC.toFixed(1)}`)

    if (IMC < 18.5) {
        resp.innerHTML = `<br>Com a idade de ${idade} anos e com um IMC de ${IMC.toFixed(1)}, você está abaixo do peso`
    }else{
        if (IMC > 18.5 && IMC < 25) {
           resp.innerHTML = `<br>Com a idade de ${idade} anos e com um IMC de ${IMC.toFixed(1)}, você está no peso ideal`
        }else{
            if (IMC >= 25 && IMC < 30) {
                resp.innerHTML = `<br>Com a idade de ${idade} anos e com um IMC de ${IMC.toFixed(1)}, você está com sobrepeso`
            }else{
                if (IMC > 30 && IMC < 40) {
                    resp.innerHTML = `<br>Com a idade de ${idade} anos e com um IMC de ${IMC.toFixed(1)}, você está com obesidade`
                }else{
                    resp.innerHTML = `<br>Com a idade de ${idade} anos e com um IMC de ${IMC.toFixed(1)}, você está com obesidade morbida`
                }
            }
        } 
    }
}

