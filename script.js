document.addEventListener('DOMContentLoaded', function () {
    // Tabuada
    const inputNumero = document.getElementById('input-tabuada-num');
    const btnGerar = document.getElementById('btn-tabuada-gerar');
    const btnLimpar = document.getElementById('btn-tabuada-limpar');
    const resultadoTabuada = document.getElementById('result-tabuada');

    btnGerar.addEventListener('click', function () {
        const numero = parseInt(inputNumero.value);

        if (isNaN(numero)) {
            resultadoTabuada.textContent = 'Por favor, insira um número válido.';
            resultadoTabuada.style.color = '#c0392b';
            return;
        }

        let tabuadaHTML = '';
        for (let i = 1; i <= 10; i++) {
            tabuadaHTML += `${numero} x ${i} = ${numero * i}<br>`;
        }

        resultadoTabuada.innerHTML = tabuadaHTML;
        resultadoTabuada.style.color = '#2c3e50';
    });

    btnLimpar.addEventListener('click', function () {
        inputNumero.value = '';
        resultadoTabuada.textContent = '';
    });

    // Crescimento Populacional
    const anoInicialInput = document.getElementById('input-pop-ano-inicial');
    const populacaoInicialInput = document.getElementById('input-pop-inicial');
    const taxaInput = document.getElementById('input-pop-taxa');
    const anoFinalInput = document.getElementById('input-pop-ano-final');
    const btnCalcularPopulacao = document.getElementById('btn-populacao-calcular');
    const btnLimparPopulacao = document.getElementById('btn-populacao-limpar');
    const resultadoPopulacao = document.getElementById('result-populacao');

    btnCalcularPopulacao.addEventListener('click', function () {
        let anoInicial = parseInt(anoInicialInput.value);
        let populacaoInicial = parseFloat(populacaoInicialInput.value);
        let taxa = parseFloat(taxaInput.value);
        let anoFinal = parseInt(anoFinalInput.value);

        if (isNaN(anoInicial) || isNaN(populacaoInicial) || isNaN(taxa) || isNaN(anoFinal) || anoFinal < anoInicial) {
            resultadoPopulacao.textContent = 'Por favor, insira valores válidos!';
            resultadoPopulacao.style.color = '#c0392b';
            return;
        }

        let anos = anoFinal - anoInicial;
        let taxaDecimal = taxa / 100;
        let populacaoFinal = populacaoInicial * Math.pow(1 + taxaDecimal, anos);
        let resultadoHTML = 
            `População inicial (${anoInicial}): ${populacaoInicial.toLocaleString('pt-BR')}
            <br>Taxa de crescimento anual: ${taxa}%
            <br>População final (${anoFinal}): <strong>${populacaoFinal.toLocaleString('pt-BR', {maximumFractionDigits: 0})}</strong>
            <br>Total de anos: ${anos}`;

        resultadoPopulacao.innerHTML = resultadoHTML;
        resultadoPopulacao.style.color = '#2c3e50';
    });

    btnLimparPopulacao.addEventListener('click', function () {
        anoInicialInput.value = '';
        populacaoInicialInput.value = '';
        taxaInput.value = '';
        anoFinalInput.value = '';
        resultadoPopulacao.textContent = '';
    });
});