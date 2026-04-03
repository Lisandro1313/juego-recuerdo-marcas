export type Categoria = 'autos' | 'comida' | 'tecnologia' | 'ropa' | 'bebidas' | 'hogar';

export interface Pregunta {
  id: number;
  categoria: Categoria;
  pista: string;          // descripción o slogan
  emoji: string;          // emoji representativo
  respuestaCorrecta: string;
  opciones: string[];     // 4 opciones incluyendo la correcta
  datoInteresante: string;
}

export const CATEGORIAS_INFO: Record<Categoria, { label: string; emoji: string; color: string }> = {
  autos:       { label: 'Autos',       emoji: '🚗', color: '#E53935' },
  comida:      { label: 'Comida',      emoji: '🍔', color: '#FB8C00' },
  tecnologia:  { label: 'Tecnología',  emoji: '💻', color: '#1E88E5' },
  ropa:        { label: 'Ropa',        emoji: '👕', color: '#8E24AA' },
  bebidas:     { label: 'Bebidas',     emoji: '🥤', color: '#00ACC1' },
  hogar:       { label: 'Hogar',       emoji: '🏠', color: '#43A047' },
};

export const PREGUNTAS: Pregunta[] = [
  // AUTOS
  {
    id: 1, categoria: 'autos',
    pista: '"Lo último en tecnología alemana". Tres letras, autos de lujo con hélice en su logo.',
    emoji: '🚙',
    respuestaCorrecta: 'BMW',
    opciones: ['BMW', 'Audi', 'Mercedes', 'Volkswagen'],
    datoInteresante: 'BMW significa Bayerische Motoren Werke (Fábrica de Motores de Baviera). Fundada en 1916.',
  },
  {
    id: 2, categoria: 'autos',
    pista: '"El auto del pueblo". La marca más vendida de Alemania, su nombre significa "auto del pueblo".',
    emoji: '🚗',
    respuestaCorrecta: 'Volkswagen',
    opciones: ['Volkswagen', 'Opel', 'Ford', 'Renault'],
    datoInteresante: 'Volkswagen fue creada en 1937. El Escarabajo (Beetle) fue uno de los autos más vendidos de la historia.',
  },
  {
    id: 3, categoria: 'autos',
    pista: 'Cuatro aros entrelazados. Marca alemana de autos premium, sinónimo de "escuchar" en latín.',
    emoji: '🏎️',
    respuestaCorrecta: 'Audi',
    opciones: ['Audi', 'BMW', 'Porsche', 'Mercedes'],
    datoInteresante: 'Los cuatro aros de Audi representan la unión de cuatro empresas: Audi, DKW, Horch y Wanderer.',
  },
  {
    id: 4, categoria: 'autos',
    pista: '"Al volante". Marca italiana de autos deportivos, conocida por sus autos rojos de carreras.',
    emoji: '🐎',
    respuestaCorrecta: 'Ferrari',
    opciones: ['Ferrari', 'Lamborghini', 'Maserati', 'Alfa Romeo'],
    datoInteresante: 'Ferrari usa el caballo negro rampante en su escudo, mismo que usaba el piloto Francesco Baracca. Fundada en 1939.',
  },
  {
    id: 5, categoria: 'autos',
    pista: 'La estrella de tres puntas. Marca alemana de autos, buses y camiones de lujo.',
    emoji: '⭐',
    respuestaCorrecta: 'Mercedes-Benz',
    opciones: ['Mercedes-Benz', 'BMW', 'Audi', 'Volvo'],
    datoInteresante: 'La estrella de tres puntas representa el dominio en tierra, mar y aire. Fundada en 1926.',
  },
  {
    id: 6, categoria: 'autos',
    pista: 'El toro enfurecido. Autos deportivos italianos, rival eterno de Ferrari.',
    emoji: '🐂',
    respuestaCorrecta: 'Lamborghini',
    opciones: ['Lamborghini', 'Ferrari', 'Bugatti', 'McLaren'],
    datoInteresante: 'Ferruccio Lamborghini era fabricante de tractores antes de crear sus famosos autos deportivos en 1963.',
  },
  {
    id: 7, categoria: 'autos',
    pista: 'Marca japonesa famosa por su Corolla, el auto más vendido de la historia.',
    emoji: '🚘',
    respuestaCorrecta: 'Toyota',
    opciones: ['Toyota', 'Honda', 'Nissan', 'Mazda'],
    datoInteresante: 'El Toyota Corolla es el auto más vendido de la historia con más de 50 millones de unidades.',
  },

  // COMIDA
  {
    id: 8, categoria: 'comida',
    pista: '"Me encanta". Dos arcos dorados, hamburguesas en todo el mundo, más de 40.000 locales.',
    emoji: '🍟',
    respuestaCorrecta: "McDonald's",
    opciones: ["McDonald's", 'Burger King', 'Wendy\'s', 'KFC'],
    datoInteresante: "McDonald's sirve aproximadamente 69 millones de personas por día en más de 100 países.",
  },
  {
    id: 9, categoria: 'comida',
    pista: '"El coronel". Pollo frito con 11 hierbas y especias secretas, logo con un señor mayor.',
    emoji: '🍗',
    respuestaCorrecta: 'KFC',
    opciones: ['KFC', "McDonald's", 'Popeyes', 'Chick-fil-A'],
    datoInteresante: 'El Coronel Sanders fundó KFC a los 65 años. La receta secreta de las 11 hierbas y especias está guardada en una caja fuerte.',
  },
  {
    id: 10, categoria: 'comida',
    pista: '"Abre la felicidad". Bebida negra gaseosa, la más tomada del mundo, inventada como jarabe medicinal.',
    emoji: '🥤',
    respuestaCorrecta: 'Coca-Cola',
    opciones: ['Coca-Cola', 'Pepsi', 'Dr Pepper', 'Fanta'],
    datoInteresante: 'Coca-Cola fue inventada en 1886 por el farmacéutico John Pemberton en Atlanta, Georgia.',
  },
  {
    id: 11, categoria: 'comida',
    pista: 'Papas fritas en tubo, "una vez que lo abres no puedes parar". Se venden en lata cilíndrica.',
    emoji: '🫙',
    respuestaCorrecta: 'Pringles',
    opciones: ['Pringles', 'Lays', 'Ruffles', 'Cheetos'],
    datoInteresante: 'Las Pringles no son técnicamente papas fritas porque solo contienen 42% de papa. El señor del bigote del logo se llama Julius Pringles.',
  },
  {
    id: 12, categoria: 'comida',
    pista: 'Chocolate suizo en barras, el más vendido del mundo. Nombre que combina leche y chocolate.',
    emoji: '🍫',
    respuestaCorrecta: 'Milka',
    opciones: ['Milka', 'Toblerone', 'Lindt', 'Nestlé'],
    datoInteresante: 'Milka combina las palabras "Milch" (leche) y "Kakao" (cacao) en alemán. La vaca violeta es su símbolo desde 1901.',
  },
  {
    id: 13, categoria: 'comida',
    pista: 'Fideos amarillos que se hacen en 3 minutos. La marca más famosa de fideos instantáneos del mundo.',
    emoji: '🍜',
    respuestaCorrecta: 'Maggi',
    opciones: ['Maggi', 'Knorr', 'La Moderna', 'Nissin'],
    datoInteresante: 'Maggi fue fundada por Julius Maggi en Suiza en 1886. La salsa Maggi es un condimento básico en muchos países.',
  },

  // TECNOLOGÍA
  {
    id: 14, categoria: 'tecnologia',
    pista: 'La manzana mordida. La empresa más valiosa del mundo, creó el iPhone y la Mac.',
    emoji: '🍎',
    respuestaCorrecta: 'Apple',
    opciones: ['Apple', 'Samsung', 'Google', 'Microsoft'],
    datoInteresante: 'Steve Jobs eligió el nombre Apple porque quedaba antes que Atari en la guía telefónica. Fundada en 1976 en un garaje.',
  },
  {
    id: 15, categoria: 'tecnologia',
    pista: 'Ventanas al mundo. El sistema operativo en casi todas las computadoras del planeta.',
    emoji: '💻',
    respuestaCorrecta: 'Microsoft',
    opciones: ['Microsoft', 'Apple', 'IBM', 'Intel'],
    datoInteresante: 'Bill Gates fundó Microsoft en 1975. "Windows" (ventanas) fue el nombre elegido para su sistema operativo en 1985.',
  },
  {
    id: 16, categoria: 'tecnologia',
    pista: '"Don\'t be evil". El buscador más usado del mundo, también tiene Gmail y YouTube.',
    emoji: '🔍',
    respuestaCorrecta: 'Google',
    opciones: ['Google', 'Yahoo', 'Bing', 'DuckDuckGo'],
    datoInteresante: 'Google fue fundado por Larry Page y Sergey Brin en 1998. El nombre viene de "googol", el número 10 elevado a la 100.',
  },
  {
    id: 17, categoria: 'tecnologia',
    pista: 'La pantalla azul más famosa. Red social para conectar con amigos, hoy llamada Meta.',
    emoji: '👥',
    respuestaCorrecta: 'Facebook',
    opciones: ['Facebook', 'Twitter', 'Instagram', 'LinkedIn'],
    datoInteresante: 'Mark Zuckerberg fundó Facebook en 2004 desde su dormitorio en Harvard. Llegó a los 1.000 millones de usuarios en 2012.',
  },
  {
    id: 18, categoria: 'tecnologia',
    pista: 'Marca coreana, pantallas OLED, Galaxy. El mayor rival del iPhone.',
    emoji: '📱',
    respuestaCorrecta: 'Samsung',
    opciones: ['Samsung', 'LG', 'Huawei', 'Sony'],
    datoInteresante: 'Samsung en coreano significa "tres estrellas". Fue fundada en 1938 como empresa de exportación de pescado y frutas.',
  },

  // ROPA
  {
    id: 19, categoria: 'ropa',
    pista: '"Just do it". La marca deportiva más famosa del mundo, con el swoosh como logo.',
    emoji: '👟',
    respuestaCorrecta: 'Nike',
    opciones: ['Nike', 'Adidas', 'Puma', 'Reebok'],
    datoInteresante: 'El logo Nike (swoosh) fue diseñado por Carolyn Davidson en 1971 por 35 dólares. Hoy vale miles de millones.',
  },
  {
    id: 20, categoria: 'ropa',
    pista: 'Las tres rayas. Marca alemana, rival histórico de Nike, fundada por dos hermanos.',
    emoji: '⚽',
    respuestaCorrecta: 'Adidas',
    opciones: ['Adidas', 'Nike', 'Puma', 'New Balance'],
    datoInteresante: 'Adidas fue fundada por Adolf "Adi" Dassler en 1949. Su hermano Rudolf fundó Puma. Los dos hermanos se pelearon y nunca se reconciliaron.',
  },
  {
    id: 21, categoria: 'ropa',
    pista: 'El cocodrilo. Marca francesa de ropa de tenis y polo, inventó la camisa con cuello.',
    emoji: '🐊',
    respuestaCorrecta: 'Lacoste',
    opciones: ['Lacoste', 'Ralph Lauren', 'Tommy Hilfiger', 'Calvin Klein'],
    datoInteresante: 'René Lacoste era apodado "el cocodrilo" por su tenacidad en la cancha. Fundó la marca en 1933.',
  },
  {
    id: 22, categoria: 'ropa',
    pista: 'Jeans azules, el pantalón más famoso del mundo, inventado para los mineros del oro.',
    emoji: '👖',
    respuestaCorrecta: "Levi's",
    opciones: ["Levi's", 'Wrangler', 'Lee', 'Calvin Klein'],
    datoInteresante: "Levi Strauss inventó los jeans en 1873 para los mineros de la fiebre del oro en California. El remache de los bolsillos era para que no se rompieran.",
  },

  // BEBIDAS
  {
    id: 23, categoria: 'bebidas',
    pista: 'La bebida de la "generación siguiente". Rival eterno de Coca-Cola, globo azul en su logo.',
    emoji: '🫧',
    respuestaCorrecta: 'Pepsi',
    opciones: ['Pepsi', 'Coca-Cola', 'RC Cola', '7UP'],
    datoInteresante: 'Pepsi fue originalmente llamada "Brad\'s Drink" en 1893. El nombre Pepsi viene de "pepsin" y "kola nuts".',
  },
  {
    id: 24, categoria: 'bebidas',
    pista: 'Energía en lata azul y plateada, "te da alas". La bebida energizante más vendida del mundo.',
    emoji: '🐂',
    respuestaCorrecta: 'Red Bull',
    opciones: ['Red Bull', 'Monster', 'Rockstar', 'Burn'],
    datoInteresante: 'Red Bull fue creada en 1987 por el austriaco Dietrich Mateschitz, inspirado en una bebida tailandesa llamada Krating Daeng.',
  },
  {
    id: 25, categoria: 'bebidas',
    pista: 'Café italiano en vasitos. Las cápsulas de colores, el café más caro del mundo en casa.',
    emoji: '☕',
    respuestaCorrecta: 'Nespresso',
    opciones: ['Nespresso', 'Illy', 'Lavazza', 'Starbucks'],
    datoInteresante: 'Nespresso fue inventada por Eric Favre de Nestlé en 1986. El sistema de cápsulas tardó 10 años en ser aprobado internamente.',
  },
  {
    id: 26, categoria: 'bebidas',
    pista: '"El café de la sirena". La cadena de cafeterías más grande del mundo, nombre de un libro de Moby Dick.',
    emoji: '🧜',
    respuestaCorrecta: 'Starbucks',
    opciones: ['Starbucks', 'Dunkin', 'Costa Coffee', 'Peet\'s'],
    datoInteresante: 'El nombre Starbucks viene del personaje Starbuck de Moby Dick. La sirena del logo se llama Melusine.',
  },

  // HOGAR
  {
    id: 27, categoria: 'hogar',
    pista: 'Muebles suecos en cajas planas para armar. El nombre viene de una granja y un lago suecos.',
    emoji: '🪑',
    respuestaCorrecta: 'IKEA',
    opciones: ['IKEA', 'Ashley', 'Ethan Allen', 'Pottery Barn'],
    datoInteresante: 'IKEA es un acrónimo de: Ingvar Kamprad (fundador) + Elmtaryd (granja donde creció) + Agunnaryd (su pueblo). Fundada en 1943.',
  },
  {
    id: 28, categoria: 'hogar',
    pista: 'La aspiradora roja sin bolsa. Inventó la aspiradora ciclónica, fundada por James Dyson.',
    emoji: '🌀',
    respuestaCorrecta: 'Dyson',
    opciones: ['Dyson', 'Roomba', 'Hoover', 'Electrolux'],
    datoInteresante: 'James Dyson tardó 5 años y probó 5.127 prototipos antes de lograr su aspiradora ciclónica perfecta.',
  },
  {
    id: 29, categoria: 'hogar',
    pista: 'Detergente para ropa con el torito. La marca de jabón en polvo más conocida en Argentina.',
    emoji: '🧺',
    respuestaCorrecta: 'Skip',
    opciones: ['Skip', 'Ariel', 'Omo', 'Drive'],
    datoInteresante: 'Skip es una marca de Unilever presente en Argentina desde los años 60. Su torito es uno de los logos más reconocidos del país.',
  },
  {
    id: 30, categoria: 'hogar',
    pista: '"Limpia los gérmenes". El líquido amarillo más famoso para limpiar el hogar, de olor característico.',
    emoji: '🧹',
    respuestaCorrecta: 'Mr. Músculo',
    opciones: ['Mr. Músculo', 'Lysoform', 'Ajax', 'Flash'],
    datoInteresante: 'Mr. Músculo fue lanzado por Johnson & Sons en 1986. El personaje del señor flaco que se pone musculoso es uno de los más recordados.',
  },
];

export function mezclar<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function getPreguntasPorCategoria(cat: Categoria): Pregunta[] {
  return mezclar(PREGUNTAS.filter(p => p.categoria === cat));
}

export function getPreguntasMezcladas(): Pregunta[] {
  return mezclar(PREGUNTAS);
}
