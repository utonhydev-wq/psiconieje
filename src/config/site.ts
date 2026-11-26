export const SITE_CONFIG = {
  name: 'Niéje Pino',
  role: 'Psicóloga de mulheres',
  crp: 'CRP 06/165628',
  location: 'Piedade/SP',
  serviceMode: 'Presencial e on-line',
  tagline: 'Fazer por si mesma o que mais ninguém pode fazer!',
  introText:
    'Um espaço de acolhimento, escuta e cuidado, onde você pode olhar para si mesma, reconhecer suas necessidades e construir novos caminhos.',

  // Para adicionar a fotografia profissional posteriormente, basta inserir o caminho
  // (ex: '/assets/nieje-pino.jpg') nesta propriedade.
  professionalPhotoUrl: '' as string,

  contact: {
    phoneDisplay: '(15) 99167-4980',
    phoneRaw: '5515991674980',
    whatsappMessage:
      'Gostaria de saber mais sobre os atendimentos, valores das sessões e disponibilidade de horários para agendamento. 🌸',
    whatsappUrl: `https://wa.me/5515991674980?text=${encodeURIComponent(
      'Gostaria de saber mais sobre os atendimentos, valores das sessões e disponibilidade de horários para agendamento. 🌸'
    )}`,
  },

  social: {
    instagram: {
      handle: '@psico_nieje',
      url: 'https://www.instagram.com/psico_nieje/',
      bioLine1: 'Psicóloga de mulheres | CRP 06/165628',
      bioLine2: 'Piedade/SP | Atendimento on-line.',
    },
    tiktok: {
      handle: '@psico_nieje',
      url: 'https://www.tiktok.com/@psico_nieje',
      description: 'Reflexões sobre autocuidado, acolhimento e bem-estar feminino.',
    },
  },

  maps: {
    shareUrl: 'https://share.google/zy0dpExTtat5cfvR9',
    cityEmbedUrl:
      'https://maps.google.com/maps?q=Piedade,+SP,+Brasil&t=&z=13&ie=UTF8&iwloc=&output=embed',
  },

  reviews: {
    googleWriteReviewUrl:
      'https://search.google.com/local/writereview?placeid=ChIJHa9Y529_z5QRlPtYbAwKUJ4',
  },

  ebook: {
    sectionTitle: 'E-book gratuito',
    sectionSubtitle:
      'Um material especial para você. Acesse gratuitamente e faça sua leitura.',
    documentTitle: 'Aprendendo a me acolher — Todo Dia',
    // Arquivo PDF hospedado diretamente no projeto
    pdfUrl: '/assets/aistudio/Aprendendo_a_me_acolher_9be63f27.pdf',
    // Opcional: caso deseje usar um iframe do Google Drive futuramente,
    // preencha a URL no formato https://drive.google.com/file/d/ID_DO_ARQUIVO/preview
    googleDrivePreviewUrl: '' as string,
    googleDriveViewUrl: '' as string,
    chapters: [
      { number: '01', title: 'Tenho que me amar todos os dias?', page: 3 },
      { number: '02', title: 'Então, sou minha amiga?', page: 6 },
      { number: '03', title: 'Me aceito, me transformo.', page: 9 },
    ],
  },
} as const;
