// main.js - scripts de validação e funcionalidades interativas
// Comentários: Este arquivo contém validações front-end e pequenas máscaras.
// Não existe back-end nesta fase; os dados são validados e exibidos localmente.

document.addEventListener('DOMContentLoaded', function() {
  // Carousel: podemos ajustar o intervalo padrão via JS se necessário.
  // (Bootstrap 5 já controla o carrossel via data attributes).

  // Formulário de cadastro
  var form = document.getElementById('formCadastro');
  if (form) {
    // Definir data mínima para o agendamento (hoje)
    var dataInput = document.getElementById('dataAgendamento');
    var hoje = new Date();
    var ano = hoje.getFullYear();
    var mes = String(hoje.getMonth() + 1).padStart(2, '0');
    var dia = String(hoje.getDate()).padStart(2, '0');
    var dataMin = ano + '-' + mes + '-' + dia;
    dataInput.setAttribute('min', dataMin);

    // Máscara simples para CPF e telefone (apenas formatação visual)
    var cpfInput = document.getElementById('cpf');
    var telInput = document.getElementById('telefone');

    function formatCPF(v) {
      // remove caracteres não numéricos
      v = v.replace(/\D/g, '');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      return v;
    }

    function formatTel(v) {
      v = v.replace(/\D/g, '');
      // (XX) XXXXX-XXXX or (XX) XXXX-XXXX
      if (v.length > 10) {
        v = v.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
      } else if (v.length > 6) {
        v = v.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
      } else if (v.length > 2) {
        v = v.replace(/(\d{2})(\d+)/, '($1) $2');
      }
      return v;
    }

    if (cpfInput) {
      cpfInput.addEventListener('input', function(e) {
        e.target.value = formatCPF(e.target.value);
      });
    }

    if (telInput) {
      telInput.addEventListener('input', function(e) {
        e.target.value = formatTel(e.target.value);
      });
    }

    // Validação customizada no submit
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // Verificar campos obrigatórios nativos
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // Verificar CPF simples (apenas formato, não algoritmo completo)
      var cpfVal = cpfInput.value.replace(/\D/g, '');
      if (cpfVal.length !== 11) {
        alert('CPF inválido: informe 11 dígitos.');
        cpfInput.focus();
        return;
      }

      // Verificar data de agendamento (não permitir data passada)
      var dataEscolhida = document.getElementById('dataAgendamento').value;
      if (dataEscolhida < dataMin) {
        alert('Data de agendamento inválida. Escolha hoje ou data futura.');
        return;
      }

      // Validação de hora simples (pode ser expandida conforme regras do negócio)
      var hora = document.getElementById('horaAgendamento').value;
      if (!hora) {
        alert('Informe a hora do agendamento.');
        return;
      }

      // Se passou nas validações, exibir resumo (em produção seria enviado para o servidor)
      var nome = document.getElementById('nome').value;
      var servico = document.getElementById('servico').value;
      alert('Cadastro recebido!\nNome: ' + nome + '\nServiço: ' + servico + '\nData: ' + dataEscolhida + ' ' + hora);

      // Em seguida, poderia limpar o formulário ou redirecionar
      form.reset();
    });
  }
});
