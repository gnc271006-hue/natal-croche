export const CHECKOUT_URL = 'https://pay.kiwify.com.br/kLF1cHZ';

export const PRODUCT_INFO = {
  name: '20 Apliques de Crochê Natalino',
  originalPrice: 'R$ 77,50',
  price: 'R$ 27,90',
  format: 'Material digital em PDF',
  delivery: 'Acesso imediato após a confirmação do pagamento',
  warranty: '7 dias',
  disclaimer:
    'Este é um produto digital. Nenhuma peça física, material de crochê ou produto impresso será enviado pelos Correios.',
};

export const MAIN_IMAGE = {
  src: '/gallery/Gemini_Generated_Image_ccwnlmccwnlmccwn.jpeg',
  alt: 'Coleção 20 Apliques de Crochê Natalino em PDF com exemplos dos apliques natalinos',
};

export interface GalleryImageItem {
  id: string;
  title: string;
  src: string;
  subtitle: string;
}

export const GALLERY_IMAGES: GalleryImageItem[] = [
  {
    id: 'foto-arvore',
    title: 'Árvore de Natal em Crochê',
    src: '/gallery/Gemini_Generated_Image_cugxv0cugxv0cugx (3).jpeg',
    subtitle: 'Aplique pronto com estrelinhas e detalhes bordados',
  },
  {
    id: 'arvore',
    title: 'Árvore de Natal em Camadas',
    src: '/gallery/Code_Generated_Image (5).jpeg',
    subtitle: 'Ficha ilustrada com materiais e passo a passo',
  },
  {
    id: 'foto-meia',
    title: 'Meia de Natal em Crochê',
    src: '/gallery/Gemini_Generated_Image_cugxv0cugxv0cugx (2).jpeg',
    subtitle: 'Peça artesanal finalizada com punho creme',
  },
  {
    id: 'meia',
    title: 'Meia de Natal',
    src: '/gallery/Code_Generated_Image (4).jpeg',
    subtitle: 'Instruções detalhadas e dica de acabamento',
  },
  {
    id: 'foto-bolinha',
    title: 'Bolinha de Natal em Crochê',
    src: '/gallery/Gemini_Generated_Image_cugxv0cugxv0cugx (5).jpeg',
    subtitle: 'Enfeite natalino pronto para presentear',
  },
  {
    id: 'enfeite',
    title: 'Enfeite de Natal',
    src: '/gallery/Code_Generated_Image (3).jpeg',
    subtitle: 'Guia completo com montagem da tampa e alça',
  },
  {
    id: 'foto-bengala',
    title: 'Bengala Doce em Crochê',
    src: '/gallery/Gemini_Generated_Image_cugxv0cugxv0cugx (4).jpeg',
    subtitle: 'Lembrancinha artesanal com etiqueta kraft',
  },
  {
    id: 'bengala',
    title: 'Bengala Doce Listrada',
    src: '/gallery/Code_Generated_Image (1).jpeg',
    subtitle: 'Troca de cores e curvas em carreiras planas',
  },
  {
    id: 'foto-gorro',
    title: 'Gorro de Papai Noel em Crochê',
    src: '/gallery/Gemini_Generated_Image_cugxv0cugxv0cugx (1).jpeg',
    subtitle: 'Aplique natalino pronto com pompom',
  },
  {
    id: 'gorro',
    title: 'Gorro de Papai Noel',
    src: '/gallery/Code_Generated_Image (9).jpeg',
    subtitle: 'Passo a passo com aba creme e pompom',
  },
  {
    id: 'foto-gengibre',
    title: 'Boneco de Gengibre em Crochê',
    src: '/gallery/Gemini_Generated_Image_cugxv0cugxv0cugx.jpeg',
    subtitle: 'Peça finalizada com detalhes em ponto bordado',
  },
  {
    id: 'gengibre',
    title: 'Boneco de Gengibre',
    src: '/gallery/Code_Generated_Image (10).jpeg',
    subtitle: 'Construção contínua e detalhes bordados',
  },
  {
    id: 'coroa',
    title: 'Coroa de Frutas Vermelhas',
    src: '/gallery/Code_Generated_Image (7).jpeg',
    subtitle: 'Guirlanda com folhas e frutinhas aplicadas',
  },
  {
    id: 'luva',
    title: 'Luva de Inverno',
    src: '/gallery/Code_Generated_Image (6).jpeg',
    subtitle: 'Modelagem do polegar e punho texturizado',
  },
];

export const TWENTY_MODELS: string[] = [
  'Árvore de Natal',
  'Meia natalina',
  'Estrela',
  'Bolinha de Natal',
  'Bengala doce',
  'Floco de neve',
  'Gorro de Papai Noel',
  'Presente',
  'Boneco de gengibre',
  'Coroa de frutas vermelhas',
  'Luva',
  'Ramo de azevinho',
  'Sino',
  'Rena',
  'Boneco de neve',
  'Anjo',
  'Vela',
  'Robin',
  'Flor de poinsétia',
  'Trenó',
];

export const COLLECTION_GROUPS = [
  {
    title: 'Ícones Tradicionais',
    items: 'Árvore de Natal, Estrela, Bolinha de Natal, Sino e Vela',
    description:
      'Símbolos clássicos que funcionam em enfeites de árvore, guirlandas, panos de copa e trilhos de mesa.',
  },
  {
    title: 'Personagens & Figuras Festivas',
    items: 'Gorro de Papai Noel, Boneco de gengibre, Rena, Boneco de neve e Anjo',
    description:
      'Peças charmosas para personalizar meias natalinas, lembrancinhas infantis e embalagens especiais.',
  },
  {
    title: 'Doces, Presentes & Inverno',
    items: 'Meia natalina, Bengala doce, Presente, Luva, Floco de neve e Trenó',
    description:
      'Detalhes delicados para cartões artesanais, marcadores de página, sacolas e peças decorativas.',
  },
  {
    title: 'Elementos Botânicos & Natureza',
    items: 'Coroa de frutas vermelhas, Ramo de azevinho, Robin e Flor de poinsétia',
    description:
      'Motivos inspirados na natureza invernal para composições elegantes e acabamentos sofisticados.',
  },
];

export const BONUSES = [
  {
    badge: 'BÔNUS 1',
    title: 'Kit de cartões e etiquetas "feito à mão com carinho", para imprimir.',
    description:
      'Material pronto para imprimir e utilizar na apresentação das suas peças artesanais, valorizando cada presente ou lembrancinha feita por você.',
    originalPrice: 'R$ 19,90',
  },
  {
    badge: 'BÔNUS 2',
    title: 'Como unir as peças: acabamento e montagem.',
    description:
      'Material complementar com orientações práticas para unir as partes dos apliques, esconder fios e realizar um acabamento limpo na montagem.',
    originalPrice: 'R$ 15,70',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'O que está incluído na coleção?',
    answer:
      'A coleção inclui o material digital em PDF com 20 modelos de apliques de crochê natalino, além de 2 bônus: o Kit de cartões e etiquetas "feito à mão com carinho" para imprimir e o material complementar "Como unir as peças: acabamento e montagem".',
  },
  {
    question: 'Quais são os 20 modelos disponíveis?',
    answer:
      'Estão incluídos: 1. Árvore de Natal, 2. Meia natalina, 3. Estrela, 4. Bolinha de Natal, 5. Bengala doce, 6. Floco de neve, 7. Gorro de Papai Noel, 8. Presente, 9. Boneco de gengibre, 10. Coroa de frutas vermelhas, 11. Luva, 12. Ramo de azevinho, 13. Sino, 14. Rena, 15. Boneco de neve, 16. Anjo, 17. Vela, 18. Robin, 19. Flor de poinsétia e 20. Trenó.',
  },
  {
    question: 'Como recebo o material?',
    answer:
      'A entrega é 100% digital. Assim que o pagamento for confirmado pela plataforma Kiwify, você recebe acesso imediato para baixar seus arquivos em PDF.',
  },
  {
    question: 'O produto é físico?',
    answer:
      'Não. Este é um produto exclusivamente digital em formato PDF. Nenhuma peça de crochê pronta, material físico ou livro impresso será enviado pelos Correios.',
  },
  {
    question: 'Preciso comprar os materiais de crochê separadamente?',
    answer:
      'Sim. Como o produto é um guia digital em PDF, os fios, agulhas, tesoura e demais materiais necessários para crochetar os apliques devem ser providenciados separadamente.',
  },
  {
    question: 'Os bônus estão incluídos?',
    answer:
      'Sim. Ao adquirir a coleção por R$ 27,90, você recebe tanto os 20 modelos de apliques quanto os dois bônus (Kit de cartões e etiquetas para imprimir e o guia complementar de acabamento e montagem).',
  },
  {
    question: 'Posso acessar o PDF pelo celular?',
    answer:
      'Sim. Os arquivos estão em formato PDF e podem ser abertos e consultados diretamente no celular, tablet ou computador utilizando qualquer leitor compatível com PDF.',
  },
  {
    question: 'Como funciona a garantia de 7 dias?',
    answer:
      'Você conta com 7 dias de garantia a partir da confirmação da compra para avaliar todo o material. Caso não fique satisfeito, basta solicitar o reembolso dentro do prazo de 7 dias.',
  },
];
