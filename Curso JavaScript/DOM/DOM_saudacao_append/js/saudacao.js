// adiciona um "Olá, Rafael no topo da pagina caso o nome de usuario seja fornecido"
(function () {
    const nomeUsuario = "Rafael"

    if (nomeUsuario) {
        const topBarElemento = document.createElement("div")
        topBarElemento.className = "top-bar"
        topBarElemento.innerHTML = `<p> Olá, ${nomeUsuario} </p>`

        // elelmentoPai.insertBefore(novoElemento, elementoReferencia)
        
        const elelmentoPai = document.querySelector(".hero")
        const elementoReferencia = elelmentoPai.firstElementChild
        // se falamos para incerir before (antes) de algo temos que dizer do que, a referencia

        elelmentoPai.insertBefore(topBarElemento, elementoReferencia)
    }

})()