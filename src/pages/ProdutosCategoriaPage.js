import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import CardProduto from '../components/CardProduto';
import BtnGoBack from '../components/BtnGoBack';

const PRODUTOS = [
  // --- Restaurantes (categoriaId: '1') ---
  {
    id: '1',
    categoriaId: '1',
    loja: 'Hamburgueria ABC',
    nome: 'X-Burguer Tradicional',
    descricao:
      'Pão brioche, hambúrguer de 160g, queijo prato e maionese da casa.',
    preco: 25.9,
    imagem:
      'https://static.ifood-static.com.br/image/upload/t_medium/pratos/f6407a41-9995-4a50-be14-14f70e093ca0/202601102159_UN1K_.jpeg',
  },
  {
    id: '2',
    categoriaId: '1',
    loja: 'Pizzaria Bella',
    nome: 'Pizza Margherita',
    descricao:
      'Pizza Artesanal - Muçarela e Bacon (Tamanho G - 8 fatias) Sabor irresistível em cada mordida! Nossa pizza artesanal é feita com massa leve, molho de tomate caseiro, generosa camada de queijo muçarela derretido e bacon, finalizada com um toque especial de orégano. Uma explosão de sabor para os amantes de pizza! Ideal para compartilhar (ou não ).',
    preco: 45.0,
    imagem:
      'https://static.ifood-static.com.br/image/upload/t_medium/pratos/5d230db4-3ccf-4107-a89b-13638aff44bc/202506041902_N14C_i.jpg',
  },
  {
    id: '3',
    categoriaId: '1',
    loja: 'Sushi Express',
    nome: 'Combo Salmão (12 peças)',
    descricao: '4 uramakis, 4 niguiris e 4 sashimis de salmão fresco.',
    preco: 38.5,
    imagem:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrfTQM3nIsZksgN0SiNDCDUl3KcMcPeJTdXQ&s',
  },
  {
    id: '4',
    categoriaId: '1',
    loja: 'Cantina Italiana',
    nome: 'Lasanha à Bolonhesa',
    descricao:
      'Massa artesanal intercalada com muito queijo e molho bolonhesa.',
    preco: 32.9,
    imagem:
      'https://guiadacozinha.com.br/wp-content/uploads/2014/01/lasanha-bolonhesa-na-pressao.jpg',
  },
  {
    id: '5',
    categoriaId: '1',
    loja: 'Açai do Bom',
    nome: 'Açaí Tradicional 500ml',
    descricao:
      'Açaí batido com xarope de guaraná, acompanhado de granola e banana.',
    preco: 18.0,
    imagem:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAaWtl0CJcRrNX4Mgw5x43J0kHwdEZbxx1RQ&s',
  },
  {
    id: '6',
    categoriaId: '1',
    loja: 'Hamburgueria',
    nome: 'Batata Frita com Cheddar',
    descricao:
      'Porção de batatas fritas crocantes com cheddar cremoso e bacon.',
    preco: 15.9,
    imagem:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS32SXFNlw1BHrpYJ-gGqm4mkLw53NkA9FcVg&s',
  },
  {
    id: '7',
    categoriaId: '1',
    loja: 'Saladas Fit',
    nome: 'Salada de Frango Grelhado',
    descricao:
      'Mix de folhas verdes, tomate cereja, cenoura ralada e frango em cubos.',
    preco: 22.5,
    imagem:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr8vDk7nrVOESmiM0LbiBqdi8XJxTHRZzxdQ&s',
  },

  // --- Mercado (categoriaId: '2') ---
  {
    id: '8',
    categoriaId: '2',
    loja: 'Supermercado Extra',
    nome: 'Arroz Branco 5kg',
    descricao: 'Arroz agulhinha tipo 1, grãos selecionados.',
    preco: 24.9,
    imagem: 'https://cdn-icons-png.flaticon.com/512/2515/2515150.png',
  },
  {
    id: '9',
    categoriaId: '2',
    loja: 'Supermercado Extra',
    nome: 'Feijão Carioca 1kg',
    descricao: 'Feijão carioca tipo 1, rápido cozimento.',
    preco: 8.5,
    imagem: 'https://cdn-icons-png.flaticon.com/512/5766/5766863.png',
  },
  {
    id: '10',
    categoriaId: '2',
    loja: 'Mercadinho do Bairro',
    nome: 'Leite Integral 1L',
    descricao: 'Leite UHT integral, rico em cálcio.',
    preco: 5.2,
    imagem: 'https://cdn-icons-png.flaticon.com/512/869/869675.png',
  },
  {
    id: '11',
    categoriaId: '2',
    loja: 'Hortifruti Frescor',
    nome: 'Maçã Gala (1kg)',
    descricao: 'Maçãs frescas e doces, ideais para o lanche.',
    preco: 9.9,
    imagem: 'https://cdn-icons-png.flaticon.com/512/415/415682.png',
  },
  {
    id: '12',
    categoriaId: '2',
    loja: 'Supermercado Extra',
    nome: 'Sabão em Pó 1kg',
    descricao: 'Sabão em pó para roupas brancas e coloridas.',
    preco: 12.3,
    imagem: 'https://cdn-icons-png.flaticon.com/512/2857/2857416.png',
  },
  {
    id: '13',
    categoriaId: '2',
    loja: 'Padaria Pão Quente',
    nome: 'Pão de Forma Tradicional',
    descricao: 'Pão de forma macio, pacote com 500g.',
    preco: 7.8,
    imagem: 'https://cdn-icons-png.flaticon.com/512/3224/3224647.png',
  },

  // --- Bebidas (categoriaId: '3') ---
  {
    id: '14',
    categoriaId: '3',
    loja: 'Adega Express',
    nome: 'Refrigerante Cola 2L',
    descricao: 'Refrigerante sabor cola, garrafa PET 2 Litros.',
    preco: 9.5,
    imagem: 'https://cdn-icons-png.flaticon.com/512/2405/2405597.png',
  },
  {
    id: '15',
    categoriaId: '3',
    loja: 'Adega Express',
    nome: 'Cerveja Pilsen Lata 350ml',
    descricao: 'Cerveja clara e refrescante. Venda proibida para menores.',
    preco: 3.5,
    imagem: 'https://cdn-icons-png.flaticon.com/512/3132/3132684.png',
  },
  {
    id: '16',
    categoriaId: '3',
    loja: 'Distribuidora Gelada',
    nome: 'Água Mineral sem Gás 1,5L',
    descricao: 'Água mineral natural, fonte cristalina.',
    preco: 3.0,
    imagem: 'https://cdn-icons-png.flaticon.com/512/3100/3100554.png',
  },
  {
    id: '17',
    categoriaId: '3',
    loja: 'Vinhos & Cia',
    nome: 'Vinho Tinto Seco 750ml',
    descricao: 'Vinho tinto encorpado com notas de frutas vermelhas.',
    preco: 45.9,
    imagem: 'https://cdn-icons-png.flaticon.com/512/2983/2983804.png',
  },
  {
    id: '18',
    categoriaId: '3',
    loja: 'Adega Express',
    nome: 'Suco de Laranja Integral 1L',
    descricao: 'Suco 100% fruta, sem adição de açúcares.',
    preco: 14.5,
    imagem: 'https://cdn-icons-png.flaticon.com/512/3050/3050117.png',
  },
  {
    id: '19',
    categoriaId: '3',
    loja: 'Distribuidora Gelada',
    nome: 'Gin London Dry 750ml',
    descricao: 'Gin clássico para preparar seus drinks favoritos.',
    preco: 89.9,
    imagem: 'https://cdn-icons-png.flaticon.com/512/2405/2405586.png',
  },

  // --- Farmácia (categoriaId: '4') ---
  {
    id: '20',
    categoriaId: '4',
    loja: 'Drogaria Saúde',
    nome: 'Analgésico 500mg',
    descricao: 'Caixa com 10 comprimidos para dores leves a moderadas.',
    preco: 6.9,
    imagem: 'https://cdn-icons-png.flaticon.com/512/875/875560.png',
  },
  {
    id: '21',
    categoriaId: '4',
    loja: 'Drogaria Saúde',
    nome: 'Xarope para Tosse 120ml',
    descricao: 'Alívio rápido para tosse seca e irritativa.',
    preco: 22.0,
    imagem: 'https://cdn-icons-png.flaticon.com/512/3004/3004414.png',
  },
  {
    id: '22',
    categoriaId: '4',
    loja: 'Farma Bem',
    nome: 'Shampoo Anticaspa 200ml',
    descricao: 'Controle diário da caspa com frescor prolongado.',
    preco: 18.5,
    imagem: 'https://cdn-icons-png.flaticon.com/512/2553/2553642.png',
  },
  {
    id: '23',
    categoriaId: '4',
    loja: 'Farma Bem',
    nome: 'Sabonete Líquido Neutro 250ml',
    descricao: 'Limpeza suave para todos os tipos de pele.',
    preco: 14.9,
    imagem: 'https://cdn-icons-png.flaticon.com/512/3228/3228643.png',
  },
  {
    id: '24',
    categoriaId: '4',
    loja: 'Drogaria Saúde',
    nome: 'Desodorante Aerosol',
    descricao: 'Proteção antitranspirante por 48 horas.',
    preco: 16.2,
    imagem: 'https://cdn-icons-png.flaticon.com/512/2553/2553655.png',
  },
  {
    id: '25',
    categoriaId: '4',
    loja: 'Drogaria Vida',
    nome: 'Fralda Descartável Tam G',
    descricao: 'Pacote mega com 40 unidades, até 12h de absorção.',
    preco: 54.9,
    imagem: 'https://cdn-icons-png.flaticon.com/512/3132/3132800.png',
  },

  // --- Pet Shop (categoriaId: '5') ---
  {
    id: '26',
    categoriaId: '5',
    loja: 'Mundo Pet',
    nome: 'Ração para Cães Adultos 15kg',
    descricao: 'Ração premium sabor carne e frango para cães de médio porte.',
    preco: 139.9,
    imagem: 'https://cdn-icons-png.flaticon.com/512/2111/2111664.png',
  },
  {
    id: '27',
    categoriaId: '5',
    loja: 'Bicho Feliz',
    nome: 'Areia Higiênica para Gatos 4kg',
    descricao: 'Areia com alto poder de absorção e controle de odores.',
    preco: 18.9,
    imagem: 'https://cdn-icons-png.flaticon.com/512/4814/4814838.png',
  },
  {
    id: '28',
    categoriaId: '5',
    loja: 'Mundo Pet',
    nome: 'Petisco Osso Mastigável',
    descricao: 'Pacote com 5 unidades de ossinhos de couro natural.',
    preco: 12.5,
    imagem: 'https://cdn-icons-png.flaticon.com/512/3408/3408465.png',
  },
  {
    id: '29',
    categoriaId: '5',
    loja: 'Bicho Feliz',
    nome: 'Shampoo para Cães Pelos Claros 500ml',
    descricao: 'Realça a cor natural e hidrata profundamente os fios.',
    preco: 25.0,
    imagem: 'https://cdn-icons-png.flaticon.com/512/2553/2553642.png',
  },
  {
    id: '30',
    categoriaId: '5',
    loja: 'Mundo Pet',
    nome: 'Ração Úmida para Gatos (Sachê)',
    descricao: 'Sachê sabor salmão ao molho, 85g.',
    preco: 3.5,
    imagem: 'https://cdn-icons-png.flaticon.com/512/6406/6406456.png',
  },
  {
    id: '31',
    categoriaId: '5',
    loja: 'Pet & Cia',
    nome: 'Brinquedo Bola com Guizo',
    descricao: 'Bolinha de borracha resistente com guizo interno.',
    preco: 9.9,
    imagem: 'https://cdn-icons-png.flaticon.com/512/1012/1012674.png',
  },
];

export default function ProdutosCategoria({ route, navigation }) {
  const { categoriaId, tituloCategoria } = route.params;

  const produtosFiltrados = PRODUTOS.filter(
    (p) => p.categoriaId === categoriaId
  );

  const renderItem = ({ item }) => (
    <CardProduto
      produto={item}
      onPress={() => navigation.navigate('DetalhesProduto', { produto: item })}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.containerCaminhoCategoria}>
        <BtnGoBack />

        <Text style={styles.textoCaminho}>
          Categorias  >{'  '}
          {
            <Text style={styles.tituloCategoria}>
              {tituloCategoria}
            </Text>
          }
        </Text>
      </View>

      <FlatList
        data={produtosFiltrados}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    padding: 15,
    gap: 20,
  },
  containerCaminhoCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  textoCaminho: {
    fontSize: 16,
    color: '#444',
  },
  tituloCategoria: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EA1E2C',
  }
});
