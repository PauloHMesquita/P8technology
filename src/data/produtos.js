// Sistemas desenvolvidos pela própria P8 Technology (diferentes das soluções
// LJ Sistemas, que a P8 revende). Para incluir um produto, copie um item.
import nexusPainel from '../assets/nexus-painel.webp';
import nexusMedicao from '../assets/nexus-medicao.webp';
import nexusPonto from '../assets/nexus-ponto-celular.webp';
import crmFunil from '../assets/crm-funil.webp';
import crmPainel from '../assets/crm-painel.webp';
import crmCelular from '../assets/crm-funil-celular.webp';
import opusPainel from '../assets/opus-painel.webp';
import opusGantt from '../assets/opus-projeto-gantt.webp';
import opusEstoque from '../assets/opus-estoque-celular.webp';

export const PRODUTOS = [
  {
    slug: 'p8-nexus',
    nome: 'P8 Nexus',
    icone: 'nexus',
    chamada: 'Locação de equipamentos e mão de obra terceirizada',
    resumo: 'Do contrato à nota fiscal: horímetro, SST, RDO, ponto, medição e faturamento separado em recibo de locação e NFS-e.',
    acesso: 'https://nexus.p8technology.com.br',
    intro:
      'Feito para empresas que alugam máquinas e, ao mesmo tempo, colocam profissionais dentro dos clientes. O que acontece em campo vira medição, e a medição vira documento fiscal, sem redigitar nada.',
    destaques: [
      { titulo: 'Contratos híbridos', texto: 'Equipamentos (franquia de horímetro, diária ou mensal) e postos de trabalho no mesmo contrato.' },
      { titulo: 'Trava de SST', texto: 'ASO ou NR vencida bloqueia a alocação e o lançamento no RDO automaticamente.' },
      { titulo: 'Medição automática', texto: 'Franquia proporcional, horas excedentes, abono por quebra, fretes e glosa por falta calculados.' },
      { titulo: 'Faturamento separado', texto: 'Recibo de locação sem ISS e NFS-e nacional da mão de obra, com o certificado da sua empresa.' },
    ],
    modulos: [
      { titulo: 'Comercial', itens: ['Clientes e obras', 'Contratos com vigência e reajuste', 'Itens de locação e postos de serviço'] },
      { titulo: 'Frota', itens: ['Horímetro com leituras validadas', 'Preventivas por horas e por data', 'Bloqueio técnico de equipamento', 'Checklist de entrega e devolução'] },
      { titulo: 'Pessoas e campo', itens: ['ASO e NRs por profissional', 'Quadro de alocação', 'RDO diário assinado pelo cliente', 'Ponto pelo celular com espelho mensal'] },
      { titulo: 'Faturamento', itens: ['Medição com memória de cálculo', 'Recibo de locação numerado', 'NFS-e pelo Sistema Nacional', 'Campos de IBS e CBS da reforma tributária'] },
      { titulo: 'Gestão', itens: ['Permissões por perfil', 'Auditoria de todas as alterações', '15 relatórios em Excel, CSV ou PDF', 'Importação por planilha'] },
    ],
    telas: [
      { src: nexusPainel, alt: 'Painel inicial do P8 Nexus', legenda: 'Painel inicial com receita contratada, frota em campo e vencimentos' },
      { src: nexusMedicao, alt: 'Medição mensal com memória de cálculo', legenda: 'Medição com franquia, excedentes, abonos e glosas' },
      { src: nexusPonto, alt: 'Registro de ponto pelo celular', legenda: 'Ponto pelo celular, no posto de trabalho' },
    ],
  },
  {
    slug: 'p8-crm',
    nome: 'P8 CRM',
    icone: 'crm',
    chamada: 'Gestão comercial e prospecção',
    resumo: 'Funil de vendas em quadro, histórico de cada cliente, lembretes de retorno e prospecção de novas empresas.',
    acesso: 'https://crm.p8technology.com.br',
    intro:
      'Um CRM pensado para equipes de vendas de serviços e software: cada oportunidade em um quadro visual, todo contato registrado e nenhum retorno esquecido.',
    destaques: [
      { titulo: 'Funil em quadro', texto: 'Da prospecção ao fechamento, arrastando cada negociação de etapa.' },
      { titulo: 'Histórico completo', texto: 'Ligações, e-mails, WhatsApp e notas em uma linha do tempo por cliente.' },
      { titulo: 'Lembretes de retorno', texto: 'Próximo contato agendado, com aviso para o vendedor.' },
      { titulo: 'Prospecção', texto: 'Busca de novas empresas por atividade (CNAE) e rotas de visita no mapa.' },
    ],
    modulos: [
      { titulo: 'Vendas', itens: ['Quadro Kanban do funil', 'Valores de mensalidade e implantação por negociação', 'Painel com indicadores'] },
      { titulo: 'Relacionamento', itens: ['Linha do tempo de atividades', 'Atalhos para ligar, e-mail e WhatsApp', 'Endereço pelo CEP ou CNPJ'] },
      { titulo: 'Prospecção', itens: ['Captação por CNAE, cidade e estado', 'Rotas de visita em mapa', 'Distribuição de leads para vendedores'] },
      { titulo: 'Gestão', itens: ['Várias unidades na mesma conta', 'Permissões por papel', 'Registro de alterações'] },
    ],
    telas: [
      { src: crmFunil, alt: 'Funil de vendas do P8 CRM em quadro', legenda: 'Funil em quadro com valores, contatos e retornos de cada negociação' },
      { src: crmPainel, alt: 'Painel de indicadores do P8 CRM', legenda: 'Painel com taxa de conversão, pipeline e funil por etapa' },
      { src: crmCelular, alt: 'P8 CRM no celular', legenda: 'O funil no celular, com ligação e WhatsApp a um toque' },
    ],
  },
  {
    slug: 'p8-opus',
    nome: 'P8 Opus',
    icone: 'opus',
    chamada: 'Gestão para engenharia, automação e montagem industrial',
    resumo: 'Proposta, projeto, compras, estoque, campo e financeiro no mesmo lugar, com o lucro real de cada obra à vista.',
    acesso: 'https://opus.p8technology.com.br',
    intro:
      'Para empresas que vendem projetos, painéis e serviços técnicos e precisam saber, em cada obra, quanto foi orçado, quanto já foi gasto e quanto vai sobrar. A proposta aprovada vira projeto com cronograma, o projeto puxa compras e materiais, e o financeiro acompanha tudo, sem planilhas paralelas.',
    destaques: [
      { titulo: 'Lucro real por projeto', texto: 'Materiais, mão de obra, terceirizados e despesas entram no orçado × realizado automaticamente, e você vê a margem antes de a obra terminar.' },
      { titulo: 'Proposta que vira projeto', texto: 'Monte o preço com a engenharia de produto e as horas técnicas; aprovada, a proposta vira projeto com cronograma em Gantt e reserva de material.' },
      { titulo: 'Compras sem redigitar', texto: 'Cotações, ordens de compra e entrada no estoque pelo XML da nota do fornecedor, que já lança a conta a pagar.' },
      { titulo: 'Na mão de quem está em campo', texto: 'Funciona no celular: estoque, apontamento de horas, saída de equipamentos e consultas de qualquer lugar.' },
    ],
    modulos: [
      { titulo: 'Comercial', itens: ['Propostas de venda e de serviço com impressão em PDF e Word', 'Engenharia de produto com lista de materiais e horas técnicas', 'Clientes e fornecedores pelo CNPJ, com dados da Receita', 'Crédito de clientes com abatimento por consumo'] },
      { titulo: 'Projetos e campo', itens: ['Cronograma em Gantt com marcos e responsáveis', 'Orçado × realizado e lucro projetado', 'Terceirizados com apontamento de horas e fechamento', 'Montagem, equipamentos e saídas para campo'] },
      { titulo: 'Suprimentos', itens: ['Estoque com custo médio, mínimo e consignado', 'Entrada de material pelo XML da NF-e', 'Cotações, ordens de compra e compras do dia a dia', 'Reserva de material por projeto'] },
      { titulo: 'Financeiro', itens: ['Contas a pagar com PIX, TED e lote para o banco', 'Caixa e bancos com saldo por conta', 'Notas fiscais importadas e conferência de tributos', 'Relatórios e indicadores exportáveis para Excel'] },
      { titulo: 'Gestão e suporte', itens: ['Perfis de acesso por cargo, com valores protegidos', 'Auditoria de todas as alterações', 'Pedidos de ajuste feitos de dentro do sistema, com prévia para testar', 'Central de ajuda e treinamento'] },
    ],
    telas: [
      { src: opusPainel, alt: 'Painel inicial do P8 Opus com o fluxo integrado', legenda: 'Painel inicial com o fluxo do orçamento ao faturamento' },
      { src: opusGantt, alt: 'Projeto com cronograma em Gantt', legenda: 'Projeto com cronograma em Gantt, orçado × realizado e lucro projetado' },
      { src: opusEstoque, alt: 'Estoque pelo celular', legenda: 'Estoque e entrada por XML também pelo celular' },
    ],
  },
  {
    slug: 'crm-contab',
    nome: 'CRM Contab',
    icone: 'contab',
    chamada: 'Para sindicatos e associações',
    resumo: 'Captação de novos associados e gestão de associados, contribuições e anuidades.',
    acesso: null,
    intro:
      'Uma versão do CRM da P8 preparada para entidades de classe: atrair novos associados e acompanhar quem já faz parte, com as contribuições em dia.',
    destaques: [
      { titulo: 'Captação de associados', texto: 'Funil para prospectar escritórios e profissionais da categoria.' },
      { titulo: 'Gestão de associados', texto: 'Cadastro e histórico de relacionamento de cada associado.' },
      { titulo: 'Contribuições e anuidades', texto: 'Acompanhamento do que foi pago e do que está em aberto.' },
    ],
    modulos: [],
    telas: [],
  },
];

export const produtoPorSlug = (slug) => PRODUTOS.find((p) => p.slug === slug);
