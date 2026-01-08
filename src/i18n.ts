export type Language = 'pt-BR' | 'en'

export type I18nKey =
  | 'app.name'
  | 'nav.home'
  | 'nav.privacy'
  | 'nav.terms'
  | 'nav.discord'
  | 'nav.language'
  | 'home.title'
  | 'home.subtitle'
  | 'home.hero.roleplayTitle'
  | 'home.hero.roleplayBody'
  | 'home.hero.knownAs'
  | 'home.hero.joinDiscord'
  | 'home.features.title'
  | 'home.features.events'
  | 'home.features.roles'
  | 'home.features.scheduled'
  | 'home.features.overview'
  | 'home.features.admin'
  | 'home.howto.title'
  | 'home.howto.step1'
  | 'home.howto.step2'
  | 'home.howto.step3'
  | 'home.howto.step4'
  | 'home.commands.title'
  | 'home.commands.create'
  | 'home.commands.overview'
  | 'home.commands.copy'
  | 'home.commands.copied'
  | 'home.buttons.title'
  | 'home.buttons.tank'
  | 'home.buttons.heal'
  | 'home.buttons.dps'
  | 'home.buttons.bench'
  | 'home.buttons.absence'
  | 'home.buttons.leave'
  | 'home.buttons.manage'
  | 'legal.privacy.title'
  | 'legal.privacy.updated'
  | 'legal.privacy.summary'
  | 'legal.privacy.data.title'
  | 'legal.privacy.data.item1'
  | 'legal.privacy.data.item2'
  | 'legal.privacy.data.item3'
  | 'legal.privacy.data.item4'
  | 'legal.privacy.use.title'
  | 'legal.privacy.use.item1'
  | 'legal.privacy.use.item2'
  | 'legal.privacy.use.item3'
  | 'legal.privacy.retention.title'
  | 'legal.privacy.retention.body'
  | 'legal.privacy.sharing.title'
  | 'legal.privacy.sharing.body'
  | 'legal.privacy.security.title'
  | 'legal.privacy.security.body'
  | 'legal.privacy.rights.title'
  | 'legal.privacy.rights.body'
  | 'legal.privacy.contact.title'
  | 'legal.privacy.contact.body'
  | 'legal.terms.title'
  | 'legal.terms.updated'
  | 'legal.terms.acceptance.title'
  | 'legal.terms.acceptance.body'
  | 'legal.terms.usage.title'
  | 'legal.terms.usage.body'
  | 'legal.terms.discord.title'
  | 'legal.terms.discord.body'
  | 'legal.terms.availability.title'
  | 'legal.terms.availability.body'
  | 'legal.terms.liability.title'
  | 'legal.terms.liability.body'
  | 'legal.terms.changes.title'
  | 'legal.terms.changes.body'
  | 'footer.privacy'
  | 'footer.terms'
  | 'footer.discord'
  | 'footer.credit'

export const DEFAULT_LANGUAGE: Language = 'pt-BR'

export const translations: Record<Language, Record<I18nKey, string>> = {
  'pt-BR': {
    'app.name': 'The Tavernkeeper',
    'nav.home': 'Início',
    'nav.privacy': 'Política de Privacidade',
    'nav.terms': 'Termos de Serviço',
    'nav.discord': 'Discord',
    'nav.language': 'Idioma',

    'home.title': 'O jeito mais simples de organizar raids no Discord',
    'home.subtitle': 'Crie eventos de Neverwinter, gerencie vagas por função e mantenha tudo atualizado com um overview do servidor.',
    'home.hero.roleplayTitle': 'O Taberneiro te chama',
    'home.hero.roleplayBody': 'Entre na taverna, reúna o grupo e marque presença — o Tavernkeeper organiza a mesa (Tank/Healer/DPS) e convoca aventureiros na hora certa.',
    'home.hero.knownAs': 'Conhecido no jogo como Irmão do Edu (Lucas)',
    'home.hero.joinDiscord': 'Entrar no Discord oficial',

    'home.features.title': 'O que o bot faz',
    'home.features.events': 'Cria eventos de Trial (10) e Dungeon (5) com formulário (modal).',
    'home.features.roles': 'Controle de vagas por Tank/Healer/DPS com fila de Bench e Absence.',
    'home.features.scheduled': 'Tenta criar um evento agendado do Discord (Scheduled Event) com horário.',
    'home.features.overview': 'Mantém um “Overview” com todos os eventos no canal escolhido.',
    'home.features.admin': 'Painel “Manage” para admins moverem usuários, editar detalhes e realocar evento.',

    'home.howto.title': 'Como usar',
    'home.howto.step1': 'Use /create para abrir o formulário de criação do evento.',
    'home.howto.step2': 'Depois do evento publicado, clique em Tank/Heal/DPS e selecione sua classe.',
    'home.howto.step3': 'Se a função estiver cheia, você vai automaticamente para Bench.',
    'home.howto.step4': 'Use /overview para postar/atualizar o painel de eventos no canal.',

    'home.commands.title': 'Comandos',
    'home.commands.create': '/create — abre o formulário e publica o evento com botões de inscrição.',
    'home.commands.overview': '/overview — posta/atualiza o overview de eventos no canal.',
    'home.commands.copy': 'Copiar',
    'home.commands.copied': 'Copiado!',

    'home.buttons.title': 'Botões do evento',
    'home.buttons.tank': 'Tank — entrar como Tank (selecionando classe de Tank).',
    'home.buttons.heal': 'Heal — entrar como Healer (selecionando classe de Healer).',
    'home.buttons.dps': 'Dps — entrar como DPS (selecionando classe de DPS).',
    'home.buttons.bench': 'Bench — mover para reserva (ou entrar direto na reserva).',
    'home.buttons.absence': 'Absence — marcar ausência.',
    'home.buttons.leave': 'Leave — sair do evento.',
    'home.buttons.manage': 'Manage — painel admin (mover usuários, editar, mover evento).',

    'legal.privacy.title': 'Política de Privacidade',
    'legal.privacy.updated': 'Última atualização: 07/01/2026',
    'legal.privacy.summary': 'Esta política descreve quais dados o bot processa para funcionar e como esses dados são usados.',

    'legal.privacy.data.title': 'Dados que podemos armazenar',
    'legal.privacy.data.item1': 'IDs do servidor (guild), canal e mensagem para reabrir e atualizar eventos/overview.',
    'legal.privacy.data.item2': 'Dados do evento (título, descrição, horários, tipo, limites, canal de voz opcional).',
    'legal.privacy.data.item3': 'Inscrições no evento (ID do usuário e nome exibido, classe/role escolhidos).',
    'legal.privacy.data.item4': 'IDs de cargos selecionados para ping (quando usados no /create).',

    'legal.privacy.use.title': 'Como usamos esses dados',
    'legal.privacy.use.item1': 'Publicar e atualizar embeds de eventos e o overview do servidor.',
    'legal.privacy.use.item2': 'Aplicar limites de vagas e gerenciamento de lista (Tank/Healer/DPS/Bench/Absence).',
    'legal.privacy.use.item3': 'Enviar DMs relacionadas ao evento (roleplay/atualizações), quando permitido.',

    'legal.privacy.retention.title': 'Retenção',
    'legal.privacy.retention.body': 'Os dados são mantidos enquanto o evento existir/for necessário para o overview. Ao apagar a mensagem do evento ou remover o evento, os dados correspondentes podem ser removidos.',

    'legal.privacy.sharing.title': 'Compartilhamento',
    'legal.privacy.sharing.body': 'Não vendemos dados. Os dados ficam no ambiente onde o bot está hospedado e são usados apenas para operar o bot no seu servidor.',

    'legal.privacy.security.title': 'Segurança',
    'legal.privacy.security.body': 'Adotamos medidas razoáveis para reduzir perda acidental, mas nenhum sistema é 100% seguro.',

    'legal.privacy.rights.title': 'Seus direitos',
    'legal.privacy.rights.body': 'Você pode solicitar a remoção de inscrições relacionadas a eventos por meio da equipe do servidor ou do responsável pela hospedagem do bot.',

    'legal.privacy.contact.title': 'Contato',
    'legal.privacy.contact.body': 'Para dúvidas/solicitações, use o canal de suporte do projeto (repositório) ou fale com o administrador do servidor onde o bot está rodando.',

    'legal.terms.title': 'Termos de Serviço',
    'legal.terms.updated': 'Última atualização: 07/01/2026',

    'legal.terms.acceptance.title': 'Aceitação',
    'legal.terms.acceptance.body': 'Ao usar o bot, você concorda com estes Termos.',

    'legal.terms.usage.title': 'Uso permitido',
    'legal.terms.usage.body': 'Você deve usar o bot de acordo com as regras do seu servidor e sem abusar de funcionalidades (spam, assédio, etc.).',

    'legal.terms.discord.title': 'Discord',
    'legal.terms.discord.body': 'O uso do bot também está sujeito aos termos e políticas do Discord.',

    'legal.terms.availability.title': 'Disponibilidade',
    'legal.terms.availability.body': 'O bot pode ficar indisponível por manutenção, falhas ou alterações na API do Discord.',

    'legal.terms.liability.title': 'Limitação de responsabilidade',
    'legal.terms.liability.body': 'O bot é fornecido “como está”, sem garantias. Na medida permitida por lei, não nos responsabilizamos por perdas decorrentes do uso.',

    'legal.terms.changes.title': 'Mudanças',
    'legal.terms.changes.body': 'Podemos atualizar estes Termos e a Política de Privacidade. A data de “Última atualização” indica a versão vigente.',

    'footer.privacy': 'Privacidade',
    'footer.terms': 'Termos',
    'footer.discord': 'Discord',
    'footer.credit': 'Criado por Irmão do Edu (Lucas)',
  },
  en: {
    'app.name': 'The Tavernkeeper',
    'nav.home': 'Home',
    'nav.privacy': 'Privacy Policy',
    'nav.terms': 'Terms of Service',
    'nav.discord': 'Discord',
    'nav.language': 'Language',

    'home.title': 'The simplest way to organize raids on Discord',
    'home.subtitle': 'Create Neverwinter events, manage role slots, and keep everything updated with a server overview.',
    'home.hero.roleplayTitle': 'The Innkeeper calls',
    'home.hero.roleplayBody': 'Step into the tavern, gather your party, and show up — Tavernkeeper sets the table (Tank/Healer/DPS) and summons adventurers at the right time.',
    'home.hero.knownAs': 'Known in-game as Irmão do Edu (Lucas)',
    'home.hero.joinDiscord': 'Join the official Discord',

    'home.features.title': 'What the bot does',
    'home.features.events': 'Creates Trial (10) and Dungeon (5) events via a form (modal).',
    'home.features.roles': 'Role slot limits for Tank/Healer/DPS with Bench and Absence lists.',
    'home.features.scheduled': 'Attempts to create a Discord Scheduled Event with date/time.',
    'home.features.overview': 'Keeps an “Overview” message listing all events in the chosen channel.',
    'home.features.admin': '“Manage” panel for admins to move users, edit details, and relocate the event.',

    'home.howto.title': 'How to use',
    'home.howto.step1': 'Use /create to open the event creation form.',
    'home.howto.step2': 'After posting, click Tank/Heal/DPS and select your class.',
    'home.howto.step3': 'If the role is full, you will be placed on Bench automatically.',
    'home.howto.step4': 'Use /overview to post/update the server overview in a channel.',

    'home.commands.title': 'Commands',
    'home.commands.create': '/create — opens the form and posts the event with signup buttons.',
    'home.commands.overview': '/overview — posts/updates the event overview in the channel.',
    'home.commands.copy': 'Copy',
    'home.commands.copied': 'Copied!',

    'home.buttons.title': 'Event buttons',
    'home.buttons.tank': 'Tank — join as Tank (by selecting a Tank class).',
    'home.buttons.heal': 'Heal — join as Healer (by selecting a Healer class).',
    'home.buttons.dps': 'Dps — join as DPS (by selecting a DPS class).',
    'home.buttons.bench': 'Bench — move to reserve (or join reserve directly).',
    'home.buttons.absence': 'Absence — mark absence.',
    'home.buttons.leave': 'Leave — leave the event.',
    'home.buttons.manage': 'Manage — admin panel (move users, edit, move event).',

    'legal.privacy.title': 'Privacy Policy',
    'legal.privacy.updated': 'Last updated: 2026-01-07',
    'legal.privacy.summary': 'This policy explains what data the bot processes to operate and how that data is used.',

    'legal.privacy.data.title': 'Data we may store',
    'legal.privacy.data.item1': 'Server (guild), channel, and message IDs to restore and update events/overview.',
    'legal.privacy.data.item2': 'Event data (title, description, timestamps, type, limits, optional voice channel).',
    'legal.privacy.data.item3': 'Event signups (user ID and display name, selected class/role).',
    'legal.privacy.data.item4': 'Role IDs selected for pings (when used in /create).',

    'legal.privacy.use.title': 'How we use this data',
    'legal.privacy.use.item1': 'Post and update event embeds and the server overview.',
    'legal.privacy.use.item2': 'Enforce role limits and list management (Tank/Healer/DPS/Bench/Absence).',
    'legal.privacy.use.item3': 'Send event-related DMs (roleplay/updates), when allowed.',

    'legal.privacy.retention.title': 'Retention',
    'legal.privacy.retention.body': 'Data is kept while the event exists/is needed for the overview. When the event message is deleted or the event is removed, related data may be removed.',

    'legal.privacy.sharing.title': 'Sharing',
    'legal.privacy.sharing.body': 'We do not sell data. Data stays in the environment where the bot is hosted and is used only to operate the bot in your server.',

    'legal.privacy.security.title': 'Security',
    'legal.privacy.security.body': 'We take reasonable measures to reduce accidental loss, but no system is 100% secure.',

    'legal.privacy.rights.title': 'Your choices',
    'legal.privacy.rights.body': 'You can request removal of event-related signups through the server staff or the person hosting the bot.',

    'legal.privacy.contact.title': 'Contact',
    'legal.privacy.contact.body': 'For questions/requests, use the project support channel (repository) or contact the admin of the server running the bot.',

    'legal.terms.title': 'Terms of Service',
    'legal.terms.updated': 'Last updated: 2026-01-07',

    'legal.terms.acceptance.title': 'Acceptance',
    'legal.terms.acceptance.body': 'By using the bot, you agree to these Terms.',

    'legal.terms.usage.title': 'Acceptable use',
    'legal.terms.usage.body': 'You must use the bot according to your server rules and without abusing features (spam, harassment, etc.).',

    'legal.terms.discord.title': 'Discord',
    'legal.terms.discord.body': 'Using the bot is also subject to Discord’s terms and policies.',

    'legal.terms.availability.title': 'Availability',
    'legal.terms.availability.body': 'The bot may become unavailable due to maintenance, failures, or Discord API changes.',

    'legal.terms.liability.title': 'Limitation of liability',
    'legal.terms.liability.body': 'The bot is provided “as is”, without warranties. To the extent permitted by law, we are not liable for losses arising from use.',

    'legal.terms.changes.title': 'Changes',
    'legal.terms.changes.body': 'We may update these Terms and the Privacy Policy. The “Last updated” date indicates the current version.',

    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.discord': 'Discord',
    'footer.credit': 'Created by Irmão do Edu (Lucas)',
  },
}

export function detectLanguage(): Language {
  const stored = localStorage.getItem('ttk.lang')
  if (stored === 'pt-BR' || stored === 'en') return stored

  const browser = navigator.language || ''
  return browser.toLowerCase().startsWith('pt') ? 'pt-BR' : 'en'
}

export function t(lang: Language, key: I18nKey): string {
  return translations[lang][key] ?? translations[DEFAULT_LANGUAGE][key] ?? key
}
