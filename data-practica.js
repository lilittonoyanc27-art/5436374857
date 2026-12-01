export const PRACTICA_TOPICS = [
  {
    id: 'prac-1',
    num: '01',
    es: '1. Palabras variables e invariables',
    hy: '1. Փոփոխվող և չփոփոխվող բառեր',
    blocks: [
      {
        type: 'p',
        es: 'Las palabras variables pueden cambiar de género, número, persona, tiempo u otras características gramaticales. Las palabras invariables no presentan flexión gramatical.',
        hy: 'Փոփոխվող բառերը կարող են փոխվել ըստ սեռի, թվի, դեմքի, ժամանակի կամ քերականական այլ հատկանիշների։ Չփոփոխվող բառերը քերականական ձևափոխության չեն ենթարկվում։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabras variables', hy: 'Փոփոխվող բառեր' },
          { es: 'Palabras invariables', hy: 'Չփոփոխվող բառեր' }
        ],
        rows: [
          [{ es: 'Sustantivo', hy: 'Գոյական' }, { es: 'Adverbio', hy: 'Մակբայ' }],
          [{ es: 'Adjetivo', hy: 'Ածական' }, { es: 'Preposición', hy: 'Նախդիր' }],
          [{ es: 'Determinante', hy: 'Որոշիչ' }, { es: 'Conjunción', hy: 'Շաղկապ' }],
          [{ es: 'Pronombre', hy: 'Դերանուն' }, { es: 'Interjección', hy: 'Ձայնարկություն' }],
          [{ es: 'Verbo', hy: 'Բայ' }, '—']
        ]
      },
      {
        type: 'qa',
        id: 'var-q1',
        labelEs: 'Pregunta 1',
        qEs: '¿Por qué «rápidamente» es una palabra invariable?',
        qHy: 'Ինչո՞ւ rápidamente բառը չփոփոխվող բառ է։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Porque es un adverbio y no cambia de género ni de número.',
            hy: 'Այն մակբայ է և չի փոխվում ըստ սեռի կամ թվի։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'var-q2',
        labelEs: 'Pregunta 2',
        qEs: '¿Por qué «inteligente» es una palabra variable si tiene la misma forma en masculino y femenino?',
        qHy: 'Ինչո՞ւ inteligente բառը փոփոխվող է, եթե արական և իգական սեռերում նույն ձևն ունի։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Porque puede variar en número: inteligente / inteligentes.',
            hy: 'Չնայած սեռով չի փոխվում, այն փոխվում է թվով (inteligente / inteligentes)։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'var-q3',
        labelEs: 'Pregunta 3',
        qEs: 'Clasifica las siguientes palabras según sean variables o invariables: Aunque, Nosotros, Hermosas, Allí, Desde, Cantábamos, ¡Bravo!, Aquellas, Felicidad, Nunca.',
        qHy: 'Դասակարգի՛ր տրված բառերը՝ ըստ փոփոխվող կամ չփոփոխվող լինելու։',
        answerBlocks: [
          {
            type: 'table',
            headers: [
              { es: 'Palabra', hy: 'Բառ' },
              { es: 'Categoría', hy: 'Խոսքի մաս' },
              { es: 'Tipo', hy: 'Տեսակ' }
            ],
            rows: [
              [{ es: 'Aunque', hy: 'Չնայած' }, { es: 'Conjunción', hy: 'Շաղկապ' }, { es: 'Invariable', hy: 'Չփոփոխվող' }],
              [{ es: 'Nosotros', hy: 'Մենք' }, { es: 'Pronombre', hy: 'Դերանուն' }, { es: 'Variable', hy: 'Փոփոխվող' }],
              [{ es: 'Hermosas', hy: 'Գեղեցիկ (իգ., հոգն.)' }, { es: 'Adjetivo', hy: 'Ածական' }, { es: 'Variable', hy: 'Փոփոխվող' }],
              [{ es: 'Allí', hy: 'Այնտեղ' }, { es: 'Adverbio', hy: 'Մակբայ' }, { es: 'Invariable', hy: 'Չփոփոխվող' }],
              [{ es: 'Desde', hy: 'Սկսած / -ից' }, { es: 'Preposición', hy: 'Նախդիր' }, { es: 'Invariable', hy: 'Չփոփոխվող' }],
              [{ es: 'Cantábamos', hy: 'Երգում էինք' }, { es: 'Verbo', hy: 'Բայ' }, { es: 'Variable', hy: 'Փոփոխվող' }],
              [{ es: '¡Bravo!', hy: 'Ապրե՛ս' }, { es: 'Interjección', hy: 'Ձայնարկություն' }, { es: 'Invariable', hy: 'Չփոփոխվող' }],
              [{ es: 'Aquellas', hy: 'Այն (իգ., հոգն.)' }, { es: 'Determinante (según el contexto)', hy: 'Որոշիչ (ըստ համատեքստի)' }, { es: 'Variable', hy: 'Փոփոխվող' }],
              [{ es: 'Felicidad', hy: 'Երջանկություն' }, { es: 'Sustantivo', hy: 'Գոյական' }, { es: 'Variable', hy: 'Փոփոխվող' }],
              [{ es: 'Nunca', hy: 'Երբեք' }, { es: 'Adverbio', hy: 'Մակբայ' }, { es: 'Invariable', hy: 'Չփոփոխվող' }]
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'prac-2',
    num: '02',
    es: '2. Análisis completo de categorías gramaticales',
    hy: '2. Խոսքի մասերի ամբողջական վերլուծություն',
    blocks: [
      {
        type: 'qa',
        id: 'cat-q1',
        labelEs: 'Pregunta 1',
        qEs: 'Analiza todas las palabras de la oración: «Aquellos jugadores jóvenes entrenaban muy intensamente en el estadio.» ¿Por qué «muy» es un adverbio?',
        qHy: 'Վերլուծի՛ր նախադասության բոլոր բառերը. «Այն երիտասարդ խաղացողները շատ ինտենսիվ մարզվում էին մարզադաշտում»։ Ինչո՞ւ է «muy»-ը մակբայ։',
        answerBlocks: [
          {
            type: 'table',
            headers: [
              { es: 'Palabra', hy: 'Բառ' },
              { es: 'Categoría', hy: 'Խոսքի մաս' },
              { es: 'Análisis', hy: 'Վերլուծություն' }
            ],
            rows: [
              ['Aquellos', 'Determinante', 'Demostrativo, masculino plural'],
              ['Jugadores', 'Sustantivo', 'Común, concreto, individual, masculino plural'],
              ['Jóvenes', 'Adjetivo', 'Calificativo, plural'],
              ['Entrenaban', 'Verbo', '3.ª persona plural, pretérito imperfecto'],
              ['Muy', 'Adverbio', 'De cantidad'],
              ['Intensamente', 'Adverbio', 'De modo'],
              ['En', 'Preposición', 'Invariable'],
              ['El', 'Determinante', 'Artículo determinado, masculino singular'],
              ['Estadio', 'Sustantivo', 'Común, concreto, masculino singular']
            ]
          },
          {
            type: 'p',
            es: '«Muy» es un adverbio porque modifica a otro adverbio: «intensamente».',
            hy: '«Muy»-ը մակբայ է, որովհետև լրացնում է մեկ այլ մակբայի՝ intensamente։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'cat-q2',
        labelEs: 'Pregunta 2',
        qEs: 'Analiza todas las palabras: «Ella compró una mochila azul, pero la olvidó ayer.» ¿Por qué «la» es un pronombre y no un artículo?',
        qHy: 'Վերլուծի՛ր բոլոր բառերը. «Նա կապույտ ուսապարկ գնեց, բայց երեկ մոռացավ այն»։ Ինչո՞ւ է «la»-ն դերանուն, այլ ոչ թե հոդ։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Palabra', hy: 'Բառ' }, { es: 'Categoría', hy: 'Խոսքի մաս' }],
            rows: [
              ['Ella', 'Pronombre personal'],
              ['Compró', 'Verbo'],
              ['Una', 'Determinante, artículo indeterminado'],
              ['Mochila', 'Sustantivo'],
              ['Azul', 'Adjetivo calificativo'],
              ['Pero', 'Conjunción adversativa'],
              ['La', 'Pronombre personal átono'],
              ['Olvidó', 'Verbo'],
              ['Ayer', 'Adverbio de tiempo']
            ]
          },
          {
            type: 'p',
            es: '«La» es un pronombre porque sustituye al sustantivo «mochila» y no acompaña a ningún sustantivo.',
            hy: 'Որովհետև փոխարինում է mochila գոյականին և չի ուղեկցում որևէ գոյականի։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'cat-q3',
        labelEs: 'Pregunta 3',
        qEs: 'Analiza todas las palabras: «Mis mejores amigos siempre me ayudan cuando tengo problemas.»',
        qHy: 'Վերլուծի՛ր բոլոր բառերը. «Իմ լավագույն ընկերները միշտ օգնում են ինձ, երբ խնդիրներ եմ ունենում»։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Palabra', hy: 'Բառ' }, { es: 'Categoría', hy: 'Խոսքի մաս' }],
            rows: [
              ['Mis', 'Determinante posesivo'],
              ['Mejores', 'Adjetivo'],
              ['Amigos', 'Sustantivo'],
              ['Siempre', 'Adverbio de tiempo'],
              ['Me', 'Pronombre personal'],
              ['Ayudan', 'Verbo'],
              ['Cuando', 'Nexo temporal'],
              ['Tengo', 'Verbo'],
              ['Problemas', 'Sustantivo']
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'prac-3',
    num: '03',
    es: '3. Determinantes, pronombres y adverbios',
    hy: '3. Որոշիչներ, դերանուններ և մակբայներ',
    blocks: [
      {
        type: 'grammarLegend',
        es: 'Rodea los determinantes, subraya los pronombres y encuadra los adverbios.',
        hy: 'Շրջանի մեջ վերցրո՛ւ որոշիչները, ընդգծի՛ր դերանունները և քառակուսու մեջ վերցրո՛ւ մակբայները։',
        exampleHtml: '<span class="mark-det">Mi</span> hermano llegó <span class="mark-adv">ayer</span> y <span class="mark-pron">me</span> llamó.'
      },
      {
        type: 'qa',
        id: 'dpa-q1',
        labelEs: 'Pregunta 1',
        qEs: 'Identifica determinantes, pronombres y adverbios: «Mi hermana vive bastante lejos de nuestra casa.»',
        qHy: 'Իմ քույրը բավականին հեռու է ապրում մեր տնից։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Palabra', hy: 'Բառ' }, { es: 'Categoría', hy: 'Խոսքի մաս' }, { es: 'Justificación', hy: 'Հիմնավորում' }],
            rows: [
              ['Mi', 'Determinante posesivo', 'Acompaña a «hermana».'],
              ['Bastante', 'Adverbio de cantidad', 'Modifica a «lejos».'],
              ['Lejos', 'Adverbio de lugar', 'Indica distancia.'],
              ['Nuestra', 'Determinante posesivo', 'Acompaña a «casa».'],
              ['Pronombres', 'Ninguno', 'No hay pronombres en la oración.']
            ]
          }
        ]
      },
      {
        type: 'qa',
        id: 'dpa-q2',
        labelEs: 'Pregunta 2',
        qEs: '«Ella me explicó que sus amigos llegarían mañana.»',
        qHy: 'Նա ինձ բացատրեց, որ իր ընկերները վաղը կժամանեն։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Palabra', hy: 'Բառ' }, { es: 'Categoría', hy: 'Խոսքի մաս' }, { es: 'Justificación', hy: 'Հիմնավորում' }],
            rows: [
              ['Ella', 'Pronombre personal', 'Se refiere a una persona.'],
              ['Me', 'Pronombre personal', 'Indica a quién explicó algo.'],
              ['Sus', 'Determinante posesivo', 'Acompaña a «amigos».'],
              ['Mañana', 'Adverbio de tiempo', 'Indica cuándo llegarían.']
            ]
          }
        ]
      },
      {
        type: 'qa',
        id: 'dpa-q3',
        labelEs: 'Pregunta 3',
        qEs: '«Aquí puedes comprar un teléfono muy barato.»',
        qHy: 'Այստեղ կարող ես շատ էժան հեռախոս գնել։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Palabra', hy: 'Բառ' }, { es: 'Categoría', hy: 'Խոսքի մաս' }, { es: 'Justificación', hy: 'Հիմնավորում' }],
            rows: [
              ['Aquí', 'Adverbio de lugar', 'Indica dónde.'],
              ['Un', 'Determinante, artículo indeterminado', 'Acompaña a «teléfono».'],
              ['Muy', 'Adverbio de cantidad', 'Modifica al adjetivo «barato».']
            ]
          }
        ]
      },
      {
        type: 'qa',
        id: 'dpa-q4',
        labelEs: 'Pregunta 4',
        qEs: '«¿Podrías llamar a tu hermano y hablar con él ahora?»',
        qHy: 'Կարո՞ղ ես զանգահարել եղբորդ և հիմա խոսել նրա հետ։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Palabra', hy: 'Բառ' }, { es: 'Categoría', hy: 'Խոսքի մաս' }],
            rows: [
              ['Tu', 'Determinante posesivo'],
              ['Él', 'Pronombre personal'],
              ['Ahora', 'Adverbio de tiempo']
            ]
          }
        ]
      },
      { type: 'sub', es: 'Palabras que pueden cambiar de categoría según el contexto', hy: 'Բառեր, որոնք կարող են ունենալ տարբեր խոսքի մասեր' },
      {
        type: 'table',
        headers: [{ es: 'Oración', hy: 'Նախադասություն' }, { es: 'Categoría', hy: 'Խոսքի մաս' }, { es: 'Explicación', hy: 'Բացատրություն' }],
        rows: [
          [{ es: 'Tengo mucho dinero.', hy: 'Շատ փող ունեմ։' }, 'Mucho: determinante', { es: 'Acompaña al sustantivo «dinero».', hy: 'Ուղեկցում է գոյականին։' }],
          [{ es: 'Trabajo mucho.', hy: 'Շատ եմ աշխատում։' }, 'Mucho: adverbio', { es: 'Modifica al verbo.', hy: 'Լրացնում է բային։' }],
          [{ es: 'Este coche es nuevo.', hy: 'Այս մեքենան նոր է։' }, 'Este: determinante', { es: 'Acompaña al sustantivo «coche».', hy: 'Ուղեկցում է coche գոյականին։' }],
          [{ es: 'Este es nuevo.', hy: 'Սա նոր է։' }, 'Este: pronombre', { es: 'Sustituye al sustantivo.', hy: 'Փոխարինում է գոյականին։' }],
          [{ es: 'La niña estudia.', hy: 'Աղջիկը սովորում է։' }, 'La: artículo', { es: 'Acompaña a «niña».', hy: 'Ուղեկցում է niña գոյականին։' }],
          [{ es: 'La conozco.', hy: 'Ճանաչում եմ նրան։' }, 'La: pronombre', { es: 'Sustituye a una persona.', hy: 'Փոխարինում է անձին։' }],
          [{ es: 'El profesor habla.', hy: 'Ուսուցիչը խոսում է։' }, 'El: artículo', { es: 'Acompaña a «profesor».', hy: 'Ուղեկցում է profesor գոյականին։' }],
          [{ es: 'Él habla.', hy: 'Նա խոսում է։' }, 'Él: pronombre', { es: 'Sustituye al nombre de una persona.', hy: 'Փոխարինում է անձի անվանը։' }],
          [{ es: 'Tu mochila es negra.', hy: 'Քո ուսապարկը սև է։' }, 'Tu: determinante', { es: 'Determinante posesivo.', hy: 'Ստացական որոշիչ է։' }],
          [{ es: 'Tú eres inteligente.', hy: 'Դու խելացի ես։' }, 'Tú: pronombre', { es: 'Pronombre personal.', hy: 'Անձնական դերանուն է։' }],
          [{ es: 'Tengo pocos amigos.', hy: 'Քիչ ընկերներ ունեմ։' }, 'Pocos: determinante', { es: 'Acompaña a «amigos».', hy: 'Ուղեկցում է amigos գոյականին։' }],
          [{ es: 'Pocos llegaron a tiempo.', hy: 'Քչերը ժամանակին հասան։' }, 'Pocos: pronombre', { es: 'Se refiere a personas.', hy: 'Վերաբերում է անձանց։' }],
          [{ es: 'Estudio poco.', hy: 'Քիչ եմ սովորում։' }, 'Poco: adverbio', { es: 'Modifica al verbo.', hy: 'Լրացնում է բային։' }],
          [{ es: 'Hay bastante comida.', hy: 'Բավականաչափ ուտելիք կա։' }, 'Bastante: determinante', { es: 'Acompaña a «comida».', hy: 'Ուղեկցում է comida գոյականին։' }],
          [{ es: 'He comido bastante.', hy: 'Բավականին կերել եմ։' }, 'Bastante: adverbio', { es: 'Modifica al verbo.', hy: 'Լրացնում է բային։' }],
          [{ es: 'Algunos jugadores descansan.', hy: 'Որոշ խաղացողներ հանգստանում են։' }, 'Algunos: determinante', { es: 'Acompaña a «jugadores».', hy: 'Ուղեկցում է jugadores գոյականին։' }],
          [{ es: 'Algunos descansan.', hy: 'Ոմանք հանգստանում են։' }, 'Algunos: pronombre', { es: 'Sustituye al grupo nominal.', hy: 'Փոխարինում է գոյականական բառակապակցությանը։' }],
          [{ es: 'No quiero nada.', hy: 'Ոչինչ չեմ ուզում։' }, 'Nada: pronombre', { es: 'Se refiere a algo inexistente.', hy: 'Վերաբերում է գոյություն չունեցող բանի։' }],
          [{ es: 'No estoy nada cansado.', hy: 'Բոլորովին հոգնած չեմ։' }, 'Nada: adverbio', { es: 'Modifica al adjetivo «cansado».', hy: 'Լրացնում է cansado ածականին։' }],
          [{ es: '¿Qué libro quieres?', hy: 'Ո՞ր գիրքն ես ուզում։' }, 'Qué: determinante interrogativo', { es: 'Acompaña a «libro».', hy: 'Ուղեկցում է libro գոյականին։' }],
          [{ es: '¿Qué quieres?', hy: 'Ի՞նչ ես ուզում։' }, 'Qué: pronombre interrogativo', { es: 'No acompaña a un sustantivo.', hy: 'Չի ուղեկցում գոյականի։' }],
          [{ es: '¡Qué bonito!', hy: 'Ի՜նչ գեղեցիկ է։' }, 'Qué: adverbio exclamativo', { es: 'Modifica al adjetivo «bonito».', hy: 'Լրացնում է bonito ածականին։' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Tres reglas fundamentales (D · P · A)',
        labelHy: 'Տարբերելու երեք հիմնական կանոնները',
        es: 'D — Determinante: acompaña al sustantivo. P — Pronombre: puede sustituir al sustantivo. A — Adverbio: modifica al verbo, al adjetivo o a otro adverbio.',
        hy: 'D — Որոշիչ՝ ուղեկցում է գոյականին։ P — Դերանուն՝ կարող է փոխարինել գոյականին։ A — Մակբայ՝ լրացնում է բային, ածականին կամ մեկ այլ մակբայի։'
      }
    ]
  },
  {
    id: 'prac-4',
    num: '04',
    es: '4. Análisis verbal avanzado y aspecto',
    hy: '4. Բայերի խորացված վերլուծություն և կերպ',
    blocks: [
      {
        type: 'table',
        headers: [{ es: 'Término', hy: 'Տերմին' }, { es: 'Pregunta que debes hacerte', hy: 'Հարց, որը պետք է տալ' }],
        rows: [
          [{ es: 'Infinitivo', hy: 'Բայի անորոշ ձև' }, { es: '¿Cuál es el infinitivo?', hy: 'Ո՞րն է անորոշ ձևը։' }],
          [{ es: 'Persona', hy: 'Դեմք' }, { es: '¿Quién realiza la acción?', hy: 'Ո՞վ է կատարում գործողությունը։' }],
          [{ es: 'Número', hy: 'Թիվ' }, { es: '¿Singular o plural?', hy: 'Եզակի՞, թե՞ հոգնակի։' }],
          [{ es: 'Tiempo', hy: 'Ժամանակ' }, { es: '¿Cuándo ocurre la acción?', hy: 'Ե՞րբ է տեղի ունենում գործողությունը։' }],
          [{ es: 'Modo', hy: 'Եղանակ' }, { es: '¿Indicativo, subjuntivo o imperativo?', hy: 'Սահմանակա՞ն, ըղձակա՞ն, թե՞ հրամայական։' }],
          [{ es: 'Voz', hy: 'Սեռ' }, { es: '¿Activa o pasiva?', hy: 'Ներգործակա՞ն, թե՞ կրավորական։' }],
          [{ es: 'Aspecto', hy: 'Կերպ' }, { es: '¿Perfectivo o imperfectivo?', hy: 'Կատարյա՞լ, թե՞ անկատար։' }],
          [{ es: 'Conjugación', hy: 'Խոնարհում' }, { es: '¿Primera, segunda o tercera?', hy: 'Առաջի՞ն, երկրո՞րդ, թե՞ երրորդ։' }]
        ]
      },
      {
        type: 'qa',
        id: 'verb-q1',
        labelEs: 'Pregunta 1',
        qEs: 'Analiza morfológicamente el verbo «escribieron».',
        qHy: 'Կատարի՛ր escribieron բայի ձևաբանական վերլուծություն։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Escribieron: infinitivo escribir, 3.ª persona del plural, pretérito perfecto simple de indicativo, voz activa, aspecto perfectivo, 3.ª conjugación (-ir).',
            hy: 'Escribieron՝ անորոշ ձևը՝ escribir (-ir, 3-րդ խոնարհում), 3-րդ դեմք (ellos/ellas), հոգնակի թիվ, անցյալ կատարյալ պարզ, սահմանական եղանակ, ներգործական սեռ, կատարյալ կերպ։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'verb-q2',
        labelEs: 'Pregunta 2',
        qEs: 'Analiza el verbo «cantábamos» y explica por qué es imperfectivo.',
        qHy: 'Վերլուծի՛ր cantábamos բայը և բացատրի՛ր՝ ինչո՞ւ է imperfectivo։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Cantábamos: infinitivo cantar, 1.ª persona del plural, pretérito imperfecto de indicativo, voz activa, aspecto imperfectivo, 1.ª conjugación. Es imperfectivo porque presenta una acción pasada sin destacar su principio ni su final.',
            hy: 'Cantábamos՝ cantar (1-ին խոնարհում), 1-ին դեմք հոգնակի, անցյալ անկատար, սահմանական եղանակ, ներգործական սեռ, անկատար կերպ՝ որովհետև անցյալում կատարվող գործողությունը ներկայացվում է առանց դրա սկիզբը կամ ավարտն ընդգծելու։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'verb-q3',
        labelEs: 'Pregunta 3',
        qEs: 'Analiza el verbo «habían descubierto».',
        qHy: 'Վերլուծի՛ր habían descubierto բայը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Habían descubierto: infinitivo descubrir, 3.ª persona del plural, pretérito pluscuamperfecto de indicativo, voz activa, aspecto perfecto (perfectivo en la clasificación escolar binaria), 3.ª conjugación. Está formado por «haber» en pretérito imperfecto + participio «descubierto». Ejemplo: Cuando llegó la policía, los investigadores ya habían descubierto la verdad.',
            hy: 'Կազմված է haber օժանդակ բայի անցյալ անկատար ձևից և descubierto դերբայից։ Ցույց է տալիս մեկ այլ անցյալ գործողությունից առաջ կատարված գործողություն։ Օրինակ՝ Երբ ոստիկանությունը ժամանեց, հետազոտողներն արդեն բացահայտել էին ճշմարտությունը։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'verb-q4',
        labelEs: 'Pregunta 4',
        qEs: 'Analiza el verbo «fueron invitados» y explica por qué es voz pasiva.',
        qHy: 'Վերլուծի՛ր fueron invitados բայը և բացատրի՛ր՝ ինչո՞ւ է կրավորական սեռ։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Fueron invitados: infinitivo del verbo principal invitar (1.ª conjugación), 3.ª persona del plural, pretérito perfecto simple de indicativo, voz pasiva, aspecto perfectivo. Es voz pasiva porque el sujeto recibe la acción y la construcción está formada por ser + participio.',
            hy: 'Կրավորական սեռ է, որովհետև ենթական կրում է գործողությունը, և կառույցը կազմված է ser բայից ու participio-ից։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'verb-q5',
        labelEs: 'Pregunta 5',
        qEs: 'Analiza el verbo «viviremos».',
        qHy: 'Վերլուծի՛ր viviremos բայը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Primera persona del plural del futuro simple de indicativo, voz activa, aspecto imperfectivo según la clasificación escolar tradicional, tercera conjugación (vivir → -ir).',
            hy: 'Viviremos → nosotros → vivir → -ir → 3-րդ խոնարհում, 1-ին դեմք հոգնակի, ապառնի պարզ, սահմանական, ներգործական, անկատար կերպ։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'verb-q6',
        labelEs: 'Pregunta 6',
        qEs: 'Analiza «habíamos comprendido».',
        qHy: 'Վերլուծի՛ր habíamos comprendido բայը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Infinitivo: comprender (2.ª conjugación), 1.ª persona plural, pretérito pluscuamperfecto de indicativo, voz activa, aspecto perfecto/perfectivo. Expresa una acción anterior a otra acción pasada.',
            hy: 'Անորոշ ձևը՝ comprender (2-րդ խոնարհում), 1-ին դեմք հոգնակի, վաղակատար անցյալ, սահմանական, ներգործական, կատարյալ կերպ։ Արտահայտում է անցյալում մեկ այլ գործողությունից առաջ կատարված գործողություն։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'verb-q7',
        labelEs: 'Pregunta 7',
        qEs: 'Analiza «recibisteis».',
        qHy: 'Վերլուծի՛ր recibisteis բայը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Infinitivo: recibir (3.ª conjugación, -ir), 2.ª persona plural (vosotros), pretérito perfecto simple de indicativo, voz activa, aspecto perfectivo.',
            hy: 'Recibisteis ձևը համապատասխանում է vosotros դերանվանը։ Recibir բայը վերջանում է -ir-ով, հետևաբար պատկանում է երրորդ խոնարհմանը։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'verb-q8',
        labelEs: 'Pregunta 8',
        qEs: 'Analiza «habéis elegido».',
        qHy: 'Վերլուծի՛ր habéis elegido բայը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Infinitivo: elegir (3.ª conjugación), 2.ª persona plural, pretérito perfecto compuesto de indicativo, voz activa, aspecto perfecto/perfectivo. Formado por el presente de «haber» + participio «elegido».',
            hy: 'Կազմված է haber բայի ներկա ժամանակից և elegido դերբայից։ 2-րդ դեմք հոգնակի, անցյալ կատարյալ բաղադրյալ, 3-րդ խոնարհում։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'verb-q9',
        labelEs: 'Pregunta 9',
        qEs: 'Analiza «conducían».',
        qHy: 'Վերլուծի՛ր conducían բայը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Infinitivo: conducir (3.ª conjugación), 3.ª persona plural, pretérito imperfecto de indicativo, voz activa, aspecto imperfectivo.',
            hy: 'Conducir (3-րդ խոնարհում), 3-րդ դեմք հոգնակի, անցյալ անկատար, սահմանական եղանակ, ներգործական սեռ, անկատար կերպ։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'verb-q10',
        labelEs: 'Pregunta 10',
        qEs: 'Analiza «fue construido».',
        qHy: 'Վերլուծի՛ր fue construido բայը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Infinitivo del verbo principal: construir (3.ª conjugación), 3.ª persona singular, pretérito perfecto simple de indicativo, voz pasiva, aspecto perfectivo. Es voz pasiva porque está formada por el verbo «ser» y el participio «construido».',
            hy: 'Կրավորական կառույց է, քանի որ կազմված է ser բայից և construido դերբայից։ 3-րդ դեմք եզակի, անցյալ կատարյալ պարզ, 3-րդ խոնարհում։'
          }
        ]
      },
      { type: 'sub', es: 'Aspecto perfectivo e imperfectivo — Repaso rápido', hy: 'Կատարյալ և անկատար կերպեր — Արագ կրկնություն' },
      {
        type: 'list',
        items: [
          { es: 'Perfectivo: Ayer Pedro leyó un libro.', hy: 'Երեկ Պեդրոն գիրք կարդաց։' },
          { es: 'Imperfectivo: Pedro leía un libro cuando sonó el teléfono.', hy: 'Պեդրոն գիրք էր կարդում, երբ հեռախոսը զանգեց։' }
        ]
      },
      {
        type: 'table',
        headers: [{ es: 'Verbo', hy: 'Բայ' }, { es: 'Aspecto', hy: 'Կերպ' }, { es: 'Justificación', hy: 'Հիմնավորում' }],
        rows: [
          ['Compró', 'Perfectivo', { es: 'Acción presentada como completa.', hy: 'Գործողությունը ներկայացվում է որպես ավարտված։' }],
          ['Compraba', 'Imperfectivo', { es: 'Acción sin destacar su final.', hy: 'Գործողություն՝ առանց ավարտն ընդգծելու։' }],
          ['Estudiaba', 'Imperfectivo', { es: 'Acción habitual o en desarrollo.', hy: 'Սովորական կամ ընթացքի մեջ գտնվող գործողություն։' }],
          ['Terminó', 'Perfectivo', { es: 'Acción delimitada.', hy: 'Սահմանազատված/ավարտված գործողություն։' }],
          ['Ha llegado', 'Perfecto', { es: 'Acción anterior al presente.', hy: 'Ներկայից առաջ կատարված գործողություն։' }],
          ['Había salido', 'Perfecto', { es: 'Acción anterior a otra acción pasada.', hy: 'Մեկ այլ անցյալ գործողությունից առաջ։' }],
          ['Corría', 'Imperfectivo', { es: 'Acción presentada en desarrollo.', hy: 'Ընթացքի մեջ ներկայացված գործողություն։' }],
          ['Ganaron', 'Perfectivo', { es: 'Acción presentada como completa.', hy: 'Ամբողջական/ավարտված գործողություն։' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Reglas para recordar en el examen',
        labelHy: 'Հիշի՛ր քննության համար',
        es: 'Pretérito perfecto simple → Perfectivo · Pretérito imperfecto → Imperfectivo · Presente → normalmente Imperfectivo · Los tiempos compuestos suelen clasificarse como Perfectivo (o Perfecto) en la enseñanza escolar.',
        hy: 'Pretérito perfecto simple → Perfectivo · Pretérito imperfecto → Imperfectivo · Presente → սովորաբար Imperfectivo · Բաղադրյալ ժամանակները դպրոցական դասակարգման մեջ սովորաբար համարվում են Perfectivo կամ Perfecto։'
      },
      { type: 'sub', es: 'Más verbos para practicar (Indicativo · Voz activa)', hy: 'Այլ բայեր վարժվելու համար' },
      {
        type: 'table',
        headers: [
          { es: 'Verbo', hy: 'Բայ' },
          { es: 'Persona y número', hy: 'Դեմք և թիվ' },
          { es: 'Tiempo', hy: 'Ժամանակ' },
          { es: 'Aspecto', hy: 'Կերպ' },
          { es: 'Conj.', hy: 'Խոն.' }
        ],
        rows: [
          ['Vendimos', '1.ª plural', 'Perfecto simple', 'Perfectivo', '2.ª'],
          ['Aprendías', '2.ª singular', 'Imperfecto', 'Imperfectivo', '2.ª'],
          ['Desapareció', '3.ª singular', 'Perfecto simple', 'Perfectivo', '2.ª'],
          ['Hablaron', '3.ª plural', 'Perfecto simple', 'Perfectivo', '1.ª'],
          ['Dormíamos', '1.ª plural', 'Imperfecto', 'Imperfectivo', '3.ª'],
          ['Llegaréis', '2.ª plural', 'Futuro simple', 'Imperfectivo*', '1.ª'],
          ['Habrían salido', '3.ª plural', 'Condicional compuesto', 'Perfecto', '3.ª'],
          ['Habías leído', '2.ª singular', 'Pluscuamperfecto', 'Perfecto', '2.ª'],
          ['Comprendemos', '1.ª plural', 'Presente', 'Imperfectivo', '2.ª'],
          ['Descubriste', '2.ª singular', 'Perfecto simple', 'Perfectivo', '3.ª']
        ]
      }
    ]
  },
  {
    id: 'prac-5',
    num: '05',
    es: '5. Perífrasis verbales y formas no personales',
    hy: '5. Բայական կառույցներ և անդեմ ձևեր',
    blocks: [
      {
        type: 'qa',
        id: 'pv-q0',
        labelEs: 'Pregunta teórica',
        qEs: '¿Qué es una perífrasis verbal?',
        qHy: 'Ի՞նչ է բայական կառույցը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Es una construcción formada por un verbo auxiliar conjugado y un verbo en forma no personal que funcionan como una unidad verbal. Tipos: PV de infinitivo (Puedo correr), PV de gerundio (Estoy corriendo), PV de participio (Tengo preparados los documentos).',
            hy: 'Կառույց է, որը կազմված է խոնարհված օժանդակ բայից և բայի անդեմ ձևից։ Երկու բայերը միասին արտահայտում են մեկ բայական իմաստ։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'pv-q1',
        labelEs: 'Pregunta 1',
        qEs: 'Analiza «Estamos aprendiendo».',
        qHy: 'Վերլուծի՛ր Estamos aprendiendo բայական կառույցը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Perífrasis verbal de gerundio. «Estamos»: 1.ª persona del plural, presente de indicativo, voz activa, aspecto imperfectivo, 1.ª conjugación. «Aprendiendo»: gerundio del verbo aprender, 2.ª conjugación. La acción está en desarrollo.',
            hy: 'Estamos խոնարհված բայն է, իսկ aprendiendo-ն gerundio է։ Գործողությունը ընթացքի մեջ է։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'pv-q2',
        labelEs: 'Pregunta 2',
        qEs: 'Analiza «Debían estudiar».',
        qHy: 'Վերլուծի՛ր Debían estudiar կառույցը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Perífrasis verbal de infinitivo que expresa obligación. «Debían»: 3.ª persona del plural, pretérito imperfecto de indicativo, voz activa, aspecto imperfectivo, 2.ª conjugación. «Estudiar»: infinitivo, 1.ª conjugación.',
            hy: 'Նրանք պետք է սովորեին։ Կառույցն արտահայտում է պարտավորություն։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'pv-q3',
        labelEs: 'Pregunta 3',
        qEs: 'Analiza «Sigue trabajando».',
        qHy: 'Վերլուծի՛ր Sigue trabajando կառույցը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Perífrasis verbal de gerundio que expresa continuidad. En una oración enunciativa, «sigue» es 3.ª persona del singular del presente de indicativo del verbo seguir (3.ª conj.), y «trabajando» es el gerundio de trabajar. (Sin contexto, «sigue» también puede ser imperativo).',
            hy: 'Նա շարունակում է աշխատել։ Կառույցն արտահայտում է գործողության շարունակություն։ Առանց համատեքստի sigue-ն կարող է լինել նաև հրամայական ձև՝ «Շարունակի՛ր»։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'pv-q4',
        labelEs: 'Pregunta 4',
        qEs: 'Analiza «Podíamos viajar».',
        qHy: 'Վերլուծի՛ր Podíamos viajar կառույցը։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Perífrasis verbal de infinitivo que expresa posibilidad. «Podíamos»: 1.ª persona del plural del pretérito imperfecto de indicativo, voz activa, aspecto imperfectivo, 2.ª conjugación. «Viajar»: infinitivo, 1.ª conjugación.',
            hy: 'Հնարավորություն արտահայտող անորոշ դերբայով բայական կառույց։ Podíamos՝ 1-ին դեմք հոգնակի, անցյալ անկատար, 2-րդ խոնարհում։'
          }
        ]
      },
      { type: 'sub', es: 'Cómo distinguir las formas no personales', hy: 'Ինչպե՞ս տարբերել բայական անդեմ ձևերը' },
      {
        type: 'table',
        headers: [{ es: 'Infinitivo', hy: 'Անորոշ' }, { es: 'Gerundio', hy: 'Ընթացք' }, { es: 'Participio', hy: 'Անցյալ դերբայ' }],
        rows: [
          ['Hablar', 'Hablando', 'Hablado'],
          ['Comer', 'Comiendo', 'Comido'],
          ['Vivir', 'Viviendo', 'Vivido'],
          ['Leer', 'Leyendo', 'Leído'],
          ['Escribir', 'Escribiendo', 'Escrito'],
          ['Hacer', 'Haciendo', 'Hecho'],
          ['Decir', 'Diciendo', 'Dicho'],
          ['Ver', 'Viendo', 'Visto'],
          ['Abrir', 'Abriendo', 'Abierto'],
          ['Poner', 'Poniendo', 'Puesto']
        ]
      }
    ]
  },
  {
    id: 'prac-6',
    num: '06',
    es: '6. Lexemas, morfemas y formación (avanzado)',
    hy: '6. Բառարմատներ, ձևույթներ և բառակազմություն',
    blocks: [
      {
        type: 'qa',
        id: 'lex-q1',
        labelEs: 'Pregunta 1',
        qEs: 'Divide la palabra «injusticias» e indica su tipo.',
        qHy: 'Բաժանի՛ր injusticias բառը և նշի՛ր տեսակը։',
        answerBlocks: [
          {
            type: 'morpheme',
            word: 'INJUSTICIAS',
            hy: 'Անարդարություններ',
            subtitleEs: 'Palabra derivada',
            subtitleHy: 'Ածանցավոր բառ',
            parts: [
              { text: 'in', tag: 'MDP', kind: 'mdp' },
              { text: 'just', tag: 'LEX', kind: 'lex' },
              { text: 'icia', tag: 'MDS', kind: 'mds' },
              { text: 's', tag: 'MFN', kind: 'mf' }
            ]
          },
          {
            type: 'p',
            es: 'Justificación: Es una palabra derivada porque contiene morfemas derivativos (prefijo in- y sufijo -icia).',
            hy: 'in- նախածանցն արտահայտում է ժխտում, just- բառարմատն արտահայտում է հիմնական իմաստը, -icia-ն վերջածանց է, իսկ -s-ը՝ հոգնակի թվի ձևույթ։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'lex-q2',
        labelEs: 'Pregunta 2',
        qEs: 'Analiza «intercontinental». ¿Por qué no es parasintética?',
        qHy: 'Վերլուծի՛ր intercontinental բառը։ Ինչո՞ւ այն պարասինթետիկ չէ։',
        answerBlocks: [
          {
            type: 'morpheme',
            word: 'INTERCONTINENTAL',
            hy: 'Միջմայրցամաքային',
            subtitleEs: 'Palabra derivada',
            subtitleHy: 'Ածանցավոր բառ',
            parts: [
              { text: 'inter', tag: 'MDP', kind: 'mdp' },
              { text: 'continent', tag: 'LEX', kind: 'lex' },
              { text: 'al', tag: 'MDS', kind: 'mds' }
            ]
          },
          {
            type: 'p',
            es: 'No es parasintética porque existe previamente la palabra «continental», a la que se añade el prefijo «inter-».',
            hy: 'Continental բառն ինքնուրույն գոյություն ունի, և դրան ավելացվում է inter- նախածանցը։ Հետևաբար այն derivada է։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'lex-q3',
        labelEs: 'Pregunta 3',
        qEs: 'Analiza «enrojecer».',
        qHy: 'Վերլուծի՛ր enrojecer բառը։',
        answerBlocks: [
          {
            type: 'morpheme',
            word: 'ENROJECER',
            hy: 'Կարմրել',
            subtitleEs: 'Palabra parasintética',
            subtitleHy: 'Պարասինթետիկ բառ',
            parts: [
              { text: 'en', tag: 'MDP', kind: 'mdp' },
              { text: 'roj', tag: 'LEX', kind: 'lex' },
              { text: 'ecer', tag: 'MDS*', kind: 'mds' }
            ]
          },
          {
            type: 'p',
            es: 'Justificación: Se forma mediante la incorporación simultánea de un prefijo y una terminación derivativa a la base «roj-».',
            hy: 'Բառը կազմվում է նախածանցի և բայական ածանցի միաժամանակյա ավելացմամբ։ Դպրոցական պարզեցված վերլուծության մեջ -ecer-ը կարելի է ներկայացնել միասին։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'lex-q4',
        labelEs: 'Pregunta 4',
        qEs: 'Analiza «lavaplatos».',
        qHy: 'Վերլուծի՛ր lavaplatos բառը։',
        answerBlocks: [
          {
            type: 'morpheme',
            word: 'LAVAPLATOS',
            hy: 'Սպասք լվացող սարք',
            subtitleEs: 'Palabra compuesta',
            subtitleHy: 'Բարդ բառ',
            parts: [
              { text: 'lava', tag: 'Base léxica 1', kind: 'lex' },
              { text: 'platos', tag: 'Base léxica 2', kind: 'lex' }
            ]
          },
          {
            type: 'p',
            es: 'Justificación: Es una palabra compuesta porque está formada por la unión de dos bases léxicas (lavar + plato).',
            hy: 'Կազմված է երկու բառային հիմքերից՝ lavar և plato։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'lex-q5',
        labelEs: 'Pregunta 5',
        qEs: 'Analiza «gatitos».',
        qHy: 'Վերլուծի՛ր gatitos բառը։',
        answerBlocks: [
          {
            type: 'morpheme',
            word: 'GATITOS',
            hy: 'Կատվիկներ',
            subtitleEs: 'Palabra derivada',
            subtitleHy: 'Ածանցավոր բառ',
            parts: [
              { text: 'gat', tag: 'LEX', kind: 'lex' },
              { text: 'it', tag: 'MDS', kind: 'mds' },
              { text: 'o', tag: 'MFG', kind: 'mf' },
              { text: 's', tag: 'MFN', kind: 'mf' }
            ]
          },
          {
            type: 'p',
            es: 'Justificación: Contiene el sufijo diminutivo «-it-», que modifica el significado del lexema.',
            hy: '-it- վերջածանցն արտահայտում է փոքրություն կամ փաղաքշական իմաստ։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'lex-q6',
        labelEs: 'Pregunta 6',
        qEs: '¿Por qué «desigualdad» es una palabra derivada?',
        qHy: 'Ինչո՞ւ է desigualdad բառը ածանցավոր (derivada)։',
        answerBlocks: [
          {
            type: 'morpheme',
            word: 'DESIGUALDAD',
            hy: 'Անհավասարություն',
            parts: [
              { text: 'des', tag: 'MDP', kind: 'mdp' },
              { text: 'igual', tag: 'LEX', kind: 'lex' },
              { text: 'dad', tag: 'MDS', kind: 'mds' }
            ]
          },
          {
            type: 'p',
            es: 'Es una palabra derivada porque contiene un prefijo y un sufijo derivativos y además existe la palabra «desigual», por lo que no es parasintética.',
            hy: 'Բառը կազմված է նախածանցից, արմատից և վերջածանցից։ Desigual բառն ինքնուրույն գոյություն ունի, հետևաբար սա parasintética չէ։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'lex-q7',
        labelEs: 'Pregunta 7',
        qEs: 'Analiza «desagradables».',
        qHy: 'Վերլուծի՛ր desagradables բառը։',
        answerBlocks: [
          {
            type: 'morpheme',
            word: 'DESAGRADABLES',
            hy: 'Տհաճ (հոգն.)',
            subtitleEs: 'Palabra derivada · Adjetivo plural',
            subtitleHy: 'Ածանցավոր բառ · հոգնակի ածական',
            parts: [
              { text: 'des', tag: 'MDP', kind: 'mdp' },
              { text: 'agrad', tag: 'LEX', kind: 'lex' },
              { text: 'able', tag: 'MDS', kind: 'mds' },
              { text: 's', tag: 'MFN', kind: 'mf' }
            ]
          }
        ]
      },
      {
        type: 'qa',
        id: 'lex-q8',
        labelEs: 'Pregunta 8',
        qEs: 'Analiza «trabajadoras».',
        qHy: 'Վերլուծի՛ր trabajadoras բառը։',
        answerBlocks: [
          {
            type: 'morpheme',
            word: 'TRABAJADORAS',
            hy: 'Աշխատասեր / աշխատողներ (իգ.)',
            subtitleEs: 'Palabra derivada · Sustantivo o adjetivo según el contexto',
            subtitleHy: 'Ածանցավոր բառ · գոյական կամ ածական',
            parts: [
              { text: 'trabaj', tag: 'LEX', kind: 'lex' },
              { text: 'ador', tag: 'MDS', kind: 'mds' },
              { text: 'a', tag: 'MFG', kind: 'mf' },
              { text: 's', tag: 'MFN', kind: 'mf' }
            ]
          },
          {
            type: 'p',
            es: 'El sufijo «-ador-» permite formar palabras relacionadas con la persona que realiza una acción.',
            hy: '-ador- վերջածանցը կազմում է գործողությունը կատարող անձին վերաբերող բառեր։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'lex-q9',
        labelEs: 'Pregunta 9',
        qEs: 'Analiza «abrelatas».',
        qHy: 'Վերլուծի՛ր abrelatas բառը։',
        answerBlocks: [
          {
            type: 'morpheme',
            word: 'ABRELATAS',
            hy: 'Պահածոյի բացիչ',
            subtitleEs: 'Palabra compuesta',
            subtitleHy: 'Բարդ բառ',
            parts: [
              { text: 'abre', tag: 'Base verbal', kind: 'lex' },
              { text: 'latas', tag: 'Base nominal', kind: 'lex' }
            ]
          },
          {
            type: 'p',
            es: 'Se forma mediante la unión de dos bases léxicas (abrir + latas).',
            hy: 'Կազմված է երկու բառային հիմքերից՝ abrir և latas։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'lex-q10',
        labelEs: 'Pregunta 10',
        qEs: 'Analiza «envejecer».',
        qHy: 'Վերլուծի՛ր envejecer բառը։',
        answerBlocks: [
          {
            type: 'morpheme',
            word: 'ENVEJECER',
            hy: 'Ծերանալ',
            subtitleEs: 'Palabra parasintética',
            subtitleHy: 'Պարասինթետիկ բառ',
            parts: [
              { text: 'en', tag: 'MDP', kind: 'mdp' },
              { text: 'vej', tag: 'LEX', kind: 'lex' },
              { text: 'ecer', tag: 'Terminación derivativa', kind: 'mds' }
            ]
          },
          {
            type: 'p',
            es: 'Se forma mediante la incorporación simultánea de un prefijo y una terminación derivativa.',
            hy: 'Կազմվում է նախածանցի և ածանցական վերջավորության միաժամանակյա ավելացմամբ։'
          }
        ]
      },
      { type: 'sub', es: '40 palabras para practicar la formación', hy: '40 բառ բառակազմություն վարժվելու համար' },
      {
        type: 'table',
        headers: [{ es: 'Palabra', hy: 'Բառ' }, { es: 'Análisis escolar', hy: 'Դպրոցական վերլուծություն' }, { es: 'Tipo', hy: 'Տեսակ' }],
        rows: [
          ['Desleal', 'des (MDP) + leal (LEX)', 'Derivada'],
          ['Florista', 'flor (LEX) + ista (MDS)', 'Derivada'],
          ['Imposible', 'im (MDP) + posible (base)', 'Derivada'],
          ['Releer', 're (MDP) + leer (base)', 'Derivada'],
          ['Submarino', 'sub (MDP) + mar (LEX) + ino (MDS)', 'Derivada'],
          ['Girasol', 'gira + sol', 'Compuesta'],
          ['Sacapuntas', 'saca + puntas', 'Compuesta'],
          ['Abrelatas', 'abre + latas', 'Compuesta'],
          ['Paraguas', 'para + aguas', 'Compuesta'],
          ['Pasatiempos', 'pasa + tiempos', 'Compuesta'],
          ['Niñas', 'niñ (LEX) + a (MFG) + s (MFN)', 'Simple'],
          ['Flores', 'flor (LEX) + es (MFN)', 'Simple'],
          ['Sol', 'sol (LEX)', 'Simple'],
          ['Altos', 'alt (LEX) + o (MFG) + s (MFN)', 'Simple'],
          ['Lentamente', 'lenta (base) + mente (MDS)', 'Derivada'],
          ['Amigable', 'amig (LEX) + able (MDS)', 'Derivada'],
          ['Aterrizar', 'a + terr + izar', 'Parasintética'],
          ['Enloquecer', 'en + loqu + ecer', 'Parasintética'],
          ['Atardecer', 'a + tard + ecer', 'Parasintética'],
          ['Quinceañero', 'quince + añ + ero', 'Parasintética'],
          ['Desconocido', 'des + conocido', 'Derivada'],
          ['Irreal', 'ir + real', 'Derivada'],
          ['Inseguridad', 'in + segur + idad', 'Derivada'],
          ['Librería', 'libr + ería', 'Derivada'],
          ['Zapateros', 'zapat + er + o + s', 'Derivada'],
          ['Tristeza', 'trist + eza', 'Derivada'],
          ['Belleza', 'bell + eza', 'Derivada'],
          ['Rápidamente', 'rápida + mente', 'Derivada'],
          ['Felizmente', 'feliz + mente', 'Derivada'],
          ['Desorden', 'des + orden', 'Derivada'],
          ['Bocacalle', 'boca + calle', 'Compuesta'],
          ['Medianoche', 'media + noche', 'Compuesta'],
          ['Sordomudo', 'sordo + mudo', 'Compuesta'],
          ['Rompecabezas', 'rompe + cabezas', 'Compuesta'],
          ['Guardabosques', 'guarda + bosques', 'Compuesta'],
          ['Aclarar', 'a + clar + ar', 'Parasintética'],
          ['Enriquecer', 'en + riqu + ecer', 'Parasintética'],
          ['Empobrecer', 'em + pobr + ecer', 'Parasintética'],
          ['Endulzar', 'en + dulz + ar', 'Parasintética'],
          ['Enmudecer', 'en + mud + ecer', 'Parasintética']
        ]
      }
    ]
  },
  {
    id: 'prac-7',
    num: '07',
    es: '7. Funciones del lenguaje (18 preguntas)',
    hy: '7. Լեզվի գործառույթներ (18 հարց)',
    blocks: [
      {
        type: 'qa',
        id: 'fn-1',
        labelEs: 'Pregunta 1',
        qEs: '«Por favor, entregad los exámenes antes de salir.»',
        qHy: 'Խնդրում եմ հանձնել քննության թերթիկները դուրս գալուց առաջ։',
        answerBlocks: [{ type: 'p', es: 'Función apelativa. Justificación: Porque el emisor pide a los receptores que realicen una acción.', hy: 'Ներգործող գործառույթ՝ խոսողը դիմացիններից պահանջում է կատարել որոշակի գործողություն։' }]
      },
      {
        type: 'qa',
        id: 'fn-2',
        labelEs: 'Pregunta 2',
        qEs: '«La Tierra gira alrededor del Sol.»',
        qHy: 'Երկիրը պտտվում է Արեգակի շուրջը։',
        answerBlocks: [{ type: 'p', es: 'Función referencial. Justificación: Porque transmite información objetiva sobre un hecho.', hy: 'Տեղեկատվական գործառույթ՝ փոխանցում է օբյեկտիվ տեղեկություն փաստի մասին։' }]
      },
      {
        type: 'qa',
        id: 'fn-3',
        labelEs: 'Pregunta 3',
        qEs: '«¡Qué orgulloso estoy de vosotros!»',
        qHy: 'Որքա՜ն հպարտ եմ ձեզնով։',
        answerBlocks: [{ type: 'p', es: 'Función expresiva. Justificación: Porque el emisor expresa un sentimiento de orgullo.', hy: 'Զգացական գործառույթ՝ խոսողն արտահայտում է հպարտության զգացում։' }]
      },
      {
        type: 'qa',
        id: 'fn-4',
        labelEs: 'Pregunta 4',
        qEs: '«¿Hola? ¿Me oyes bien?»',
        qHy: 'Ալո՞։ Լավ լսո՞ւմ ես ինձ։',
        answerBlocks: [{ type: 'p', es: 'Función fática. Justificación: Porque el emisor comprueba si la comunicación funciona correctamente.', hy: 'Կապ հաստատող գործառույթ՝ ստուգում է, արդյոք կապը ճիշտ է գործում։' }]
      },
      {
        type: 'qa',
        id: 'fn-5',
        labelEs: 'Pregunta 5',
        qEs: '«La palabra felicidad es un sustantivo abstracto.»',
        qHy: 'Felicidad բառը վերացական գոյական է։',
        answerBlocks: [{ type: 'p', es: 'Función metalingüística. Justificación: Porque se utiliza la lengua para explicar la propia lengua.', hy: 'Մետալեզվական գործառույթ՝ լեզուն օգտագործվում է հենց լեզուն բացատրելու համար։' }]
      },
      {
        type: 'qa',
        id: 'fn-6',
        labelEs: 'Pregunta 6',
        qEs: '«Las estrellas bailaban en el cielo.»',
        qHy: 'Աստղերը պարում էին երկնքում։',
        answerBlocks: [{ type: 'p', es: 'Función poética. Justificación: Porque utiliza el lenguaje de forma artística mediante una personificación.', hy: 'Գեղարվեստական գործառույթ՝ լեզուն օգտագործվում է գեղարվեստական ձևով՝ անձնավորման միջոցով։' }]
      },
      { type: 'sub', es: '12 preguntas adicionales de examen', hy: '12 լրացուցիչ քննական հարց' },
      {
        type: 'qa',
        id: 'fn-ex1',
        labelEs: 'Ejercicio 1',
        qEs: 'El próximo lunes no habrá clases.',
        qHy: 'Հաջորդ երկուշաբթի դասեր չեն լինի։',
        answerBlocks: [{ type: 'p', es: 'Función referencial, porque transmite información objetiva sobre un hecho.', hy: 'Տեղեկատվական գործառույթ՝ փոխանցում է օբյեկտիվ տեղեկություն։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex2',
        labelEs: 'Ejercicio 2',
        qEs: '¡No puedo creerlo!',
        qHy: 'Չեմ կարող հավատալ։',
        answerBlocks: [{ type: 'p', es: 'Función expresiva, porque el emisor manifiesta su sorpresa o emoción.', hy: 'Զգացական գործառույթ՝ խոսողն արտահայտում է զարմանք կամ հույզ։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex3',
        labelEs: 'Ejercicio 3',
        qEs: 'Recoge tus cosas, por favor.',
        qHy: 'Հավաքի՛ր իրերդ, խնդրում եմ։',
        answerBlocks: [{ type: 'p', es: 'Función apelativa, porque el emisor pide al receptor que realice una acción.', hy: 'Ներգործող գործառույթ՝ խոսողը խնդրում է կատարել գործողություն։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex4',
        labelEs: 'Ejercicio 4',
        qEs: '¿Sigues al teléfono?',
        qHy: 'Դեռ հեռախոսագծի մե՞ջ ես։',
        answerBlocks: [{ type: 'p', es: 'Función fática, porque comprueba si el canal de comunicación sigue abierto.', hy: 'Կապ հաստատող գործառույթ՝ ստուգում է, թե արդյոք կապը շարունակվում է։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex5',
        labelEs: 'Ejercicio 5',
        qEs: '«Fácil» es una palabra llana.',
        qHy: '«Fácil»-ը նախավերջին վանկի վրա շեշտ ունեցող բառ է։',
        answerBlocks: [{ type: 'p', es: 'Función metalingüística, porque explica una característica gramatical/ortográfica de la propia lengua.', hy: 'Մետալեզվական գործառույթ՝ բացատրում է լեզվի շեշտադրական կանոնը։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex6',
        labelEs: 'Ejercicio 6',
        qEs: 'El mar abrazaba la playa.',
        qHy: 'Ծովը գրկում էր լողափը։',
        answerBlocks: [{ type: 'p', es: 'Función poética, porque utiliza el lenguaje de manera estética y figurada.', hy: 'Գեղարվեստական գործառույթ՝ պատկերավոր և գեղարվեստական արտահայտություն է։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex7',
        labelEs: 'Ejercicio 7',
        qEs: 'El avión tiene capacidad para 200 pasajeros.',
        qHy: 'Ինքնաթիռը կարող է տեղափոխել 200 ուղևոր։',
        answerBlocks: [{ type: 'p', es: 'Función referencial, porque aporta un dato objetivo.', hy: 'Տեղեկատվական գործառույթ՝ հաղորդում է օբյեկտիվ տվյալ։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex8',
        labelEs: 'Ejercicio 8',
        qEs: '¡Estoy harto de esperar!',
        qHy: 'Հոգնել եմ սպասելուց։',
        answerBlocks: [{ type: 'p', es: 'Función expresiva, porque expresa cansancio o enfado del emisor.', hy: 'Զգացական գործառույթ՝ արտահայտում է խոսողի դժգոհությունն ու հոգնածությունը։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex9',
        labelEs: 'Ejercicio 9',
        qEs: 'No olvides cerrar la puerta.',
        qHy: 'Մի՛ մոռացիր փակել դուռը։',
        answerBlocks: [{ type: 'p', es: 'Función apelativa, porque busca que el receptor realice una acción.', hy: 'Ներգործող գործառույթ՝ ուղղված է դիմացինի գործողությանը։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex10',
        labelEs: 'Ejercicio 10',
        qEs: 'Bueno, hasta mañana.',
        qHy: 'Լավ, մինչև վաղը։',
        answerBlocks: [{ type: 'p', es: 'Función fática, porque sirve para finalizar la comunicación.', hy: 'Կապ հաստատող գործառույթ՝ ծառայում է հաղորդակցությունը ավարտելու համար։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex11',
        labelEs: 'Ejercicio 11',
        qEs: 'Los verbos expresan acciones, estados o procesos.',
        qHy: 'Բայերն արտահայտում են գործողություն, վիճակ կամ գործընթաց։',
        answerBlocks: [{ type: 'p', es: 'Función metalingüística, porque define un concepto gramatical usando la propia lengua.', hy: 'Մետալեզվական գործառույթ՝ սահմանում է քերականական հասկացություն։' }]
      },
      {
        type: 'qa',
        id: 'fn-ex12',
        labelEs: 'Ejercicio 12',
        qEs: 'Tus palabras son música para mis oídos.',
        qHy: 'Քո խոսքերն իմ ականջների համար երաժշտություն են։',
        answerBlocks: [{ type: 'p', es: 'Función poética, porque emplea una metáfora para embellecer el mensaje.', hy: 'Գեղարվեստական գործառույթ՝ օգտագործում է փոխաբերություն խոսքը գեղեցկացնելու համար։' }]
      }
    ]
  },
  {
    id: 'prac-8',
    num: '08',
    es: '8. Modalidades oracionales y transformaciones',
    hy: '8. Նախադասությունների տեսակներ և ձևափոխություն',
    blocks: [
      {
        type: 'qa',
        id: 'mod-q0',
        labelEs: 'Pregunta teórica',
        qEs: '¿Qué son las modalidades oracionales?',
        qHy: 'Ի՞նչ են նախադասությունների տեսակները։',
        answerBlocks: [
          {
            type: 'p',
            es: 'Son los diferentes tipos de oraciones que se clasifican según la intención del hablante.',
            hy: 'Նախադասությունների տեսակներ են, որոնք դասակարգվում են ըստ խոսողի նպատակի։'
          }
        ]
      },
      {
        type: 'table',
        headers: [{ es: 'Oración', hy: 'Նախադասություն' }, { es: 'Modalidad', hy: 'Տեսակ' }, { es: 'Justificación', hy: 'Հիմնավորում' }],
        rows: [
          ['María no ha venido.', 'Enunciativa negativa', 'Niega un hecho.'],
          ['¿Cuándo empieza la película?', 'Interrogativa', 'Formula una pregunta.'],
          ['¡Qué paisaje tan bonito!', 'Exclamativa', 'Expresa admiración.'],
          ['No utilices el móvil.', 'Exhortativa', 'Expresa una prohibición.'],
          ['Ojalá apruebes el examen.', 'Desiderativa', 'Expresa un deseo.'],
          ['Tal vez llegue tarde.', 'Dubitativa', 'Expresa posibilidad.'],
          ['Mañana tenemos clase.', 'Enunciativa afirmativa', 'Afirma un hecho.'],
          ['Ven conmigo, por favor.', 'Exhortativa', 'Expresa una petición.'],
          ['Quizás estén en casa.', 'Dubitativa', 'Expresa incertidumbre.'],
          ['Que tengas mucha suerte.', 'Desiderativa', 'Expresa un buen deseo.']
        ]
      },
      {
        type: 'qa',
        id: 'mod-q1',
        labelEs: 'Pregunta especial del examen',
        qEs: 'Transforma la oración «Pedro viene mañana» en las seis modalidades oracionales.',
        qHy: 'Pedro viene mañana նախադասությունը ձևափոխի՛ր վեց տարբեր տեսակներով։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Modalidad', hy: 'Տեսակ' }, { es: 'Respuesta', hy: 'Պատասխան' }],
            rows: [
              ['Enunciativa', 'Pedro viene mañana.'],
              ['Interrogativa', '¿Pedro viene mañana?'],
              ['Exclamativa', '¡Pedro viene mañana!'],
              ['Exhortativa', 'Pedro, ven mañana.'],
              ['Desiderativa', 'Ojalá Pedro venga mañana.'],
              ['Dubitativa', 'Quizás Pedro venga mañana.']
            ]
          }
        ]
      },
      {
        type: 'note',
        labelEs: 'Diferencia entre Función y Modalidad',
        labelHy: 'Տարբերությունը Función և Modalidad հասկացությունների միջև',
        es: 'La función indica para qué se usa la lengua; la modalidad indica qué tipo de oración se ha formado según la intención del hablante. Ejemplo: «¿Me escuchas?» → Modalidad: interrogativa (formula una pregunta). Función: fática (comprueba si funciona la comunicación).',
        hy: 'Función-ը ցույց է տալիս, թե ինչ նպատակով է օգտագործվում լեզուն, իսկ modalidad-ն՝ ինչ տեսակի նախադասություն է կազմվել ըստ խոսողի մտադրության։ Օրինակ՝ «¿Me escuchas?» — տեսակը՝ հարցական, գործառույթը՝ կապ հաստատող։'
      }
    ]
  },
  {
    id: 'prac-9',
    num: '09',
    es: '9. Situaciones comunicativas (3 casos)',
    hy: '9. Հաղորդակցման իրավիճակներ (3 օրինակ)',
    blocks: [
      {
        type: 'qa',
        id: 'sit-1',
        labelEs: 'Situación 1 · En el colegio',
        qEs: 'Durante una clase, el profesor dice a sus alumnos: «— El examen será el próximo viernes. Por favor, repasad todos los temas.» Identifica todos los elementos de la comunicación y dos funciones del lenguaje.',
        qHy: 'Դասի ընթացքում ուսուցիչն ասում է աշակերտներին. «— Քննությունը հաջորդ ուրբաթ է լինելու։ Խնդրում եմ կրկնել բոլոր թեմաները»։ Որոշի՛ր հաղորդակցության բոլոր տարրերը և լեզվի երկու գործառույթ։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Elemento', hy: 'Տարր' }, { es: 'Respuesta', hy: 'Պատասխան' }],
            rows: [
              ['Emisor', 'El profesor.'],
              ['Receptor', 'Los alumnos.'],
              ['Mensaje', 'La fecha del examen y la petición de repasar los temas.'],
              ['Canal', 'La voz y el aire (canal oral y auditivo).'],
              ['Código', 'La lengua española.'],
              ['Contexto', 'Una clase en el colegio.']
            ]
          },
          {
            type: 'list',
            items: [
              { es: 'Función referencial: «El examen será el próximo viernes», porque transmite información sobre la fecha del examen.', hy: 'Տեղեկատվական՝ փոխանցում է քննության օրվա մասին տեղեկություն։' },
              { es: 'Función apelativa: «Por favor, repasad todos los temas», porque el profesor pide a los alumnos que realicen una acción.', hy: 'Ներգործող՝ ուսուցիչը խնդրում է կատարել գործողություն։' }
            ]
          }
        ]
      },
      {
        type: 'qa',
        id: 'sit-2',
        labelEs: 'Situación 2 · En un estadio',
        qEs: 'Antes del partido, el entrenador dice a sus jugadores: «— El equipo contrario ha ganado sus últimos tres partidos. Jugad con tranquilidad y confiad en vosotros mismos.» Analiza los elementos y funciones.',
        qHy: 'Խաղից առաջ մարզիչն ասում է խաղացողներին. «— Մրցակից թիմը հաղթել է իր վերջին երեք խաղերում։ Հանգի՛ստ խաղացեք և վստահե՛ք ինքներդ ձեզ»։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Elemento', hy: 'Տարր' }, { es: 'Respuesta', hy: 'Պատասխան' }],
            rows: [
              ['Emisor', 'El entrenador.'],
              ['Receptor', 'Los jugadores.'],
              ['Mensaje', 'La información sobre el rival y los consejos del entrenador.'],
              ['Canal', 'Oral y auditivo.'],
              ['Código', 'Español.'],
              ['Contexto', 'Antes de un partido de fútbol.']
            ]
          },
          {
            type: 'p',
            es: 'Funciones: Referencial (informa sobre los resultados del equipo contrario) y apelativa (aconseja a los jugadores cómo deben actuar).',
            hy: 'Գործառույթները՝ տեղեկատվական (հաղորդում է մրցակցի արդյունքները) և ներգործող (խորհուրդ է տալիս խաղացողներին)։'
          }
        ]
      },
      {
        type: 'qa',
        id: 'sit-3',
        labelEs: 'Situación 3 · Una conversación telefónica',
        qEs: 'María llama a Pablo y le dice: «— Hola, ¿me escuchas? El tren llegará a las ocho. Ven a recogerme, por favor.» Analiza los elementos y las funciones.',
        qHy: 'Մարիան զանգահարում է Պաբլոյին և ասում. «— Բարև, լսո՞ւմ ես ինձ։ Գնացքը կժամանի ժամը ութին։ Արի՛ ինձ դիմավորելու, խնդրում եմ»։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Elemento', hy: 'Տարր' }, { es: 'Respuesta', hy: 'Պատասխան' }],
            rows: [
              ['Emisor', 'María.'],
              ['Receptor', 'Pablo.'],
              ['Mensaje', 'La hora de llegada y la petición de recogerla.'],
              ['Canal', 'El teléfono.'],
              ['Código', 'La lengua española.'],
              ['Contexto', 'Una llamada para organizar la llegada de María.']
            ]
          },
          {
            type: 'p',
            es: 'Funciones presentes: Fática («Hola, ¿me escuchas?»), referencial («El tren llegará a las ocho») y apelativa («Ven a recogerme, por favor»).',
            hy: 'Գործառույթներ՝ կապ հաստատող (fática), տեղեկատվական (referencial) և ներգործող (apelativa)։'
          }
        ]
      }
    ]
  },
  {
    id: 'prac-10',
    num: '10',
    es: '10. Tipos de textos y propiedades textuales',
    hy: '10. Տեքստերի տեսակներ և տեքստի հատկություններ',
    blocks: [
      {
        type: 'qa',
        id: 'txt-1',
        labelEs: 'Texto 1 · Identifica el tipo y justifica',
        qEs: '«El pasado sábado, Daniel se levantó temprano, preparó su mochila y salió de casa. Cuando llegó a la estación, descubrió que había olvidado su teléfono.»',
        qHy: 'Անցյալ շաբաթ Դանիելը վաղ արթնացավ, պատրաստեց ուսապարկը և դուրս եկավ տնից։ Երբ հասավ կայարան, պարզեց, որ մոռացել է հեռախոսը։',
        answerBlocks: [{ type: 'p', es: 'Texto narrativo. Justificación: Porque cuenta una serie de acontecimientos protagonizados por un personaje.', hy: 'Պատմողական տեքստ է, քանի որ պատմում է հերոսի հետ տեղի ունեցած իրադարձությունների մասին։' }]
      },
      {
        type: 'qa',
        id: 'txt-2',
        labelEs: 'Texto 2',
        qEs: '«La habitación era pequeña, luminosa y acogedora. Tenía una ventana enorme, una cama blanca y una mesa de madera junto a la puerta.»',
        qHy: 'Սենյակը փոքր էր, լուսավոր և հարմարավետ։ Այն ուներ հսկայական պատուհան, սպիտակ մահճակալ և փայտե սեղան դռան մոտ։',
        answerBlocks: [{ type: 'p', es: 'Texto descriptivo. Justificación: Porque describe las características de un lugar mediante adjetivos y detalles.', hy: 'Նկարագրական տեքստ է, քանի որ նկարագրում է սենյակի առանձնահատկությունները։' }]
      },
      {
        type: 'qa',
        id: 'txt-3',
        labelEs: 'Texto 3',
        qEs: '«El sistema solar está formado por el Sol y los cuerpos celestes que giran a su alrededor. Entre ellos se encuentran los ocho planetas.»',
        qHy: 'Արեգակնային համակարգը բաղկացած է Արեգակից և նրա շուրջը պտտվող երկնային մարմիններից։ Դրանց թվում են ութ մոլորակները։',
        answerBlocks: [{ type: 'p', es: 'Texto expositivo. Justificación: Porque presenta información objetiva y explica un tema.', hy: 'Բացատրական տեքստ է, քանի որ ներկայացնում է տեղեկություն Արեգակնային համակարգի մասին։' }]
      },
      {
        type: 'qa',
        id: 'txt-4',
        labelEs: 'Texto 4',
        qEs: '«Primero, corta las verduras. Después, añade un poco de aceite y mezcla todos los ingredientes. Finalmente, cocina durante diez minutos.»',
        qHy: 'Նախ կտրատի՛ր բանջարեղենը։ Այնուհետև ավելացրո՛ւ մի քիչ ձեթ և խառնի՛ր բոլոր բաղադրիչները։ Վերջում եփի՛ր տասը րոպե։',
        answerBlocks: [{ type: 'p', es: 'Texto instructivo. Justificación: Porque presenta los pasos necesarios para realizar una actividad.', hy: 'Հրահանգային տեքստ է, քանի որ ներկայացնում է գործողության հաջորդական քայլերը։' }]
      },
      {
        type: 'qa',
        id: 'txt-5',
        labelEs: 'Texto 5',
        qEs: '«En mi opinión, los estudiantes deberían practicar algún deporte porque la actividad física mejora la concentración, reduce el estrés y favorece la salud.»',
        qHy: 'Իմ կարծիքով՝ աշակերտները պետք է զբաղվեն որևէ սպորտով, քանի որ ֆիզիկական ակտիվությունը բարելավում է կենտրոնացումը, նվազեցնում սթրեսը և օգտակար է առողջությանը։',
        answerBlocks: [{ type: 'p', es: 'Texto argumentativo. Justificación: Porque defiende una opinión mediante argumentos.', hy: 'Փաստարկային տեքստ է, քանի որ հեղինակը ներկայացնում է իր տեսակետը և հիմնավորում այն։' }]
      },
      {
        type: 'qa',
        id: 'txt-6',
        labelEs: 'Texto 6',
        qEs: '«— ¿Dónde has estado esta mañana? — He ido a la biblioteca. — ¿Has encontrado el libro? — Sí, estaba en la segunda planta.»',
        qHy: '— Որտե՞ղ ես եղել այս առավոտ։ — Գրադարան եմ գնացել։ — Գտե՞լ ես գիրքը։ — Այո՛, երկրորդ հարկում էր։',
        answerBlocks: [{ type: 'p', es: 'Texto dialogado. Justificación: Porque presenta una conversación entre dos personas.', hy: 'Երկխոսական տեքստ է, քանի որ ներկայացնում է երկու անձանց զրույցը։' }]
      },
      { type: 'sub', es: 'Coherencia, cohesión y adecuación', hy: 'Տրամաբանական կապ, կապակցվածություն և համապատասխանություն' },
      {
        type: 'qa',
        id: 'prop-1',
        labelEs: 'Coherencia',
        qEs: '¿Tiene coherencia este texto? «Ayer fui al supermercado para comprar fruta. Los elefantes tienen una trompa muy larga. Después pagué en la caja y volví a casa.»',
        qHy: 'Այս տեքստը տրամաբանական կապ (coherencia) ունի՞։',
        answerBlocks: [{ type: 'p', es: 'No tiene una coherencia global adecuada. Justificación: La oración sobre los elefantes no está relacionada con el tema principal del texto (hacer la compra).', hy: 'Փղերի մասին նախադասությունը չի համապատասխանում տեքստի հիմնական թեմային՝ գնումներին։' }]
      },
      {
        type: 'qa',
        id: 'prop-2',
        labelEs: 'Cohesión',
        qEs: 'Mejora la cohesión del texto: «Pedro compró un libro. Pedro leyó el libro. Pedro recomendó el libro a sus amigos.»',
        qHy: 'Բարելավի՛ր տեքստի կապակցվածությունը (cohesión)։',
        answerBlocks: [{ type: 'p', es: 'Texto mejorado: «Pedro compró un libro, lo leyó y después se lo recomendó a sus amigos.» Se utilizan pronombres y conectores para evitar repeticiones y relacionar las ideas.', hy: 'Օգտագործվում են դերանուններ և կապակցող բառեր՝ կրկնություններից խուսափելու համար։' }]
      },
      {
        type: 'qa',
        id: 'prop-3',
        labelEs: 'Adecuación',
        qEs: '¿Es adecuado este mensaje para un profesor? «Ey, tío, dime cuándo es el examen.»',
        qHy: 'Համապատասխա՞ն է այս հաղորդագրությունը ուսուցչին դիմելու համար։',
        answerBlocks: [{ type: 'p', es: 'No es adecuado para una situación formal entre un alumno y su profesor. Forma adecuada: «Buenos días, profesor. ¿Podría indicarme cuándo será el examen, por favor?»', hy: 'Խոսքը պետք է համապատասխանի հաղորդակցման իրավիճակին և այն անձին, ում հետ խոսում ենք։' }]
      }
    ]
  },
  {
    id: 'prac-11',
    num: '11',
    es: '11. Nexos, ortografía y sinónimos avanzados',
    hy: '11. Կապակցող բառեր, ուղղագրություն և հոմանիշներ',
    blocks: [
      { type: 'sub', es: 'Localiza el nexo, indica su tipo y su relación', hy: 'Գտի՛ր կապակցող բառը և նշի՛ր տեսակը' },
      {
        type: 'table',
        headers: [{ es: 'Oración', hy: 'Նախադասություն' }, { es: 'Nexo', hy: 'Կապակցող' }, { es: 'Tipo', hy: 'Տեսակ' }, { es: 'Explicación', hy: 'Բացատրություն' }],
        rows: [
          ['Pedro estudia y trabaja.', 'y', 'Copulativo', 'Añade información.'],
          ['¿Vienes o te quedas?', 'o', 'Disyuntivo', 'Expresa una alternativa.'],
          ['Quería salir, pero llovía.', 'pero', 'Adversativo', 'Expresa contraste.'],
          ['No vino porque estaba enfermo.', 'porque', 'Causal', 'Expresa el motivo.'],
          ['Estudió mucho, por eso aprobó.', 'por eso', 'Consecutivo', 'Expresa una consecuencia.'],
          ['Si entrenas, mejorarás.', 'si', 'Condicional', 'Expresa una condición.'],
          ['Escucho música mientras estudio.', 'mientras', 'Temporal', 'Indica simultaneidad.'],
          ['Te llamaré cuando llegue.', 'cuando', 'Temporal', 'Indica una relación temporal.'],
          ['No compró pan ni leche.', 'ni', 'Copulativo', 'Añade elementos negativos.'],
          ['No es azul, sino verde.', 'sino', 'Adversativo', 'Expresa corrección o contraste.']
        ]
      },
      {
        type: 'note',
        labelEs: 'Causal vs. Consecutivo',
        labelHy: 'Պատճառականի և հետևանքայինի տարբերությունը',
        es: '«No salí porque llovía» (porque → causal, causa). «Llovía, por eso no salí» (por eso → consecutivo, consecuencia).',
        hy: 'Շատ կարևոր է չշփոթել պատճառը և հետևանքը. porque → պատճառական (պատճառ), por eso → հետևանքային (հետևանք)։'
      },
      { type: 'sub', es: 'Ortografía: agudas, llanas y esdrújulas', hy: 'Ուղղագրություն՝ վանկերի բաժանում և շեշտադրություն' },
      {
        type: 'table',
        headers: [{ es: 'Palabra', hy: 'Բառ' }, { es: 'Sílabas', hy: 'Վանկեր' }, { es: 'Tipo', hy: 'Տեսակ' }, { es: 'Justificación', hy: 'Հիմնավորում' }],
        rows: [
          ['Avión', 'a-vión', 'Aguda', 'Termina en -n.'],
          ['París', 'Pa-rís', 'Aguda', 'Termina en -s.'],
          ['Información', 'in-for-ma-ción', 'Aguda', 'Termina en -n.'],
          ['Reloj', 're-loj', 'Aguda', 'No lleva tilde porque termina en -j.'],
          ['Árbol', 'ár-bol', 'Llana', 'Termina en -l.'],
          ['Difícil', 'di-fí-cil', 'Llana', 'Termina en -l.'],
          ['Mesa', 'me-sa', 'Llana', 'Termina en vocal (sin tilde).'],
          ['Lápiz', 'lá-piz', 'Llana', 'Termina en -z.'],
          ['Código', 'có-di-go', 'Esdrújula', 'Siempre lleva tilde.'],
          ['Micrófono', 'mi-cró-fo-no', 'Esdrújula', 'Siempre lleva tilde.'],
          ['Gramática', 'gra-má-ti-ca', 'Esdrújula', 'Siempre lleva tilde.'],
          ['Teléfono', 'te-lé-fo-no', 'Esdrújula', 'Siempre lleva tilde.']
        ]
      },
      { type: 'sub', es: 'La tilde diacrítica', hy: 'Տարբերակիչ շեշտանշան' },
      {
        type: 'table',
        headers: [{ es: 'Sin tilde', hy: 'Առանց շեշտի' }, { es: 'Con tilde', hy: 'Շեշտով' }],
        rows: [
          ['el — artículo', 'él — pronombre'],
          ['tu — determinante', 'tú — pronombre'],
          ['mi — determinante', 'mí — pronombre'],
          ['si — conjunción', 'sí — afirmación'],
          ['te — pronombre', 'té — sustantivo'],
          ['de — preposición', 'dé — verbo dar'],
          ['se — pronombre', 'sé — verbo saber o ser'],
          ['mas — conjunción', 'más — cantidad']
        ]
      },
      {
        type: 'list',
        items: [
          { es: 'Tu hermano habla contigo.', hy: 'Քո եղբայրը խոսում է քեզ հետ։' },
          { es: 'Tú hablas con tu hermano.', hy: 'Դու խոսում ես քո եղբոր հետ։' },
          { es: 'El libro es para él.', hy: 'Գիրքը նրա համար է։' },
          { es: 'Mi hermano ha comprado un regalo para mí.', hy: 'Իմ եղբայրը նվեր է գնել ինձ համար։' }
        ]
      },
      { type: 'sub', es: 'Sinónimos y antónimos avanzados (15 palabras)', hy: 'Խորացված հոմանիշներ և հականիշներ (15 բառ)' },
      {
        type: 'qa',
        id: 'sin-adv',
        labelEs: 'Ejercicio de vocabulario',
        qEs: 'Escribe un sinónimo y un antónimo de: Generoso, Prudente, Tranquilo, Sincero, Valiente, Hábil, Amable, Abundante, Ruidoso, Humilde, Cercano, Permitir, Recordar, Construir, Aumentar.',
        qHy: 'Գրի՛ր տրված 15 բառերի հոմանիշն ու հականիշը։',
        answerBlocks: [
          {
            type: 'table',
            headers: [{ es: 'Palabra', hy: 'Բառ' }, { es: 'Sinónimo', hy: 'Հոմանիշ' }, { es: 'Antónimo', hy: 'Հականիշ' }],
            rows: [
              [{ es: 'Generoso', hy: 'Առատաձեռն' }, 'Dadivoso', 'Egoísta'],
              [{ es: 'Prudente', hy: 'Զգուշավոր' }, 'Cauto', 'Imprudente'],
              [{ es: 'Tranquilo', hy: 'Հանգիստ' }, 'Sereno', 'Nervioso'],
              [{ es: 'Sincero', hy: 'Անկեղծ' }, 'Franco', 'Mentiroso'],
              [{ es: 'Valiente', hy: 'Քաջ' }, 'Corajudo', 'Cobarde'],
              [{ es: 'Hábil', hy: 'Հմուտ' }, 'Diestro', 'Torpe'],
              [{ es: 'Amable', hy: 'Բարեհամբույր' }, 'Cordial', 'Descortés'],
              [{ es: 'Abundante', hy: 'Առատ' }, 'Copioso', 'Escaso'],
              [{ es: 'Ruidoso', hy: 'Աղմկոտ' }, 'Bullicioso', 'Silencioso'],
              [{ es: 'Humilde', hy: 'Համեստ' }, 'Modesto', 'Arrogante'],
              [{ es: 'Cercano', hy: 'Մոտ' }, 'Próximo', 'Lejano'],
              [{ es: 'Permitir', hy: 'Թույլ տալ' }, 'Autorizar', 'Prohibir'],
              [{ es: 'Recordar', hy: 'Հիշել' }, 'Rememorar', 'Olvidar'],
              [{ es: 'Construir', hy: 'Կառուցել' }, 'Edificar', 'Destruir'],
              [{ es: 'Aumentar', hy: 'Մեծացնել' }, 'Incrementar', 'Disminuir']
            ]
          }
        ]
      }
    ]
  }
];
