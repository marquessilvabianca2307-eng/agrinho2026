
   
        function calcularEconomia() {
            // Captura o valor digitado pelo usuário
            const diasInput = document.getElementById('dias').value;
            const dias = parseInt(diasInput);

            // Validação simples para garantir que o usuário digitou um número válido
            if (isNaN(dias) || dias <= 0) {
                alert("Por favor, insira um número válido de dias.");
                return;
            }

            // Estimativa média de economia do gotejamento vs aspersão tradicional:
            // Cerca de 15.000 litros de água economizados por hectare ao dia.
            const economiaPorDiaPorHectare = 15000; 
            const economiaTotal = dias * economiaPorDiaPorHectare;

            // Formata o número para o padrão brasileiro (ex: 1.500.000)
            const economiaFormatada = economiaTotal.toLocaleString('pt-BR');

            // Exibe o resultado na tela
            const divResultado = document.getElementById('resultado');
            const textoResultado = document.getElementById('texto-resultado');

            textoResultado.innerHTML = `Ao adotar o sistema de gotejamento em 1 hectare durante um ciclo de <strong>${dias} dias</strong>, estima-se uma economia aproximada de <span style="color: #0077b6; font-weight: bold;">${economiaFormatada} litros</span> de água, mantendo a plantação forte e o lençol freático protegido!`;
            
            // Faz a caixinha do resultado aparecer
            divResultado.style.display = 'block';
        }
    