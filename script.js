document.addEventListener('DOMContentLoaded', function(){
    const botaodeAcessibilidade = document.getElementById('Botao-Acessibilidade');
    const OpcoesdeAcessibilidade = document.getElementById('Opcoes-Acessibilidade');

    botaoAcessibilidade.addEventListener('click', function(){
        botaodeAcessibilidade.classList.toggle('rotacao-botao')
        OpcoesdeAcessibilidade.classList.toggle('apresenta-lista')
     })

    const aumentaFonteBotao = document.getElementById('Aumentar-Fonte');
    const diminuiFonteBotao = document.getElementById('Diminuir-Fonte');
    
    tamanhoAtualFonte = 1;

    aumentaFonteBotao.addEventListener('click', function(){
        tamanhoAtualFonte += 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`

    })
    diminuiFonteBotao.addEventListener("click", function(){
        tamanhoAtualFonte -= 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`
    })
})