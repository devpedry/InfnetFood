export const mockUser = {
  name: 'Tom Jobim', //um dos reis da Bossa Nova
  email: 'devpedry@email.com',
};

export const categories = [
  { id: '1', title: 'Lanches', emoji: '🍔' },
  { id: '2', title: 'Bebidas', emoji: '🥤' },
  { id: '3', title: 'Sobremesas', emoji: '🍰' },
  { id: '4', title: 'Pratos', emoji: '🍛' },
];

export const products = [
  {
    id: '1',
    categoryId: '1',
    name: 'Hambúrguer Clássico',
    description: 'Pão, carne, queijo, alface e tomate.',
    price: 24.9,
    image: 'https://ogimg.infoglobo.com.br/in/24620523-642-240/FT1086A/760/Hamburgueria-Bob-BeefClassico-BurgerFoto-PFZ-StudioNorma-Lima.jpg',
  },
  {
    id: '2',
    categoryId: '1',
    name: 'XIS GAUCHO', //recomendo o senhor (professor) provar quando tiver a chance!
    description: 'Xis recheado com carne, queijo, ovo, maionese e bastante sabor.',
    price: 29.9,
    image: 'https://www.comidaereceitas.com.br/img/sizeswp/1200x675/2024/09/lanche-gostoso.jpg',
  },
  {
    id: '3',
    categoryId: '2',
    name: 'Refrigerante Lata',
    description: '350ml gelado (trincando).',
    price: 6.5,
    image: 'https://storage.deliveryvip.com.br/ZLYOgl3JqUPjEb1h1mMI_AECKtbzDGFhnOqH-99YgmA/s:400:0/Z3M6Ly9kZWxpdmVy/eXZpcC9qaHlwN2s1/a2c3dHNwemRnMDQy/eGl2MTNnMWF0',
  },
  {
    id: '4',
    categoryId: '2',
    name: 'Suco Natural',
    description: 'Suco natural! Sabores: Laranja, abacaxi, uva',
    price: 9.9,
    image: 'https://www.academiaassai.com.br/sites/default/files/styles/noticia_1020x640/public/sucos_naturais_capa.jpg?itok=MThhZZOC',
  },
  {
    id: '5',
    categoryId: '3',
    name: 'Brownie',
    description: 'Brownie com calda de chocolate.',
    price: 14.9,
    image: 'https://www.daninoce.com.br/wp-content/uploads/2016/09/receita-dani-noce-brownie-nutella-bigode-2.jpg',
  },
  {
    id: '6',
    categoryId: '3',
    name: 'Torta',
    description: 'Torta de bolacha Maria com sabor caseiro.',
    price: 30.9,
    image: 'https://i.ytimg.com/vi/kDr93zfK3lI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCMRDUhmNrDgk77q2efzU0CH76Yjw',
  },
  {
    id: '7',
    categoryId: '4',
    name: 'Alaminuta',
    description: 'Arroz, feijão, ovo,, salada, carne e fritas.',
    price: 60.9,
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhqOjqW_ikoGXstJxfzcpoWimOOtnTFfCzwhydXWNyxELHucVV8zs2dGvtfq-mVHQU-142n8w29PO8kLxc8-0mkVbCKb2gYlCOACNRH_HRED0ee0IYm-fYwraU2BeLlz3yBm3ZUsH-QwbE/s1600/foto.JPG',
  },
  {
    id: '8',
    categoryId: '4',
    name: 'Lasanha',
    description: 'Lasanha à bolonhesa individual.',
    price: 31.5,
    image: 'https://guiadacozinha.com.br/wp-content/uploads/2014/01/lasanha-bolonhesa-na-pressao.jpg',
  },
];

export const initialOrders = [
  {
    id: 'PED-1001',
    itemsCount: 2,
    total: 41.4,
    status: 'Em preparo',
  },
  {
    id: 'PED-1002',
    itemsCount: 1,
    total: 24.9,
    status: 'Entregue',
  },
];

export const restaurants = [
  { id: '1', name: 'Rio Burger', address: 'Rua da Carioca, 120 - Centro', menuItem: 'Burger artesanal', top: '20%', left: '24%' },
  { id: '2', name: 'Sabor do Centro', address: 'Av. Rio Branco, 88 - Centro', menuItem: 'Prato executivo', top: '26%', left: '42%' },
  { id: '3', name: 'Doce Carioca', address: 'Rua do Ouvidor, 50 - Centro', menuItem: 'Cheesecake', top: '32%', left: '60%' },
  { id: '4', name: 'Bistrô da Lapa', address: 'Rua da Lapa, 105 - Centro', menuItem: 'Lasanha', top: '48%', left: '20%' },
  { id: '5', name: 'Point do Suco', address: 'Rua Primeiro de Março, 200 - Centro', menuItem: 'Suco natural', top: '44%', left: '48%' },
  { id: '6', name: 'Café Histórico', address: 'Praça XV, 10 - Centro', menuItem: 'Café e brownie', top: '18%', left: '68%' },
  { id: '7', name: 'Grill Central', address: 'Rua Sete de Setembro, 320 - Centro', menuItem: 'Churrasco executivo', top: '58%', left: '40%' },
  { id: '8', name: 'Lanche Expresso', address: 'Rua da Assembleia, 77 - Centro', menuItem: 'X-Bacon', top: '64%', left: '65%' },
  { id: '9', name: 'Sobremesa Mix', address: 'Rua Buenos Aires, 91 - Centro', menuItem: 'Brownie com sorvete', top: '72%', left: '26%' },
  { id: '10', name: 'Bebidas RJ', address: 'Av. Presidente Vargas, 144 - Centro', menuItem: 'Refrigerantes e sucos', top: '74%', left: '55%' },
];