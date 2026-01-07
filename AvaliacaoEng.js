// ===================================================================================
// CONFIGURAÇÕES - Modifique apenas as variáveis desta seção
// ===================================================================================

// Lista fixa com os nomes e e-mails dos gestores.
const GESTORES = [
  { nome: 'Lucas', email: 'lucas.garcia@grupoorion.com.br' },
  { nome: 'Simone', email: 'simone.nascimento@grupoorion.com.br' },
  { nome: 'Carlos', email: 'carlos.esquerdo@grupoorion.com.br' },
  { nome: 'Cynthia', email: 'cynthia.costa@grupoorion.com.br' },
  { nome: 'Joyce', email: 'joyce.santos@grupoorion.com.br' },
];

// Nome do remetente
const NOME_REMETENTE = 'Orion - Escritório SP';

// Imagem de topo (Imgur – link direto)
const IMAGEM_TOPO = 'https://i.imgur.com/YDlOawV.png';

// ===================================================================================
// FUNÇÕES AUXILIARES
// ===================================================================================

function getMesReferencia() {
  const meses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  return meses[new Date().getMonth()];
}

function getAssuntoEmail() {
  const mes = getMesReferencia();
  return `Avaliação Mensal de ${mes} - Equipe de Engenharia`;
}

// ===================================================================================
// ENVIO PRINCIPAL
// ===================================================================================

function enviarEmailAvaliacaoMensal() {

  const form = FormApp.getActiveForm();
  const linkDoFormulario = form.getPublishedUrl();

  if (!linkDoFormulario) {
    Logger.log('Não foi possível obter o link público do formulário.');
    return;
  }

  for (const gestor of GESTORES) {

    const corpoEmailHtml = criarCorpoEmail(
      gestor.nome,
      linkDoFormulario
    );

    try {
      MailApp.sendEmail({
        to: gestor.email,
        subject: getAssuntoEmail(),
        htmlBody: corpoEmailHtml,
        name: NOME_REMETENTE
      });

      Logger.log(`E-mail enviado para ${gestor.nome} (${gestor.email})`);

    } catch (e) {
      Logger.log(`Erro ao enviar para ${gestor.email}: ${e}`);
    }
  }
}

// ===================================================================================
// HTML DO E-MAIL
// ===================================================================================

function criarCorpoEmail(nome, link) {

  const mesReferencia = getMesReferencia();

  return `
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f2f2; padding:20px;">
    <tr>
      <td align="center">

        <table width="600" cellpadding="0" cellspacing="0"
               style="background-color:#ffffff; border-radius:6px; overflow:hidden;">

          <!-- Imagem de topo -->
          <tr>
            <td>
              <img src="${IMAGEM_TOPO}"
                   alt="Avaliação Mensal"
                   width="600"
                   style="display:block; border:0; outline:none; text-decoration:none;">
            </td>
          </tr>

          <!-- Conteúdo -->
          <tr>
            <td style="padding:30px; font-family:Arial, Helvetica, sans-serif;
                       color:#333333; font-size:14px; line-height:1.6;">

              <p style="margin:0 0 15px 0;">
                Prezado(a) <strong>${nome}</strong>,
              </p>

              <p style="margin:0 0 15px 0;">
                Este formulário reúne seu feedback da
                <strong>Avaliação Mensal de ${mesReferencia}</strong>
                sobre a colaboração com a
                <strong>equipe de Engenharia</strong>, contribuindo diretamente para melhorias
                nos processos e na comunicação entre as áreas.
              </p>


              <p style="margin:0 0 20px 0;">
                A avaliação leva menos de 3 minutos, suas respostas são confidenciais e
                <strong style="font-weight:700; color:#374151;">
                  apoiam melhorias reais nos processos
                </strong>.
              </p>

              <!-- Botão -->
              <table cellpadding="0" cellspacing="0" align="center" style="margin:30px auto;">
                <tr>
                  <td align="center" bgcolor="#1a73e8" style="border-radius:30px;">
                    <a href="${link}" target="_blank"
                       style="display:inline-block;
                              padding:14px 36px;
                              font-family:Arial, Helvetica, sans-serif;
                              font-size:15px;
                              color:#ffffff;
                              text-decoration:none;
                              font-weight:bold;">
                      Responder à Avaliação
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Rodapé -->
              <p style="
                margin:30px 0 0 0;
                text-align:center;
                color:#9ca3af;
                font-size:12px;
                line-height:1.5;">
                Esse envio é feito automaticamente pelo Setor de Qualidade.<br>
                Por favor, não responda.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>
  `;
}