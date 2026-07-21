const storageKey = 'fuvest-2027-organizer-v1';

const subjects = [
  {
    name: 'Matemática',
    color: '#38bdf8',
    badge: 'Números e lógica',
    modules: [
      {
        title: 'MÓDULO 0 — Fundamentos Matemáticos',
        topics: [
          {
            title: 'Conjuntos Numéricos',
            subtopics: [
              'História dos números',
              'Naturais (ℕ)',
              'Inteiros (ℤ)',
              'Racionais (ℚ)',
              'Irracionais',
              'Reais (ℝ)',
              'Complexos (ℂ)',
              'Inclusão entre conjuntos',
              'Intervalos',
              'Representação na reta'
            ]
          },
          {
            title: 'Operações Fundamentais',
            subtopics: [
              'Soma',
              'Subtração',
              'Multiplicação',
              'Divisão',
              'Ordem das operações',
              'Propriedades operatórias'
            ]
          },
          {
            title: 'Divisibilidade',
            subtopics: [
              'Múltiplos',
              'Divisores',
              'Critérios de divisibilidade',
              'MDC',
              'MMC',
              'Algoritmo de Euclides'
            ]
          },
          {
            title: 'Potenciação',
            subtopics: [
              'Propriedades',
              'Expoentes negativos',
              'Expoentes fracionários',
              'Notação científica'
            ]
          },
          {
            title: 'Radiciação',
            subtopics: [
              'Simplificação',
              'Operações',
              'Racionalização',
              'Relação com potência'
            ]
          },
          {
            title: 'Frações',
            subtopics: [
              'Operações',
              'Frações algébricas',
              'Simplificação'
            ]
          },
          {
            title: 'Razões e Proporções',
            subtopics: [
              'Razão',
              'Proporção',
              'Escalas',
              'Grandezas'
            ]
          },
          {
            title: 'Regra de Três',
            subtopics: [
              'Simples',
              'Composta',
              'Inversamente proporcional'
            ]
          },
          {
            title: 'Porcentagem',
            subtopics: [
              'Descontos',
              'Acréscimos',
              'Variação percentual',
              'Lucro',
              'Prejuízo'
            ]
          },
          {
            title: 'Matemática Financeira',
            subtopics: [
              'Juros simples',
              'Juros compostos',
              'Montante',
              'Capital',
              'Taxas equivalentes',
              'Desconto simples',
              'Valor presente'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 1 — Álgebra',
        topics: [
          {
            title: 'Expressões Algébricas',
            subtopics: [
              'Valor numérico',
              'Simplificação',
              'Polinômios'
            ]
          },
          {
            title: 'Produtos Notáveis',
            subtopics: [
              'Quadrado da soma',
              'Quadrado da diferença',
              'Cubo da soma',
              'Cubo da diferença',
              'Produto da soma pela diferença'
            ]
          },
          {
            title: 'Fatoração',
            subtopics: [
              'Fator comum',
              'Agrupamento',
              'Diferença de quadrados',
              'Trinômio quadrado perfeito',
              'Soma e diferença de cubos'
            ]
          },
          {
            title: 'Equações',
            subtopics: [
              'Primeiro grau',
              'Fracionárias',
              'Literais',
              'Sistemas lineares',
              '2×2',
              '3×3',
              'Escalonamento',
              'Substituição',
              'Adição',
              'Inequações',
              'Primeiro grau',
              'Segundo grau',
              'Sistemas',
              'Intervalos',
              'Equações do segundo grau',
              'Bhaskara',
              'Delta',
              'Soma e produto',
              'Girard',
              'Equações Polinomiais',
              'Ruffini',
              'Briot-Ruffini',
              'Teorema das raízes',
              'Multiplicidade',
              'Módulo',
              'Definição',
              'Equações',
              'Inequações',
              'Distância na reta'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 2 — Funções',
        topics: [
          {
            title: 'Conceitos',
            subtopics: [
              'Domínio',
              'Contradomínio',
              'Imagem',
              'Crescimento',
              'Decrescimento',
              'Composição',
              'Inversa'
            ]
          },
          {
            title: 'Função Afim',
            subtopics: [
              'Gráfico',
              'Coeficientes',
              'Zero da função'
            ]
          },
          {
            title: 'Função Quadrática',
            subtopics: [
              'Vértice',
              'Máximo',
              'Mínimo',
              'Concavidade'
            ]
          },
          { title: 'Função Modular', subtopics: [] },
          { title: 'Função Exponencial', subtopics: [] },
          {
            title: 'Função Logarítmica',
            subtopics: [
              'Propriedades',
              'Mudança de base',
              'Equações',
              'Inequações'
            ]
          },
          { title: 'Funções Definidas por Partes', subtopics: [] },
          {
            title: 'Funções Trigonométricas',
            subtopics: [
              'seno',
              'cosseno',
              'tangente',
              'secante',
              'cossecante',
              'cotangente'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 3 — Sequências',
        topics: [
          {
            title: 'Progressão Aritmética',
            subtopics: ['Termo geral', 'Soma']
          },
          {
            title: 'Progressão Geométrica',
            subtopics: ['Finita', 'Infinita', 'Soma']
          },
          { title: 'Sequências Recorrentes', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 4 — Matrizes',
        topics: [
          { title: 'Conceito', subtopics: [] },
          { title: 'Tipos de matrizes', subtopics: [] },
          { title: 'Ordem', subtopics: [] },
          { title: 'Igualdade', subtopics: [] },
          { title: 'Matriz identidade', subtopics: [] },
          { title: 'Matriz nula', subtopics: [] },
          { title: 'Matriz diagonal', subtopics: [] },
          { title: 'Matriz triangular', subtopics: [] },
          { title: 'Matriz simétrica', subtopics: [] },
          { title: 'Matriz transposta', subtopics: [] },
          { title: 'Operações', subtopics: [] },
          { title: 'Multiplicação', subtopics: [] },
          { title: 'Potenciação', subtopics: [] },
          { title: 'Inversa', subtopics: [] },
          { title: 'Determinante', subtopics: [] },
          { title: 'Cofatores', subtopics: [] },
          { title: 'Regra de Cramer', subtopics: [] },
          { title: 'Escalonamento', subtopics: [] },
          { title: 'Sistemas lineares com matrizes', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 5 — Determinantes',
        topics: [
          { title: 'Ordem 2', subtopics: [] },
          { title: 'Ordem 3', subtopics: [] },
          { title: 'Regra de Sarrus', subtopics: [] },
          { title: 'Laplace', subtopics: [] },
          { title: 'Propriedades', subtopics: [] },
          { title: 'Cofatores', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 6 — Análise Combinatória',
        topics: [
          { title: 'Princípio Fundamental da Contagem', subtopics: [] },
          { title: 'Permutação simples', subtopics: [] },
          { title: 'Permutação com repetição', subtopics: [] },
          { title: 'Permutação circular', subtopics: [] },
          { title: 'Arranjo', subtopics: [] },
          { title: 'Combinação', subtopics: [] },
          { title: 'Binômio de Newton', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 7 — Probabilidade',
        topics: [
          { title: 'Eventos', subtopics: [] },
          { title: 'Espaço amostral', subtopics: [] },
          { title: 'Probabilidade clássica', subtopics: [] },
          { title: 'Condicional', subtopics: [] },
          { title: 'Independência', subtopics: [] },
          { title: 'Teorema de Bayes', subtopics: [] },
          { title: 'Distribuição Binomial', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 8 — Estatística',
        topics: [
          { title: 'Tabelas', subtopics: [] },
          { title: 'Frequências', subtopics: [] },
          { title: 'Média', subtopics: [] },
          { title: 'Moda', subtopics: [] },
          { title: 'Mediana', subtopics: [] },
          { title: 'Quartis', subtopics: [] },
          { title: 'Percentis', subtopics: [] },
          { title: 'Variância', subtopics: [] },
          { title: 'Desvio padrão', subtopics: [] },
          { title: 'Boxplot', subtopics: [] },
          { title: 'Histogramas', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 9 — Geometria Plana',
        topics: [
          {
            title: 'Fundamentos',
            subtopics: ['Ponto', 'Reta', 'Plano', 'Ângulos']
          },
          {
            title: 'Triângulos',
            subtopics: [
              'Classificações',
              'Congruência',
              'Semelhança',
              'Medianas',
              'Bissetrizes',
              'Alturas',
              'Baricentro',
              'Incentro',
              'Circuncentro',
              'Ortocentro'
            ]
          },
          {
            title: 'Polígonos',
            subtopics: ['Soma dos ângulos', 'Diagonais']
          },
          { title: 'Quadriláteros', subtopics: [] },
          {
            title: 'Circunferência',
            subtopics: ['Cordas', 'Arcos', 'Tangentes', 'Ângulos']
          },
          { title: 'Áreas', subtopics: ['Todas as figuras'] },
          {
            title: 'Teoremas',
            subtopics: ['Pitágoras', 'Tales', 'Ceva', 'Menelau (nível olímpico)']
          }
        ]
      },
      {
        title: 'MÓDULO 10 — Geometria Espacial',
        topics: [
          { title: 'Prismas', subtopics: [] },
          { title: 'Pirâmides', subtopics: [] },
          { title: 'Troncos', subtopics: [] },
          { title: 'Cilindros', subtopics: [] },
          { title: 'Cones', subtopics: [] },
          { title: 'Esferas', subtopics: [] },
          { title: 'Poliedros de Platão', subtopics: [] },
          { title: 'Euler', subtopics: [] },
          { title: 'Áreas', subtopics: [] },
          { title: 'Volumes', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 11 — Geometria Analítica',
        topics: [
          { title: 'Plano cartesiano', subtopics: [] },
          { title: 'Distância', subtopics: [] },
          { title: 'Ponto médio', subtopics: [] },
          { title: 'Divisão de segmento', subtopics: [] },
          { title: 'Equação da reta', subtopics: [] },
          { title: 'Feixe de retas', subtopics: [] },
          { title: 'Ângulo entre retas', subtopics: [] },
          { title: 'Circunferência', subtopics: [] },
          { title: 'Parábola (introdução)', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 12 — Trigonometria',
        topics: [
          { title: 'Grau', subtopics: [] },
          { title: 'Radiano', subtopics: [] },
          { title: 'Circunferência trigonométrica', subtopics: [] },
          { title: 'Identidades', subtopics: [] },
          { title: 'Fórmulas de adição', subtopics: [] },
          { title: 'Arco duplo', subtopics: [] },
          { title: 'Arco metade', subtopics: [] },
          { title: 'Lei dos Senos', subtopics: [] },
          { title: 'Lei dos Cossenos', subtopics: [] },
          { title: 'Equações trigonométricas', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 13 — Números Complexos',
        topics: [
          { title: 'Forma algébrica', subtopics: [] },
          { title: 'Plano de Argand', subtopics: [] },
          { title: 'Operações', subtopics: [] },
          { title: 'Módulo', subtopics: [] },
          { title: 'Argumento', subtopics: [] },
          { title: 'Forma trigonométrica', subtopics: [] },
          { title: 'Fórmula de Moivre', subtopics: [] },
          { title: 'Raízes complexas', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 14 — Polinômios',
        topics: [
          { title: 'Grau', subtopics: [] },
          { title: 'Operações', subtopics: [] },
          { title: 'Divisão', subtopics: [] },
          { title: 'Teorema do resto', subtopics: [] },
          { title: 'Teorema do fator', subtopics: [] },
          { title: 'Relações entre coeficientes e raízes', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 15 — Introdução ao Cálculo (não costuma ser cobrado, mas desenvolve raciocínio)',
        topics: [
          { title: 'Limites (conceito)', subtopics: [] },
          { title: 'Taxa de variação', subtopics: [] },
          { title: 'Derivada (conceito)', subtopics: [] },
          { title: 'Integral (conceito)', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 16 — Resolução de Problemas',
        topics: [
          { title: 'Modelagem matemática', subtopics: [] },
          { title: 'Interpretação de gráficos', subtopics: [] },
          { title: 'Problemas multidisciplinares', subtopics: [] },
          { title: 'Questões abertas (estilo FUVEST)', subtopics: [] }
        ]
      },
      {
        title: 'Tópicos Extras (diferencial)',
        topics: [
          { title: 'Lógica Matemática', subtopics: [] },
          { title: 'Demonstrações matemáticas', subtopics: [] },
          { title: 'Métodos de prova', subtopics: [] },
          { title: 'Indução matemática', subtopics: [] },
          { title: 'Princípio da Casa dos Pombos', subtopics: [] },
          { title: 'Desigualdades (AM-GM, Cauchy-Schwarz – apenas como enriquecimento)', subtopics: [] },
          { title: 'Vetores (conceitos básicos)', subtopics: [] }
        ]
      }
    ]
  },
  {
    name: 'Português',
    color: '#fb7185',
    badge: 'Linguagem e texto',
    modules: [
      {
        title: 'MÓDULO 0 — Fundamentos da Língua Portuguesa',
        topics: [
          {
            title: 'O que é linguagem',
            subtopics: [
              'Linguagem verbal',
              'Linguagem não verbal',
              'Linguagem mista',
              'Comunicação',
              'Emissor',
              'Receptor',
              'Mensagem',
              'Canal',
              'Código',
              'Referente',
              'Ruídos na comunicação'
            ]
          },
          {
            title: 'Funções da linguagem',
            subtopics: ['Referencial', 'Emotiva', 'Conativa', 'Fática', 'Metalinguística', 'Poética']
          },
          {
            title: 'Norma-padrão e variações linguísticas',
            subtopics: [
              'Norma culta',
              'Norma-padrão',
              'Linguagem coloquial',
              'Gírias',
              'Regionalismos',
              'Dialetos',
              'Socioletos',
              'Preconceito linguístico',
              'Adequação da linguagem'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 1 — Fonética e Fonologia',
        topics: [
          { title: 'Conceitos básicos', subtopics: ['Letra', 'Fonema', 'Som', 'Grafema'] },
          { title: 'Fonemas', subtopics: ['Vogais', 'Semivogais', 'Consoantes'] },
          { title: 'Encontros vocálicos', subtopics: ['Ditongo', 'Tritongo', 'Hiato'] },
          { title: 'Encontros consonantais', subtopics: [] },
          { title: 'Dígrafos', subtopics: [] },
          { title: 'Sílaba', subtopics: ['Separação silábica', 'Classificação'] },
          {
            title: 'Acentuação',
            subtopics: ['Regras gerais', 'Monossílabos', 'Oxítonas', 'Paroxítonas', 'Proparoxítonas', 'Hiatos']
          },
          { title: 'Ortografia', subtopics: ['Novo acordo ortográfico', 'Uso do hífen', 'Uso de letras'] }
        ]
      },
      {
        title: 'MÓDULO 2 — Morfologia',
        topics: [
          {
            title: 'Estrutura das palavras',
            subtopics: ['Radical', 'Prefixo', 'Sufixo', 'Desinências', 'Vogal temática', 'Tema']
          },
          {
            title: 'Formação das palavras',
            subtopics: ['Derivação', 'Composição', 'Hibridismo', 'Onomatopeia', 'Siglas', 'Acrônimos']
          },
          { title: 'Substantivo', subtopics: ['Classificações', 'Flexões'] },
          { title: 'Artigo', subtopics: [] },
          { title: 'Adjetivo', subtopics: ['Graus', 'Locução adjetiva'] },
          { title: 'Numeral', subtopics: [] },
          {
            title: 'Pronome',
            subtopics: ['Pessoais', 'Possessivos', 'Demonstrativos', 'Indefinidos', 'Relativos', 'Interrogativos']
          },
          {
            title: 'Verbo',
            subtopics: ['Estrutura', 'Conjugação', 'Tempos', 'Modos', 'Vozes', 'Verbos abundantes', 'Verbos defectivos']
          },
          { title: 'Advérbio', subtopics: [] },
          { title: 'Preposição', subtopics: [] },
          { title: 'Conjunção', subtopics: ['Coordenativas', 'Subordinativas'] },
          { title: 'Interjeição', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 3 — Sintaxe da Oração',
        topics: [
          { title: 'Frase', subtopics: [] },
          { title: 'Oração', subtopics: [] },
          { title: 'Período', subtopics: ['Simples', 'Composto'] },
          { title: 'Termos essenciais', subtopics: ['Sujeito', 'Predicado'] },
          { title: 'Sujeito', subtopics: ['Simples', 'Composto', 'Oculto', 'Indeterminado', 'Inexistente'] },
          { title: 'Predicado', subtopics: ['Verbal', 'Nominal', 'Verbo-nominal'] },
          { title: 'Predicativo', subtopics: [] },
          { title: 'Objeto direto', subtopics: [] },
          { title: 'Objeto indireto', subtopics: [] },
          { title: 'Complemento nominal', subtopics: [] },
          { title: 'Agente da passiva', subtopics: [] },
          { title: 'Aposto', subtopics: [] },
          { title: 'Vocativo', subtopics: [] },
          { title: 'Adjuntos', subtopics: ['Adnominal', 'Adverbial'] }
        ]
      },
      {
        title: 'MÓDULO 4 — Sintaxe do Período Composto',
        topics: [
          { title: 'Coordenação', subtopics: [] },
          {
            title: 'Subordinação',
            subtopics: ['Orações substantivas', 'Orações adjetivas', 'Orações adverbiais']
          },
          { title: 'Redução de orações', subtopics: [] },
          { title: 'Correlação verbal', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 5 — Concordância',
        topics: [
          { title: 'Concordância verbal', subtopics: ['Casos gerais', 'Casos especiais'] },
          { title: 'Concordância nominal', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 6 — Regência',
        topics: [
          { title: 'Regência verbal', subtopics: [] },
          { title: 'Regência nominal', subtopics: [] },
          { title: 'Crase', subtopics: ['Casos obrigatórios', 'Casos proibidos', 'Casos facultativos'] }
        ]
      },
      {
        title: 'MÓDULO 7 — Colocação Pronominal',
        topics: [{ title: 'Colocação pronominal', subtopics: ['Próclise', 'Ênclise', 'Mesóclise'] }]
      },
      {
        title: 'MÓDULO 8 — Pontuação',
        topics: [
          {
            title: 'Pontuação',
            subtopics: ['Vírgula', 'Ponto e vírgula', 'Dois-pontos', 'Travessão', 'Parênteses', 'Aspas', 'Reticências']
          }
        ]
      },
      {
        title: 'MÓDULO 9 — Semântica',
        topics: [
          { title: 'Significado', subtopics: ['Denotação', 'Conotação'] },
          {
            title: 'Relações semânticas',
            subtopics: ['Sinonímia', 'Antonímia', 'Homonímia', 'Paronímia', 'Polissemia', 'Ambiguidade']
          },
          { title: 'Campo lexical', subtopics: [] },
          { title: 'Pressupostos', subtopics: [] },
          { title: 'Subentendidos', subtopics: [] },
          { title: 'Ironia', subtopics: [] },
          { title: 'Humor', subtopics: [] },
          { title: 'Intertextualidade', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 10 — Estilística',
        topics: [
          {
            title: 'Figuras de linguagem',
            subtopics: [
              'Figuras de palavra',
              'Metáfora',
              'Metonímia',
              'Catacrese',
              'Sinestesia',
              'Antonomásia',
              'Figuras de pensamento',
              'Antítese',
              'Paradoxo',
              'Hipérbole',
              'Eufemismo',
              'Ironia',
              'Personificação',
              'Figuras de construção',
              'Elipse',
              'Zeugma',
              'Pleonasmo',
              'Hipérbato',
              'Anáfora',
              'Figuras de som',
              'Aliteração',
              'Assonância',
              'Paronomásia'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 11 — Linguística Textual',
        topics: [
          { title: 'Texto', subtopics: [] },
          { title: 'Contexto', subtopics: [] },
          { title: 'Coesão', subtopics: ['Referencial', 'Sequencial'] },
          { title: 'Coerência', subtopics: [] },
          { title: 'Progressão temática', subtopics: [] },
          { title: 'Conectivos', subtopics: [] },
          { title: 'Inferência', subtopics: [] },
          { title: 'Intencionalidade', subtopics: [] },
          { title: 'Informatividade', subtopics: [] },
          { title: 'Aceitabilidade', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 12 — Tipologia Textual',
        topics: [
          { title: 'Narração', subtopics: [] },
          { title: 'Descrição', subtopics: [] },
          { title: 'Dissertação', subtopics: [] },
          { title: 'Exposição', subtopics: [] },
          { title: 'Injunção', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 13 — Gêneros Textuais',
        topics: [
          { title: 'Artigo', subtopics: [] },
          { title: 'Editorial', subtopics: [] },
          { title: 'Reportagem', subtopics: [] },
          { title: 'Notícia', subtopics: [] },
          { title: 'Crônica', subtopics: [] },
          { title: 'Conto', subtopics: [] },
          { title: 'Romance', subtopics: [] },
          { title: 'Poema', subtopics: [] },
          { title: 'Carta', subtopics: [] },
          { title: 'Carta aberta', subtopics: [] },
          { title: 'Resenha', subtopics: [] },
          { title: 'Ensaio', subtopics: [] },
          { title: 'Charge', subtopics: [] },
          { title: 'Tirinha', subtopics: [] },
          { title: 'Meme', subtopics: [] },
          { title: 'Infográfico', subtopics: [] },
          { title: 'Publicidade', subtopics: [] },
          { title: 'Texto científico', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 14 — Interpretação de Texto (O MAIS IMPORTANTE PARA A FUVEST)',
        topics: [
          { title: 'Leitura literal', subtopics: [] },
          { title: 'Leitura inferencial', subtopics: [] },
          { title: 'Tese', subtopics: [] },
          { title: 'Argumentos', subtopics: [] },
          { title: 'Estratégias argumentativas', subtopics: [] },
          { title: 'Ponto de vista', subtopics: [] },
          { title: 'Implícitos', subtopics: [] },
          { title: 'Pressupostos', subtopics: [] },
          { title: 'Ironia', subtopics: [] },
          { title: 'Ambiguidade', subtopics: [] },
          { title: 'Recursos expressivos', subtopics: [] },
          { title: 'Relações entre textos', subtopics: [] },
          { title: 'Intertextualidade', subtopics: [] },
          { title: 'Gráficos', subtopics: [] },
          { title: 'Charges', subtopics: [] },
          { title: 'Cartuns', subtopics: [] },
          { title: 'Tirinhas', subtopics: [] },
          { title: 'Propagandas', subtopics: [] },
          { title: 'Poemas', subtopics: [] },
          { title: 'Textos acadêmicos', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 15 — Gramática Aplicada',
        topics: [
          {
            title: 'Resolver questões aplicadas',
            subtopics: ['Concordância', 'Regência', 'Crase', 'Pontuação', 'Interpretação', 'Sintaxe', 'Semântica']
          },
          {
            title: 'Leitura em contexto',
            subtopics: ['Questões em texto', 'Como a FUVEST cobra gramática']
          }
        ]
      },
      {
        title: 'MÓDULO 16 — Leitura Avançada',
        topics: [
          {
            title: 'Leitura regular',
            subtopics: [
              'Literatura brasileira',
              'Literatura portuguesa',
              'Ensaios',
              'Artigos científicos',
              'Reportagens longas',
              'Editorial de jornais',
              'Crônicas',
              'Filosofia',
              'Sociologia'
            ]
          },
          {
            title: 'Objetivos',
            subtopics: ['Aumentar vocabulário', 'Melhorar interpretação', 'Desenvolver repertório para redação']
          }
        ]
      },
      {
        title: 'MÓDULO 17 — Português para Vestibulares Difíceis',
        topics: [
          { title: 'Questões discursivas', subtopics: [] },
          { title: 'Análise sintática completa', subtopics: [] },
          { title: 'Análise semântica profunda', subtopics: [] },
          { title: 'Reescrita de períodos', subtopics: [] },
          { title: 'Ambiguidade', subtopics: [] },
          { title: 'Efeitos de sentido', subtopics: [] },
          { title: 'Comparação entre textos', subtopics: [] },
          { title: 'Leitura crítica', subtopics: [] },
          { title: 'Relação entre linguagem e contexto histórico', subtopics: [] }
        ]
      }
    ]
  },
  {
    name: 'Biologia',
    color: '#34d399',
    badge: 'Vida e sistemas',
    modules: [
      {
        title: 'MÓDULO 0 — Introdução à Biologia',
        topics: [
          {
            title: 'História da Biologia',
            subtopics: [
              'Origem da Biologia',
              'Método científico',
              'Observação',
              'Hipótese',
              'Experimento',
              'Teoria científica',
              'Leis científicas',
              'Ética na pesquisa',
              'Bioética'
            ]
          },
          {
            title: 'Características dos seres vivos',
            subtopics: [
              'Organização celular',
              'Metabolismo',
              'Homeostase',
              'Reprodução',
              'Crescimento',
              'Evolução',
              'Adaptação',
              'Irritabilidade',
              'Hereditariedade'
            ]
          },
          {
            title: 'Organização biológica',
            subtopics: [
              'Átomos',
              'Moléculas',
              'Organelas',
              'Células',
              'Tecidos',
              'Órgãos',
              'Sistemas',
              'Organismos',
              'Populações',
              'Comunidades',
              'Ecossistemas',
              'Biosfera'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 1 — Bioquímica',
        topics: [
          {
            title: 'Água',
            subtopics: [
              'Estrutura molecular',
              'Ligações de hidrogênio',
              'Polaridade',
              'Solvente universal',
              'Calor específico',
              'Capilaridade',
              'Tensão superficial',
              'Osmose'
            ]
          },
          {
            title: 'Sais Minerais',
            subtopics: [
              'Macroelementos',
              'Microelementos',
              'Funções',
              'Deficiências'
            ]
          },
          {
            title: 'Carboidratos',
            subtopics: [
              'Monossacarídeos',
              'Dissacarídeos',
              'Polissacarídeos',
              'Glicólise (introdução)'
            ]
          },
          {
            title: 'Lipídios',
            subtopics: [
              'Ácidos graxos',
              'Triglicerídeos',
              'Fosfolipídios',
              'Colesterol',
              'Esteroides'
            ]
          },
          {
            title: 'Proteínas',
            subtopics: [
              'Aminoácidos',
              'Ligações peptídicas',
              'Estrutura primária',
              'Secundária',
              'Terciária',
              'Quaternária',
              'Desnaturação'
            ]
          },
          {
            title: 'Enzimas',
            subtopics: [
              'Catálise',
              'Cofatores',
              'Coenzimas',
              'Inibição competitiva',
              'Não competitiva',
              'Fatores que alteram atividade'
            ]
          },
          {
            title: 'Vitaminas',
            subtopics: [
              'Lipossolúveis',
              'Hidrossolúveis',
              'Avitaminoses'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 2 — Citologia',
        topics: [
          {
            title: 'Origem da célula',
            subtopics: [
              'Teoria celular',
              'Evolução celular'
            ]
          },
          {
            title: 'Tipos celulares',
            subtopics: [
              'Procariontes',
              'Eucariontes'
            ]
          },
          {
            title: 'Membrana plasmática',
            subtopics: [
              'Modelo mosaico fluido',
              'Transporte passivo',
              'Transporte ativo',
              'Difusão',
              'Osmose',
              'Endocitose',
              'Exocitose'
            ]
          },
          {
            title: 'Organelas',
            subtopics: [
              'Núcleo',
              'Nucléolo',
              'Ribossomos',
              'Retículo Rugoso',
              'Retículo Liso',
              'Complexo Golgiense',
              'Mitocôndrias',
              'Lisossomos',
              'Peroxissomos',
              'Vacúolos',
              'Centríolos',
              'Cloroplastos'
            ]
          },
          {
            title: 'Metabolismo energético',
            subtopics: [
              'ATP',
              'Respiração celular',
              'Fermentação',
              'Fotossíntese'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 3 — Divisão Celular',
        topics: [
          { title: 'Ciclo celular', subtopics: ['Interfase', 'Controle do ciclo'] },
          { title: 'Mitose', subtopics: ['Prófase', 'Metáfase', 'Anáfase', 'Telófase'] },
          { title: 'Meiose', subtopics: ['Crossing-over', 'Permutação', 'Variabilidade genética'] },
          { title: 'Alterações cromossômicas', subtopics: ['Aneuploidias', 'Poliploidias', 'Síndrome de Down', 'Turner', 'Klinefelter'] }
        ]
      },
      {
        title: 'MÓDULO 4 — Histologia',
        topics: [
          {
            title: 'Tecidos animais',
            subtopics: []
          },
          {
            title: 'Epitelial',
            subtopics: []
          },
          {
            title: 'Conjuntivo',
            subtopics: ['Adiposo', 'Cartilaginoso', 'Ósseo', 'Sanguíneo']
          },
          {
            title: 'Muscular',
            subtopics: ['Liso', 'Estriado esquelético', 'Estriado cardíaco']
          },
          {
            title: 'Nervoso',
            subtopics: []
          },
          {
            title: 'Tecidos vegetais',
            subtopics: ['Meristemas', 'Parênquimas', 'Colênquimas', 'Esclerênquimas', 'Xilema', 'Floema']
          }
        ]
      },
      {
        title: 'MÓDULO 5 — Embriologia',
        topics: [
          {
            title: 'Gametogênese',
            subtopics: ['Espermatogênese', 'Ovogênese']
          },
          { title: 'Fecundação', subtopics: [] },
          {
            title: 'Desenvolvimento embrionário',
            subtopics: ['Segmentação', 'Mórula', 'Blástula', 'Gástrula', 'Nêurula']
          },
          {
            title: 'Folhetos embrionários',
            subtopics: ['Ectoderma', 'Mesoderma', 'Endoderma']
          },
          {
            title: 'Anexos embrionários',
            subtopics: ['Âmnio', 'Cório', 'Alantoide', 'Saco vitelino', 'Placenta']
          }
        ]
      },
      {
        title: 'MÓDULO 6 — Genética',
        topics: [
          { title: 'DNA', subtopics: ['Estrutura', 'Replicação'] },
          { title: 'RNA', subtopics: ['mRNA', 'tRNA', 'rRNA'] },
          { title: 'Síntese proteica', subtopics: ['Transcrição', 'Tradução'] },
          { title: 'Código genético', subtopics: [] },
          { title: 'Leis de Mendel', subtopics: ['Primeira Lei', 'Segunda Lei'] },
          {
            title: 'Herança',
            subtopics: [
              'Dominância',
              'Codominância',
              'Dominância incompleta',
              'Alelos múltiplos',
              'Sistema ABO',
              'Rh',
              'Herança ligada ao sexo',
              'Herança restrita ao sexo',
              'Influenciada pelo sexo'
            ]
          },
          {
            title: 'Genética molecular',
            subtopics: ['PCR', 'Engenharia genética', 'Clonagem', 'CRISPR', 'Terapia gênica']
          },
          { title: 'Genética de populações', subtopics: ['Hardy-Weinberg'] }
        ]
      },
      {
        title: 'MÓDULO 7 — Evolução',
        topics: [
          { title: 'Lamarckismo', subtopics: [] },
          { title: 'Darwinismo', subtopics: [] },
          { title: 'Neodarwinismo', subtopics: [] },
          { title: 'Seleção natural', subtopics: [] },
          { title: 'Especiação', subtopics: [] },
          {
            title: 'Evidências evolutivas',
            subtopics: ['Anatomia comparada', 'Embriologia', 'Paleontologia', 'Biologia molecular']
          },
          {
            title: 'Origem da vida',
            subtopics: ['Abiogênese', 'Biogênese', 'Hipótese heterotrófica', 'Hipótese autotrófica']
          }
        ]
      },
      {
        title: 'MÓDULO 8 — Ecologia',
        topics: [
          { title: 'Conceitos', subtopics: ['Habitat', 'Nicho', 'População', 'Comunidade'] },
          { title: 'Cadeias alimentares', subtopics: [] },
          { title: 'Teias alimentares', subtopics: [] },
          { title: 'Pirâmides ecológicas', subtopics: [] },
          { title: 'Ciclos biogeoquímicos', subtopics: ['Água', 'Carbono', 'Nitrogênio', 'Fósforo'] },
          { title: 'Relações ecológicas', subtopics: [] },
          { title: 'Sucessão ecológica', subtopics: [] },
          { title: 'Biomas', subtopics: ['Brasileiros', 'Mundiais'] },
          {
            title: 'Impactos ambientais',
            subtopics: ['Poluição', 'Aquecimento global', 'Efeito estufa', 'Chuva ácida', 'Desertificação', 'Desmatamento']
          },
          { title: 'Conservação', subtopics: ['Sustentabilidade', 'Unidades de conservação'] }
        ]
      },
      {
        title: 'MÓDULO 9 — Botânica',
        topics: [
          { title: 'Algas', subtopics: [] },
          { title: 'Briófitas', subtopics: [] },
          { title: 'Pteridófitas', subtopics: [] },
          { title: 'Gimnospermas', subtopics: [] },
          { title: 'Angiospermas', subtopics: [] },
          { title: 'Morfologia vegetal', subtopics: ['Raiz', 'Caule', 'Folha', 'Flor', 'Fruto', 'Semente'] },
          {
            title: 'Fisiologia vegetal',
            subtopics: ['Hormônios vegetais', 'Fototropismo', 'Geotropismo', 'Fotoperiodismo', 'Transporte da seiva', 'Transpiração']
          }
        ]
      },
      {
        title: 'MÓDULO 10 — Zoologia',
        topics: [
          {
            title: 'Invertebrados',
            subtopics: ['Poríferos', 'Cnidários', 'Platelmintos', 'Nematelmintos', 'Moluscos', 'Anelídeos', 'Artrópodes', 'Equinodermos']
          },
          { title: 'Vertebrados', subtopics: ['Peixes', 'Anfíbios', 'Répteis', 'Aves', 'Mamíferos'] },
          { title: 'Anatomia comparada', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 11 — Microbiologia',
        topics: [
          { title: 'Vírus', subtopics: [] },
          { title: 'Bactérias', subtopics: [] },
          { title: 'Protozoários', subtopics: [] },
          { title: 'Fungos', subtopics: [] },
          { title: 'Arqueias', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 12 — Parasitologia',
        topics: [
          { title: 'Protozooses', subtopics: [] },
          { title: 'Helmintoses', subtopics: [] },
          { title: 'Artrópodes de importância médica', subtopics: [] },
          { title: 'Ciclos parasitários', subtopics: [] },
          { title: 'Profilaxia', subtopics: [] },
          { title: 'Epidemiologia', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 13 — Fisiologia Humana',
        topics: [
          { title: 'Sistema Digestório', subtopics: [] },
          { title: 'Sistema Respiratório', subtopics: [] },
          { title: 'Sistema Cardiovascular', subtopics: [] },
          { title: 'Sistema Linfático', subtopics: [] },
          {
            title: 'Sistema Imunológico',
            subtopics: ['Imunidade inata', 'Imunidade adaptativa', 'Anticorpos', 'Vacinas', 'Soros', 'Hipersensibilidade', 'Autoimunidade']
          },
          { title: 'Sistema Excretor', subtopics: [] },
          {
            title: 'Sistema Nervoso',
            subtopics: ['SNC', 'SNP', 'Sinapses', 'Neurotransmissores']
          },
          {
            title: 'Sistema Endócrino',
            subtopics: ['Hipófise', 'Tireoide', 'Paratireoides', 'Pâncreas', 'Suprarrenais', 'Gônadas']
          },
          { title: 'Sistema Reprodutor', subtopics: [] },
          { title: 'Sistema Muscular', subtopics: [] },
          { title: 'Sistema Esquelético', subtopics: [] },
          { title: 'Sistema Tegumentar', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 14 — Biotecnologia',
        topics: [
          { title: 'DNA recombinante', subtopics: [] },
          { title: 'Organismos transgênicos', subtopics: [] },
          { title: 'Clonagem', subtopics: [] },
          { title: 'Células-tronco', subtopics: [] },
          { title: 'Terapia gênica', subtopics: [] },
          { title: 'Bioinformática', subtopics: [] },
          { title: 'Biologia sintética', subtopics: [] },
          { title: 'Edição genética (CRISPR-Cas9)', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 15 — Saúde Pública e Medicina (Diferencial)',
        topics: [
          { title: 'SUS', subtopics: [] },
          { title: 'Epidemiologia', subtopics: [] },
          { title: 'Pandemias', subtopics: [] },
          { title: 'Endemias', subtopics: [] },
          { title: 'Zoonoses', subtopics: [] },
          { title: 'Resistência bacteriana', subtopics: [] },
          { title: 'Vacinação', subtopics: [] },
          { title: 'Antibióticos', subtopics: [] },
          { title: 'Saúde ambiental', subtopics: [] },
          { title: 'Medicina preventiva', subtopics: [] },
          { title: 'Saúde coletiva', subtopics: [] },
          { title: 'Indicadores de saúde', subtopics: [] },
          { title: 'Nutrição básica', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 16 — Interdisciplinaridade',
        topics: [
          { title: 'Bioquímica aplicada à Química', subtopics: [] },
          { title: 'Biofísica', subtopics: [] },
          { title: 'Biomatemática', subtopics: ['Crescimento populacional', 'Probabilidade genética', 'Estatística'] },
          { title: 'Evolução e Geografia', subtopics: [] },
          { title: 'Biologia e Atualidades', subtopics: [] },
          { title: 'Leitura e interpretação de gráficos, tabelas e artigos científicos', subtopics: [] },
          { title: 'Resolução de estudos de caso (estilo FUVEST)', subtopics: [] }
        ]
      }
    ]
  },
  {
    name: 'História',
    color: '#f59e0b',
    badge: 'Tempo e sociedade',
    modules: [
      {
        title: 'MÓDULO 0 — Introdução à História',
        topics: [
          {
            title: 'O que é História',
            subtopics: [
              'Conceito de História',
              'História como ciência',
              'Historiografia',
              'Memória e História',
              'Tempo histórico',
              'Tempo cronológico',
              'Periodização histórica',
              'Fontes históricas',
              'Métodos de pesquisa histórica',
              'Interdisciplinaridade',
              'Correntes historiográficas'
            ]
          },
          {
            title: 'Fontes Históricas',
            subtopics: [
              'Fontes escritas',
              'Fontes orais',
              'Fontes arqueológicas',
              'Fontes iconográficas',
              'Fontes audiovisuais',
              'Cultura material',
              'Patrimônio histórico'
            ]
          },
          {
            title: 'Conceitos Fundamentais',
            subtopics: [
              'Estado',
              'Nação',
              'Sociedade',
              'Cultura',
              'Civilização',
              'Economia',
              'Política',
              'Ideologia',
              'Religião',
              'Poder',
              'Dominação',
              'Revolução',
              'Colonialismo',
              'Imperialismo'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 1 — Pré-História',
        topics: [
          {
            title: 'Evolução Humana',
            subtopics: ['Australopithecus', 'Homo habilis', 'Homo erectus', 'Homo neanderthalensis', 'Homo sapiens']
          },
          { title: 'Paleolítico', subtopics: ['Nomadismo', 'Caça', 'Coleta', 'Domínio do fogo', 'Arte rupestre'] },
          {
            title: 'Neolítico',
            subtopics: ['Revolução Agrícola', 'Sedentarização', 'Domesticação', 'Primeiras aldeias', 'Divisão do trabalho']
          },
          { title: 'Idade dos Metais', subtopics: ['Metalurgia', 'Urbanização inicial', 'Formação do Estado'] }
        ]
      },
      {
        title: 'MÓDULO 2 — Antiguidade Oriental',
        topics: [
          {
            title: 'Mesopotâmia',
            subtopics: ['Sumérios', 'Acádios', 'Babilônios', 'Assírios', 'Caldeus', 'Código de Hamurabi']
          },
          { title: 'Egito', subtopics: ['Geografia do Nilo', 'Organização política', 'Religião', 'Economia', 'Escrita', 'Pirâmides'] },
          { title: 'Hebreus', subtopics: ['Monoteísmo', 'Reino Unido', 'Diáspora'] },
          { title: 'Fenícios', subtopics: ['Comércio', 'Navegação', 'Alfabeto'] },
          { title: 'Persas', subtopics: ['Império', 'Administração', 'Zoroastrismo'] }
        ]
      },
      {
        title: 'MÓDULO 3 — Antiguidade Clássica',
        topics: [
          { title: 'Grécia', subtopics: ['Formação', 'Creta', 'Micenas', 'Período Homérico', 'Arcaico', 'Clássico', 'Helenístico'] },
          { title: 'Cidades-Estado', subtopics: ['Atenas', 'Esparta'] },
          { title: 'Democracia Ateniense', subtopics: [] },
          { title: 'Guerras Médicas', subtopics: [] },
          { title: 'Guerra do Peloponeso', subtopics: [] },
          { title: 'Cultura Grega', subtopics: ['Filosofia', 'Teatro', 'Arte', 'Ciência'] },
          { title: 'Roma', subtopics: ['Monarquia', 'República', 'Patrícios', 'Plebeus', 'Expansão territorial', 'Império', 'Pax Romana', 'Cristianismo', 'Crise', 'Divisão', 'Queda'] }
        ]
      },
      {
        title: 'MÓDULO 4 — Idade Média',
        topics: [
          { title: 'Alta Idade Média', subtopics: ['Reinos Germânicos', 'Império Carolíngio', 'Bizantino', 'Islamismo'] },
          {
            title: 'Feudalismo',
            subtopics: ['Economia', 'Sociedade', 'Política', 'Relações de suserania', 'Servidão']
          },
          { title: 'Igreja Medieval', subtopics: ['Poder político', 'Cultura', 'Inquisição'] },
          {
            title: 'Baixa Idade Média',
            subtopics: ['Cruzadas', 'Renascimento Comercial', 'Renascimento Urbano', 'Burguesia', 'Universidades', 'Crise do Feudalismo', 'Peste Negra', 'Guerra dos Cem Anos']
          }
        ]
      },
      {
        title: 'MÓDULO 5 — Idade Moderna',
        topics: [
          { title: 'Renascimento', subtopics: ['Humanismo', 'Arte', 'Ciência'] },
          { title: 'Reformas Religiosas', subtopics: ['Lutero', 'Calvino', 'Anglicanismo'] },
          { title: 'Contrarreforma', subtopics: ['Concílio de Trento', 'Companhia de Jesus'] },
          { title: 'Absolutismo', subtopics: ['Teorias políticas', 'Luís XIV', 'Estado Moderno'] },
          { title: 'Mercantilismo', subtopics: ['Metalismo', 'Balança comercial', 'Companhias de comércio'] },
          { title: 'Grandes Navegações', subtopics: ['Portugal', 'Espanha', 'Tratado de Tordesilhas', 'Expansão marítima'] }
        ]
      },
      {
        title: 'MÓDULO 6 — América Pré-Colombiana',
        topics: [
          { title: 'Civilizações americanas', subtopics: ['Maias', 'Astecas', 'Incas'] },
          { title: 'Organização social', subtopics: ['Organização política', 'Economia', 'Cultura'] },
          { title: 'Conquista espanhola', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 7 — Colonização da América',
        topics: [
          { title: 'América Espanhola', subtopics: ['Encomienda', 'Vice-Reinos', 'Mineração'] },
          { title: 'América Inglesa', subtopics: ['Colônias do Norte', 'Colônias do Sul'] },
          {
            title: 'Brasil Colonial',
            subtopics: [
              'Descobrimento',
              'Capitanias Hereditárias',
              'Governo-Geral',
              'Economia Açucareira',
              'Escravidão',
              'Sociedade Colonial',
              'União Ibérica',
              'Invasões Holandesas',
              'Bandeirismo',
              'Pecuária',
              'Mineração',
              'Revoltas Coloniais',
              'Iluminismo no Brasil',
              'Inconfidência Mineira',
              'Conjuração Baiana'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 8 — Iluminismo',
        topics: [
          { title: 'Pensamento iluminista', subtopics: ['Enciclopedismo', 'Liberalismo', 'Montesquieu', 'Voltaire', 'Rousseau', 'Adam Smith'] }
        ]
      },
      {
        title: 'MÓDULO 9 — Revoluções',
        topics: [
          { title: 'Revolução Inglesa', subtopics: [] },
          { title: 'Revolução Industrial', subtopics: ['Primeira', 'Segunda', 'Terceira', 'Quarta Revolução Industrial'] },
          { title: 'Independência dos EUA', subtopics: [] },
          { title: 'Revolução Francesa', subtopics: ['Estados Gerais', 'Bastilha', 'Convenção', 'Terror', 'Diretório', 'Napoleão'] },
          { title: 'Era Napoleônica', subtopics: ['Bloqueio Continental', 'Congresso de Viena'] }
        ]
      },
      {
        title: 'MÓDULO 10 — Brasil Império',
        topics: [
          { title: 'Independência', subtopics: [] },
          { title: 'Primeiro Reinado', subtopics: [] },
          { title: 'Período Regencial', subtopics: [] },
          { title: 'Segundo Reinado', subtopics: ['Café', 'Parlamentarismo', 'Guerra do Paraguai', 'Imigração', 'Abolicionismo'] },
          { title: 'Proclamação da República', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 11 — Século XIX',
        topics: [
          { title: 'Nacionalismos', subtopics: [] },
          { title: 'Unificação Alemã', subtopics: [] },
          { title: 'Unificação Italiana', subtopics: [] },
          { title: 'Imperialismo', subtopics: ['África', 'Ásia', 'Conferência de Berlim'] }
        ]
      },
      {
        title: 'MÓDULO 12 — República Brasileira',
        topics: [
          { title: 'República Velha', subtopics: ['Coronelismo', 'Política do Café com Leite', 'Canudos', 'Contestado', 'Revolta da Vacina', 'Revolta da Chibata'] },
          { title: 'Era Vargas', subtopics: ['Governo Provisório', 'Estado Novo', 'CLT', 'Industrialização'] },
          { title: 'República Populista', subtopics: [] },
          { title: 'Ditadura Militar', subtopics: ['Golpe de 1964', 'AI-5', 'Milagre Econômico', 'Guerrilhas', 'Abertura'] },
          { title: 'Nova República', subtopics: ['Constituição de 1988', 'Redemocratização', 'Planos Econômicos', 'Atualidade'] }
        ]
      },
      {
        title: 'MÓDULO 13 — Século XX Mundial',
        topics: [
          { title: 'Primeira Guerra Mundial', subtopics: [] },
          { title: 'Revolução Russa', subtopics: [] },
          { title: 'Crise de 1929', subtopics: [] },
          { title: 'Fascismo', subtopics: [] },
          { title: 'Nazismo', subtopics: [] },
          { title: 'Segunda Guerra Mundial', subtopics: [] },
          { title: 'Guerra Fria', subtopics: ['OTAN', 'Pacto de Varsóvia', 'Corrida Espacial', 'Corrida Armamentista', 'Muro de Berlim', 'Cuba', 'Vietnã'] },
          { title: 'Descolonização', subtopics: ['África', 'Ásia'] },
          { title: 'Oriente Médio', subtopics: ['Israel', 'Palestina'] }
        ]
      },
      {
        title: 'MÓDULO 14 — História Contemporânea',
        topics: [
          { title: 'Globalização', subtopics: [] },
          { title: 'Neoliberalismo', subtopics: [] },
          { title: 'União Europeia', subtopics: [] },
          { title: 'BRICS', subtopics: [] },
          { title: 'Terrorismo', subtopics: [] },
          { title: 'Primavera Árabe', subtopics: [] },
          { title: 'Crises econômicas', subtopics: [] },
          { title: 'China contemporânea', subtopics: [] },
          { title: 'Rússia pós-URSS', subtopics: [] },
          { title: 'Conflitos internacionais', subtopics: [] },
          { title: 'Mudanças climáticas e política internacional', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 15 — História da Arte e da Cultura',
        topics: [
          { title: 'Arte clássica', subtopics: [] },
          { title: 'Arte medieval', subtopics: [] },
          { title: 'Renascimento', subtopics: [] },
          { title: 'Barroco', subtopics: [] },
          { title: 'Neoclassicismo', subtopics: [] },
          { title: 'Romantismo', subtopics: [] },
          { title: 'Realismo', subtopics: [] },
          { title: 'Modernismo', subtopics: [] },
          { title: 'Arte contemporânea', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 16 — Historiografia e Interpretação (Nível FUVEST)',
        topics: [
          { title: 'Correntes Historiográficas', subtopics: ['Positivismo', 'Materialismo Histórico', 'Escola dos Annales', 'Nova História'] },
          {
            title: 'Análise Histórica',
            subtopics: [
              'Interpretação de documentos',
              'Cartazes',
              'Charges',
              'Pinturas',
              'Fotografias',
              'Estatísticas',
              'Mapas históricos',
              'Comparação entre períodos',
              'Relação entre economia, política e cultura',
              'Construção de argumentos históricos'
            ]
          }
        ]
      }
    ]
  },
  {
    name: 'Geografia',
    color: '#22c55e',
    badge: 'Espaço e território',
    modules: [
      {
        title: 'MÓDULO 0 — Introdução à Geografia',
        topics: [
          {
            title: 'O que é Geografia',
            subtopics: [
              'Definição de Geografia',
              'Espaço geográfico',
              'Lugar',
              'Paisagem',
              'Território',
              'Região',
              'Escala geográfica',
              'Natureza e sociedade',
              'Método geográfico',
              'Categorias da Geografia'
            ]
          },
          {
            title: 'Representação do Espaço',
            subtopics: [
              'Cartografia',
              'Escalas cartográficas',
              'Projeções cartográficas',
              'Coordenadas geográficas',
              'Latitude',
              'Longitude',
              'Fusos horários',
              'Orientação',
              'Leitura de mapas',
              'Cartogramas',
              'Mapas temáticos',
              'Sensoriamento remoto',
              'Geoprocessamento',
              'Sistemas de Informação Geográfica (SIG)'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 1 — Astronomia e Geografia',
        topics: [
          {
            title: 'A Terra no Universo',
            subtopics: [
              'Sistema Solar',
              'Movimentos da Terra',
              'Rotação',
              'Translação',
              'Solstícios',
              'Equinócios',
              'Estações do ano',
              'Fusos horários',
              'Linhas imaginárias',
              'Zonas térmicas',
              'Marés',
              'Influência da Lua'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 2 — Geologia',
        topics: [
          { title: 'Estrutura da Terra', subtopics: ['Crosta', 'Manto', 'Núcleo'] },
          {
            title: 'Tectônica de Placas',
            subtopics: ['Deriva Continental', 'Limites convergentes', 'Limites divergentes', 'Limites transformantes', 'Formação de montanhas', 'Vulcanismo', 'Terremotos', 'Tsunamis']
          },
          { title: 'Rochas', subtopics: ['Ígneas', 'Sedimentares', 'Metamórficas'] },
          { title: 'Minerais', subtopics: [] },
          { title: 'Ciclo das Rochas', subtopics: [] },
          { title: 'Recursos Minerais', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 3 — Geomorfologia',
        topics: [
          { title: 'Formas de Relevo', subtopics: ['Planaltos', 'Planícies', 'Depressões', 'Montanhas'] },
          { title: 'Agentes Internos', subtopics: ['Tectonismo', 'Vulcanismo', 'Abalos sísmicos'] },
          { title: 'Agentes Externos', subtopics: ['Intemperismo', 'Erosão', 'Sedimentação'] },
          { title: 'Solos', subtopics: ['Formação dos solos', 'Horizontes', 'Tipos de solo', 'Fertilidade', 'Conservação', 'Degradação'] }
        ]
      },
      {
        title: 'MÓDULO 4 — Climatologia',
        topics: [
          { title: 'Atmosfera', subtopics: ['Camadas da atmosfera', 'Composição'] },
          { title: 'Elementos Climáticos', subtopics: ['Temperatura', 'Umidade', 'Pressão atmosférica', 'Ventos', 'Massas de ar', 'Precipitação'] },
          { title: 'Fatores Climáticos', subtopics: ['Latitude', 'Altitude', 'Continentalidade', 'Maritimidade', 'Relevo', 'Correntes marítimas', 'Vegetação'] },
          { title: 'Classificações Climáticas', subtopics: ['Köppen', 'Climas do Brasil', 'Climas do mundo'] },
          { title: 'Fenômenos Climáticos', subtopics: ['El Niño', 'La Niña', 'Monções', 'Furacões', 'Tornados'] },
          { title: 'Mudanças Climáticas', subtopics: ['Aquecimento global', 'Efeito estufa', 'Eventos extremos', 'Acordos internacionais'] }
        ]
      },
      {
        title: 'MÓDULO 5 — Hidrografia',
        topics: [
          { title: 'Águas Continentais', subtopics: ['Rios', 'Bacias hidrográficas', 'Aquíferos', 'Lagos', 'Nascentes'] },
          { title: 'Oceanografia', subtopics: ['Oceanos', 'Mares', 'Correntes marítimas', 'Marés', 'Salinidade'] },
          { title: 'Recursos Hídricos', subtopics: ['Crise hídrica', 'Gestão da água', 'Hidrelétricas', 'Poluição das águas'] }
        ]
      },
      {
        title: 'MÓDULO 6 — Biogeografia',
        topics: [
          { title: 'Biomas Mundiais', subtopics: ['Tundra', 'Taiga', 'Florestas temperadas', 'Florestas tropicais', 'Savanas', 'Estepes', 'Desertos', 'Vegetação mediterrânea'] },
          { title: 'Biomas Brasileiros', subtopics: ['Amazônia', 'Cerrado', 'Mata Atlântica', 'Caatinga', 'Pantanal', 'Pampa'] },
          { title: 'Biodiversidade', subtopics: [] },
          { title: 'Conservação Ambiental', subtopics: [] },
          { title: 'Unidades de Conservação', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 7 — População',
        topics: [
          { title: 'Demografia', subtopics: ['Crescimento populacional', 'Natalidade', 'Mortalidade', 'Fecundidade', 'Expectativa de vida', 'Pirâmides etárias', 'Transição demográfica'] },
          { title: 'Migrações', subtopics: ['Migrações internas', 'Migrações internacionais', 'Refugiados', 'Êxodo rural', 'Urbanização'] },
          { title: 'Indicadores Sociais', subtopics: ['IDH', 'Gini', 'PIB', 'Renda per capita', 'Índices de pobreza'] }
        ]
      },
      {
        title: 'MÓDULO 8 — Urbanização',
        topics: [
          { title: 'Processo de Urbanização', subtopics: ['Metropolização', 'Megacidades', 'Conurbação', 'Regiões metropolitanas'] },
          { title: 'Problemas Urbanos', subtopics: ['Mobilidade', 'Habitação', 'Saneamento', 'Violência', 'Poluição'] },
          { title: 'Planejamento Urbano', subtopics: ['Estatuto da Cidade', 'Mobilidade sustentável', 'Cidades inteligentes'] }
        ]
      },
      {
        title: 'MÓDULO 9 — Geografia Agrária',
        topics: [
          { title: 'Agricultura', subtopics: ['Agricultura familiar', 'Agronegócio', 'Agricultura intensiva', 'Agricultura extensiva', 'Agricultura de precisão', 'Agricultura sustentável'] },
          { title: 'Pecuária', subtopics: [] },
          { title: 'Reforma Agrária', subtopics: [] },
          { title: 'Estrutura Fundiária', subtopics: [] },
          { title: 'Questões Agrárias Brasileiras', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 10 — Industrialização',
        topics: [
          { title: 'Revoluções Industriais', subtopics: [] },
          { title: 'Indústria', subtopics: ['Tipos', 'Localização', 'Fatores locacionais'] },
          { title: 'Desindustrialização', subtopics: [] },
          { title: 'Indústria 4.0', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 11 — Energia',
        topics: [
          { title: 'Fontes Renováveis', subtopics: ['Solar', 'Eólica', 'Hidrelétrica', 'Biomassa', 'Geotérmica', 'Maremotriz'] },
          { title: 'Fontes Não Renováveis', subtopics: ['Petróleo', 'Carvão', 'Gás Natural', 'Nuclear'] },
          { title: 'Matriz Energética', subtopics: ['Brasil', 'Mundo'] },
          { title: 'Transição Energética', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 12 — Globalização',
        topics: [
          { title: 'Economia Mundial', subtopics: ['Divisão Internacional do Trabalho', 'Cadeias Globais de Produção', 'Multinacionais', 'Financeirização'] },
          { title: 'Comércio Internacional', subtopics: ['OMC', 'Mercosul', 'União Europeia', 'USMCA', 'ASEAN', 'BRICS'] },
          { title: 'Fluxos Globais', subtopics: ['Capitais', 'Informações', 'Pessoas', 'Mercadorias'] }
        ]
      },
      {
        title: 'MÓDULO 13 — Geopolítica',
        topics: [
          { title: 'Conceitos', subtopics: ['Estado', 'Nação', 'Fronteiras', 'Soberania', 'Território'] },
          { title: 'Guerra Fria', subtopics: [] },
          { title: 'Nova Ordem Mundial', subtopics: [] },
          { title: 'Multipolaridade', subtopics: [] },
          { title: 'Conflitos Contemporâneos', subtopics: ['Oriente Médio', 'Ucrânia', 'Taiwan', 'África', 'Ártico'] },
          { title: 'Organizações Internacionais', subtopics: ['ONU', 'OTAN', 'FMI', 'Banco Mundial', 'OMC'] }
        ]
      },
      {
        title: 'MÓDULO 14 — Geografia Econômica',
        topics: [
          { title: 'Economias e sistemas', subtopics: ['Capitalismo', 'Socialismo', 'Neoliberalismo', 'Economia digital', 'Economia verde', 'Economia circular', 'Logística', 'Transportes', 'Infraestrutura'] }
        ]
      },
      {
        title: 'MÓDULO 15 — Geografia do Brasil',
        topics: [
          { title: 'Formação Territorial', subtopics: [] },
          { title: 'Regionalização', subtopics: ['IBGE', 'Complexos Regionais'] },
          { title: 'Economia Brasileira', subtopics: [] },
          { title: 'População Brasileira', subtopics: [] },
          { title: 'Urbanização Brasileira', subtopics: [] },
          { title: 'Industrialização Brasileira', subtopics: [] },
          { title: 'Agricultura Brasileira', subtopics: [] },
          { title: 'Recursos Naturais', subtopics: [] },
          { title: 'Questões Ambientais Brasileiras', subtopics: [] },
          { title: 'Amazônia', subtopics: [] },
          { title: 'Cerrado', subtopics: [] },
          { title: 'Semiárido', subtopics: [] },
          { title: 'Pantanal', subtopics: [] },
          { title: 'Litoral Brasileiro', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 16 — Meio Ambiente',
        topics: [
          { title: 'Problemas Ambientais', subtopics: ['Desmatamento', 'Desertificação', 'Erosão', 'Poluição', 'Chuva ácida', 'Ilhas de calor', 'Inversão térmica'] },
          { title: 'Desenvolvimento Sustentável', subtopics: [] },
          { title: 'Agenda 2030', subtopics: [] },
          { title: 'Economia Verde', subtopics: [] },
          { title: 'Justiça Climática', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 17 — Geografia da Saúde',
        topics: [
          { title: 'Saúde e espaço', subtopics: ['Distribuição espacial das doenças', 'Epidemiologia', 'Pandemias', 'Endemias', 'Vetores', 'Saneamento básico', 'Urbanização e saúde', 'Mudanças climáticas e saúde', 'Segurança alimentar', 'Geografia médica (introdução)'] }
        ]
      },
      {
        title: 'MÓDULO 18 — Cartografia Avançada',
        topics: [
          { title: 'Representações avançadas', subtopics: ['Interpretação de mapas', 'Cartogramas', 'Climogramas', 'Pirâmides etárias', 'Gráficos demográficos', 'Imagens de satélite', 'SIG', 'Sensoriamento remoto'] }
        ]
      },
      {
        title: 'MÓDULO 19 — Atualidades Geográficas',
        topics: [
          { title: 'Temas atuais', subtopics: ['Crises migratórias', 'Segurança alimentar', 'Crise energética', 'Inteligência Artificial e economia', 'Mudanças climáticas', 'Transição energética', 'Recursos estratégicos (lítio, terras raras)', 'Água como recurso geopolítico', 'Geopolítica do Ártico', 'Desastres naturais recentes'] }
        ]
      },
      {
        title: 'MÓDULO 20 — Geografia Aplicada (Nível FUVEST)',
        topics: [
          { title: 'Interpretação', subtopics: ['Mapas', 'Tabelas', 'Climogramas', 'Fotografias aéreas', 'Imagens de satélite', 'Charges', 'Reportagens', 'Dados estatísticos'] },
          { title: 'Relações Interdisciplinares', subtopics: ['Geografia e História', 'Geografia e Biologia', 'Geografia e Química', 'Geografia e Física', 'Geografia e Sociologia', 'Geografia e Atualidades'] },
          { title: 'Estudos de Caso', subtopics: ['Questões ambientais brasileiras', 'Conflitos internacionais', 'Saúde pública', 'Urbanização', 'Desenvolvimento regional'] }
        ]
      }
    ]
  },
  {
    name: 'Sociologia',
    color: '#a78bfa',
    badge: 'Sociedade e cultura',
    modules: [
      {
        title: 'MÓDULO 0 — Introdução à Sociologia',
        topics: [
          {
            title: 'O que é Sociologia',
            subtopics: [
              'Definição de Sociologia',
              'Origem da Sociologia',
              'Contexto histórico do surgimento',
              'Revolução Industrial',
              'Revolução Francesa',
              'Iluminismo',
              'Método científico nas Ciências Sociais',
              'Diferença entre Ciências Naturais e Ciências Sociais',
              'Objetividade e subjetividade',
              'Imaginação sociológica (C. Wright Mills)'
            ]
          },
          {
            title: 'Conceitos Fundamentais',
            subtopics: [
              'Sociedade',
              'Indivíduo',
              'Grupo social',
              'Instituição social',
              'Estrutura social',
              'Ação social',
              'Fato social',
              'Cultura',
              'Socialização',
              'Identidade',
              'Papéis sociais',
              'Status social',
              'Normas',
              'Valores',
              'Controle social'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 1 — Os Clássicos da Sociologia',
        topics: [
          { title: 'Auguste Comte', subtopics: ['Positivismo', 'Lei dos Três Estados', 'Ordem e progresso', 'Sociologia como ciência'] },
          {
            title: 'Émile Durkheim',
            subtopics: ['Fato social', 'Coerção social', 'Solidariedade mecânica', 'Solidariedade orgânica', 'Consciência coletiva', 'Anomia', 'Divisão social do trabalho', 'Suicídio']
          },
          {
            title: 'Karl Marx',
            subtopics: ['Materialismo histórico', 'Materialismo dialético', 'Infraestrutura', 'Superestrutura', 'Modo de produção', 'Luta de classes', 'Alienação', 'Mais-valia', 'Ideologia', 'Fetichismo da mercadoria']
          },
          {
            title: 'Max Weber',
            subtopics: ['Ação social', 'Tipos ideais', 'Dominação', 'Poder', 'Burocracia', 'Ética Protestante', 'Racionalização', 'Desencantamento do mundo']
          }
        ]
      },
      {
        title: 'MÓDULO 2 — Cultura',
        topics: [
          { title: 'Conceitos', subtopics: ['Cultura', 'Natureza', 'Cultura material', 'Cultura imaterial', 'Diversidade cultural'] },
          { title: 'Processos Culturais', subtopics: ['Etnocentrismo', 'Relativismo cultural', 'Aculturação', 'Enculturação', 'Multiculturalismo', 'Interculturalidade'] },
          { title: 'Indústria Cultural', subtopics: ['Escola de Frankfurt', 'Adorno', 'Horkheimer', 'Cultura de massa', 'Cultura popular', 'Cultura erudita'] },
          { title: 'Globalização Cultural', subtopics: ['Hibridização', 'Homogeneização', 'Resistência cultural'] }
        ]
      },
      {
        title: 'MÓDULO 3 — Socialização',
        topics: [
          { title: 'Agentes de Socialização', subtopics: ['Família', 'Escola', 'Religião', 'Estado', 'Mídia', 'Redes sociais', 'Grupos de pares'] },
          { title: 'Processos', subtopics: ['Socialização primária', 'Socialização secundária', 'Ressocialização'] }
        ]
      },
      {
        title: 'MÓDULO 4 — Estratificação Social',
        topics: [
          { title: 'Classes Sociais', subtopics: ['Classe', 'Estamento', 'Casta'] },
          { title: 'Desigualdade Social', subtopics: ['Renda', 'Educação', 'Saúde', 'Mobilidade social'] },
          { title: 'Pobreza', subtopics: ['Pobreza absoluta', 'Pobreza relativa', 'Exclusão social'] },
          { title: 'Capital (Pierre Bourdieu)', subtopics: ['Capital econômico', 'Capital cultural', 'Capital social', 'Capital simbólico', 'Habitus'] }
        ]
      },
      {
        title: 'MÓDULO 5 — Trabalho',
        topics: [
          { title: 'História do Trabalho', subtopics: ['Escravidão', 'Servidão', 'Trabalho assalariado'] },
          { title: 'Revolução Industrial', subtopics: [] },
          { title: 'Fordismo', subtopics: [] },
          { title: 'Taylorismo', subtopics: [] },
          { title: 'Toyotismo', subtopics: [] },
          { title: 'Automação', subtopics: [] },
          { title: 'Economia Digital', subtopics: [] },
          { title: 'Plataformas Digitais', subtopics: [] },
          { title: 'Inteligência Artificial e Trabalho', subtopics: [] },
          { title: 'Desemprego', subtopics: [] },
          { title: 'Precarização', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 6 — Estado e Política',
        topics: [
          { title: 'Estado', subtopics: ['Origem', 'Funções'] },
          { title: 'Poder', subtopics: ['Autoridade', 'Legitimidade'] },
          { title: 'Democracia', subtopics: [] },
          { title: 'Cidadania', subtopics: [] },
          { title: 'Direitos Humanos', subtopics: [] },
          { title: 'Constituição', subtopics: [] },
          { title: 'Participação Política', subtopics: [] },
          { title: 'Partidos Políticos', subtopics: [] },
          { title: 'Movimentos Sociais', subtopics: [] },
          { title: 'Sociedade Civil', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 7 — Ideologias Políticas',
        topics: [
          { title: 'Ideologias', subtopics: ['Liberalismo', 'Conservadorismo', 'Socialismo', 'Comunismo', 'Anarquismo', 'Nacionalismo', 'Fascismo', 'Neoliberalismo', 'Social-democracia'] }
        ]
      },
      {
        title: 'MÓDULO 8 — Economia e Sociedade',
        topics: [
          { title: 'Capitalismo', subtopics: ['Origem', 'Desenvolvimento', 'Fases'] },
          { title: 'Globalização', subtopics: [] },
          { title: 'Consumo', subtopics: [] },
          { title: 'Sociedade de Consumo', subtopics: [] },
          { title: 'Desenvolvimento Sustentável', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 9 — Família',
        topics: [
          { title: 'Transformações Históricas', subtopics: [] },
          { title: 'Estruturas Familiares', subtopics: [] },
          { title: 'Casamento', subtopics: [] },
          { title: 'Divisão Sexual do Trabalho', subtopics: [] },
          { title: 'Violência Doméstica', subtopics: [] },
          { title: 'Políticas Públicas', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 10 — Gênero e Sexualidade',
        topics: [
          { title: 'Sexo e Gênero', subtopics: [] },
          { title: 'Identidade de Gênero', subtopics: [] },
          { title: 'Orientação Sexual', subtopics: [] },
          { title: 'Feminismos', subtopics: ['Primeira onda', 'Segunda onda', 'Terceira onda', 'Quarta onda'] },
          { title: 'Masculinidades', subtopics: [] },
          { title: 'Diversidade', subtopics: [] },
          { title: 'Direitos LGBTQIA+', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 11 — Raça e Etnia',
        topics: [
          { title: 'Conceitos', subtopics: ['Raça (perspectiva social)', 'Etnia', 'Racismo', 'Preconceito', 'Discriminação'] },
          { title: 'Escravidão', subtopics: [] },
          { title: 'Pós-abolição', subtopics: [] },
          { title: 'Racismo Estrutural', subtopics: [] },
          { title: 'Ações Afirmativas', subtopics: [] },
          { title: 'Povos Indígenas', subtopics: [] },
          { title: 'Povos Tradicionais', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 12 — Educação',
        topics: [
          { title: 'Escola', subtopics: [] },
          { title: 'Educação e Sociedade', subtopics: [] },
          { title: 'Meritocracia', subtopics: [] },
          { title: 'Reprodução Social', subtopics: ['Bourdieu'] },
          { title: 'Paulo Freire', subtopics: ['Pedagogia do Oprimido', 'Educação crítica'] }
        ]
      },
      {
        title: 'MÓDULO 13 — Religião',
        topics: [
          { title: 'Sociologia da Religião', subtopics: [] },
          { title: 'Durkheim', subtopics: [] },
          { title: 'Weber', subtopics: [] },
          { title: 'Secularização', subtopics: [] },
          { title: 'Fundamentalismo', subtopics: [] },
          { title: 'Intolerância Religiosa', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 14 — Comunicação e Mídia',
        topics: [
          { title: 'Meios de Comunicação', subtopics: [] },
          { title: 'Redes Sociais', subtopics: [] },
          { title: 'Fake News', subtopics: [] },
          { title: 'Algoritmos', subtopics: [] },
          { title: 'Opinião Pública', subtopics: [] },
          { title: 'Cultura Digital', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 15 — Violência e Segurança',
        topics: [
          { title: 'Violência e segurança', subtopics: ['Violência urbana', 'Criminalidade', 'Sistema prisional', 'Políticas de segurança', 'Violência simbólica', 'Violência estrutural'] }
        ]
      },
      {
        title: 'MÓDULO 16 — Saúde e Sociedade',
        topics: [
          {
            title: 'Sociologia da Saúde',
            subtopics: ['Determinantes sociais da saúde', 'SUS', 'Saúde coletiva', 'Medicina preventiva', 'Epidemiologia social', 'Desigualdades em saúde', 'Medicalização', 'Saúde mental', 'Pandemias', 'Bioética', 'Envelhecimento populacional']
          }
        ]
      },
      {
        title: 'MÓDULO 17 — Meio Ambiente e Sociedade',
        topics: [
          { title: 'Sociedade e ambiente', subtopics: ['Desenvolvimento sustentável', 'Justiça ambiental', 'Mudanças climáticas', 'Urbanização', 'Mobilidade urbana', 'Crise hídrica', 'Consumo consciente'] }
        ]
      },
      {
        title: 'MÓDULO 18 — Globalização',
        topics: [
          { title: 'Globalização', subtopics: ['Fluxos migratórios', 'Refugiados', 'Organizações internacionais', 'BRICS', 'ONU', 'Desigualdade global', 'Geopolítica contemporânea'] }
        ]
      },
      {
        title: 'MÓDULO 19 — Pensadores Contemporâneos',
        topics: [
          { title: 'Pierre Bourdieu', subtopics: [] },
          { title: 'Michel Foucault', subtopics: [] },
          { title: 'Zygmunt Bauman', subtopics: ['Modernidade líquida'] },
          { title: 'Anthony Giddens', subtopics: [] },
          { title: 'Jürgen Habermas', subtopics: [] },
          { title: 'Manuel Castells', subtopics: ['Sociedade em rede'] },
          { title: 'Byung-Chul Han', subtopics: ['Sociedade do cansaço'] },
          { title: 'Boaventura de Sousa Santos', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 20 — Métodos de Pesquisa em Sociologia',
        topics: [
          { title: 'Métodos de pesquisa', subtopics: ['Pesquisa quantitativa', 'Pesquisa qualitativa', 'Entrevistas', 'Questionários', 'Observação participante', 'Estudos de caso', 'Estatísticas sociais', 'Leitura e interpretação de gráficos'] }
        ]
      },
      {
        title: 'MÓDULO 21 — Sociologia Aplicada (Nível FUVEST)',
        topics: [
          { title: 'Interpretação Sociológica', subtopics: ['Análise de textos', 'Charges', 'Cartuns', 'Fotografias', 'Propagandas', 'Dados estatísticos', 'Indicadores sociais', 'Estudos de caso'] },
          { title: 'Relações Interdisciplinares', subtopics: ['Sociologia e História', 'Sociologia e Geografia', 'Sociologia e Filosofia', 'Sociologia e Biologia', 'Sociologia e Economia', 'Sociologia e Redação'] },
          { title: 'Temas Contemporâneos', subtopics: ['Inteligência Artificial', 'Big Data', 'Vigilância digital', 'Polarização política', 'Democracia digital', 'Trabalho remoto', 'Crise climática', 'Envelhecimento da população', 'Biotecnologia', 'Ética na ciência'] }
        ]
      }
    ]
  },
  {
    name: 'Filosofia',
    color: '#60a5fa',
    badge: 'Pensamento crítico',
    modules: [
      {
        title: 'MÓDULO 0 — Introdução à Filosofia',
        topics: [
          {
            title: 'O que é Filosofia',
            subtopics: [
              'Origem da Filosofia',
              'Significado da palavra filosofia',
              'Filosofia e mito',
              'Filosofia e religião',
              'Filosofia e ciência',
              'Filosofia e senso comum',
              'Filosofia e ideologia',
              'Pensamento crítico',
              'Argumentação filosófica',
              'Método filosófico'
            ]
          },
          {
            title: 'Áreas da Filosofia',
            subtopics: [
              'Metafísica',
              'Ontologia',
              'Epistemologia',
              'Gnoseologia',
              'Ética',
              'Estética',
              'Filosofia Política',
              'Filosofia da Ciência',
              'Filosofia da Linguagem',
              'Lógica'
            ]
          },
          {
            title: 'Como Ler Filosofia',
            subtopics: [
              'Leitura de textos filosóficos',
              'Identificação de argumentos',
              'Premissas',
              'Conclusões',
              'Contra-argumentação',
              'Interpretação de conceitos'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 1 — Filosofia Antiga',
        topics: [
          {
            title: 'Os Pré-Socráticos',
            subtopics: [
              'Escola Jônica',
              'Tales de Mileto',
              'Anaximandro',
              'Anaxímenes',
              'Pitagóricos',
              'Pitágoras',
              'Número como princípio',
              'Heráclito',
              'Devir',
              'Logos',
              'Unidade dos contrários',
              'Parmênides',
              'Ser',
              'Imobilidade',
              'Aparência e realidade',
              'Empédocles',
              'Quatro elementos',
              'Anaxágoras',
              'Nous',
              'Demócrito',
              'Atomismo'
            ]
          },
          { title: 'Sofistas', subtopics: ['Protágoras', 'Górgias', 'Relativismo', 'Retórica'] },
          { title: 'Sócrates', subtopics: ['Ironia', 'Maiêutica', 'Virtude', 'Conhece-te a ti mesmo', 'Intelectualismo moral'] },
          {
            title: 'Platão',
            subtopics: ['Mundo sensível', 'Mundo inteligível', 'Teoria das Ideias', 'Mito da Caverna', 'Justiça', 'Educação', 'Estado Ideal']
          },
          {
            title: 'Aristóteles',
            subtopics: ['Lógica', 'Silogismo', 'Quatro causas', 'Ato e potência', 'Virtude', 'Ética da justa medida', 'Política', 'Felicidade (Eudaimonia)']
          }
        ]
      },
      {
        title: 'MÓDULO 2 — Filosofia Helenística',
        topics: [
          { title: 'Estoicismo', subtopics: ['Zenão', 'Virtude', 'Razão', 'Destino', 'Autocontrole'] },
          { title: 'Epicurismo', subtopics: ['Epicuro', 'Prazer', 'Ataraxia', 'Amizade'] },
          { title: 'Ceticismo', subtopics: ['Pirro', 'Suspensão do juízo'] },
          { title: 'Cinismo', subtopics: ['Diógenes', 'Simplicidade', 'Crítica à sociedade'] }
        ]
      },
      {
        title: 'MÓDULO 3 — Filosofia Medieval',
        topics: [
          { title: 'Patrística', subtopics: ['Santo Agostinho', 'Fé e razão', 'Livre-arbítrio', 'Mal', 'Tempo'] },
          { title: 'Escolástica', subtopics: ['São Tomás de Aquino', 'Aristotelismo cristão', 'Cinco vias', 'Lei natural', 'Razão e fé'] },
          { title: 'Filosofia Islâmica', subtopics: ['Avicena', 'Averróis'] },
          { title: 'Filosofia Judaica', subtopics: ['Maimônides'] }
        ]
      },
      {
        title: 'MÓDULO 4 — Filosofia Moderna',
        topics: [
          { title: 'Renascimento', subtopics: ['Humanismo', 'Antropocentrismo'] },
          { title: 'Racionalismo', subtopics: [] },
          { title: 'René Descartes', subtopics: ['Dúvida metódica', 'Cogito', 'Método cartesiano'] },
          { title: 'Spinoza', subtopics: ['Substância', 'Deus e natureza'] },
          { title: 'Leibniz', subtopics: ['Mônadas'] },
          { title: 'Empirismo', subtopics: [] },
          { title: 'Francis Bacon', subtopics: ['Método indutivo'] },
          { title: 'John Locke', subtopics: ['Tábula rasa'] },
          { title: 'George Berkeley', subtopics: ['Idealismo'] },
          { title: 'David Hume', subtopics: ['Causalidade', 'Ceticismo'] }
        ]
      },
      {
        title: 'MÓDULO 5 — Iluminismo',
        topics: [
          { title: 'Montesquieu', subtopics: ['Separação dos poderes'] },
          { title: 'Voltaire', subtopics: ['Liberdade religiosa', 'Tolerância'] },
          { title: 'Rousseau', subtopics: ['Contrato Social', 'Vontade Geral'] },
          { title: 'Diderot', subtopics: ['Enciclopédia'] },
          { title: 'Adam Smith', subtopics: ['Liberalismo econômico'] }
        ]
      },
      {
        title: 'MÓDULO 6 — Idealismo Alemão',
        topics: [
          { title: 'Immanuel Kant', subtopics: ['Juízos', 'Razão pura', 'Razão prática', 'Imperativo categórico', 'Autonomia', 'Moral'] },
          { title: 'Hegel', subtopics: ['Dialética', 'Espírito Absoluto', 'História'] }
        ]
      },
      {
        title: 'MÓDULO 7 — Filosofia Contemporânea',
        topics: [
          { title: 'Karl Marx', subtopics: ['Materialismo histórico', 'Alienação', 'Luta de classes', 'Mais-valia'] },
          { title: 'Friedrich Nietzsche', subtopics: ['Vontade de potência', 'Niilismo', 'Além-do-homem', 'Moral dos senhores e escravos', 'Morte de Deus'] },
          {
            title: 'Existencialismo',
            subtopics: [
              'Kierkegaard',
              'Angústia',
              'Fé',
              'Sartre',
              'Liberdade',
              'Responsabilidade',
              'Má-fé',
              'Simone de Beauvoir',
              'Existencialismo',
              'Feminismo',
              'Camus',
              'Absurdo',
              'Revolta'
            ]
          },
          { title: 'Fenomenologia', subtopics: ['Husserl', 'Intencionalidade', 'Heidegger', 'Ser', 'Existência'] }
        ]
      },
      {
        title: 'MÓDULO 8 — Filosofia Política',
        topics: [
          { title: 'Contratualismo', subtopics: ['Hobbes', 'Locke', 'Rousseau'] },
          { title: 'Liberalismo', subtopics: [] },
          { title: 'Socialismo', subtopics: [] },
          { title: 'Anarquismo', subtopics: [] },
          { title: 'Democracia', subtopics: [] },
          { title: 'Totalitarismo', subtopics: [] },
          { title: 'Justiça', subtopics: ['John Rawls', 'Nozick'] },
          { title: 'Poder', subtopics: ['Michel Foucault'] }
        ]
      },
      {
        title: 'MÓDULO 9 — Ética',
        topics: [
          { title: 'Conceitos Fundamentais', subtopics: ['Moral', 'Ética', 'Valores', 'Virtude', 'Dever', 'Liberdade'] },
          { title: 'Ética Antiga', subtopics: [] },
          { title: 'Ética Cristã', subtopics: [] },
          { title: 'Ética Kantiana', subtopics: [] },
          { title: 'Utilitarismo', subtopics: ['Bentham', 'Mill'] },
          { title: 'Bioética', subtopics: ['Autonomia', 'Beneficência', 'Não maleficência', 'Justiça'] },
          {
            title: 'Ética Médica',
            subtopics: ['Sigilo médico', 'Consentimento informado', 'Eutanásia', 'Aborto', 'Clonagem', 'Engenharia genética', 'Inteligência Artificial na Medicina']
          }
        ]
      },
      {
        title: 'MÓDULO 10 — Estética',
        topics: [
          { title: 'Arte', subtopics: ['Belo', 'Sublime', 'Gosto'] },
          { title: 'Platão', subtopics: [] },
          { title: 'Aristóteles', subtopics: [] },
          { title: 'Kant', subtopics: [] },
          { title: 'Arte Contemporânea', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 11 — Epistemologia',
        topics: [
          { title: 'Conhecimento', subtopics: ['Verdade', 'Crença', 'Justificação'] },
          { title: 'Ciência', subtopics: ['Positivismo', 'Karl Popper', 'Thomas Kuhn', 'Paradigmas', 'Revoluções científicas'] },
          { title: 'Filosofia da Ciência', subtopics: ['Método científico', 'Falseabilidade', 'Limites da ciência'] }
        ]
      },
      {
        title: 'MÓDULO 12 — Lógica',
        topics: [
          { title: 'Argumentação', subtopics: ['Premissas', 'Conclusões'] },
          { title: 'Proposições', subtopics: [] },
          { title: 'Silogismos', subtopics: [] },
          { title: 'Validade', subtopics: [] },
          { title: 'Falácias', subtopics: ['Ad hominem', 'Espantalho', 'Falso dilema', 'Generalização apressada', 'Petição de princípio', 'Apelo à autoridade', 'Apelo à emoção'] }
        ]
      },
      {
        title: 'MÓDULO 13 — Filosofia da Linguagem',
        topics: [
          { title: 'Linguagem', subtopics: ['Significado', 'Referência', 'Wittgenstein', 'Jogos de linguagem', 'Comunicação', 'Discurso'] }
        ]
      },
      {
        title: 'MÓDULO 14 — Filosofia Brasileira e Latino-Americana',
        topics: [
          { title: 'Pensamento latino-americano', subtopics: ['Paulo Freire', 'Darcy Ribeiro', 'Enrique Dussel', 'Filosofia da Libertação', 'Pensamento decolonial (introdução)'] }
        ]
      },
      {
        title: 'MÓDULO 15 — Filosofia Aplicada (Nível FUVEST)',
        topics: [
          { title: 'Interpretação de Textos Filosóficos', subtopics: ['Identificação da tese', 'Argumentos', 'Contra-argumentos', 'Comparação entre filósofos'] },
          { title: 'Relações Interdisciplinares', subtopics: ['Filosofia e História', 'Filosofia e Sociologia', 'Filosofia e Literatura', 'Filosofia e Ciência', 'Filosofia e Política'] },
          { title: 'Aplicações Contemporâneas', subtopics: ['Democracia', 'Direitos Humanos', 'Inteligência Artificial', 'Meio Ambiente', 'Tecnologia', 'Bioética', 'Liberdade de expressão'] }
        ]
      }
    ]
  },
  {
    name: 'Física',
    color: '#f97316',
    badge: 'Movimento e energia',
    modules: [
      {
        title: 'MÓDULO 0 — Fundamentos da Física',
        topics: [
          {
            title: 'O que é Física',
            subtopics: [
              'Definição de Física',
              'Método científico',
              'Grandezas físicas',
              'Grandezas escalares',
              'Grandezas vetoriais',
              'Sistema Internacional de Unidades (SI)',
              'Algarismos significativos',
              'Notação científica',
              'Ordem de grandeza',
              'Análise dimensional',
              'Erros experimentais',
              'Precisão e exatidão'
            ]
          },
          {
            title: 'Matemática para Física',
            subtopics: [
              'Razões e proporções',
              'Regra de três',
              'Potenciação e radiciação',
              'Equações do 1º e 2º grau',
              'Funções',
              'Trigonometria básica',
              'Geometria plana',
              'Leitura de gráficos'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 1 — Vetores',
        topics: [
          {
            title: 'Conceitos',
            subtopics: ['Grandezas vetoriais', 'Representação vetorial', 'Módulo', 'Direção', 'Sentido']
          },
          {
            title: 'Operações',
            subtopics: [
              'Soma vetorial',
              'Diferença vetorial',
              'Método do paralelogramo',
              'Método do polígono',
              'Decomposição vetorial',
              'Componentes cartesianas',
              'Produto escalar (conceito)',
              'Produto vetorial (conceito)'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 2 — Cinemática',
        topics: [
          {
            title: 'Movimento',
            subtopics: ['Referencial', 'Repouso', 'Movimento', 'Trajetória', 'Deslocamento', 'Distância percorrida']
          },
          { title: 'Velocidade', subtopics: ['Velocidade média', 'Velocidade instantânea'] },
          { title: 'Aceleração', subtopics: ['Média', 'Instantânea'] },
          { title: 'Movimento Uniforme (MU)', subtopics: ['Equação horária', 'Gráficos', 'Interpretação'] },
          {
            title: 'Movimento Uniformemente Variado (MUV)',
            subtopics: ['Equações de Torricelli', 'Função horária', 'Gráficos', 'Queda livre', 'Lançamento vertical']
          },
          {
            title: 'Movimento Circular',
            subtopics: ['Período', 'Frequência', 'Velocidade angular', 'Velocidade linear', 'Aceleração centrípeta', 'Força centrípeta']
          },
          { title: 'Lançamentos', subtopics: ['Horizontal', 'Oblíquo'] }
        ]
      },
      {
        title: 'MÓDULO 3 — Dinâmica',
        topics: [
          { title: 'Leis de Newton', subtopics: ['Primeira Lei', 'Segunda Lei', 'Terceira Lei'] },
          {
            title: 'Forças',
            subtopics: ['Peso', 'Normal', 'Tração', 'Elástica', 'Atrito estático', 'Atrito cinético', 'Resistência do ar']
          },
          { title: 'Plano Inclinado', subtopics: [] },
          { title: 'Sistemas de Partículas', subtopics: [] },
          { title: 'Polias', subtopics: [] },
          { title: 'Dinâmica do Movimento Circular', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 4 — Trabalho e Energia',
        topics: [
          { title: 'Trabalho', subtopics: ['Trabalho constante', 'Trabalho variável (conceito)'] },
          { title: 'Energia', subtopics: ['Cinética', 'Potencial gravitacional', 'Potencial elástica', 'Mecânica'] },
          { title: 'Conservação da Energia', subtopics: [] },
          { title: 'Potência', subtopics: [] },
          { title: 'Rendimento', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 5 — Quantidade de Movimento',
        topics: [
          { title: 'Momento Linear', subtopics: [] },
          { title: 'Impulso', subtopics: [] },
          { title: 'Conservação da Quantidade de Movimento', subtopics: [] },
          { title: 'Colisões', subtopics: ['Elásticas', 'Inelásticas', 'Parcialmente elásticas'] }
        ]
      },
      {
        title: 'MÓDULO 6 — Gravitação Universal',
        topics: [
          {
            title: 'Gravitação',
            subtopics: ['Lei da Gravitação Universal', 'Campo gravitacional', 'Aceleração da gravidade', 'Satélites', 'Leis de Kepler', 'Órbitas', 'Velocidade de escape']
          }
        ]
      },
      {
        title: 'MÓDULO 7 — Estática',
        topics: [
          { title: 'Equilíbrio', subtopics: ['Translacional', 'Rotacional'] },
          { title: 'Torque', subtopics: [] },
          { title: 'Centro de Massa', subtopics: [] },
          { title: 'Alavancas', subtopics: [] },
          { title: 'Máquinas Simples', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 8 — Hidrostática',
        topics: [
          { title: 'Densidade', subtopics: [] },
          { title: 'Pressão', subtopics: [] },
          { title: 'Pressão Atmosférica', subtopics: [] },
          { title: 'Princípio de Pascal', subtopics: [] },
          { title: 'Princípio de Stevin', subtopics: [] },
          { title: 'Princípio de Arquimedes', subtopics: [] },
          { title: 'Empuxo', subtopics: [] },
          { title: 'Flutuação', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 9 — Hidrodinâmica',
        topics: [
          { title: 'Fluidos em movimento', subtopics: ['Vazão', 'Equação da Continuidade', 'Equação de Bernoulli', 'Venturi', 'Aplicações médicas (fluxo sanguíneo)'] }
        ]
      },
      {
        title: 'MÓDULO 10 — Termologia',
        topics: [
          { title: 'Temperatura', subtopics: ['Escalas térmicas', 'Conversões'] },
          { title: 'Dilatação', subtopics: ['Linear', 'Superficial', 'Volumétrica'] },
          { title: 'Calor', subtopics: ['Sensível', 'Latente'] },
          { title: 'Mudanças de Estado', subtopics: [] },
          { title: 'Calorimetria', subtopics: [] },
          { title: 'Trocas de Calor', subtopics: [] },
          { title: 'Propagação do Calor', subtopics: ['Condução', 'Convecção', 'Radiação'] }
        ]
      },
      {
        title: 'MÓDULO 11 — Termodinâmica',
        topics: [
          { title: 'Gases Ideais', subtopics: ['Equação de Clapeyron', 'Transformações gasosas'] },
          { title: 'Leis da Termodinâmica', subtopics: ['Primeira Lei', 'Segunda Lei', 'Máquinas térmicas', 'Ciclo de Carnot', 'Entropia'] }
        ]
      },
      {
        title: 'MÓDULO 12 — Ondulatória',
        topics: [
          { title: 'Ondas', subtopics: ['Conceito', 'Classificação'] },
          { title: 'Características', subtopics: ['Comprimento de onda', 'Frequência', 'Período', 'Velocidade'] },
          { title: 'Fenômenos Ondulatórios', subtopics: ['Reflexão', 'Refração', 'Difração', 'Interferência', 'Polarização', 'Ressonância'] }
        ]
      },
      {
        title: 'MÓDULO 13 — Acústica',
        topics: [
          { title: 'Som', subtopics: [] },
          { title: 'Intensidade sonora', subtopics: [] },
          { title: 'Altura', subtopics: [] },
          { title: 'Timbre', subtopics: [] },
          { title: 'Eco', subtopics: [] },
          { title: 'Reverberação', subtopics: [] },
          { title: 'Efeito Doppler', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 14 — Óptica Geométrica',
        topics: [
          { title: 'Luz', subtopics: ['Natureza', 'Velocidade'] },
          { title: 'Reflexão', subtopics: ['Espelhos planos', 'Espelhos esféricos'] },
          { title: 'Refração', subtopics: ['Lei de Snell', 'Índice de refração', 'Reflexão total'] },
          { title: 'Lentes', subtopics: ['Convergentes', 'Divergentes', 'Formação de imagens'] },
          { title: 'Instrumentos Ópticos', subtopics: ['Lupa', 'Microscópio', 'Telescópio', 'Olho humano', 'Defeitos da visão'] }
        ]
      },
      {
        title: 'MÓDULO 15 — Óptica Física',
        topics: [{ title: 'Fenômenos da luz', subtopics: ['Difração', 'Interferência', 'Polarização', 'Natureza dual da luz'] }]
      },
      {
        title: 'MÓDULO 16 — Eletrostática',
        topics: [
          { title: 'Cargas Elétricas', subtopics: ['Eletrização', 'Condutores', 'Isolantes'] },
          { title: 'Lei de Coulomb', subtopics: [] },
          { title: 'Campo Elétrico', subtopics: [] },
          { title: 'Potencial Elétrico', subtopics: [] },
          { title: 'Capacitores', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 17 — Corrente Elétrica',
        topics: [
          { title: 'Corrente', subtopics: [] },
          { title: 'Resistência', subtopics: [] },
          { title: 'Leis de Ohm', subtopics: [] },
          { title: 'Associação de Resistores', subtopics: ['Série', 'Paralelo', 'Mista'] },
          { title: 'Potência Elétrica', subtopics: [] },
          { title: 'Geradores', subtopics: [] },
          { title: 'Receptores', subtopics: [] },
          { title: 'Circuitos Elétricos', subtopics: ['Leis de Kirchhoff'] }
        ]
      },
      {
        title: 'MÓDULO 18 — Magnetismo',
        topics: [{ title: 'Magnetismo', subtopics: ['Ímãs', 'Campo magnético', 'Força magnética', 'Movimento de cargas', 'Espiras', 'Solenoides'] }]
      },
      {
        title: 'MÓDULO 19 — Eletromagnetismo',
        topics: [
          { title: 'Indução eletromagnética', subtopics: ['Lei de Faraday', 'Lei de Lenz'] },
          { title: 'Transformadores', subtopics: [] },
          { title: 'Corrente alternada', subtopics: [] },
          { title: 'Motores elétricos', subtopics: [] },
          { title: 'Geradores elétricos', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 20 — Física Moderna',
        topics: [
          {
            title: 'Relatividade',
            subtopics: ['Relatividade de Galileu', 'Relatividade Restrita (conceitos)', 'Dilatação do tempo', 'Contração do espaço', 'Equivalência massa-energia']
          },
          {
            title: 'Física Quântica',
            subtopics: ['Corpo negro', 'Efeito fotoelétrico', 'Dualidade onda-partícula', 'Modelo de Bohr', 'Princípio da Incerteza']
          },
          {
            title: 'Física Nuclear',
            subtopics: ['Radioatividade', 'Decaimentos', 'Meia-vida', 'Fissão', 'Fusão', 'Aplicações médicas', 'Radioterapia', 'Medicina Nuclear']
          }
        ]
      },
      {
        title: 'MÓDULO 21 — Física Experimental',
        topics: [
          { title: 'Análise de dados', subtopics: ['Análise de gráficos', 'Construção de gráficos', 'Interpretação de tabelas', 'Estimativas', 'Erro experimental', 'Experimentos clássicos'] }
        ]
      },
      {
        title: 'MÓDULO 22 — Física Aplicada',
        topics: [
          { title: 'Física e saúde', subtopics: ['Física no corpo humano', 'Biomecânica', 'Biofísica', 'Instrumentação médica', 'Ultrassom', 'Raios X', 'Tomografia', 'Ressonância Magnética', 'Eletrocardiograma', 'Pressão arterial', 'Ventilação pulmonar'] }
        ]
      },
      {
        title: 'MÓDULO 23 — Resolução de Problemas (Nível FUVEST)',
        topics: [
          { title: 'Problemas avançados', subtopics: ['Problemas multidisciplinares', 'Questões abertas', 'Interpretação de experimentos', 'Leitura de gráficos complexos', 'Modelagem física', 'Estimativas (ordem de grandeza)', 'Questões discursivas'] }
        ]
      }
    ]
  },
  {
    name: 'Química',
    color: '#14b8a6',
    badge: 'Matéria e transformações',
    modules: [
      {
        title: 'MÓDULO 0 — Fundamentos da Química',
        topics: [
          {
            title: 'O que é Química',
            subtopics: [
              'Definição de Química',
              'Método científico',
              'Grandezas físicas e químicas',
              'Matéria',
              'Corpo',
              'Objeto',
              'Energia',
              'Fenômenos físicos',
              'Fenômenos químicos',
              'Transformações da matéria',
              'Estados físicos da matéria',
              'Mudanças de estado físico',
              'Diagramas de fases',
              'Substâncias puras',
              'Misturas',
              'Sistemas homogêneos',
              'Sistemas heterogêneos',
              'Métodos de separação de misturas',
              'Pureza de substâncias'
            ]
          },
          {
            title: 'Estrutura da Matéria',
            subtopics: [
              'Átomo',
              'Molécula',
              'Íon',
              'Elemento químico',
              'Composto químico',
              'Símbolos químicos',
              'Fórmulas químicas',
              'Massa atômica',
              'Massa molecular',
              'Número atômico',
              'Número de massa',
              'Isótopos',
              'Isóbaros',
              'Isótonos',
              'Íons'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 1 — Evolução dos Modelos Atômicos',
        topics: [
          {
            title: 'Modelos Atômicos',
            subtopics: ['Demócrito', 'Dalton', 'Thomson', 'Rutherford', 'Bohr', 'Sommerfeld', 'Modelo Quântico']
          },
          {
            title: 'Estrutura Eletrônica',
            subtopics: [
              'Prótons',
              'Nêutrons',
              'Elétrons',
              'Níveis de energia',
              'Subníveis',
              'Orbitais',
              'Distribuição eletrônica',
              'Diagrama de Linus Pauling',
              'Princípio da Exclusão de Pauli',
              'Regra de Hund'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 2 — Tabela Periódica',
        topics: [
          { title: 'Organização', subtopics: ['História', 'Períodos', 'Famílias', 'Blocos'] },
          {
            title: 'Propriedades Periódicas',
            subtopics: [
              'Raio atômico',
              'Raio iônico',
              'Energia de ionização',
              'Afinidade eletrônica',
              'Eletronegatividade',
              'Eletropositividade',
              'Caráter metálico',
              'Densidade',
              'Ponto de fusão',
              'Ponto de ebulição'
            ]
          }
        ]
      },
      {
        title: 'MÓDULO 3 — Ligações Químicas',
        topics: [
          { title: 'Ligação Iônica', subtopics: [] },
          { title: 'Ligação Covalente', subtopics: ['Simples', 'Dupla', 'Tripla', 'Coordenada (dativa)'] },
          { title: 'Ligação Metálica', subtopics: [] },
          {
            title: 'Geometria Molecular',
            subtopics: ['VSEPR', 'Linear', 'Angular', 'Trigonal plana', 'Piramidal', 'Tetraédrica', 'Bipiramidal trigonal', 'Octaédrica']
          },
          { title: 'Polaridade', subtopics: ['Polaridade das ligações', 'Polaridade das moléculas'] },
          {
            title: 'Forças Intermoleculares',
            subtopics: ['London', 'Dipolo permanente', 'Ligação de hidrogênio', 'Relação com propriedades físicas']
          }
        ]
      },
      {
        title: 'MÓDULO 4 — Funções Inorgânicas',
        topics: [
          { title: 'Ácidos', subtopics: ['Conceitos de Arrhenius, Brønsted-Lowry e Lewis', 'Nomenclatura', 'Classificação', 'Força dos ácidos'] },
          { title: 'Bases', subtopics: ['Conceitos', 'Nomenclatura', 'Classificação', 'Força das bases'] },
          { title: 'Sais', subtopics: ['Formação', 'Nomenclatura', 'Classificação', 'Solubilidade'] },
          { title: 'Óxidos', subtopics: ['Ácidos', 'Básicos', 'Anfóteros', 'Neutros', 'Peróxidos', 'Superóxidos'] },
          { title: 'Reações Inorgânicas', subtopics: ['Neutralização', 'Precipitação', 'Deslocamento', 'Dupla troca', 'Oxidação e redução (introdução)'] }
        ]
      },
      {
        title: 'MÓDULO 5 — Estequiometria',
        topics: [
          { title: 'Conceitos', subtopics: ['Mol', 'Número de Avogadro', 'Massa molar', 'Volume molar', 'Massa molecular'] },
          { title: 'Cálculos Estequiométricos', subtopics: ['Balanceamento', 'Proporções', 'Reagente limitante', 'Reagente em excesso', 'Rendimento', 'Pureza', 'Fórmula mínima', 'Fórmula molecular'] }
        ]
      },
      {
        title: 'MÓDULO 6 — Soluções',
        topics: [
          { title: 'Conceitos', subtopics: ['Soluto', 'Solvente', 'Solução'] },
          { title: 'Concentrações', subtopics: ['g/L', 'mol/L', 'ppm', 'ppb', '% (m/m, m/v, v/v)', 'Fração molar', 'Molalidade'] },
          { title: 'Diluição', subtopics: [] },
          { title: 'Mistura de Soluções', subtopics: [] },
          { title: 'Solubilidade', subtopics: ['Curvas de solubilidade', 'Saturação', 'Supersaturação'] },
          { title: 'Propriedades Coligativas', subtopics: ['Tonoscopia', 'Ebulioscopia', 'Crioscopia', 'Osmose', 'Pressão osmótica'] }
        ]
      },
      {
        title: 'MÓDULO 7 — Termoquímica',
        topics: [
          { title: 'Energia', subtopics: ['Entalpia', 'Energia interna'] },
          { title: 'Reações', subtopics: ['Exotérmicas', 'Endotérmicas'] },
          { title: 'Lei de Hess', subtopics: [] },
          { title: 'Energia de Ligação', subtopics: [] },
          { title: 'Calor de Formação', subtopics: [] },
          { title: 'Calorimetria', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 8 — Cinética Química',
        topics: [
          { title: 'Velocidade das Reações', subtopics: [] },
          { title: 'Fatores', subtopics: ['Temperatura', 'Concentração', 'Pressão', 'Superfície de contato', 'Catalisadores'] },
          { title: 'Energia de Ativação', subtopics: [] },
          { title: 'Teoria das Colisões', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 9 — Equilíbrio Químico',
        topics: [
          { title: 'Constantes', subtopics: ['Kc', 'Kp'] },
          { title: 'Princípio de Le Chatelier', subtopics: [] },
          { title: 'Equilíbrio Homogêneo', subtopics: [] },
          { title: 'Equilíbrio Heterogêneo', subtopics: [] },
          { title: 'Produto de Solubilidade (Kps)', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 10 — Equilíbrio Iônico',
        topics: [
          { title: 'Ácidos e Bases', subtopics: ['pH', 'pOH', 'Ka', 'Kb', 'Kw'] },
          { title: 'Hidrólise Salina', subtopics: [] },
          { title: 'Soluções Tampão', subtopics: [] },
          { title: 'Titulação Ácido-Base', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 11 — Eletroquímica',
        topics: [
          { title: 'Oxidação e Redução', subtopics: [] },
          { title: 'Número de Oxidação (NOX)', subtopics: [] },
          { title: 'Balanceamento por Oxirredução', subtopics: [] },
          { title: 'Pilhas', subtopics: ['Potencial padrão', 'Equação de Nernst (conceito)'] },
          { title: 'Eletrólise', subtopics: ['Ígnea', 'Aquosa'] },
          { title: 'Corrosão', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 12 — Radioatividade',
        topics: [
          { title: 'Histórico', subtopics: [] },
          { title: 'Tipos de Radiação', subtopics: ['Alfa', 'Beta', 'Gama'] },
          { title: 'Decaimento Radioativo', subtopics: [] },
          { title: 'Meia-vida', subtopics: [] },
          { title: 'Fissão', subtopics: [] },
          { title: 'Fusão', subtopics: [] },
          { title: 'Aplicações Médicas', subtopics: ['PET Scan', 'Radioterapia', 'Medicina Nuclear'] }
        ]
      },
      {
        title: 'MÓDULO 13 — Química Orgânica',
        topics: [
          { title: 'Introdução', subtopics: ['Carbono', 'Cadeias carbônicas', 'Classificação'] },
          { title: 'Hibridização', subtopics: ['sp', 'sp²', 'sp³'] },
          {
            title: 'Funções Orgânicas',
            subtopics: ['Hidrocarbonetos', 'Álcoois', 'Fenóis', 'Éteres', 'Aldeídos', 'Cetonas', 'Ácidos carboxílicos', 'Ésteres', 'Aminas', 'Amidas', 'Haletos', 'Nitrilas', 'Compostos sulfurados']
          },
          { title: 'Nomenclatura IUPAC', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 14 — Isomeria',
        topics: [
          { title: 'Plana', subtopics: ['Cadeia', 'Posição', 'Função', 'Compensação', 'Metameria'] },
          { title: 'Espacial', subtopics: ['Geométrica', 'Óptica'] }
        ]
      },
      {
        title: 'MÓDULO 15 — Reações Orgânicas',
        topics: [
          { title: 'Substituição', subtopics: [] },
          { title: 'Adição', subtopics: [] },
          { title: 'Eliminação', subtopics: [] },
          { title: 'Oxidação', subtopics: [] },
          { title: 'Redução', subtopics: [] },
          { title: 'Esterificação', subtopics: [] },
          { title: 'Hidrólise', subtopics: [] },
          { title: 'Polimerização', subtopics: [] }
        ]
      },
      {
        title: 'MÓDULO 16 — Bioquímica',
        topics: [
          { title: 'Carboidratos', subtopics: [] },
          { title: 'Lipídios', subtopics: [] },
          { title: 'Aminoácidos', subtopics: [] },
          { title: 'Proteínas', subtopics: [] },
          { title: 'Enzimas', subtopics: [] },
          { title: 'Vitaminas', subtopics: [] },
          { title: 'Ácidos Nucleicos', subtopics: [] },
          { title: 'ATP', subtopics: [] },
          { title: 'Metabolismo', subtopics: ['Respiração celular', 'Fotossíntese (aspectos químicos)', 'Fermentação'] }
        ]
      },
      {
        title: 'MÓDULO 17 — Química Ambiental',
        topics: [
          { title: 'Ciclos e impactos', subtopics: ['Ciclo do carbono', 'Ciclo do nitrogênio', 'Chuva ácida', 'Efeito estufa', 'Aquecimento global', 'Poluição atmosférica', 'Tratamento de água', 'Tratamento de esgoto', 'Química verde', 'Sustentabilidade'] }
        ]
      },
      {
        title: 'MÓDULO 18 — Química Industrial',
        topics: [
          { title: 'Processos industriais', subtopics: ['Petróleo', 'Refino', 'Biocombustíveis', 'Polímeros', 'Fertilizantes', 'Sabões e detergentes', 'Cosméticos', 'Corantes', 'Vidros', 'Cerâmicas', 'Cimento'] }
        ]
      },
      {
        title: 'MÓDULO 19 — Química Analítica',
        topics: [
          { title: 'Análises', subtopics: ['Identificação de substâncias', 'Análise qualitativa', 'Análise quantitativa', 'Cromatografia (conceitos)', 'Espectroscopia (introdução)', 'Titulações', 'Curvas de titulação'] }
        ]
      },
      {
        title: 'MÓDULO 20 — Química Experimental',
        topics: [
          { title: 'Laboratório', subtopics: ['Segurança em laboratório', 'Vidrarias', 'Equipamentos', 'Medidas experimentais', 'Erros experimentais', 'Interpretação de experimentos', 'Construção e análise de gráficos', 'Leitura de tabelas'] }
        ]
      },
      {
        title: 'MÓDULO 21 — Química Aplicada',
        topics: [
          { title: 'Aplicações', subtopics: ['Química dos medicamentos', 'Química farmacêutica (introdução)', 'Bioquímica clínica', 'Química dos alimentos', 'Química do sangue', 'Equilíbrio ácido-base no organismo', 'Metabolismo de fármacos', 'Toxicologia básica'] }
        ]
      },
      {
        title: 'MÓDULO 22 — Resolução de Problemas (Nível FUVEST)',
        topics: [
          { title: 'Questões avançadas', subtopics: ['Questões interdisciplinares', 'Interpretação de gráficos', 'Interpretação de tabelas', 'Análise de experimentos', 'Estudos de caso', 'Questões discursivas', 'Modelagem química'] }
        ]
      }
    ]
  },
  {
    name: 'Inglês',
    color: '#818cf8',
    badge: 'Leitura e vocabulário',
    modules: [
      {
        title: 'MÓDULO 1 — Gêneros Textuais',
        topics: [
          {
            title: 'Reconhecer rapidamente',
            subtopics: ['Notícias', 'Artigos científicos', 'Editorial', 'Opinião', 'Divulgação científica', 'Reportagem', 'Entrevista', 'Carta ao leitor', 'Infográficos']
          }
        ]
      },
      {
        title: 'MÓDULO 2 — Interpretação de Gráficos',
        topics: [
          { title: 'Leituras visuais', subtopics: ['Tables', 'Charts', 'Bar Graphs', 'Pie Charts', 'Infographics', 'Scientific Figures'] }
        ]
      },
      {
        title: 'MÓDULO 3 — Vocabulário Acadêmico',
        topics: [
          {
            title: 'Palavras frequentes',
            subtopics: ['research', 'evidence', 'findings', 'survey', 'disease', 'treatment', 'environment', 'climate', 'policy', 'income', 'inequality', 'development', 'sustainable', 'healthcare', 'genome', 'ethics', 'prevention', 'diagnosis', 'epidemic', 'biodiversity']
          }
        ]
      },
      {
        title: 'MÓDULO 4 — Atualidades em Inglês',
        topics: [
          { title: 'Leitura de temas atuais', subtopics: ['Saúde Pública', 'Vacinas', 'Pandemias', 'IA', 'Mudanças Climáticas', 'Economia Mundial', 'Ciência', 'Medicina', 'Tecnologia'] }
        ]
      },
      {
        title: 'MÓDULO 5 — Estratégias para FUVEST',
        topics: [
          { title: 'Estratégias de prova', subtopics: ['Encontrar palavras-chave', 'Ignorar vocabulário irrelevante', 'Inferir palavras desconhecidas', 'Ler perguntas antes do texto', 'Eliminar alternativas por contexto', 'Identificar pegadinhas'] }
        ]
      }
    ]
  }
];

const state = loadState();

const elements = {
  subjects: document.getElementById('subjects'),
  overallPercent: document.getElementById('overallPercent'),
  doneCount: document.getElementById('doneCount'),
  subjectCount: document.getElementById('subjectCount'),
  summarySubjects: document.getElementById('summarySubjects'),
  summaryTopics: document.getElementById('summaryTopics'),
  summaryDone: document.getElementById('summaryDone'),
  summaryLeft: document.getElementById('summaryLeft'),
  exportBtn: document.getElementById('exportBtn'),
  importInput: document.getElementById('importInput'),
  resetBtn: document.getElementById('resetBtn'),
  toast: document.getElementById('toast')
};

function createInitialState() {
  return subjects.map((subject) => {
    if (subject.modules) {
      return {
        name: subject.name,
        modules: subject.modules.map((module) => ({
          title: module.title,
          topics: module.topics.map((topic) => createTopicState(topic))
        }))
      };
    }

    return {
      name: subject.name,
      topics: subject.topics.map(() => false)
    };
  });
}

function loadState() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      return createInitialState();
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== subjects.length) {
      return createInitialState();
    }

    return subjects.map((subject, subjectIndex) => {
      const storedSubject = parsed[subjectIndex] || {};

      if (subject.modules) {
        const storedModules = Array.isArray(storedSubject.modules) ? storedSubject.modules : [];
        return {
          name: subject.name,
          modules: subject.modules.map((module, moduleIndex) => {
            const storedModule = storedModules[moduleIndex] || {};
            const storedTopics = Array.isArray(storedModule.topics) ? storedModule.topics : [];
            return {
              title: module.title,
              topics: module.topics.map((topic, topicIndex) => normalizeTopicState(topic, storedTopics[topicIndex]))
            };
          })
        };
      }

      const storedTopics = Array.isArray(storedSubject.topics) ? storedSubject.topics : [];
      return {
        name: subject.name,
        topics: subject.topics.map((_, topicIndex) => Boolean(storedTopics[topicIndex]))
      };
    });
  } catch {
    return createInitialState();
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function createTopicState(topic) {
  return {
    checked: false,
    subtopics: topic.subtopics.map(() => false)
  };
}

function normalizeTopicState(topic, storedTopic) {
  if (typeof storedTopic === 'object' && storedTopic !== null) {
    const storedSubtopics = Array.isArray(storedTopic.subtopics) ? storedTopic.subtopics : [];
    return {
      checked: Boolean(storedTopic.checked),
      subtopics: topic.subtopics.map((_, subtopicIndex) => Boolean(storedSubtopics[subtopicIndex]))
    };
  }

  return {
    checked: Boolean(storedTopic),
    subtopics: topic.subtopics.map(() => false)
  };
}

function getTopicProgress(topicState, topic) {
  const subtopicDone = topicState.subtopics.filter(Boolean).length;
  const subtopicTotal = topic.subtopics.length;
  const done = (topicState.checked ? 1 : 0) + subtopicDone;
  const total = 1 + subtopicTotal;
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
}

function getModuleProgress(moduleState, module) {
  return module.topics.reduce((accumulator, topic, topicIndex) => {
    const progress = getTopicProgress(moduleState.topics[topicIndex], topic);
    accumulator.done += progress.done;
    accumulator.total += progress.total;
    return accumulator;
  }, { done: 0, total: 0, percent: 0 });
}

function getSubjectProgress(subjectState, subject) {
  if (subject.modules) {
    const progress = subject.modules.reduce((accumulator, module, moduleIndex) => {
      const moduleProgress = getModuleProgress(subjectState.modules[moduleIndex], module);
      accumulator.done += moduleProgress.done;
      accumulator.total += moduleProgress.total;
      return accumulator;
    }, { done: 0, total: 0 });

    return {
      ...progress,
      percent: progress.total ? Math.round((progress.done / progress.total) * 100) : 0
    };
  }

  const done = subjectState.topics.filter(Boolean).length;
  const total = subject.topics.length;
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
}

function computeStats() {
  const totals = subjects.map((subject, subjectIndex) => {
    return getSubjectProgress(state[subjectIndex], subject);
  });

  const totalTopics = totals.reduce((sum, item) => sum + item.total, 0);
  const totalDone = totals.reduce((sum, item) => sum + item.done, 0);
  const totalSubjectsDone = totals.filter((item) => item.done === item.total).length;
  const totalLeft = totalTopics - totalDone;
  const overallPercent = totalTopics ? Math.round((totalDone / totalTopics) * 100) : 0;

  return { totals, totalTopics, totalDone, totalSubjectsDone, totalLeft, overallPercent };
}

function render() {
  elements.subjects.innerHTML = '';

  subjects.forEach((subject, subjectIndex) => {
    const card = document.createElement('article');
    card.className = 'subject-card';
    card.style.setProperty('--subject-color', subject.color);
    card.style.animationDelay = `${subjectIndex * 45}ms`;

    if (subject.modules) {
      card.classList.add('subject-card-scrollable');
    }

    const stats = computeStats().totals[subjectIndex];
    const percent = Math.round((stats.done / stats.total) * 100) || 0;

    if (subject.modules) {
      card.innerHTML = `
        <div class="subject-head">
          <div class="subject-title">
            <span class="subject-badge">${subject.badge}</span>
            <h2>${subject.name}</h2>
          </div>
                <div class="subject-progress" id="subject-progress-text-${subjectIndex}">${stats.done}/${stats.total} tópicos</div>
        </div>
        <div class="progress-track" aria-hidden="true">
                <div class="progress-fill" id="subject-progress-fill-${subjectIndex}" style="width: ${percent}%"></div>
        </div>
        <div class="module-list">
          ${subject.modules.map((module, moduleIndex) => {
            const moduleState = state[subjectIndex].modules[moduleIndex];
            const moduleProgress = getModuleProgress(moduleState, module);
            return `
              <section class="module-card">
                <div class="module-head">
                  <h3>${module.title}</h3>
                        <span class="module-progress" id="module-progress-text-${subjectIndex}-${moduleIndex}">${moduleProgress.done}/${moduleProgress.total}</span>
                </div>
                <div class="progress-track" aria-hidden="true">
                        <div class="progress-fill" id="module-progress-fill-${subjectIndex}-${moduleIndex}" style="width: ${moduleProgress.percent}%"></div>
                </div>
                <div class="module-topics">
                  ${module.topics.map((topic, topicIndex) => {
                    const topicState = moduleState.topics[topicIndex];
                    const topicProgress = getTopicProgress(topicState, topic);
                    const checked = topicState.checked ? 'checked' : '';
                    const checkedClass = topicState.checked ? 'checked' : '';
                    const topicId = `subject-${subjectIndex}-module-${moduleIndex}-topic-${topicIndex}`;
                    const subtopics = topic.subtopics.map((item, subtopicIndex) => {
                      const subtopicId = `${topicId}-sub-${subtopicIndex}`;
                      const subtopicChecked = topicState.subtopics[subtopicIndex] ? 'checked' : '';
                      return `
                        <li class="subtopic-item ${subtopicChecked}">
                          <input type="checkbox" id="${subtopicId}" data-subject="${subjectIndex}" data-module="${moduleIndex}" data-topic="${topicIndex}" data-subtopic="${subtopicIndex}" ${subtopicChecked} />
                          <label for="${subtopicId}">${item}</label>
                        </li>
                      `;
                    }).join('');
                    return `
                      <div class="module-topic-item ${checkedClass}">
                        <input type="checkbox" id="${topicId}" data-subject="${subjectIndex}" data-module="${moduleIndex}" data-topic="${topicIndex}" ${checked} />
                        <label class="topic-label" for="${topicId}">
                          <strong>${topic.title}</strong>
                          <div class="topic-progress" aria-hidden="true">
                            <div class="topic-progress-track">
                                    <div class="topic-progress-fill" id="topic-progress-fill-${subjectIndex}-${moduleIndex}-${topicIndex}" style="width: ${topicProgress.percent}%"></div>
                            </div>
                                  <span id="topic-progress-text-${subjectIndex}-${moduleIndex}-${topicIndex}">${topicProgress.done}/${topicProgress.total}</span>
                          </div>
                          <ul class="module-subtopics">${subtopics}</ul>
                        </label>
                      </div>
                    `;
                  }).join('')}
                </div>
              </section>
            `;
          }).join('')}
        </div>
      `;
    } else {
      const subjectProgress = getSubjectProgress(state[subjectIndex], subject);
      card.innerHTML = `
        <div class="subject-head">
          <div class="subject-title">
            <span class="subject-badge">${subject.badge}</span>
            <h2>${subject.name}</h2>
          </div>
                <div class="subject-progress" id="subject-progress-text-${subjectIndex}">${subjectProgress.done}/${subjectProgress.total} tópicos</div>
        </div>
        <div class="progress-track" aria-hidden="true">
                <div class="progress-fill" id="subject-progress-fill-${subjectIndex}" style="width: ${subjectProgress.percent}%"></div>
        </div>
        <div class="topic-list">
          ${subject.topics.map((topic, topicIndex) => {
            const checked = state[subjectIndex].topics[topicIndex] ? 'checked' : '';
            const checkedClass = state[subjectIndex].topics[topicIndex] ? 'checked' : '';
            const topicId = `subject-${subjectIndex}-topic-${topicIndex}`;
            const topicProgress = state[subjectIndex].topics[topicIndex] ? { done: 1, total: 1, percent: 100 } : { done: 0, total: 1, percent: 0 };
            return `
              <div class="topic-item ${checkedClass}" id="topic-item-${subjectIndex}-${topicIndex}">
                <input type="checkbox" id="${topicId}" data-subject="${subjectIndex}" data-topic="${topicIndex}" ${checked} />
                <label class="topic-label" for="${topicId}">
                  <strong>${topic.title}</strong>
                  <div class="topic-progress" aria-hidden="true">
                    <div class="topic-progress-track">
                      <div class="topic-progress-fill" id="topic-progress-fill-${subjectIndex}-${topicIndex}" style="width: ${topicProgress.percent}%"></div>
                    </div>
                    <span id="topic-progress-text-${subjectIndex}-${topicIndex}">${topicProgress.done}/${topicProgress.total}</span>
                  </div>
                  <small>${topic.detail}</small>
                </label>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    elements.subjects.appendChild(card);
  });

  bindCheckboxes();
  updateStats();
}

function bindCheckboxes() {
  elements.subjects.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener('change', (event) => {
      const subjectIndex = Number(event.target.dataset.subject);
      const topicIndex = Number(event.target.dataset.topic);
      const moduleIndex = event.target.dataset.module === undefined ? null : Number(event.target.dataset.module);
      const subtopicIndex = event.target.dataset.subtopic === undefined ? null : Number(event.target.dataset.subtopic);

      if (moduleIndex !== null && state[subjectIndex].modules) {
        const topicState = state[subjectIndex].modules[moduleIndex].topics[topicIndex];
        if (subtopicIndex === null) {
          topicState.checked = event.target.checked;
        } else {
          topicState.subtopics[subtopicIndex] = event.target.checked;
        }
      } else {
        state[subjectIndex].topics[topicIndex] = event.target.checked;
      }

      const item = event.target.closest('.topic-item, .module-topic-item, .subtopic-item');
      if (item) {
        item.classList.toggle('checked', event.target.checked);
      }

      saveState();
      refreshProgressUI(subjectIndex, moduleIndex, topicIndex);
      updateStats();
    });
  });
}

function refreshProgressUI(subjectIndex, moduleIndex, topicIndex) {
  const subject = subjects[subjectIndex];
  const subjectState = state[subjectIndex];
  const subjectProgress = getSubjectProgress(subjectState, subject);

  const subjectText = document.getElementById(`subject-progress-text-${subjectIndex}`);
  const subjectFill = document.getElementById(`subject-progress-fill-${subjectIndex}`);
  if (subjectText) {
    subjectText.textContent = `${subjectProgress.done}/${subjectProgress.total} tópicos`;
  }
  if (subjectFill) {
    subjectFill.style.width = `${subjectProgress.percent}%`;
  }

  if (!subject.modules || moduleIndex === null) {
    const checked = Boolean(subjectState.topics[topicIndex]);
    const topicText = document.getElementById(`topic-progress-text-${subjectIndex}-${topicIndex}`);
    const topicFill = document.getElementById(`topic-progress-fill-${subjectIndex}-${topicIndex}`);
    if (topicText) {
      topicText.textContent = `${checked ? 1 : 0}/1`;
    }
    if (topicFill) {
      topicFill.style.width = checked ? '100%' : '0%';
    }
    return;
  }

  const module = subject.modules[moduleIndex];
  const moduleState = subjectState.modules[moduleIndex];
  const moduleProgress = getModuleProgress(moduleState, module);
  const moduleText = document.getElementById(`module-progress-text-${subjectIndex}-${moduleIndex}`);
  const moduleFill = document.getElementById(`module-progress-fill-${subjectIndex}-${moduleIndex}`);
  if (moduleText) {
    moduleText.textContent = `${moduleProgress.done}/${moduleProgress.total}`;
  }
  if (moduleFill) {
    moduleFill.style.width = `${moduleProgress.percent}%`;
  }

  const topicState = moduleState.topics[topicIndex];
  const topic = module.topics[topicIndex];
  const topicProgress = getTopicProgress(topicState, topic);
  const topicText = document.getElementById(`topic-progress-text-${subjectIndex}-${moduleIndex}-${topicIndex}`);
  const topicFill = document.getElementById(`topic-progress-fill-${subjectIndex}-${moduleIndex}-${topicIndex}`);
  if (topicText) {
    topicText.textContent = `${topicProgress.done}/${topicProgress.total}`;
  }
  if (topicFill) {
    topicFill.style.width = `${topicProgress.percent}%`;
  }
}

function updateStats() {
  const stats = computeStats();
  elements.overallPercent.textContent = `${stats.overallPercent}%`;
  elements.doneCount.textContent = stats.totalDone;
  elements.subjectCount.textContent = stats.totalSubjectsDone;
  elements.summarySubjects.textContent = subjects.length;
  elements.summaryTopics.textContent = stats.totalTopics;
  elements.summaryDone.textContent = stats.totalDone;
  elements.summaryLeft.textContent = stats.totalLeft;
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 2600);
}

function downloadJSON(filename, content) {
  const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportProgress() {
  const payload = {
    version: 2,
    app: 'Organizador FUvest 2027',
    savedAt: new Date().toISOString(),
    subjects: state
  };
  downloadJSON(`fuvest-2027-progresso-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2));
  showToast('Progresso exportado em JSON.');
}

function applyImportedState(imported) {
  if (!imported || !Array.isArray(imported.subjects)) {
    throw new Error('Formato inválido');
  }

  const nextState = subjects.map((subject, subjectIndex) => {
    const importedSubject = imported.subjects[subjectIndex] || {};

    if (subject.modules) {
      const importedModules = Array.isArray(importedSubject.modules) ? importedSubject.modules : [];
      return {
        name: subject.name,
        modules: subject.modules.map((module, moduleIndex) => {
          const importedModule = importedModules[moduleIndex] || {};
          const importedTopics = Array.isArray(importedModule.topics) ? importedModule.topics : [];
          return {
            title: module.title,
            topics: module.topics.map((topic, topicIndex) => {
              const importedTopic = importedTopics[topicIndex];
              if (typeof importedTopic === 'object' && importedTopic !== null) {
                const importedSubtopics = Array.isArray(importedTopic.subtopics) ? importedTopic.subtopics : [];
                return {
                  checked: Boolean(importedTopic.checked),
                  subtopics: topic.subtopics.map((_, subtopicIndex) => Boolean(importedSubtopics[subtopicIndex]))
                };
              }

              return {
                checked: Boolean(importedTopic),
                subtopics: topic.subtopics.map(() => false)
              };
            })
          };
        })
      };
    }

    const importedTopics = Array.isArray(importedSubject.topics) ? importedSubject.topics : [];
    return {
      name: subject.name,
      topics: subject.topics.map((_, topicIndex) => Boolean(importedTopics[topicIndex]))
    };
  });

  state.splice(0, state.length, ...nextState);
  saveState();
  render();
}

function importProgress(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      applyImportedState(parsed);
      showToast('Progresso importado e restaurado.');
    } catch {
      showToast('Não foi possível importar esse arquivo.');
    }
  };
  reader.readAsText(file);
}

function resetProgress() {
  const confirmReset = window.confirm('Tem certeza que deseja limpar todo o progresso?');
  if (!confirmReset) {
    return;
  }

  const freshState = createInitialState();
  state.splice(0, state.length, ...freshState);
  saveState();
  render();
  showToast('Progresso limpo.');
}

elements.exportBtn.addEventListener('click', exportProgress);
elements.importInput.addEventListener('change', (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) {
    return;
  }
  importProgress(file);
  event.target.value = '';
});
elements.resetBtn.addEventListener('click', resetProgress);

saveState();
render();
