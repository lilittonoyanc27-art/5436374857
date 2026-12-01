export const TEORIA_INTRO = {
  es: 'Según los temas del examen y del cuaderno de 1.º ESO, es necesario repasar los siguientes 16 temas. Cada tema incluye definiciones teóricas, tablas, ejemplos y modelos de respuesta para el examen. Haz clic en cualquier texto en español para abrir su traducción al armenio.',
  hy: 'Ըստ ուղարկված քննության և տետրի լուսանկարների՝ անհրաժեշտ է կրկնել հետևյալ թեմաները։ Յուրաքանչյուր թեման ներկայացված է իսպաներեն և հայերեն՝ տեսական բացատրություններով, օրինակներով և քննության ժամանակ պատասխանելու ձևերով։'
};

export const TEORIA_TOPICS = [
  {
    id: 'tema-1',
    num: '01',
    es: '1. La comunicación',
    hy: '1. Հաղորդակցություն',
    blocks: [
      {
        type: 'p',
        es: 'La comunicación es el proceso mediante el cual una persona transmite información a otra utilizando un sistema de signos.',
        hy: 'Հաղորդակցությունը գործընթաց է, որի միջոցով մի մարդ տեղեկություն է փոխանցում մեկ այլ մարդու՝ օգտագործելով նշանների որոշակի համակարգ։'
      },
      {
        type: 'sub',
        es: 'Tipos de comunicación',
        hy: 'Հաղորդակցության տեսակները'
      },
      {
        type: 'table',
        headers: [
          { es: 'Tipo de comunicación', hy: 'Հաղորդակցության տեսակ' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [
            { es: 'Comunicación verbal', hy: 'Բառային հաղորդակցություն' },
            { es: 'Una conversación', hy: 'Զրույց' }
          ],
          [
            { es: 'Comunicación no verbal', hy: 'Ոչ բառային հաղորդակցություն' },
            { es: 'Un gesto, una mirada', hy: 'Ժեստ, հայացք' }
          ],
          [
            { es: 'Comunicación oral', hy: 'Բանավոր հաղորդակցություն' },
            { es: 'Una entrevista', hy: 'Հարցազրույց' }
          ],
          [
            { es: 'Comunicación escrita', hy: 'Գրավոր հաղորդակցություն' },
            { es: 'Una carta, un mensaje', hy: 'Նամակ, հաղորդագրություն' }
          ]
        ]
      },
      {
        type: 'note',
        labelEs: 'Recuerda',
        labelHy: 'Հիշի՛ր',
        es: 'La comunicación verbal puede ser tanto oral como escrita. En la comunicación no verbal se utilizan gestos, expresiones faciales, imágenes y otros signos.',
        hy: 'Բառային հաղորդակցությունը կարող է լինել և՛ բանավոր, և՛ գրավոր։ Ոչ բառային հաղորդակցության ժամանակ օգտագործվում են ժեստեր, դիմախաղ, պատկերներ և այլ նշաններ։'
      }
    ]
  },
  {
    id: 'tema-2',
    num: '02',
    es: '2. Los elementos de la comunicación',
    hy: '2. Հաղորդակցության տարրերը',
    blocks: [
      {
        type: 'table',
        headers: [
          { es: 'Elemento', hy: 'Տարր' },
          { es: 'Definición en español', hy: 'Բացատրություն հայերեն' }
        ],
        rows: [
          [
            { es: 'Emisor', hy: 'Հաղորդագրություն ուղարկող' },
            { es: 'Es quien transmite el mensaje.', hy: 'Հաղորդագրություն ուղարկողը։' }
          ],
          [
            { es: 'Receptor', hy: 'Հաղորդագրություն ստացող' },
            { es: 'Es quien recibe el mensaje.', hy: 'Հաղորդագրություն ստացողը։' }
          ],
          [
            { es: 'Mensaje', hy: 'Հաղորդագրություն' },
            { es: 'Es la información que se transmite.', hy: 'Փոխանցվող տեղեկությունը։' }
          ],
          [
            { es: 'Canal', hy: 'Կապուղի / միջոց' },
            { es: 'Es el medio por el que se transmite el mensaje.', hy: 'Միջոցը, որով փոխանցվում է տեղեկությունը։' }
          ],
          [
            { es: 'Código', hy: 'Կոդ / նշանների համակարգ' },
            { es: 'Es el sistema de signos utilizado para comunicarse.', hy: 'Հաղորդակցման համար օգտագործվող նշանների համակարգը, օրինակ՝ լեզուն։' }
          ],
          [
            { es: 'Contexto', hy: 'Համատեքստ / իրավիճակ' },
            { es: 'Es la situación en la que se produce la comunicación.', hy: 'Իրավիճակը, որում տեղի է ունենում հաղորդակցությունը։' }
          ]
        ]
      },
      {
        type: 'sub',
        es: 'Ejemplo de examen',
        hy: 'Քննության օրինակ'
      },
      {
        type: 'note',
        labelEs: 'Situación comunicativa',
        labelHy: 'Հաղորդակցման իրավիճակ',
        es: 'Durante un partido de fútbol, el entrenador dice a sus jugadores: «— El partido empieza en cinco minutos. Preparad vuestras botas.»',
        hy: 'Ֆուտբոլային խաղի ժամանակ մարզիչն ասում է իր խաղացողներին. «— Խաղը սկսվում է հինգ րոպեից։ Պատրաստե՛ք ձեր մարզակոշիկները։»'
      },
      {
        type: 'table',
        headers: [
          { es: 'Elemento', hy: 'Տարր' },
          { es: 'Respuesta', hy: 'Պատասխան' }
        ],
        rows: [
          [{ es: 'Emisor', hy: 'Ուղարկող' }, { es: 'El entrenador.', hy: 'Մարզիչը։' }],
          [{ es: 'Receptor', hy: 'Ստացող' }, { es: 'Los jugadores.', hy: 'Խաղացողները։' }],
          [{ es: 'Mensaje', hy: 'Հաղորդագրություն' }, { es: 'El partido empieza en cinco minutos. Preparad vuestras botas.', hy: 'Խաղը սկսվում է հինգ րոպեից։ Պատրաստե՛ք ձեր մարզակոշիկները։' }],
          [{ es: 'Canal', hy: 'Կապուղի' }, { es: 'Oral, mediante la voz y el aire.', hy: 'Բանավոր՝ ձայնի և օդի միջոցով։' }],
          [{ es: 'Código', hy: 'Կոդ' }, { es: 'La lengua española.', hy: 'Իսպաներեն լեզուն։' }],
          [{ es: 'Contexto', hy: 'Համատեքստ' }, { es: 'Un equipo de fútbol se prepara para comenzar un partido.', hy: 'Ֆուտբոլային թիմը պատրաստվում է սկսել խաղը։' }]
        ]
      }
    ]
  },
  {
    id: 'tema-3',
    num: '03',
    es: '3. Las funciones del lenguaje',
    hy: '3. Լեզվի գործառույթները',
    blocks: [
      {
        type: 'p',
        es: 'Las funciones del lenguaje son las diferentes formas en las que utilizamos la lengua según nuestra intención comunicativa.',
        hy: 'Լեզվի գործառույթները ցույց են տալիս, թե ինչ նպատակով ենք մենք օգտագործում լեզուն՝ տեղեկացնելու, զգացմունք արտահայտելու, խնդրելու, հրամայելու և այլն։'
      },
      {
        type: 'sub',
        es: '3.1. Función referencial o representativa',
        hy: '3.1. Տեղեկատվական գործառույթ'
      },
      {
        type: 'p',
        es: 'Sirve para transmitir información objetiva sobre hechos o datos.',
        hy: 'Օգտագործվում է փաստերի, իրադարձությունների և օբյեկտիվ տեղեկությունների փոխանցման համար։'
      },
      {
        type: 'table',
        headers: [{ es: 'Ejemplos (haz clic para traducir)', hy: 'Օրինակներ և թարգմանություն' }],
        rows: [
          [{ es: 'Hoy es martes.', hy: 'Այսօր երեքշաբթի է։' }],
          [{ es: 'El partido empieza a las seis.', hy: 'Խաղը սկսվում է ժամը վեցին։' }],
          [{ es: 'Madrid es la capital de España.', hy: 'Մադրիդը Իսպանիայի մայրաքաղաքն է։' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Justificación para el examen',
        labelHy: 'Հիմնավորում քննության համար',
        es: 'Es una función referencial porque transmite información objetiva sobre un hecho.',
        hy: 'Սա տեղեկատվական գործառույթ է, որովհետև փոխանցում է օբյեկտիվ տեղեկություն որևէ փաստի մասին։'
      },
      {
        type: 'sub',
        es: '3.2. Función expresiva o emotiva',
        hy: '3.2. Զգացական գործառույթ'
      },
      {
        type: 'p',
        es: 'Sirve para expresar los sentimientos y emociones del emisor.',
        hy: 'Արտահայտում է խոսողի զգացմունքները, հույզերը կամ հոգեվիճակը։'
      },
      {
        type: 'table',
        headers: [{ es: 'Ejemplos (haz clic para traducir)', hy: 'Օրինակներ և թարգմանություն' }],
        rows: [
          [{ es: '¡Estoy muy feliz!', hy: 'Ես շատ երջանիկ եմ։' }],
          [{ es: '¡Qué alegría!', hy: 'Ի՜նչ ուրախություն։' }],
          [{ es: 'Estoy preocupado por el examen.', hy: 'Ես անհանգստանում եմ քննության համար։' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Justificación',
        labelHy: 'Հիմնավորում',
        es: 'Es una función expresiva porque el emisor manifiesta sus sentimientos.',
        hy: 'Սա զգացական գործառույթ է, որովհետև խոսողն արտահայտում է իր զգացմունքները։'
      },
      {
        type: 'sub',
        es: '3.3. Función apelativa o conativa',
        hy: '3.3. Ներգործող գործառույթ'
      },
      {
        type: 'p',
        es: 'Sirve para influir en el receptor mediante órdenes, peticiones, consejos o preguntas.',
        hy: 'Օգտագործվում է, երբ ցանկանում ենք, որ դիմացինը պատասխանի, կատարի որևէ գործողություն կամ հետևի խորհրդին։'
      },
      {
        type: 'table',
        headers: [{ es: 'Ejemplos (haz clic para traducir)', hy: 'Օրինակներ և թարգմանություն' }],
        rows: [
          [{ es: 'Cierra la puerta.', hy: 'Փակի՛ր դուռը։' }],
          [{ es: 'Ven aquí, por favor.', hy: 'Արի՛ այստեղ, խնդրում եմ։' }],
          [{ es: '¿Puedes ayudarme?', hy: 'Կարո՞ղ ես օգնել ինձ։' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Justificación',
        labelHy: 'Հիմնավորում',
        es: 'Es una función apelativa porque el emisor intenta que el receptor realice una acción.',
        hy: 'Սա ներգործող գործառույթ է, որովհետև խոսողը փորձում է դրդել հասցեատիրոջը կատարել գործողություն։'
      },
      {
        type: 'sub',
        es: '3.4. Función fática',
        hy: '3.4. Կապ հաստատող գործառույթ'
      },
      {
        type: 'p',
        es: 'Sirve para iniciar, mantener, comprobar o finalizar la comunicación.',
        hy: 'Օգտագործվում է հաղորդակցությունը սկսելու, շարունակելու, ավարտելու կամ կապը ստուգելու համար։'
      },
      {
        type: 'table',
        headers: [{ es: 'Ejemplos (haz clic para traducir)', hy: 'Օրինակներ և թարգմանություն' }],
        rows: [
          [{ es: '¿Me escuchas?', hy: 'Լսո՞ւմ ես ինձ։' }],
          [{ es: 'Hola, ¿qué tal?', hy: 'Բարև, ինչպե՞ս ես։' }],
          [{ es: '¿Sigues ahí?', hy: 'Դեռ այստե՞ղ ես։' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Justificación',
        labelHy: 'Հիմնավորում',
        es: 'Es una función fática porque comprueba si el canal de comunicación funciona correctamente.',
        hy: 'Սա կապ հաստատող գործառույթ է, որովհետև ստուգում է՝ արդյոք հաղորդակցման կապուղին ճիշտ է աշխատում։'
      },
      {
        type: 'sub',
        es: '3.5. Función metalingüística',
        hy: '3.5. Մետալեզվական գործառույթ'
      },
      {
        type: 'p',
        es: 'Sirve para hablar de la propia lengua y explicar sus reglas o el significado de las palabras.',
        hy: 'Օգտագործվում է, երբ լեզվի միջոցով բացատրում ենք հենց լեզուն, բառերի նշանակությունը կամ քերականական կանոնները։'
      },
      {
        type: 'table',
        headers: [{ es: 'Ejemplos (haz clic para traducir)', hy: 'Օրինակներ և թարգմանություն' }],
        rows: [
          [{ es: '«Casa» es un sustantivo.', hy: '«Casa» բառը գոյական է։' }],
          [{ es: '«Correr» es un verbo.', hy: '«Correr» բառը բայ է։' }],
          [{ es: '«Rápidamente» es un adverbio.', hy: '«Rápidamente» բառը մակբայ է։' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Justificación',
        labelHy: 'Հիմնավորում',
        es: 'Es una función metalingüística porque utiliza la lengua para explicar la propia lengua.',
        hy: 'Սա մետալեզվական գործառույթ է, որովհետև օգտագործում է լեզուն՝ հենց լեզուն բացատրելու համար։'
      },
      {
        type: 'sub',
        es: '3.6. Función poética',
        hy: '3.6. Գեղարվեստական գործառույթ'
      },
      {
        type: 'p',
        es: 'Se centra en la forma del mensaje y busca producir un efecto estético.',
        hy: 'Օգտագործվում է խոսքը գեղեցիկ, պատկերավոր և արտահայտիչ դարձնելու համար։ Հաճախ հանդիպում է բանաստեղծություններում, երգերում և գրական ստեղծագործություններում։'
      },
      {
        type: 'table',
        headers: [{ es: 'Ejemplos (haz clic para traducir)', hy: 'Օրինակներ և թարգմանություն' }],
        rows: [
          [{ es: 'Tus ojos brillan como estrellas.', hy: 'Քո աչքերը փայլում են աստղերի պես։' }],
          [{ es: 'El viento susurra entre los árboles.', hy: 'Քամին շշնջում է ծառերի միջև։' }],
          [{ es: 'La luna sonríe en el cielo.', hy: 'Լուսինը ժպտում է երկնքում։' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Justificación',
        labelHy: 'Հիմնավորում',
        es: 'Es una función poética porque utiliza el lenguaje de manera artística y expresiva.',
        hy: 'Սա գեղարվեստական գործառույթ է, որովհետև լեզուն օգտագործվում է գեղարվեստական և արտահայտիչ ձևով։'
      },
      {
        type: 'sub',
        es: 'Tabla resumen',
        hy: 'Ամփոփիչ աղյուսակ'
      },
      {
        type: 'table',
        headers: [
          { es: 'Función', hy: 'Գործառույթ' },
          { es: 'Intención', hy: 'Նպատակ' },
          { es: 'Elemento principal', hy: 'Հիմնական տարր' }
        ],
        rows: [
          [{ es: 'Referencial', hy: 'Տեղեկատվական' }, { es: 'Informar', hy: 'Տեղեկացնել' }, { es: 'Contexto', hy: 'Համատեքստ' }],
          [{ es: 'Expresiva', hy: 'Զգացական' }, { es: 'Expresar sentimientos', hy: 'Զգացմունք արտահայտել' }, { es: 'Emisor', hy: 'Ուղարկող' }],
          [{ es: 'Apelativa', hy: 'Ներգործող' }, { es: 'Influir', hy: 'Ներգործել' }, { es: 'Receptor', hy: 'Ստացող' }],
          [{ es: 'Fática', hy: 'Կապ հաստատող' }, { es: 'Comprobar la comunicación', hy: 'Ստուգել կապը' }, { es: 'Canal', hy: 'Կապուղի' }],
          [{ es: 'Metalingüística', hy: 'Մետալեզվական' }, { es: 'Explicar la lengua', hy: 'Բացատրել լեզուն' }, { es: 'Código', hy: 'Կոդ' }],
          [{ es: 'Poética', hy: 'Գեղարվեստական' }, { es: 'Embellecer el mensaje', hy: 'Գեղեցկացնել խոսքը' }, { es: 'Mensaje', hy: 'Հաղորդագրություն' }]
        ]
      }
    ]
  },
  {
    id: 'tema-4',
    num: '04',
    es: '4. Las modalidades oracionales',
    hy: '4. Նախադասությունների տեսակներն ըստ խոսողի նպատակի',
    blocks: [
      {
        type: 'p',
        es: 'Las modalidades oracionales son las diferentes formas de las oraciones según la intención del hablante.',
        hy: 'Նախադասությունների տեսակները որոշվում են ըստ խոսողի նպատակի՝ տեղեկացնել, հարցնել, հրամայել, ցանկություն կամ կասկած արտահայտել։'
      },
      { type: 'sub', es: '4.1. Enunciativa', hy: '4.1. Պատմողական' },
      {
        type: 'p',
        es: 'Informa sobre un hecho. Puede ser afirmativa o negativa.',
        hy: 'Տեղեկացնում է որևէ փաստի մասին։ Կարող է լինել հաստատական կամ ժխտական։'
      },
      {
        type: 'list',
        items: [
          { es: 'María viene mañana.', hy: 'Մարիան վաղը գալիս է։' },
          { es: 'Pedro no juega al fútbol.', hy: 'Պեդրոն ֆուտբոլ չի խաղում։' }
        ]
      },
      { type: 'sub', es: '4.2. Interrogativa', hy: '4.2. Հարցական' },
      { type: 'p', es: 'Sirve para formular una pregunta.', hy: 'Օգտագործվում է հարց տալու համար։' },
      {
        type: 'list',
        items: [
          { es: '¿Dónde vives?', hy: 'Որտե՞ղ ես ապրում։' },
          { es: '¿Has terminado los deberes?', hy: 'Ավարտե՞լ ես տնային աշխատանքը։' }
        ]
      },
      { type: 'sub', es: '4.3. Exclamativa', hy: '4.3. Բացականչական' },
      {
        type: 'p',
        es: 'Expresa una emoción, sorpresa, alegría, miedo o admiración.',
        hy: 'Արտահայտում է զարմանք, ուրախություն, վախ կամ հիացմունք։'
      },
      {
        type: 'list',
        items: [
          { es: '¡Qué sorpresa!', hy: 'Ի՜նչ անակնկալ։' },
          { es: '¡Qué partido tan emocionante!', hy: 'Ի՜նչ հետաքրքիր խաղ։' }
        ]
      },
      { type: 'sub', es: '4.4. Exhortativa o imperativa', hy: '4.4. Հրամայական' },
      {
        type: 'p',
        es: 'Expresa una orden, petición, prohibición o consejo.',
        hy: 'Արտահայտում է հրաման, խնդրանք, արգելք կամ խորհուրդ։'
      },
      {
        type: 'list',
        items: [
          { es: 'Escribe tu nombre.', hy: 'Գրի՛ր քո անունը։' },
          { es: 'No corras por el pasillo.', hy: 'Մի՛ վազիր միջանցքում։' }
        ]
      },
      { type: 'sub', es: '4.5. Desiderativa', hy: '4.5. Ցանկության արտահայտում' },
      { type: 'p', es: 'Expresa un deseo.', hy: 'Արտահայտում է ցանկություն կամ մաղթանք։' },
      {
        type: 'list',
        items: [
          { es: 'Ojalá aprobemos el examen.', hy: 'Երանի՜ քննությունը հանձնենք։' },
          { es: 'Que tengas un buen día.', hy: 'Լավ օր եմ մաղթում քեզ։' }
        ]
      },
      { type: 'sub', es: '4.6. Dubitativa', hy: '4.6. Կասկածական' },
      {
        type: 'p',
        es: 'Expresa duda, incertidumbre o posibilidad.',
        hy: 'Արտահայտում է կասկած, անորոշություն կամ հավանականություն։'
      },
      {
        type: 'list',
        items: [
          { es: 'Quizás María venga mañana.', hy: 'Հնարավոր է՝ Մարիան վաղը գա։' },
          { es: 'Tal vez llueva esta tarde.', hy: 'Գուցե այսօր կեսօրից հետո անձրև գա։' }
        ]
      },
      {
        type: 'note',
        labelEs: 'Atención',
        labelHy: 'Ուշադրություն',
        es: 'Es importante no confundir la función del lenguaje con la modalidad oracional.',
        hy: 'Կարևոր է չշփոթել լեզվի գործառույթը նախադասության տեսակի հետ։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Oración', hy: 'Նախադասություն' },
          { es: 'Modalidad', hy: 'Նախադասության տեսակ' },
          { es: 'Función', hy: 'Գործառույթ' }
        ],
        rows: [
          [{ es: 'Hoy hace frío.', hy: 'Այսօր ցուրտ է։' }, { es: 'Enunciativa', hy: 'Պատմողական' }, { es: 'Referencial', hy: 'Տեղեկատվական' }],
          [{ es: 'Cierra la ventana.', hy: 'Փակի՛ր պատուհանը։' }, { es: 'Exhortativa', hy: 'Հրամայական' }, { es: 'Apelativa', hy: 'Ներգործող' }],
          [{ es: '¡Estoy muy contento!', hy: 'Ես շատ գոհ եմ։' }, { es: 'Exclamativa', hy: 'Բացականչական' }, { es: 'Expresiva', hy: 'Զգացական' }],
          [{ es: '¿Me escuchas?', hy: 'Լսո՞ւմ ես ինձ։' }, { es: 'Interrogativa', hy: 'Հարցական' }, { es: 'Fática', hy: 'Կապ հաստատող' }],
          [{ es: '¿Dónde está el colegio?', hy: 'Որտե՞ղ է դպրոցը։' }, { es: 'Interrogativa', hy: 'Հարցական' }, { es: 'Apelativa', hy: 'Ներգործող' }]
        ]
      }
    ]
  },
  {
    id: 'tema-5',
    num: '05',
    es: '5. El texto',
    hy: '5. Տեքստ',
    blocks: [
      {
        type: 'p',
        es: 'Un texto es un conjunto de enunciados relacionados entre sí que transmiten un mensaje completo.',
        hy: 'Տեքստը միմյանց հետ կապված ասույթների ամբողջություն է, որն արտահայտում է ամբողջական միտք։'
      },
      { type: 'sub', es: 'Las propiedades del texto', hy: 'Տեքստի հատկությունները' },
      {
        type: 'p',
        es: 'En la foto aparece el tema de la coherencia. Para el examen también es útil conocer las otras dos propiedades principales del texto: cohesión y adecuación.',
        hy: 'Լուսանկարում երևում է coherencia թեման։ Քննության համար օգտակար է նաև իմանալ տեքստի մյուս երկու հիմնական հատկությունները՝ cohesión և adecuación։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Propiedad', hy: 'Հատկություն' },
          { es: 'Definición', hy: 'Բացատրություն' }
        ],
        rows: [
          [
            { es: 'Coherencia', hy: 'Տրամաբանական կապ' },
            { es: 'Las ideas mantienen una relación lógica y un sentido global.', hy: 'Տեքստի մտքերը տրամաբանորեն կապված են։' }
          ],
          [
            { es: 'Cohesión', hy: 'Կապակցվածություն' },
            { es: 'Las partes del texto están conectadas mediante recursos lingüísticos.', hy: 'Տեքստի մասերը կապված են շաղկապների, դերանունների և այլ լեզվական միջոցների օգնությամբ։' }
          ],
          [
            { es: 'Adecuación', hy: 'Համապատասխանություն' },
            { es: 'El texto se adapta a la situación comunicativa y al receptor.', hy: 'Տեքստը համապատասխանում է հաղորդակցման իրավիճակին և հասցեատիրոջը։' }
          ]
        ]
      },
      { type: 'sub', es: 'Los textos orales y escritos', hy: 'Բանավոր և գրավոր տեքստեր' },
      {
        type: 'list',
        items: [
          {
            es: 'Textos orales: Se transmiten mediante la voz. Ejemplos: una conversación, una entrevista, una explicación en clase.',
            hy: 'Բանավոր տեքստերը փոխանցվում են ձայնի միջոցով։ Օրինակներ՝ զրույց, հարցազրույց, դասի բացատրություն։'
          },
          {
            es: 'Textos escritos: Se transmiten mediante la escritura. Ejemplos: una noticia, una carta, un cuento, un mensaje.',
            hy: 'Գրավոր տեքստերը փոխանցվում են գրավոր ձևով։ Օրինակներ՝ լուր, նամակ, պատմվածք, հաղորդագրություն։'
          }
        ]
      }
    ]
  },
  {
    id: 'tema-6',
    num: '06',
    es: '6. Los tipos de textos',
    hy: '6. Տեքստերի տեսակները',
    blocks: [
      { type: 'sub', es: 'Texto narrativo', hy: 'Պատմողական տեքստ' },
      {
        type: 'p',
        es: 'Cuenta acontecimientos reales o imaginarios que suceden a unos personajes en un tiempo y un lugar.',
        hy: 'Պատմում է իրական կամ երևակայական դեպքերի և գործողությունների մասին։'
      },
      {
        type: 'note',
        labelEs: 'Ejemplo',
        labelHy: 'Օրինակ',
        es: 'Ayer, Lucas salió de casa, cogió el autobús y llegó al estadio. Allí se encontró con sus compañeros.',
        hy: 'Երեկ Լուկասը դուրս եկավ տնից, նստեց ավտոբուս և հասավ մարզադաշտ։ Այնտեղ հանդիպեց իր թիմակիցներին։'
      },
      { type: 'sub', es: 'Texto descriptivo', hy: 'Նկարագրական տեքստ' },
      {
        type: 'p',
        es: 'Explica cómo es una persona, un animal, un lugar o un objeto.',
        hy: 'Նկարագրում է մարդու, կենդանու, վայրի կամ առարկայի հատկանիշները։'
      },
      {
        type: 'note',
        labelEs: 'Ejemplo',
        labelHy: 'Օրինակ',
        es: 'El estadio es enorme, moderno y luminoso. Tiene miles de asientos azules.',
        hy: 'Մարզադաշտը հսկայական է, ժամանակակից և լուսավոր։ Այն ունի հազարավոր կապույտ նստատեղեր։'
      },
      { type: 'sub', es: 'Texto expositivo', hy: 'Բացատրական տեքստ' },
      {
        type: 'p',
        es: 'Presenta y explica información de manera clara y objetiva.',
        hy: 'Ներկայացնում և բացատրում է տեղեկությունը հստակ ու օբյեկտիվ ձևով։'
      },
      {
        type: 'note',
        labelEs: 'Ejemplo',
        labelHy: 'Օրինակ',
        es: 'El fútbol es un deporte de equipo en el que participan dos equipos de once jugadores.',
        hy: 'Ֆուտբոլը թիմային սպորտաձև է, որին մասնակցում են տասնմեկ խաղացողից բաղկացած երկու թիմեր։'
      },
      { type: 'sub', es: 'Texto instructivo', hy: 'Հրահանգային տեքստ' },
      {
        type: 'p',
        es: 'Indica los pasos que debemos seguir para realizar una actividad.',
        hy: 'Ներկայացնում է որևէ գործողություն կատարելու համար անհրաժեշտ քայլերը։'
      },
      {
        type: 'note',
        labelEs: 'Ejemplo',
        labelHy: 'Օրինակ',
        es: 'Primero, abre el libro. Después, lee el texto y responde a las preguntas.',
        hy: 'Սկզբում բացի՛ր գիրքը։ Այնուհետև կարդա՛ տեքստը և պատասխանի՛ր հարցերին։'
      },
      { type: 'sub', es: 'Texto argumentativo', hy: 'Փաստարկային տեքստ' },
      {
        type: 'p',
        es: 'Defiende una opinión mediante argumentos y razones.',
        hy: 'Պաշտպանում է որևէ տեսակետ՝ օգտագործելով փաստարկներ և հիմնավորումներ։'
      },
      {
        type: 'note',
        labelEs: 'Ejemplo',
        labelHy: 'Օրինակ',
        es: 'Creo que practicar deporte es importante porque mejora la salud y nos enseña a trabajar en equipo.',
        hy: 'Կարծում եմ, որ սպորտով զբաղվելը կարևոր է, որովհետև այն բարելավում է առողջությունը և սովորեցնում թիմային աշխատանք։'
      },
      { type: 'sub', es: 'Texto dialogado', hy: 'Երկխոսական տեքստ' },
      {
        type: 'p',
        es: 'Presenta una conversación entre dos o más personas.',
        hy: 'Ներկայացնում է երկու կամ ավելի մարդկանց զրույց։'
      },
      {
        type: 'note',
        labelEs: 'Ejemplo',
        labelHy: 'Օրինակ',
        es: '— ¿Has estudiado para el examen? — Sí, he repasado todos los temas.',
        hy: '— Քննության համար պարապե՞լ ես։ — Այո՛, կրկնել եմ բոլոր թեմաները։'
      }
    ]
  },
  {
    id: 'tema-7',
    num: '07',
    es: '7. Las categorías gramaticales',
    hy: '7. Խոսքի մասերը',
    blocks: [
      {
        type: 'p',
        es: 'Las categorías gramaticales son los diferentes tipos de palabras que existen en una lengua.',
        hy: 'Խոսքի մասերը բառերի խմբերն են, որոնք առանձնացվում են ըստ իրենց նշանակության և քերականական առանձնահատկությունների։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Categoría gramatical', hy: 'Խոսքի մաս' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [{ es: 'Sustantivo', hy: 'Գոյական' }, { es: 'casa, perro, Madrid', hy: 'տուն, շուն, Մադրիդ' }],
          [{ es: 'Adjetivo', hy: 'Ածական' }, { es: 'bonito, grande, inteligente', hy: 'գեղեցիկ, մեծ, խելացի' }],
          [{ es: 'Pronombre', hy: 'Դերանուն' }, { es: 'yo, tú, él, nosotros', hy: 'ես, դու, նա, մենք' }],
          [{ es: 'Determinante', hy: 'Որոշիչ' }, { es: 'mi, este, algún', hy: 'իմ, այս, ինչ-որ' }],
          [{ es: 'Artículo', hy: 'Հոդ' }, { es: 'el, la, los, un', hy: 'որոշյալ և անորոշ հոդեր' }],
          [{ es: 'Verbo', hy: 'Բայ' }, { es: 'estudiar, correr, vivir', hy: 'սովորել, վազել, ապրել' }],
          [{ es: 'Adverbio', hy: 'Մակբայ' }, { es: 'aquí, ayer, mucho', hy: 'այստեղ, երեկ, շատ' }],
          [{ es: 'Preposición', hy: 'Նախդիր' }, { es: 'de, con, para, sin', hy: '-ից/-ի, հետ, համար, առանց' }],
          [{ es: 'Conjunción', hy: 'Շաղկապ' }, { es: 'y, o, pero, porque', hy: 'և, կամ, բայց, որովհետև' }],
          [{ es: 'Interjección', hy: 'Ձայնարկություն' }, { es: '¡Ay!, ¡Hola!, ¡Bravo!', hy: 'Վա՜յ, Բարև, Ապրե՛ս' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Nota gramatical',
        labelHy: 'Քերականական նշում',
        es: 'En la gramática española, el artículo suele considerarse un tipo de determinante.',
        hy: 'Իսպաներենի քերականության մեջ հոդը՝ artículo-ն, սովորաբար համարվում է determinante-ի տեսակ։'
      },
      { type: 'sub', es: '7.1. El sustantivo', hy: '7.1. Գոյական' },
      {
        type: 'p',
        es: 'El sustantivo es una palabra que sirve para nombrar personas, animales, objetos, lugares, sentimientos o ideas.',
        hy: 'Գոյականը ցույց է տալիս անձ, կենդանի, առարկա, վայր, զգացմունք կամ գաղափար։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [{ es: 'Común', hy: 'Հասարակ' }, { es: 'ciudad, niño, perro', hy: 'քաղաք, երեխա, շուն' }],
          [{ es: 'Propio', hy: 'Հատուկ' }, { es: 'Madrid, Pedro, España', hy: 'Մադրիդ, Պեդրո, Իսպանիա' }],
          [{ es: 'Concreto', hy: 'Թանձրացական' }, { es: 'mesa, libro, teléfono', hy: 'սեղան, գիրք, հեռախոս' }],
          [{ es: 'Abstracto', hy: 'Վերացական' }, { es: 'amor, libertad, felicidad', hy: 'սեր, ազատություն, երջանկություն' }],
          [{ es: 'Individual', hy: 'Անհատական' }, { es: 'jugador, árbol', hy: 'խաղացող, ծառ' }],
          [{ es: 'Colectivo', hy: 'Հավաքական' }, { es: 'equipo, bosque', hy: 'թիմ, անտառ' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Ejemplo',
        labelHy: 'Օրինակ',
        es: 'El jugador compró un balón. («jugador» y «balón» son sustantivos).',
        hy: 'Խաղացողը գնդակ գնեց։ (Jugador, balón — գոյականներ են)։'
      },
      { type: 'sub', es: '7.2. El adjetivo', hy: '7.2. Ածական' },
      {
        type: 'p',
        es: 'El adjetivo expresa una cualidad o característica del sustantivo.',
        hy: 'Ածականը ցույց է տալիս գոյականի հատկանիշը կամ որակը։'
      },
      {
        type: 'table',
        headers: [{ es: 'Sustantivo + adjetivo', hy: 'Գոյական + ածական' }],
        rows: [
          [{ es: 'Un niño inteligente', hy: 'Խելացի տղա' }],
          [{ es: 'Una casa grande', hy: 'Մեծ տուն' }],
          [{ es: 'Una camiseta roja', hy: 'Կարմիր մարզաշապիկ' }],
          [{ es: 'Un jugador rápido', hy: 'Արագ խաղացող' }]
        ]
      },
      {
        type: 'p',
        es: 'El adjetivo concuerda con el sustantivo en género y número.',
        hy: 'Ածականը համաձայնեցվում է գոյականի հետ սեռով և թվով։'
      },
      {
        type: 'list',
        items: [
          { es: 'Niño alto.', hy: 'Բարձրահասակ տղա (արական, եզակի)։' },
          { es: 'Niña alta.', hy: 'Բարձրահասակ աղջիկ (իգական, եզակի)։' },
          { es: 'Niños altos.', hy: 'Բարձրահասակ տղաներ (արական, հոգնակի)։' },
          { es: 'Niñas altas.', hy: 'Բարձրահասակ աղջիկներ (իգական, հոգնակի)։' }
        ]
      },
      { type: 'sub', es: '7.3. El determinante', hy: '7.3. Որոշիչ' },
      {
        type: 'p',
        es: 'El determinante acompaña al sustantivo y aporta información sobre él.',
        hy: 'Որոշիչը դրվում է գոյականի հետ և լրացուցիչ տեղեկություն է տալիս դրա մասին։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [{ es: 'Artículos determinados', hy: 'Որոշյալ հոդեր' }, { es: 'el, la, los, las', hy: 'որոշյալ հոդեր' }],
          [{ es: 'Artículos indeterminados', hy: 'Անորոշ հոդեր' }, { es: 'un, una, unos, unas', hy: 'անորոշ հոդեր' }],
          [{ es: 'Demostrativos', hy: 'Ցուցական որոշիչներ' }, { es: 'este, ese, aquel', hy: 'այս, այդ, այն' }],
          [{ es: 'Posesivos', hy: 'Ստացական որոշիչներ' }, { es: 'mi, tu, su, nuestro', hy: 'իմ, քո, նրա, մեր' }],
          [{ es: 'Numerales', hy: 'Թվային որոշիչներ' }, { es: 'dos, tres, primer', hy: 'երկու, երեք, առաջին' }],
          [{ es: 'Indefinidos', hy: 'Անորոշ որոշիչներ' }, { es: 'algún, mucho, poco, cada', hy: 'որևէ, շատ, քիչ, յուրաքանչյուր' }],
          [{ es: 'Interrogativos', hy: 'Հարցական որոշիչներ' }, { es: 'qué, cuánto', hy: 'ի՞նչ, որքա՞ն' }],
          [{ es: 'Exclamativos', hy: 'Բացականչական որոշիչներ' }, { es: 'qué, cuánto', hy: 'ի՜նչ, որքա՜ն' }]
        ]
      },
      {
        type: 'list',
        items: [
          { es: 'Mi hermano juega al fútbol.', hy: 'Իմ եղբայրը ֆուտբոլ է խաղում։' },
          { es: 'Esta mochila es nueva.', hy: 'Այս ուսապարկը նոր է։' },
          { es: 'Dos jugadores llegaron tarde.', hy: 'Երկու խաղացող ուշացան։' },
          { es: 'El profesor explica la lección.', hy: 'Ուսուցիչը բացատրում է դասը։' }
        ]
      },
      { type: 'sub', es: '7.4. El pronombre', hy: '7.4. Դերանուն' },
      {
        type: 'p',
        es: 'El pronombre puede sustituir a un sustantivo o a un grupo nominal.',
        hy: 'Դերանունը կարող է փոխարինել գոյականին կամ գոյականական բառակապակցությանը՝ կրկնությունից խուսափելու համար։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [{ es: 'Personales', hy: 'Անձնական' }, { es: 'yo, tú, él, ella, nosotros', hy: 'ես, դու, նա, մենք' }],
          [{ es: 'Personales átonos', hy: 'Անշեշտ անձնական' }, { es: 'me, te, se, lo, la, le, nos', hy: 'ինձ, քեզ, իրեն, նրան, մեզ' }],
          [{ es: 'Demostrativos', hy: 'Ցուցական' }, { es: 'este, ese, aquel', hy: 'սա, դա, նա' }],
          [{ es: 'Posesivos', hy: 'Ստացական' }, { es: 'mío, tuyo, suyo', hy: 'իմը, քոնը, նրանը' }],
          [{ es: 'Indefinidos', hy: 'Անորոշ' }, { es: 'alguien, nadie, algo, ninguno', hy: 'ինչ-որ մեկը, ոչ ոք, ինչ-որ բան, ոչ մեկը' }],
          [{ es: 'Interrogativos', hy: 'Հարցական' }, { es: 'quién, qué, cuál', hy: 'ո՞վ, ի՞նչ, ո՞րը' }],
          [{ es: 'Relativos', hy: 'Հարաբերական' }, { es: 'que, quien, el cual', hy: 'որը, ով' }]
        ]
      },
      { type: 'p', es: 'Diferencia entre determinante y pronombre:', hy: 'Տարբերությունը որոշիչի և դերանվան միջև՝' },
      {
        type: 'table',
        headers: [
          { es: 'Oración', hy: 'Նախադասություն' },
          { es: 'Categoría', hy: 'Խոսքի մաս' },
          { es: 'Explicación', hy: 'Բացատրություն' }
        ],
        rows: [
          [{ es: 'Este libro es interesante.', hy: 'Այս գիրքը հետաքրքիր է։' }, { es: 'Este: determinante', hy: 'Este — որոշիչ' }, { es: 'Acompaña a «libro».', hy: 'Ուղեկցում է «libro» գոյականին։' }],
          [{ es: 'Este es interesante.', hy: 'Սա հետաքրքիր է։' }, { es: 'Este: pronombre', hy: 'Este — դերանուն' }, { es: 'Sustituye al sustantivo.', hy: 'Փոխարինում է գոյականին։' }],
          [{ es: 'Mi mochila es roja.', hy: 'Իմ ուսապարկը կարմիր է։' }, { es: 'Mi: determinante', hy: 'Mi — որոշիչ' }, { es: 'Acompaña a «mochila».', hy: 'Ուղեկցում է «mochila» գոյականին։' }],
          [{ es: 'La mía es roja.', hy: 'Իմը կարմիր է։' }, { es: 'Mía: pronombre posesivo, en el análisis escolar', hy: 'Mía — ստացական դերանուն' }, { es: 'Se refiere a la mochila.', hy: 'Վերաբերում է ուսապարկին։' }],
          [{ es: 'Él estudia español.', hy: 'Նա իսպաներեն է սովորում։' }, { es: 'Él: pronombre', hy: 'Él — դերանուն' }, { es: 'Sustituye al nombre de una persona.', hy: 'Փոխարինում է անձի անվանը։' }],
          [{ es: 'El niño estudia español.', hy: 'Երեխան իսպաներեն է սովորում։' }, { es: 'El: determinante, artículo', hy: 'El — որոշիչ, հոդ' }, { es: 'Acompaña a «niño».', hy: 'Ուղեկցում է «niño» գոյականին։' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Recuerda',
        labelHy: 'Հիշի՛ր',
        es: 'El determinante acompaña al sustantivo, mientras que el pronombre puede sustituirlo.',
        hy: 'Determinante-ն ուղեկցում է գոյականին, իսկ pronombre-ն կարող է փոխարինել դրան։'
      },
      { type: 'sub', es: '7.5. El verbo', hy: '7.5. Բայ' },
      {
        type: 'p',
        es: 'El verbo expresa una acción, un estado o un proceso.',
        hy: 'Բայը ցույց է տալիս գործողություն, վիճակ կամ գործընթաց։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Acción', hy: 'Գործողություն' },
          { es: 'Estado', hy: 'Վիճակ' },
          { es: 'Proceso', hy: 'Գործընթաց' }
        ],
        rows: [
          [{ es: 'correr', hy: 'վազել' }, { es: 'estar', hy: 'լինել, գտնվել' }, { es: 'crecer', hy: 'աճել' }],
          [{ es: 'jugar', hy: 'խաղալ' }, { es: 'ser', hy: 'լինել' }, { es: 'mejorar', hy: 'բարելավվել' }],
          [{ es: 'escribir', hy: 'գրել' }, { es: 'parecer', hy: 'թվալ' }, { es: 'envejecer', hy: 'ծերանալ' }]
        ]
      },
      {
        type: 'note',
        labelEs: 'Ejemplo',
        labelHy: 'Օրինակ',
        es: 'Pedro juega al fútbol y está contento.',
        hy: 'Պեդրոն ֆուտբոլ է խաղում և ուրախ է։'
      },
      { type: 'sub', es: '7.6. El adverbio', hy: '7.6. Մակբայ' },
      {
        type: 'p',
        es: 'El adverbio es una palabra invariable que puede modificar a un verbo, a un adjetivo o a otro adverbio.',
        hy: 'Մակբայը չփոփոխվող խոսքի մաս է, որը կարող է լրացնել բային, ածականին կամ մեկ այլ մակբայի։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Tipo de adverbio', hy: 'Մակբայի տեսակ' },
          { es: 'Ejemplos', hy: 'Օրինակներ' }
        ],
        rows: [
          [{ es: 'De lugar', hy: 'Տեղի' }, { es: 'aquí, allí, cerca, lejos', hy: 'այստեղ, այնտեղ, մոտ, հեռու' }],
          [{ es: 'De tiempo', hy: 'Ժամանակի' }, { es: 'hoy, ayer, mañana, ahora', hy: 'այսօր, երեկ, վաղը, հիմա' }],
          [{ es: 'De modo', hy: 'Ձևի' }, { es: 'bien, mal, lentamente', hy: 'լավ, վատ, դանդաղորեն' }],
          [{ es: 'De cantidad', hy: 'Քանակի' }, { es: 'mucho, poco, muy, bastante', hy: 'շատ, քիչ, շատ/չափազանց, բավականին' }],
          [{ es: 'De afirmación', hy: 'Հաստատական' }, { es: 'sí, también, ciertamente', hy: 'այո, նաև, անշուշտ' }],
          [{ es: 'De negación', hy: 'Ժխտական' }, { es: 'no, tampoco', hy: 'ոչ, նույնպես ոչ' }],
          [{ es: 'De duda', hy: 'Կասկածի' }, { es: 'quizás, acaso, posiblemente', hy: 'գուցե, արդյոք, հնարավոր է' }]
        ]
      },
      { type: 'p', es: 'Ejemplos importantes:', hy: 'Կարևոր օրինակներ՝' },
      {
        type: 'list',
        items: [
          { es: 'Pedro corre rápidamente. (Adverbio de modo)', hy: 'Պեդրոն արագ է վազում։ — Ձևի մակբայ։' },
          { es: 'María llegó ayer. (Adverbio de tiempo)', hy: 'Մարիան երեկ ժամանեց։ — Ժամանակի մակբայ։' },
          { es: 'El colegio está lejos. (Adverbio de lugar)', hy: 'Դպրոցը հեռու է։ — Տեղի մակբայ։' },
          { es: 'Lucas es muy inteligente. (Adverbio de cantidad)', hy: 'Լուկասը շատ խելացի է։ — Քանակի մակբայ։' },
          { es: 'Quizás venga mañana. (Adverbio de duda)', hy: 'Գուցե վաղը գա։ — Կասկածի մակբայ։' }
        ]
      },
      { type: 'sub', es: '7.7. La preposición', hy: '7.7. Նախդիր' },
      {
        type: 'p',
        es: 'La preposición es una palabra invariable que relaciona palabras o grupos de palabras dentro de una oración.',
        hy: 'Նախդիրը չփոփոխվող խոսքի մաս է, որը կապ է ստեղծում նախադասության տարբեր բառերի միջև։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Preposición', hy: 'Նախդիր' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'a', hy: 'դեպի, -ին' }, { es: 'Voy a Madrid.', hy: 'Գնում եմ Մադրիդ։' }],
          [{ es: 'de', hy: '-ից, -ի' }, { es: 'El libro de Pedro.', hy: 'Պեդրոյի գիրքը։' }],
          [{ es: 'en', hy: 'մեջ, վրա' }, { es: 'Estoy en casa.', hy: 'Ես տանն եմ։' }],
          [{ es: 'con', hy: 'հետ' }, { es: 'Juego con mis amigos.', hy: 'Խաղում եմ ընկերներիս հետ։' }],
          [{ es: 'sin', hy: 'առանց' }, { es: 'Café sin azúcar.', hy: 'Սուրճ առանց շաքարի։' }],
          [{ es: 'para', hy: 'համար' }, { es: 'Un regalo para ti.', hy: 'Նվեր քեզ համար։' }],
          [{ es: 'por', hy: 'պատճառով, միջոցով' }, { es: 'Paseo por el parque.', hy: 'Զբոսնում եմ այգով։' }],
          [{ es: 'sobre', hy: 'վրա, մասին' }, { es: 'El libro está sobre la mesa.', hy: 'Գիրքը սեղանի վրա է։' }],
          [{ es: 'entre', hy: 'միջև' }, { es: 'Entre dos casas.', hy: 'Երկու տների միջև։' }],
          [{ es: 'desde', hy: 'սկսած, -ից' }, { es: 'Desde el lunes.', hy: 'Երկուշաբթի օրվանից։' }],
          [{ es: 'hasta', hy: 'մինչև' }, { es: 'Hasta mañana.', hy: 'Մինչև վաղը։' }]
        ]
      },
      { type: 'sub', es: '7.8. La conjunción', hy: '7.8. Շաղկապ' },
      {
        type: 'p',
        es: 'La conjunción es una palabra invariable que une palabras, grupos de palabras u oraciones.',
        hy: 'Շաղկապը միացնում է բառերը, բառակապակցությունները կամ նախադասությունները։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Conjunción', hy: 'Շաղկապ' },
          { es: 'Ejemplo', hy: 'Օրինակ' }
        ],
        rows: [
          [{ es: 'y', hy: 'և' }, { es: 'Pedro estudia y trabaja.', hy: 'Պեդրոն սովորում և աշխատում է։' }],
          [{ es: 'o', hy: 'կամ' }, { es: '¿Agua o zumo?', hy: 'Ջո՞ւր, թե՞ հյութ։' }],
          [{ es: 'pero', hy: 'բայց' }, { es: 'Quiero salir, pero llueve.', hy: 'Ուզում եմ դուրս գալ, բայց անձրև է գալիս։' }],
          [{ es: 'porque', hy: 'որովհետև' }, { es: 'No juego porque estoy enfermo.', hy: 'Չեմ խաղում, որովհետև հիվանդ եմ։' }],
          [{ es: 'aunque', hy: 'չնայած' }, { es: 'Salgo aunque hace frío.', hy: 'Դուրս եմ գալիս, չնայած ցուրտ է։' }],
          [{ es: 'si', hy: 'եթե' }, { es: 'Si estudias, aprenderás.', hy: 'Եթե սովորես, կսովորես։' }]
        ]
      },
      { type: 'sub', es: '7.9. La interjección', hy: '7.9. Ձայնարկություն' },
      {
        type: 'p',
        es: 'La interjección expresa emociones, reacciones, saludos o llamadas de atención.',
        hy: 'Ձայնարկությունը արտահայտում է զգացմունք, արձագանք, ողջույն կամ ուշադրություն գրավելու ցանկություն։'
      },
      {
        type: 'table',
        headers: [{ es: 'Interjección (haz clic para traducir)', hy: 'Ձայնարկություն' }],
        rows: [
          [{ es: '¡Ay!', hy: 'Վա՜յ։' }],
          [{ es: '¡Hola!', hy: 'Բարև։' }],
          [{ es: '¡Bravo!', hy: 'Ապրե՛ս։' }],
          [{ es: '¡Uf!', hy: 'Ու՜ֆ։' }],
          [{ es: '¡Eh!', hy: 'Հե՜յ։' }],
          [{ es: '¡Ojalá!', hy: 'Երանի՜։' }]
        ]
      }
    ]
  },
  {
    id: 'tema-8',
    num: '08',
    es: '8. Los nexos',
    hy: '8. Կապակցող բառերը',
    blocks: [
      {
        type: 'p',
        es: 'Los nexos son palabras o expresiones que sirven para unir palabras, grupos de palabras u oraciones, estableciendo una relación entre ellos.',
        hy: 'Կապակցող բառերը միացնում են բառերը կամ նախադասությունները և ցույց են տալիս դրանց միջև եղած իմաստային հարաբերությունը։'
      },
      { type: 'sub', es: 'Tipos de nexos', hy: 'Կապակցող բառերի տեսակները' },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Significado', hy: 'Նշանակություն' },
          { es: 'Nexos', hy: 'Կապակցող բառեր' }
        ],
        rows: [
          [{ es: 'Copulativos', hy: 'Միավորական' }, { es: 'Unión, adición', hy: 'Միացում, հավելում' }, { es: 'y, e, ni', hy: 'և, ոչ էլ' }],
          [{ es: 'Disyuntivos', hy: 'Բաժանարար' }, { es: 'Elección o alternativa', hy: 'Ընտրություն' }, { es: 'o, u', hy: 'կամ' }],
          [{ es: 'Adversativos', hy: 'Հակադրական' }, { es: 'Oposición o contraste', hy: 'Հակադրություն' }, { es: 'pero, sino, sin embargo', hy: 'բայց, այլ, սակայն' }],
          [{ es: 'Causales', hy: 'Պատճառական' }, { es: 'Causa o motivo', hy: 'Պատճառ' }, { es: 'porque, ya que, puesto que', hy: 'որովհետև, քանի որ' }],
          [{ es: 'Consecutivos', hy: 'Հետևանքային' }, { es: 'Consecuencia', hy: 'Հետևանք' }, { es: 'por eso, así que, por tanto', hy: 'այդ պատճառով, հետևաբար' }],
          [{ es: 'Condicionales', hy: 'Պայմանական' }, { es: 'Condición', hy: 'Պայման' }, { es: 'si, siempre que', hy: 'եթե, պայմանով որ' }],
          [{ es: 'Temporales', hy: 'Ժամանակային' }, { es: 'Relación temporal', hy: 'Ժամանակային հարաբերություն' }, { es: 'cuando, mientras, antes de que', hy: 'երբ, մինչ, նախքան' }]
        ]
      },
      { type: 'sub', es: 'Nexos copulativos', hy: 'Միավորական կապակցող բառեր' },
      { type: 'p', es: 'Unen elementos o añaden información.', hy: 'Միացնում են տարրեր կամ ավելացնում տեղեկություն։' },
      { type: 'list', items: [{ es: 'Laura canta y baila.', hy: 'Լաուրան երգում և պարում է։' }] },

      { type: 'sub', es: 'Nexos disyuntivos', hy: 'Բաժանարար կապակցող բառեր' },
      { type: 'p', es: 'Expresan una elección o alternativa.', hy: 'Արտահայտում են ընտրություն կամ այլընտրանք։' },
      { type: 'list', items: [{ es: '¿Quieres té o café?', hy: 'Թե՞յ ես ուզում, թե՞ սուրճ։' }] },

      { type: 'sub', es: 'Nexos adversativos', hy: 'Հակադրական կապակցող բառեր' },
      { type: 'p', es: 'Expresan oposición o contraste.', hy: 'Արտահայտում են հակադրություն։' },
      { type: 'list', items: [{ es: 'Quiero jugar, pero estoy cansado.', hy: 'Ուզում եմ խաղալ, բայց հոգնած եմ։' }] },

      { type: 'sub', es: 'Nexos causales', hy: 'Պատճառական կապակցող բառեր' },
      { type: 'p', es: 'Indican la causa o el motivo.', hy: 'Ցույց են տալիս պատճառը։' },
      { type: 'list', items: [{ es: 'No fui al colegio porque estaba enfermo.', hy: 'Ես դպրոց չգնացի, որովհետև հիվանդ էի։' }] },

      { type: 'sub', es: 'Nexos consecutivos', hy: 'Հետևանքային կապակցող բառեր' },
      { type: 'p', es: 'Indican una consecuencia.', hy: 'Ցույց են տալիս հետևանքը։' },
      { type: 'list', items: [{ es: 'Estaba cansado, por eso descansé.', hy: 'Հոգնած էի, այդ պատճառով հանգստացա։' }] },

      { type: 'sub', es: 'Nexos condicionales', hy: 'Պայմանական կապակցող բառեր' },
      { type: 'p', es: 'Expresan una condición.', hy: 'Արտահայտում են պայման։' },
      { type: 'list', items: [{ es: 'Si estudias, aprobarás el examen.', hy: 'Եթե սովորես, քննությունը կհանձնես։' }] },

      { type: 'sub', es: 'Nexos temporales', hy: 'Ժամանակային կապակցող բառեր' },
      { type: 'p', es: 'Indican una relación temporal entre acciones.', hy: 'Ցույց են տալիս ժամանակային հարաբերություն գործողությունների միջև։' },
      { type: 'list', items: [{ es: 'Leo mientras desayuno.', hy: 'Կարդում եմ, մինչ նախաճաշում եմ։' }] }
    ]
  },
  {
    id: 'tema-9',
    num: '09',
    es: '9. El lexema y los morfemas',
    hy: '9. Բառի արմատը և ձևույթները',
    blocks: [
      {
        type: 'note',
        labelEs: 'Tema clave del examen',
        labelHy: 'Քննության առանցքային թեմա',
        es: 'Es uno de los temas más importantes del examen. Es necesario saber dividir las palabras en partes, explicar qué significa cada partícula y determinar el tipo de formación.',
        hy: 'Սա քննության ամենակարևոր թեմաներից մեկն է։ Անհրաժեշտ է կարողանալ բառերը բաժանել մասերի, հասկանալ յուրաքանչյուր մասնիկի իմաստը և որոշել բառի կազմության տեսակը։'
      },
      { type: 'sub', es: '9.1. El lexema (LEX)', hy: '9.1. Բառարմատ (LEX)' },
      {
        type: 'p',
        es: 'El lexema es la parte de la palabra que contiene su significado léxico principal.',
        hy: 'Բառարմատը բառի հիմնական իմաստն արտահայտող մասն է։'
      },
      {
        type: 'morpheme',
        word: 'Florista',
        hy: 'Ծաղկավաճառ',
        subtitleEs: 'flor — lexema · ista — sufijo',
        subtitleHy: 'flor — բառարմատ · ista — վերջածանց',
        parts: [
          {
            text: 'flor',
            tag: 'LEX',
            kind: 'lex',
            descEs: 'Lexema (raíz): significa «flor» y aporta el significado principal de la palabra.',
            descHy: 'Բառարմատ (արմատ)՝ նշանակում է «ծաղիկ» և կրում է բառի հիմնական իմաստը։'
          },
          {
            text: 'ista',
            tag: 'MDS',
            kind: 'mds',
            descEs: 'Sufijo de oficio o profesión: indica «persona que trabaja o vende flores».',
            descHy: 'Մասնագիտության կամ զբաղմունքի վերջածանց՝ ցույց է տալիս «ծաղիկների հետ աշխատող կամ ծաղիկ վաճառող անձ»։'
          }
        ]
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Lexema (LEX)', hy: 'Բառարմատ (LEX)' },
          { es: 'Explicación de cada parte', hy: 'Յուրաքանչյուր մասնիկի բացատրությունը' }
        ],
        rows: [
          [
            { es: 'Panadero', hy: 'Հացթուխ' },
            { es: 'pan', hy: 'հաց' },
            {
              es: 'pan (LEX: «pan») + -ader- (MDS: oficio, persona que hace o vende pan) + -o (MFG: masculino).',
              hy: 'pan (արմատ՝ «հաց») + -ader- (վերջածանց՝ հաց թխող կամ վաճառող անձ) + -o (արական սեռ)։'
            }
          ],
          [
            { es: 'Panadería', hy: 'Հացատուն' },
            { es: 'pan', hy: 'հաց' },
            {
              es: 'pan (LEX: «pan») + -ader- + -ía (MDS: tienda o lugar donde se hace o vende pan).',
              hy: 'pan (արմատ՝ «հաց») + -ader- + -ía (վայրի/խանութի վերջածանց՝ որտեղ հաց են թխում կամ վաճառում)։'
            }
          ],
          [
            { es: 'Florista', hy: 'Ծաղկավաճառ' },
            { es: 'flor', hy: 'ծաղիկ' },
            {
              es: 'flor (LEX: «flor») + -ista (MDS: profesión u oficio de quien trabaja o vende flores).',
              hy: 'flor (արմատ՝ «ծաղիկ») + -ista (մասնագիտության վերջածանց՝ ծաղիկ վաճառող կամ մշակող անձ)։'
            }
          ],
          [
            { es: 'Florero', hy: 'Ծաղկաման' },
            { es: 'flor', hy: 'ծաղիկ' },
            {
              es: 'flor (LEX: «flor») + -er- (MDS: objeto o recipiente para flores) + -o (MFG: masculino).',
              hy: 'flor (արմատ՝ «ծաղիկ») + -er- (առարկայի/տարայի վերջածանց՝ ծաղիկներ դնելու աման) + -o (արական սեռ)։'
            }
          ],
          [
            { es: 'Zapatero', hy: 'Կոշկակար' },
            { es: 'zapat', hy: 'կոշիկ' },
            {
              es: 'zapat (LEX: de «zapato») + -er- (MDS: oficio de quien hace o arregla zapatos) + -o (MFG: masculino).',
              hy: 'zapat (արմատ՝ «կոշիկ» բառից) + -er- (մասնագիտության վերջածանց՝ կոշիկ կարող կամ վերանորոգող անձ) + -o (արական սեռ)։'
            }
          ],
          [
            { es: 'Zapatería', hy: 'Կոշիկի խանութ' },
            { es: 'zapat', hy: 'կոշիկ' },
            {
              es: 'zapat (LEX: de «zapato») + -ería (MDS: tienda o establecimiento donde se venden zapatos).',
              hy: 'zapat (արմատ՝ «կոշիկ» բառից) + -ería (խանութի/վայրի վերջածանց՝ կոշիկ վաճառելու տեղ)։'
            }
          ]
        ]
      },
      { type: 'sub', es: '9.2. El morfema — Abreviaturas que debes memorizar', hy: '9.2. Ձևույթ — Հապավումներ, որոնք պետք է հիշել' },
      {
        type: 'p',
        es: 'El morfema es una unidad mínima con significado o función gramatical que forma parte de una palabra.',
        hy: 'Ձևույթը բառի նվազագույն իմաստային կամ քերականական միավորն է։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Abreviatura', hy: 'Հապավում' },
          { es: 'Nombre completo y función', hy: 'Լրիվ անվանումը և գործառույթը' }
        ],
        rows: [
          [
            { es: 'LEX', hy: 'Բառարմատ' },
            { es: 'Lexema: contiene el significado léxico principal de la palabra.', hy: 'Բառարմատ՝ կրում է բառի հիմնական իմաստը։' }
          ],
          [
            { es: 'MDP', hy: 'Նախածանց' },
            { es: 'Morfema derivativo prefijo: partícula delante del lexema que cambia su significado.', hy: 'Նախածանց՝ բառարմատից առաջ դրվող մասնիկ, որը փոխում է բառի իմաստը։' }
          ],
          [
            { es: 'MDS', hy: 'Վերջածանց' },
            { es: 'Morfema derivativo sufijo: partícula detrás del lexema que crea una palabra nueva.', hy: 'Վերջածանց՝ բառարմատից հետո դրվող մասնիկ, որը կազմում է նոր բառ։' }
          ],
          [
            { es: 'MF', hy: 'Քերականական ձևույթ' },
            { es: 'Morfema flexivo: terminación gramatical (género, número o persona/tiempo verbal).', hy: 'Քերականական ձևույթ՝ ցույց է տալիս սեռ, թիվ կամ բայական դեմք ու ժամանակ։' }
          ],
          [
            { es: 'MFG', hy: 'Սեռի ձևույթ' },
            { es: 'Morfema flexivo de género: indica masculino (-o) o femenino (-a).', hy: 'Սեռի ձևույթ՝ ցույց է տալիս արական (-o) կամ իգական (-a) սեռ։' }
          ],
          [
            { es: 'MFN', hy: 'Թվի ձևույթ' },
            { es: 'Morfema flexivo de número: indica plural (-s / -es).', hy: 'Թվի ձևույթ՝ ցույց է տալիս հոգնակի թիվ (-s / -es)։' }
          ]
        ]
      },
      { type: 'sub', es: '9.3. Morfemas derivativos prefijos (MDP)', hy: '9.3. Նախածանցներ (MDP)' },
      {
        type: 'p',
        es: 'Se colocan delante del lexema y modifican su significado.',
        hy: 'Դրվում են բառարմատից առաջ և փոփոխում բառի իմաստը։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'MDP (prefijo)', hy: 'Նախածանց' },
          { es: 'LEX (raíz)', hy: 'Բառարմատ' },
          { es: 'Significado de cada parte', hy: 'Յուրաքանչյուր մասնիկի իմաստը' }
        ],
        rows: [
          [
            { es: 'Injusto', hy: 'Անարդար' },
            { es: 'in- (negación: «no»)', hy: 'in- (ժխտական՝ «ան- / ոչ»)' },
            { es: 'just- (de «justo»)', hy: 'just- («արդար» արմատ)' },
            {
              es: 'in- («no») + just- («justo») + -o (MFG: masculino) = «no justo».',
              hy: 'in- («ոչ / ան-») + just- («արդար») + -o (արական սեռ) = «ոչ արդար / անարդար»։'
            }
          ],
          [
            { es: 'Desleal', hy: 'Անհավատարիմ' },
            { es: 'des- (contrario / negación)', hy: 'des- (հակառակ / ժխտական՝ «ան-»)' },
            { es: 'leal («fiel, leal»)', hy: 'leal («հավատարիմ»)' },
            {
              es: 'des- (indica negación o inversión) + leal («fiel») = «que no es leal».',
              hy: 'des- (ժխտում կամ հակառակ իմաստ) + leal («հավատարիմ») = «անհավատարիմ»։'
            }
          ],
          [
            { es: 'Submarino', hy: 'Ստորջրյա' },
            { es: 'sub- («debajo de»)', hy: 'sub- («տակ / ստոր-»)' },
            { es: 'mar- («mar»)', hy: 'mar- («ծով»)' },
            {
              es: 'sub- («debajo de») + mar- («mar») + -in- (MDS: «perteneciente a») + -o (MFG: masculino).',
              hy: 'sub- («տակ / ստոր-») + mar- («ծով») + -in- (վերջածանց՝ «վերաբերող») + -o (արական սեռ) → «ծովի տակ գտնվող»։'
            }
          ],
          [
            { es: 'Rehacer', hy: 'Վերանորոգել / նորից անել' },
            { es: 're- (repetición: «otra vez»)', hy: 're- (կրկնություն՝ «վերա- / նորից»)' },
            { es: 'hacer («realizar, hacer»)', hy: 'hacer («անել»)' },
            {
              es: 're- («volver a, de nuevo») + hacer (verbo base «hacer») = «hacer otra vez».',
              hy: 're- («կրկին, նորից») + hacer («անել» հիմնական բայ) = «նորից անել / վերականգնել»։'
            }
          ],
          [
            { es: 'Prehistoria', hy: 'Նախապատմություն' },
            { es: 'pre- («antes de»)', hy: 'pre- («նախա- / առաջ»)' },
            { es: 'historia («historia»)', hy: 'historia («պատմություն»)' },
            {
              es: 'pre- (anterioridad en el tiempo: «antes de») + historia («historia») = «época anterior a la historia escrita».',
              hy: 'pre- (ժամանակային նախորդություն՝ «առաջ / նախա-») + historia («պատմություն») = «պատմությունից առաջ ընկած շրջան»։'
            }
          ],
          [
            { es: 'Antinatural', hy: 'Հակաբնական' },
            { es: 'anti- («en contra de»)', hy: 'anti- («հակա- / դեմ»)' },
            { es: 'natural («de la naturaleza»)', hy: 'natural («բնական»)' },
            {
              es: 'anti- (oposición: «contra») + natural («propio de la naturaleza») = «contrario a lo natural».',
              hy: 'anti- (հակադրություն՝ «դեմ / հակա-») + natural («բնական») = «բնականին հակառակ»։'
            }
          ]
        ]
      },
      { type: 'sub', es: '9.4. Morfemas derivativos sufijos (MDS)', hy: '9.4. Վերջածանցներ (MDS)' },
      {
        type: 'p',
        es: 'Se colocan después de la base léxica y permiten formar nuevas palabras.',
        hy: 'Դրվում են բառի հիմքից հետո և օգնում նոր բառեր կազմել։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'LEX (raíz)', hy: 'Բառարմատ' },
          { es: 'MDS (sufijo)', hy: 'Վերջածանց' },
          { es: 'Significado de cada parte', hy: 'Յուրաքանչյուր մասնիկի իմաստը' }
        ],
        rows: [
          [
            { es: 'Florista', hy: 'Ծաղկավաճառ' },
            { es: 'flor («flor»)', hy: 'flor («ծաղիկ»)' },
            { es: '-ista (oficio / profesión)', hy: '-ista (մասնագիտություն)' },
            {
              es: 'flor («flor») + -ista (indica persona dedicada a un oficio o actividad) = «persona que vende flores».',
              hy: 'flor («ծաղիկ») + -ista (զբաղմունքի կամ մասնագիտության վերջածանց) = «ծաղկավաճառ»։'
            }
          ],
          [
            { es: 'Panadero', hy: 'Հացթուխ' },
            { es: 'pan («pan»)', hy: 'pan («հաց»)' },
            { es: '-ader- (oficio) + -o (MFG)', hy: '-ader- (մասնագիտություն) + -o (արական)' },
            {
              es: 'pan («pan») + -ader- (persona que elabora o vende) + -o (género masculino) = «persona que hace pan».',
              hy: 'pan («հաց») + -ader- (պատրաստող կամ վաճառող անձ) + -o (արական սեռ) = «հացթուխ»։'
            }
          ],
          [
            { es: 'Deportista', hy: 'Մարզիկ' },
            { es: 'deport- (de «deporte»)', hy: 'deport- («սպորտ» բառից)' },
            { es: '-ista (quien practica)', hy: '-ista (զբաղվող անձ)' },
            {
              es: 'deport- («deporte») + -ista (persona que practica esa disciplina) = «persona que hace deporte».',
              hy: 'deport- («սպորտ») + -ista (տվյալ գործունեությամբ զբաղվող անձ) = «մարզիկ»։'
            }
          ],
          [
            { es: 'Amabilidad', hy: 'Բարեհամբույրություն' },
            { es: 'amabil- (de «amable»)', hy: 'amabil- («բարեհամբույր» բառից)' },
            { es: '-idad (cualidad abstracta)', hy: '-idad (վերացական հատկանիշ՝ «-ություն»)' },
            {
              es: 'amabil- (raíz culta de «amable») + -idad (forma sustantivos abstractos de cualidad) = «cualidad de ser amable».',
              hy: 'amabil- («բարեհամբույր» բառի արմատ) + -idad (վերացական գոյական կազմող վերջածանց՝ «-ություն») = «բարեհամբույրություն»։'
            }
          ],
          [
            { es: 'Difícilmente', hy: 'Դժվարությամբ' },
            { es: 'difícil («difícil»)', hy: 'difícil («դժվար»)' },
            { es: '-mente (modo / manera)', hy: '-mente (ձևի մակբայ՝ «-որեն / ձևով»)' },
            {
              es: 'difícil (adjetivo «difícil») + -mente (sufijo que forma adverbios de modo) = «de manera difícil».',
              hy: 'difícil («դժվար» ածական) + -mente (ձևի մակբայ կազմող վերջածանց) = «դժվար ձևով / դժվարությամբ»։'
            }
          ],
          [
            { es: 'Casita', hy: 'Տնակ' },
            { es: 'cas- (de «casa»)', hy: 'cas- («տուն» բառից)' },
            { es: '-it- (diminutivo) + -a (MFG)', hy: '-it- (փոքրացնող) + -a (իգական)' },
            {
              es: 'cas- («casa») + -it- (sufijo diminutivo/afectivo: «pequeño») + -a (género femenino) = «casa pequeña».',
              hy: 'cas- («տուն») + -it- (փոքրացնող կամ փաղաքշական վերջածանց՝ «փոքրիկ») + -a (իգական սեռ) = «փոքրիկ տուն / տնակ»։'
            }
          ]
        ]
      },
      { type: 'sub', es: '9.5. Morfemas flexivos (MF)', hy: '9.5. Քերականական ձևույթներ (MF)' },
      {
        type: 'p',
        es: 'Indican género, número o, en los verbos, información gramatical como persona, número, tiempo y modo.',
        hy: 'Ցույց են տալիս սեռ, թիվ, իսկ բայերի դեպքում՝ դեմք, թիվ, ժամանակ, եղանակ և այլ քերականական հատկանիշներ։'
      },
      {
        type: 'morpheme',
        word: 'Niñas',
        hy: 'Աղջիկներ',
        subtitleEs: 'Lexema + género femenino + número plural',
        subtitleHy: 'Բառարմատ + իգական սեռ + հոգնակի թիվ',
        parts: [
          {
            text: 'niñ',
            tag: 'LEX',
            kind: 'lex',
            descEs: 'Lexema: aporta el significado básico de «persona joven / niño».',
            descHy: 'Բառարմատ՝ կրում է «երեխա» հիմնական իմաստը։'
          },
          {
            text: 'a',
            tag: 'MFG',
            kind: 'mf',
            descEs: 'Morfema flexivo de género: indica género femenino.',
            descHy: 'Սեռի քերականական ձևույթ՝ ցույց է տալիս իգական սեռ։'
          },
          {
            text: 's',
            tag: 'MFN',
            kind: 'mf',
            descEs: 'Morfema flexivo de número: indica número plural (más de una).',
            descHy: 'Թվի քերականական ձևույթ՝ ցույց է տալիս հոգնակի թիվ (մեկից ավելի)։'
          }
        ]
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'LEX (raíz)', hy: 'Արմատ' },
          { es: 'MFG (género)', hy: 'Սեռ' },
          { es: 'MFN (número)', hy: 'Թիվ' }
        ],
        rows: [
          [
            { es: 'Niños', hy: 'Տղաներ / երեխաներ' },
            { es: 'niñ (raíz: «niño»)', hy: 'niñ (արմատ՝ «երեխա / տղա»)' },
            { es: '-o (género masculino)', hy: '-o (արական սեռ)' },
            { es: '-s (número plural)', hy: '-s (հոգնակի թիվ)' }
          ],
          [
            { es: 'Niñas', hy: 'Աղջիկներ' },
            { es: 'niñ (raíz: «niño/a»)', hy: 'niñ (արմատ՝ «երեխա / աղջիկ»)' },
            { es: '-a (género femenino)', hy: '-a (իգական սեռ)' },
            { es: '-s (número plural)', hy: '-s (հոգնակի թիվ)' }
          ],
          [
            { es: 'Gatos', hy: 'Կատուներ' },
            { es: 'gat (raíz: «gato»)', hy: 'gat (արմատ՝ «կատու»)' },
            { es: '-o (género masculino)', hy: '-o (արական սեռ)' },
            { es: '-s (número plural)', hy: '-s (հոգնակի թիվ)' }
          ],
          [
            { es: 'Altas', hy: 'Բարձրահասակ (իգ., հոգն.)' },
            { es: 'alt (raíz: «alto»)', hy: 'alt (արմատ՝ «բարձրահասակ»)' },
            { es: '-a (género femenino)', hy: '-a (իգական սեռ)' },
            { es: '-s (número plural)', hy: '-s (հոգնակի թիվ)' }
          ],
          [
            { es: 'Amigas', hy: 'Ընկերուհիներ' },
            { es: 'amig (raíz: «amigo/a»)', hy: 'amig (արմատ՝ «ընկեր»)' },
            { es: '-a (género femenino)', hy: '-a (իգական սեռ)' },
            { es: '-s (número plural)', hy: '-s (հոգնակի թիվ)' }
          ]
        ]
      }
    ]
  },
  {
    id: 'tema-10',
    num: '10',
    es: '10. Procesos de formación de palabras',
    hy: '10. Բառակազմություն',
    blocks: [
      {
        type: 'p',
        es: 'En el examen, después de dividir la palabra en morfemas, hay que indicar si es simple, derivada, compuesta o parasintética.',
        hy: 'Քննության ժամանակ բառը մասերի բաժանելուց հետո անհրաժեշտ է նշել՝ simple, derivada, compuesta, թե parasintética։'
      },
      { type: 'sub', es: '10.1. Palabra simple', hy: '10.1. Պարզ բառ' },
      {
        type: 'p',
        es: 'Está formada por un solo lexema y puede llevar morfemas flexivos, pero no derivativos.',
        hy: 'Կազմված է մեկ բառարմատից և կարող է ունենալ քերականական ձևույթներ, բայց ոչ բառակազմական ածանցներ։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Análisis y significado de cada parte', hy: 'Վերլուծություն և յուրաքանչյուր մասնիկի իմաստը' },
          { es: 'Tipo', hy: 'Տեսակ' }
        ],
        rows: [
          [
            { es: 'Sol', hy: 'Արև' },
            {
              es: 'sol (LEX): un único lexema con significado «sol», sin prefijos, sufijos ni flexivos.',
              hy: 'sol (LEX)՝ մեկ ամբողջական բառարմատ («արև»), առանց նախածանցի, վերջածանցի և քերականական վերջավորության։'
            },
            { es: 'Simple', hy: 'Պարզ' }
          ],
          [
            { es: 'Niños', hy: 'Երեխաներ' },
            {
              es: 'niñ (LEX: «niño») + -o (MFG: masculino) + -s (MFN: plural). Solo tiene lexema y morfemas flexivos.',
              hy: 'niñ (LEX՝ «երեխա/տղա») + -o (MFG՝ արական սեռ) + -s (MFN՝ հոգնակի թիվ)։ Ունի միայն արմատ և քերականական ձևույթներ։'
            },
            { es: 'Simple', hy: 'Պարզ' }
          ],
          [
            { es: 'Mesas', hy: 'Սեղաններ' },
            {
              es: 'mes (LEX: «mesa») + -a (MF: marca femenina según análisis escolar simplificado) + -s (MFN: plural).',
              hy: 'mes (LEX՝ «սեղան») + -a (MF՝ իգական ցուցիչ՝ պարզեցված դպրոցական վերլուծությամբ) + -s (MFN՝ հոգնակի թիվ)։'
            },
            { es: 'Simple', hy: 'Պարզ' }
          ],
          [
            { es: 'Árboles', hy: 'Ծառեր' },
            {
              es: 'árbol (LEX: «árbol») + -es (MFN: morfema flexivo de plural añadido a palabras acabadas en consonante).',
              hy: 'árbol (LEX՝ «ծառ») + -es (MFN՝ հոգնակի թվի ձևույթ, որն ավելանում է բաղաձայնով ավարտվող բառերին)։'
            },
            { es: 'Simple', hy: 'Պարզ' }
          ]
        ]
      },
      { type: 'sub', es: '10.2. Palabra derivada', hy: '10.2. Ածանցավոր բառ' },
      {
        type: 'p',
        es: 'Se forma añadiendo uno o varios morfemas derivativos a una base léxica.',
        hy: 'Կազմվում է բառի հիմքին մեկ կամ մի քանի նախածանց կամ վերջածանց ավելացնելով։'
      },
      {
        type: 'morpheme',
        word: 'Injusto',
        hy: 'Անարդար',
        subtitleEs: 'Palabra derivada (prefijo + lexema + morfema flexivo)',
        subtitleHy: 'Ածանցավոր բառ (նախածանց + բառարմատ + քերականական ձևույթ)',
        parts: [
          {
            text: 'in',
            tag: 'MDP',
            kind: 'mdp',
            descEs: 'Prefijo de negación: significa «no» o «lo contrario de».',
            descHy: 'Ժխտական նախածանց՝ նշանակում է «ոչ / ան-» կամ «հակառակը»։'
          },
          {
            text: 'just',
            tag: 'LEX',
            kind: 'lex',
            descEs: 'Lexema de «justo»: contiene el significado principal de justicia.',
            descHy: '«Justo» («արդար») բառի արմատը՝ կրում է արդարության հիմնական իմաստը։'
          },
          {
            text: 'o',
            tag: 'MFG',
            kind: 'mf',
            descEs: 'Morfema flexivo de género masculino (femenino sería «injusta»).',
            descHy: 'Արական սեռի քերականական ձևույթ (իգականը կլինի «injusta»)։'
          }
        ]
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Formación', hy: 'Կազմություն' },
          { es: 'Significado de cada parte', hy: 'Յուրաքանչյուր մասնիկի իմաստը' }
        ],
        rows: [
          [
            { es: 'Florista', hy: 'Ծաղկավաճառ' },
            { es: 'flor (LEX) + ista (MDS)', hy: 'flor (արմատ) + ista (վերջածանց)' },
            {
              es: 'flor («flor») + -ista (sufijo de profesión: persona que vende o cuida flores).',
              hy: 'flor («ծաղիկ») + -ista (մասնագիտության վերջածանց՝ ծաղիկ վաճառող կամ մշակող անձ)։'
            }
          ],
          [
            { es: 'Desleal', hy: 'Անհավատարիմ' },
            { es: 'des (MDP) + leal (LEX)', hy: 'des (նախածանց) + leal (արմատ)' },
            {
              es: 'des- (prefijo de negación: «no, contrario») + leal («fiel, leal»).',
              hy: 'des- (ժխտական նախածանց՝ «ան- / հակառակ») + leal («հավատարիմ»)։'
            }
          ],
          [
            { es: 'Imposible', hy: 'Անհնար' },
            { es: 'im (MDP) + posible (LEX)', hy: 'im (նախածանց) + posible (արմատ)' },
            {
              es: 'im- (variante de «in-» ante p/b, significa «no») + posible («que puede suceder»).',
              hy: 'im- («in-» ժխտական նախածանցի տարբերակը p/b տառերից առաջ՝ «ան- / ոչ») + posible («հնարավոր»)։'
            }
          ],
          [
            { es: 'Difícilmente', hy: 'Դժվարությամբ' },
            { es: 'difícil (LEX) + mente (MDS)', hy: 'difícil (արմատ) + mente (վերջածանց)' },
            {
              es: 'difícil (adjetivo «difícil») + -mente (sufijo que forma adverbios de modo: «de forma difícil»).',
              hy: 'difícil («դժվար» ածական) + -mente (ձևի մակբայ կազմող վերջածանց՝ «դժվար ձևով / դժվարությամբ»)։'
            }
          ],
          [
            { es: 'Casita', hy: 'Տնակ' },
            { es: 'cas (LEX) + it (MDS) + a (MFG)', hy: 'cas (արմատ) + it (վերջածանց) + a (սեռ)' },
            {
              es: 'cas- (raíz de «casa») + -it- (sufijo diminutivo: «pequeña») + -a (género femenino).',
              hy: 'cas- («տուն» բառի արմատ) + -it- (փոքրացնող վերջածանց՝ «փոքրիկ») + -a (իգական սեռ)։'
            }
          ],
          [
            { es: 'Intercontinental', hy: 'Միջմայրցամաքային' },
            { es: 'inter (MDP) + continent (LEX) + al (MDS)', hy: 'inter (նախածանց) + continent (արմատ) + al (վերջածանց)' },
            {
              es: 'inter- (prefijo: «entre») + continent- (raíz de «continente») + -al (sufijo: «relativo a»). Es derivada porque ya existe «continental».',
              hy: 'inter- (նախածանց՝ «միջ- / միջև») + continent- («մայրցամաք» արմատ) + -al (ածականակերտ վերջածանց՝ «-ային»)։ Ածանցավոր է (և ոչ parasintética), քանի որ «continental» բառն արդեն գոյություն ունի։'
            }
          ]
        ]
      },
      { type: 'sub', es: '10.3. Palabra compuesta', hy: '10.3. Բարդ բառ' },
      {
        type: 'p',
        es: 'Se forma mediante la unión de dos o más bases léxicas.',
        hy: 'Կազմվում է երկու կամ ավելի բառարմատների կամ բառային հիմքերի միացումով։'
      },
      {
        type: 'morpheme',
        word: 'Sacacorchos',
        hy: 'Խցանահան',
        subtitleEs: 'Palabra compuesta (verbo «sacar» + sustantivo «corchos»)',
        subtitleHy: 'Բարդ բառ («sacar» բայ + «corchos» գոյական)',
        parts: [
          {
            text: 'saca',
            tag: 'Base léxica 1',
            kind: 'lex',
            descEs: 'Del verbo «sacar» (extraer o quitar algo).',
            descHy: '«Sacar» («հանել, դուրս քաշել») բայից առաջացած առաջին բառահիմքը։'
          },
          {
            text: 'corchos',
            tag: 'Base léxica 2',
            kind: 'lex',
            descEs: 'Sustantivo plural «corchos» (tapones de botella). Juntos significan «utensilio para sacar corchos».',
            descHy: '«Corchos» («խցաններ») գոյականը։ Միասին նշանակում է «խցան հանող սարք / խցանահան»։'
          }
        ]
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Formación', hy: 'Կազմություն' },
          { es: 'Significado de cada parte', hy: 'Յուրաքանչյուր մասնիկի իմաստը' }
        ],
        rows: [
          [
            { es: 'Sacacorchos', hy: 'Խցանահան' },
            { es: 'saca + corchos', hy: 'saca + corchos' },
            {
              es: 'saca (del verbo «sacar»: extraer) + corchos («tapones de corcho») = instrumento para sacar corchos.',
              hy: 'saca («sacar»՝ հանել բայից) + corchos («խցաններ») = խցան հանող գործիք։'
            }
          ],
          [
            { es: 'Paraguas', hy: 'Անձրևանոց' },
            { es: 'para + aguas', hy: 'para + aguas' },
            {
              es: 'para (del verbo «parar»: detener, proteger) + aguas («agua, lluvia») = objeto que protege de la lluvia.',
              hy: 'para («parar»՝ կանգնեցնել, պաշտպանել բայից) + aguas («ջրեր / անձրև») = անձրևից պաշտպանող առարկա։'
            }
          ],
          [
            { es: 'Lavaplatos', hy: 'Սպասք լվացող սարք' },
            { es: 'lava + platos', hy: 'lava + platos' },
            {
              es: 'lava (del verbo «lavar»: limpiar con agua) + platos («platos, vajilla») = máquina que lava los platos.',
              hy: 'lava («lavar»՝ լվանալ բայից) + platos («ափսեներ, սպասք») = ափսեներ լվացող սարք։'
            }
          ],
          [
            { es: 'Abrelatas', hy: 'Պահածոյի բացիչ' },
            { es: 'abre + latas', hy: 'abre + latas' },
            {
              es: 'abre (del verbo «abrir») + latas («latas de conserva») = utensilio para abrir latas.',
              hy: 'abre («abrir»՝ բացել բայից) + latas («պահածոյի տուփեր») = պահածո բացելու գործիք։'
            }
          ],
          [
            { es: 'Girasol', hy: 'Արևածաղիկ' },
            { es: 'gira + sol', hy: 'gira + sol' },
            {
              es: 'gira (del verbo «girar»: orientarse o dar vueltas) + sol («el sol») = planta que gira siguiendo al sol.',
              hy: 'gira («girar»՝ պտտվել բայից) + sol («արև») = արևին հետևելով պտտվող ծաղիկ։'
            }
          ],
          [
            { es: 'Limpiaparabrisas', hy: 'Ապակեմաքրիչ' },
            { es: 'limpia + para + brisas', hy: 'limpia + para + brisas' },
            {
              es: 'limpia («limpiar») + para («detener») + brisas («viento/aire»): «parabrisas» es el cristal delantero, y «limpiaparabrisas» es lo que lo limpia.',
              hy: 'limpia («մաքրել») + para («կանգնեցնել») + brisas («քամի / հով»)․ «parabrisas»-ը դիմապակին է, իսկ «limpiaparabrisas»-ը՝ դիմապակին մաքրող սարքը։'
            }
          ]
        ]
      },
      { type: 'sub', es: '10.4. Palabra parasintética', hy: '10.4. Համակցված բառակազմությամբ բառ' },
      {
        type: 'p',
        es: 'En la gramática escolar se distinguen dos formas principales. Tipo 1: Prefijo + lexema + sufijo simultáneamente (ninguna de las dos mitades existe sola).',
        hy: 'Դպրոցական քերականության մեջ առանձնացնում են երկու հիմնական ձև։ Տեսակ 1՝ նախածանցը և վերջածանցը միաժամանակ մասնակցում են նոր բառի կազմությանը (առանց մեկի կամ մյուսի բառ գոյություն չունի)։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Formación', hy: 'Կազմություն' },
          { es: 'Significado de cada parte', hy: 'Յուրաքանչյուր մասնիկի իմաստը' }
        ],
        rows: [
          [
            { es: 'Enrojecer', hy: 'Կարմրել' },
            { es: 'en- (MDP) + roj- (LEX) + -ecer (MDS)', hy: 'en- (նախածանց) + roj- (արմատ) + -ecer (վերջածանց)' },
            {
              es: 'en- (prefijo: «entrar en un estado o volverse») + roj- (raíz de «rojo») + -ecer (sufijo verbal de proceso: «hacerse, ponerse»). No existen «*enrojo» ni «*rojecer».',
              hy: 'en- (նախածանց՝ «անցնել մի վիճակի / դառնալ») + roj- («կարմիր» բառի արմատ) + -ecer (գործընթացի բայական վերջածանց՝ «դառնալ, -ել/-անալ»)։ Առանձին «*enrojo» կամ «*rojecer» գոյություն չունեն, ուստի բառը parasintética է։'
            }
          ],
          [
            { es: 'Atardecer', hy: 'Մթնել / մայրամուտ' },
            { es: 'a- (MDP) + tard- (LEX) + -ecer (MDS)', hy: 'a- (նախածանց) + tard- (արմատ) + -ecer (վերջածանց)' },
            {
              es: 'a- (prefijo: «llegar a un momento o estado») + tard- (raíz de «tarde») + -ecer (sufijo verbal de proceso: «hacerse»). No existen «*atarde» ni «*tardecer».',
              hy: 'a- (նախածանց՝ «մոտենալ կամ անցնել մի վիճակի») + tard- («երեկո / ուշ» բառի արմատ) + -ecer (գործընթացի բայական վերջածանց՝ «դառնալ»)։ Առանձին «*atarde» կամ «*tardecer» գոյություն չունեն → «երեկոյանալ / մթնել»։'
            }
          ],
          [
            { es: 'Aterrizar', hy: 'Վայրէջք կատարել' },
            { es: 'a- (MDP) + terr- (LEX) + -izar (MDS)', hy: 'a- (նախածանց) + terr- (արմատ) + -izar (վերջածանց)' },
            {
              es: 'a- (prefijo: «dirigirse hacia, posarse en») + terr- (raíz de «tierra») + -izar (sufijo verbal: «realizar una acción relacionada con»). No existen «*atierra» ni «*terrizar».',
              hy: 'a- (նախածանց՝ «դեպի / վրա իջնել») + terr- («հող / երկիր» բառի արմատ) + -izar (բայակերտ վերջածանց՝ «կատարել տվյալ գործողությունը»)։ Առանձին «*atierra» կամ «*terrizar» գոյություն չունեն → «երկիր իջնել / վայրէջք կատարել»։'
            }
          ],
          [
            { es: 'Enloquecer', hy: 'Խելագարվել' },
            { es: 'en- (MDP) + loqu- (LEX) + -ecer (MDS)', hy: 'en- (նախածանց) + loqu- (արմատ) + -ecer (վերջածանց)' },
            {
              es: 'en- (prefijo: «entrar en un estado») + loqu- (raíz de «loco»; c cambia a qu ante e) + -ecer (sufijo verbal: «volverse, hacerse»). No existen «*enloco» ni «*loquecer».',
              hy: 'en- (նախածանց՝ «ընկնել մի վիճակի մեջ») + loqu- («loco»՝ խենթ բառի արմատը, e-ից առաջ c→qu) + -ecer (բայական վերջածանց՝ «դառնալ»)։ Առանձին «*enloco» կամ «*loquecer» չկան → «խելագարվել»։'
            }
          ],
          [
            { es: 'Atornillar', hy: 'Պտուտակել' },
            { es: 'a- (MDP) + tornill- (LEX) + -ar (MDS)', hy: 'a- (նախածանց) + tornill- (արմատ) + -ar (բայական վերջածանց)' },
            {
              es: 'a- (prefijo: «fijar o sujetar con») + tornill- (raíz de «tornillo») + -ar (terminación verbal de 1.ª conjugación: «poner o sujetar con»). No existen «*atornillo» ni «*tornillar».',
              hy: 'a- (նախածանց՝ «ամրացնել, միացնել») + tornill- («պտուտակ» բառի արմատ) + -ar (1-ին խոնարհման բայակերտ մասնիկ՝ «ամրացնել տվյալ առարկայով»)։ Առանձին «*atornillo» կամ «*tornillar» չկան → «պտուտակել»։'
            }
          ]
        ]
      },
      {
        type: 'p',
        es: 'Tipo 2: Composición + derivación simultáneas (dos raíces + un sufijo al mismo tiempo).',
        hy: 'Տեսակ 2՝ միաժամանակ տեղի է ունենում բառային հիմքերի միացում և ածանցում (երկու արմատ + վերջածանց՝ միասին)։'
      },
      {
        type: 'morpheme',
        word: 'Quinceañero',
        hy: 'Տասնհինգ տարեկան (պատանի)',
        subtitleEs: 'Palabra parasintética (composición + derivación simultáneas)',
        subtitleHy: 'Պարասինթետիկ բառ (միաժամանակյա բարդացում + ածանցում)',
        parts: [
          {
            text: 'quince',
            tag: 'Base léxica 1',
            kind: 'lex',
            descEs: 'Primera raíz (numeral): significa «15».',
            descHy: 'Առաջին բառահիմքը (թվական)՝ նշանակում է «տասնհինգ (15)»։'
          },
          {
            text: 'añ',
            tag: 'Base léxica 2',
            kind: 'lex',
            descEs: 'Segunda raíz (de «año»): significa «año».',
            descHy: 'Երկրորդ բառահիմքը («año» բառից)՝ նշանակում է «տարի»։'
          },
          {
            text: 'er',
            tag: 'MDS',
            kind: 'mds',
            descEs: 'Sufijo derivativo: indica «persona que tiene esa edad». No existen «*quinceaño» ni «*añero».',
            descHy: 'Վերջածանց՝ ցույց է տալիս «այդ տարիքն ունեցող անձ»։ Առանձին «*quinceaño» կամ «*añero» գոյություն չունեն։'
          },
          {
            text: 'o',
            tag: 'MFG',
            kind: 'mf',
            descEs: 'Morfema flexivo de género masculino (femenino: «quinceañera»).',
            descHy: 'Արական սեռի քերականական ձևույթ (իգականը՝ «quinceañera»)։'
          }
        ]
      },
      {
        type: 'note',
        labelEs: 'Cuidado',
        labelHy: 'Ուշադրություն',
        es: 'Tener prefijo y sufijo no significa todavía que una palabra sea parasintética: ambos deben participar simultáneamente en la formación de la palabra (por ejemplo, «intercontinental» es derivada porque ya existe «continental», mientras que «enrojecer» es parasintética porque no existen ni «*enrojo» ni «*rojecer»).',
        hy: 'Պարզապես նախածանց և վերջածանց ունենալը դեռ չի նշանակում, որ բառը parasintética է։ Դրանք պետք է միաժամանակ մասնակցեն բառի կազմությանը (օրինակ՝ «intercontinental»-ը ածանցավոր է, որովհետև «continental» բառը գոյություն ունի, իսկ «enrojecer»-ը parasintética է, քանի որ ո՛չ «*enrojo», ո՛չ «*rojecer» գոյություն չունեն)։'
      },
      { type: 'sub', es: 'Tabla para memorizar', hy: 'Հիշելու աղյուսակ' },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Fórmula', hy: 'Բանաձև' },
          { es: 'Ejemplo con partes', hy: 'Օրինակ՝ մասնիկներով' }
        ],
        rows: [
          [
            { es: 'Simple', hy: 'Պարզ' },
            { es: 'LEX + posible MF', hy: 'LEX + հնարավոր MF' },
            { es: 'niños = niñ (LEX) + o (MFG) + s (MFN)', hy: 'niños (երեխաներ) = արմատ + արական սեռ + հոգնակի թիվ' }
          ],
          [
            { es: 'Derivada', hy: 'Ածանցավոր' },
            { es: 'MDP + LEX o LEX + MDS', hy: 'MDP + LEX կամ LEX + MDS' },
            { es: 'florista = flor (LEX) + ista (MDS)', hy: 'florista (ծաղկավաճառ) = «ծաղիկ» արմատ + մասնագիտության վերջածանց' }
          ],
          [
            { es: 'Compuesta', hy: 'Բարդ' },
            { es: 'Base léxica + base léxica', hy: 'Բառային հիմք + բառային հիմք' },
            { es: 'lavaplatos = lava (base 1) + platos (base 2)', hy: 'lavaplatos (սպասք լվացող սարք) = «լվանալ» + «ափսեներ»' }
          ],
          [
            { es: 'Parasintética', hy: 'Պարասինթետիկ' },
            { es: 'MDP + LEX + MDS simultáneos o composición + derivación', hy: 'Միաժամանակյա նախածանց + արմատ + վերջածանց կամ բարդացում + ածանցում' },
            { es: 'enrojecer = en (MDP) + roj (LEX) + ecer (MDS)', hy: 'enrojecer (կարմրել) = «en-» + «կարմիր» արմատ + «-ecer» միաժամանակ' }
          ]
        ]
      }
    ]
  },
  {
    id: 'tema-11',
    num: '11',
    es: '11. Análisis de las palabras del examen',
    hy: '11. Քննության բառերի վերլուծություն',
    blocks: [
      {
        type: 'p',
        es: 'En la foto del examen aparecen las siguientes cuatro palabras. Haz clic en cada parte para ver qué significa en español y en armenio:',
        hy: 'Լուսանկարում տրված են հետևյալ չորս բառերը։ Սեղմի՛ր յուրաքանչյուր մասնիկի վրա՝ տեսնելու դրա բացատրությունը հայերենով՝'
      },
      {
        type: 'morpheme',
        word: '1. SINSABORES',
        hy: 'Դժգոհություններ, հիասթափություններ',
        parts: [
          {
            text: 'sin',
            tag: 'MDP',
            kind: 'mdp',
            descEs: 'Prefijo que significa «falta de, ausencia de» (sin algo).',
            descHy: 'Նախածանց, որը նշանակում է «առանց, պակաս, բացակայություն»։'
          },
          {
            text: 'sabor',
            tag: 'LEX',
            kind: 'lex',
            descEs: 'Lexema que significa «gusto o sabor agradable». Unido a «sin-» significa «disgusto, pena o contrariedad».',
            descHy: 'Բառարմատ՝ նշանակում է «համ, հաճելի զգացում»։ «sin-» նախածանցի հետ միասին նշանակում է «անհամություն → դժգոհություն, հիասթափություն, վիշտ»։'
          },
          {
            text: 'es',
            tag: 'MFN',
            kind: 'mf',
            descEs: 'Morfema flexivo de número plural (se añade «-es» porque «sinsabor» termina en consonante -r).',
            descHy: 'Հոգնակի թվի քերականական ձևույթ («-es» է դրվում, որովհետև «sinsabor» բառն ավարտվում է բաղաձայնով՝ -r)։'
          }
        ],
        meta: [
          { es: 'Tipo de palabra: derivada.', hy: 'Բառի տեսակը՝ ածանցավոր (derivada)։' },
          { es: 'Categoría gramatical: sustantivo masculino plural.', hy: 'Խոսքի մասը՝ արական սեռի հոգնակի գոյական։' }
        ]
      },
      {
        type: 'morpheme',
        word: '2. DIFÍCILMENTE',
        hy: 'Դժվարությամբ',
        parts: [
          {
            text: 'difícil',
            tag: 'LEX',
            kind: 'lex',
            descEs: 'Lexema del adjetivo «difícil» («que requiere esfuerzo»). Conserva su tilde original.',
            descHy: '«Difícil» («դժվար») ածականից վերցված բառարմատը։ Պահպանում է իր շեշտանշանը։'
          },
          {
            text: 'mente',
            tag: 'MDS',
            kind: 'mds',
            descEs: 'Sufijo derivativo que convierte un adjetivo en un adverbio de modo («de manera difícil»).',
            descHy: 'Վերջածանց, որն ածականը վերածում է ձևի մակբայի («դժվար ձևով / դժվարությամբ»)։'
          }
        ],
        meta: [
          { es: 'Tipo de palabra: derivada.', hy: 'Բառի տեսակը՝ ածանցավոր (derivada)։' },
          { es: 'Categoría gramatical: adverbio de modo.', hy: 'Խոսքի մասը՝ ձևի մակբայ։' }
        ]
      },
      {
        type: 'morpheme',
        word: '3. AEROPUERTOS',
        hy: 'Օդանավակայաններ',
        parts: [
          {
            text: 'aero',
            tag: 'MDP*',
            kind: 'mdp',
            descEs: 'Prefijo / elemento compositivo de origen griego que significa «aire» o «aviación».',
            descHy: 'Հունական ծագման նախածանց / բարդացնող մասնիկ, որը նշանակում է «օդ, օդային, ավիացիա»։'
          },
          {
            text: 'puerto',
            tag: 'LEX / base',
            kind: 'lex',
            descEs: 'Lexema que significa «puerto, lugar de salida y llegada». Junto a «aero-» = «puerto aéreo».',
            descHy: 'Բառարմատ՝ «նավահանգիստ, ժամանման և մեկնման կայան»։ «aero-»-ի հետ միասին՝ «օդային նավահանգիստ → օդանավակայան»։'
          },
          {
            text: 's',
            tag: 'MFN',
            kind: 'mf',
            descEs: 'Morfema flexivo de número plural (se añade «-s» porque «aeropuerto» termina en vocal -o).',
            descHy: 'Հոգնակի թվի քերականական ձևույթ («-s» է ավելանում, որովհետև «aeropuerto» բառն ավարտվում է ձայնավորով)։'
          }
        ],
        meta: [
          { es: 'Tipo de palabra según la corrección del examen: derivada.', hy: 'Բառի տեսակը՝ ըստ քննության ուղղման՝ ածանցավոր (derivada)։' },
          { es: 'Categoría gramatical: sustantivo masculino plural.', hy: 'Խոսքի մասը՝ արական սեռի հոգնակի գոյական։' }
        ]
      },
      {
        type: 'morpheme',
        word: '4. METAFÍSICAS',
        hy: 'Մետաֆիզիկական',
        parts: [
          {
            text: 'meta',
            tag: 'MDP',
            kind: 'mdp',
            descEs: 'Prefijo de origen griego que significa «más allá de, después de».',
            descHy: 'Հունական ծագման նախածանց, որը նշանակում է «այն կողմում, անդին, հետո»։'
          },
          {
            text: 'físic',
            tag: 'LEX',
            kind: 'lex',
            descEs: 'Lexema relacionado con «física, naturaleza material». Con «meta-» = «más allá de lo físico».',
            descHy: '«Ֆիզիկա, նյութական բնություն» իմաստն ունեցող բառարմատ։ «meta-»-ի հետ միասին՝ «ֆիզիկականից այն կողմ / մետաֆիզիկական»։'
          },
          {
            text: 'a',
            tag: 'MFG',
            kind: 'mf',
            descEs: 'Morfema flexivo de género femenino.',
            descHy: 'Իգական սեռի քերականական ձևույթ։'
          },
          {
            text: 's',
            tag: 'MFN',
            kind: 'mf',
            descEs: 'Morfema flexivo de número plural.',
            descHy: 'Հոգնակի թվի քերականական ձևույթ։'
          }
        ],
        meta: [
          { es: 'Tipo de palabra: derivada.', hy: 'Բառի տեսակը՝ ածանցավոր (derivada)։' },
          { es: 'Categoría gramatical: adjetivo femenino plural, si acompaña a un sustantivo.', hy: 'Խոսքի մասը՝ իգական սեռի հոգնակի ածական, եթե ուղեկցում է գոյականի։' }
        ]
      },
      {
        type: 'note',
        labelEs: 'Nota importante (RAE)',
        labelHy: 'Կարևոր նշում (RAE)',
        es: 'En «aeropuertos», el profesor indicó «derivada» en la foto del examen. Sin embargo, en el diccionario de la RAE, «aero-» se considera un elemento compositivo. Al preparar el examen conviene tener en cuenta también la clasificación aplicada por el profesor.',
        hy: 'Aeropuertos բառի դեպքում ուսուցիչը լուսանկարում նշել է derivada։ RAE-ի բառարանում, սակայն, aero- մասնիկը համարվում է elemento compositivo։ Քննությանը նախապատրաստվելիս անհրաժեշտ է հաշվի առնել նաև ուսուցչի կիրառած դասակարգումը։'
      }
    ]
  },
  {
    id: 'tema-12',
    num: '12',
    es: '12. El análisis morfológico del verbo',
    hy: '12. Բայի ձևաբանական վերլուծություն',
    blocks: [
      {
        type: 'p',
        es: 'Hay que prestar especial atención a este tema, porque en el examen anterior el profesor realizó varias correcciones aquí. Al analizar un verbo es necesario indicar los siguientes ocho elementos:',
        hy: 'Այս թեմային անհրաժեշտ է հատուկ ուշադրություն դարձնել, քանի որ քննության լուսանկարում ուսուցիչը մի քանի ուղղում է կատարել։ Բայը վերլուծելիս անհրաժեշտ է նշել հետևյալը՝'
      },
      {
        type: 'table',
        headers: [{ es: 'Elemento en español', hy: 'Հայերեն' }],
        rows: [
          [{ es: 'Infinitivo (forma base terminada en -ar, -er, -ir)', hy: 'Բայի անորոշ ձև (-ar, -er, -ir վերջավորությամբ)' }],
          [{ es: 'Persona (1.ª, 2.ª o 3.ª)', hy: 'Դեմք (1-ին, 2-րդ կամ 3-րդ)' }],
          [{ es: 'Número (singular o plural)', hy: 'Թիվ (եզակի կամ հոգնակի)' }],
          [{ es: 'Tiempo verbal (presente, pasado, futuro...)', hy: 'Բայի ժամանակ (ներկա, անցյալ, ապառնի...)' }],
          [{ es: 'Modo (indicativo, subjuntivo o imperativo)', hy: 'Եղանակ (սահմանական, ըղձական կամ հրամայական)' }],
          [{ es: 'Voz (activa o pasiva)', hy: 'Սեռ՝ ներգործական կամ կրավորական' }],
          [{ es: 'Aspecto (perfectivo o imperfectivo)', hy: 'Գործողության կերպ (կատարյալ կամ անկատար)' }],
          [{ es: 'Conjugación (1.ª, 2.ª o 3.ª)', hy: 'Խոնարհման խումբ (1-ին, 2-րդ կամ 3-րդ)' }]
        ]
      },
      { type: 'sub', es: '12.1. Persona y número', hy: '12.1. Դեմք և թիվ' },
      {
        type: 'table',
        headers: [{ es: 'Pronombre', hy: 'Դերանուն' }, { es: 'Persona', hy: 'Դեմք' }, { es: 'Número', hy: 'Թիվ' }],
        rows: [
          [{ es: 'Yo', hy: 'Ես' }, { es: 'Primera persona', hy: 'Առաջին դեմք' }, { es: 'Singular', hy: 'Եզակի' }],
          [{ es: 'Tú', hy: 'Դու' }, { es: 'Segunda persona', hy: 'Երկրորդ դեմք' }, { es: 'Singular', hy: 'Եզակի' }],
          [{ es: 'Él, ella, usted', hy: 'Նա, Դուք (հարգ.)' }, { es: 'Tercera persona', hy: 'Երրորդ դեմք' }, { es: 'Singular', hy: 'Եզակի' }],
          [{ es: 'Nosotros', hy: 'Մենք' }, { es: 'Primera persona', hy: 'Առաջին դեմք' }, { es: 'Plural', hy: 'Հոգնակի' }],
          [{ es: 'Vosotros', hy: 'Դուք' }, { es: 'Segunda persona', hy: 'Երկրորդ դեմք' }, { es: 'Plural', hy: 'Հոգնակի' }],
          [{ es: 'Ellos, ellas, ustedes', hy: 'Նրանք, Դուք (հոգն.)' }, { es: 'Tercera persona', hy: 'Երրորդ դեմք' }, { es: 'Plural', hy: 'Հոգնակի' }]
        ]
      },
      { type: 'sub', es: '12.2. Las conjugaciones', hy: '12.2. Խոնարհման խմբերը' },
      {
        type: 'table',
        headers: [{ es: 'Conjugación', hy: 'Խոնարհում' }, { es: 'Terminación del infinitivo', hy: 'Անորոշ ձևի վերջավորություն' }, { es: 'Ejemplos', hy: 'Օրինակներ' }],
        rows: [
          [
            { es: 'Primera conjugación', hy: 'Առաջին խոնարհում' },
            { es: '-AR (vocal temática «a» + «-r»)', hy: '-AR («a» հիմքային ձայնավոր + «-r» անորոշի նշան)' },
            { es: 'hablar, jugar, saltar', hy: 'խոսել, խաղալ, ցատկել' }
          ],
          [
            { es: 'Segunda conjugación', hy: 'Երկրորդ խոնարհում' },
            { es: '-ER (vocal temática «e» + «-r»)', hy: '-ER («e» հիմքային ձայնավոր + «-r» անորոշի նշան)' },
            { es: 'comer, poder, leer', hy: 'ուտել, կարողանալ, կարդալ' }
          ],
          [
            { es: 'Tercera conjugación', hy: 'Երրորդ խոնարհում' },
            { es: '-IR (vocal temática «i» + «-r»)', hy: '-IR («i» հիմքային ձայնավոր + «-r» անորոշի նշան)' },
            { es: 'vivir, escribir, sumergir', hy: 'ապրել, գրել, ընկղմել' }
          ]
        ]
      },
      {
        type: 'note',
        labelEs: 'Recuerda',
        labelHy: 'Հիշի՛ր',
        es: 'Para determinar la conjugación es necesario encontrar la forma de infinitivo del verbo.',
        hy: 'Խոնարհման խումբը որոշելու համար անհրաժեշտ է գտնել բայի infinitivo ձևը։'
      },
      { type: 'sub', es: '12.3. Los modos verbales', hy: '12.3. Բայի եղանակները' },
      {
        type: 'table',
        headers: [{ es: 'Modo', hy: 'Եղանակ' }, { es: 'Uso', hy: 'Կիրառում' }, { es: 'Ejemplo', hy: 'Օրինակ' }],
        rows: [
          [{ es: 'Indicativo', hy: 'Սահմանական' }, { es: 'Hechos, información real', hy: 'Փաստեր, իրական տեղեկություն' }, { es: 'Pedro estudia.', hy: 'Պեդրոն սովորում է։' }],
          [{ es: 'Subjuntivo', hy: 'Ըղձական / ստորադասական' }, { es: 'Deseos, dudas, valoración', hy: 'Ցանկություն, կասկած, գնահատական' }, { es: 'Ojalá estudie.', hy: 'Երանի՜ սովորի։' }],
          [{ es: 'Imperativo', hy: 'Հրամայական' }, { es: 'Órdenes, instrucciones', hy: 'Հրամաններ, հրահանգներ' }, { es: '¡Estudia!', hy: 'Սովորի՛ր։' }]
        ]
      },
      { type: 'sub', es: '12.4. Las formas no personales', hy: '12.4. Բայի անդեմ ձևերը' },
      {
        type: 'table',
        headers: [
          { es: 'Forma', hy: 'Ձև' },
          { es: 'Terminaciones y qué indican', hy: 'Վերջավորություններ և դրանց նշանակությունը' },
          { es: 'Ejemplos con partes', hy: 'Օրինակներ՝ մասնիկներով' }
        ],
        rows: [
          [
            { es: 'Infinitivo', hy: 'Անորոշ դերբայ' },
            {
              es: '-ar (1.ª conj.), -er (2.ª conj.), -ir (3.ª conj.): nombra la acción sin persona ni tiempo.',
              hy: '-ar (1-ին խոն.), -er (2-րդ խոն.), -ir (3-րդ խոն.)՝ անվանում է գործողությունը՝ առանց դեմքի ու ժամանակի։'
            },
            {
              es: 'habl-ar, com-er, viv-ir',
              hy: 'խոսել (habl + ar), ուտել (com + er), ապրել (viv + ir)'
            }
          ],
          [
            { es: 'Gerundio', hy: 'Ընթացք արտահայտող դերբայ' },
            {
              es: '-ando (verbos en -ar), -iendo / -yendo (verbos en -er/-ir): indica acción en desarrollo.',
              hy: '-ando (-ar բայերի համար), -iendo / -yendo (-er/-ir բայերի համար)՝ ցույց է տալիս ընթացքի մեջ գտնվող գործողություն։'
            },
            {
              es: 'habl-ando, com-iendo, le-yendo',
              hy: 'խոսելիս (habl + ando), ուտելիս (com + iendo), կարդալիս (le + yendo)'
            }
          ],
          [
            { es: 'Participio', hy: 'Անցյալ դերբայ' },
            {
              es: '-ado (verbos en -ar), -ido (verbos en -er/-ir): indica acción acabada o resultado.',
              hy: '-ado (-ar բայերի համար), -ido (-er/-ir բայերի համար)՝ ցույց է տալիս ավարտված գործողություն կամ արդյունք։'
            },
            {
              es: 'habl-ado, com-ido, viv-ido',
              hy: 'խոսած (habl + ado), կերած (com + ido), ապրած (viv + ido)'
            }
          ]
        ]
      },
      {
        type: 'p',
        es: 'Ejemplos de participios irregulares: hecho (de hacer), escrito (de escribir), dicho (de decir), visto (de ver), abierto (de abrir), puesto (de poner), roto (de romper).',
        hy: 'Անկանոն participio-ի օրինակներ՝ hecho (արված՝ hacer), escrito (գրված՝ escribir), dicho (ասված՝ decir), visto (տեսնված՝ ver), abierto (բացված՝ abrir), puesto (դրված՝ poner), roto (կոտրված՝ romper)։'
      },
      { type: 'sub', es: '12.5. La voz activa y la voz pasiva', hy: '12.5. Ներգործական և կրավորական սեռ' },
      {
        type: 'list',
        items: [
          { es: 'Voz activa: El sujeto realiza la acción.', hy: 'Ներգործական սեռ՝ ենթական կատարում է գործողությունը։' },
          { es: 'Ejemplo (voz activa): El profesor corrigió el examen.', hy: 'Ուսուցիչը ստուգեց քննությունը։' },
          { es: 'Voz pasiva: El sujeto recibe la acción (se forma con «ser» + participio + «por»).', hy: 'Կրավորական սեռ՝ ենթական կրում է գործողությունը (կազմվում է «ser» + անցյալ դերբայ + «por»-ով)։' },
          { es: 'Ejemplo (voz pasiva): El examen fue corregido por el profesor.', hy: 'Քննությունը ստուգվեց ուսուցչի կողմից։' }
        ]
      },
      { type: 'sub', es: '12.6. Aspecto perfectivo e imperfectivo', hy: '12.6. Կատարյալ և անկատար կերպ' },
      {
        type: 'list',
        items: [
          { es: 'Aspecto perfectivo: La acción se presenta como un hecho completo o delimitado. Ejemplo: Ayer jugué al fútbol.', hy: 'Կատարյալ կերպ՝ գործողությունը ներկայացվում է որպես ամբողջական կամ ավարտված իրադարձություն։ Օրինակ՝ Երեկ ես ֆուտբոլ խաղացի։' },
          { es: 'Aspecto imperfectivo: La acción se presenta en desarrollo, como habitual o sin destacar sus límites. Ejemplo: Antes jugaba al fútbol todos los días.', hy: 'Անկատար կերպ՝ գործողությունը ներկայացվում է ընթացքի մեջ կամ որպես սովորություն՝ առանց դրա ավարտն ընդգծելու։ Օրինակ՝ Առաջ ես ամեն օր ֆուտբոլ էի խաղում։' }
        ]
      },
      {
        type: 'table',
        headers: [
          { es: 'Tiempo verbal', hy: 'Բայի ժամանակ' },
          { es: 'Ejemplo y partes', hy: 'Օրինակ և կազմություն' },
          { es: 'Aspecto habitual en el análisis escolar', hy: 'Կերպը դպրոցական վերլուծության մեջ' }
        ],
        rows: [
          [
            { es: 'Presente', hy: 'Ներկա' },
            { es: 'Juego (jueg- + -o: 1.ª pers. sing. presente)', hy: 'Ես խաղում եմ (jueg- արմատ + -o ներկայի 1-ին դեմքի վերջավորություն)' },
            { es: 'Imperfectivo', hy: 'Անկատար' }
          ],
          [
            { es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար' },
            { es: 'Jugaba (jug- + -aba: acción pasada en proceso/hábito)', hy: 'Ես խաղում էի (jug- արմատ + -aba անցյալ անկատարի վերջավորություն)' },
            { es: 'Imperfectivo', hy: 'Անկատար' }
          ],
          [
            { es: 'Pretérito perfecto simple', hy: 'Անցյալ կատարյալ պարզ' },
            { es: 'Jugué (jugu- + -é: acción pasada terminada)', hy: 'Ես խաղացի (jugu- արմատ + -é ավարտված անցյալի վերջավորություն)' },
            { es: 'Perfectivo', hy: 'Կատարյալ' }
          ],
          [
            { es: 'Pretérito perfecto compuesto', hy: 'Անցյալ կատարյալ բաղադրյալ' },
            { es: 'He jugado (auxiliar «he» + participio «jugado»)', hy: 'Ես խաղացել եմ («he» օժանդակ բայ + «jugado» անցյալ դերբայ)' },
            { es: 'Perfecto / perfectivo', hy: 'Կատարյալ' }
          ],
          [
            { es: 'Pretérito pluscuamperfecto', hy: 'Անցյալ վաղակատար' },
            { es: 'Había jugado (auxiliar «había» + participio «jugado»)', hy: 'Ես խաղացել էի («había» օժանդակ բայ + «jugado» անցյալ դերբայ)' },
            { es: 'Perfecto, anterior a otra acción pasada', hy: 'Կատարյալ՝ մեկ այլ անցյալ գործողությունից առաջ' }
          ],
          [
            { es: 'Pretérito anterior', hy: 'Անցյալ նախակատար' },
            { es: 'Hube jugado (auxiliar «hube» + participio «jugado»)', hy: 'Ես արդեն խաղացել էի («hube» օժանդակ բայ + «jugado» անցյալ դերբայ)' },
            { es: 'Perfecto', hy: 'Կատարյալ' }
          ],
          [
            { es: 'Futuro simple', hy: 'Ապառնի պարզ' },
            { es: 'Jugaré (infinitivo «jugar» + -é de futuro)', hy: 'Ես կխաղամ («jugar» անորոշ ձև + -é ապառնիի վերջավորություն)' },
            { es: 'Imperfectivo', hy: 'Անկատար' }
          ],
          [
            { es: 'Futuro perfecto', hy: 'Ապառնի կատարյալ' },
            { es: 'Habré jugado (auxiliar «habré» + participio «jugado»)', hy: 'Ես արդեն խաղացած կլինեմ («habré» + «jugado» անցյալ դերբայ)' },
            { es: 'Perfecto', hy: 'Կատարյալ' }
          ],
          [
            { es: 'Condicional simple', hy: 'Պայմանական պարզ' },
            { es: 'Jugaría (infinitivo «jugar» + -ía de condicional)', hy: 'Ես կխաղայի («jugar» անորոշ ձև + -ía պայմանականի վերջավորություն)' },
            { es: 'Imperfectivo', hy: 'Անկատար' }
          ],
          [
            { es: 'Condicional compuesto', hy: 'Պայմանական բաղադրյալ' },
            { es: 'Habría jugado (auxiliar «habría» + participio «jugado»)', hy: 'Ես խաղացած կլինեի («habría» + «jugado» անցյալ դերբայ)' },
            { es: 'Perfecto', hy: 'Կատարյալ' }
          ]
        ]
      },
      {
        type: 'note',
        labelEs: 'Aclaración del cuaderno',
        labelHy: 'Տետրի պարզաբանում',
        es: 'En el cuaderno está escrito «imperfectivo» para «habían registrado». Sin embargo, el pluscuamperfecto expresa una acción anterior a otro momento del pasado. Por eso no debe confundirse con el pretérito imperfecto.',
        hy: 'Տետրում habían registrado բայի համար գրված է imperfectivo։ Սակայն pluscuamperfecto-ն արտահայտում է անցյալում մեկ այլ պահից առաջ կատարված գործողություն։ Այդ պատճառով այն չպետք է շփոթել pretérito imperfecto-ի հետ։'
      }
    ]
  },
  {
    id: 'tema-13',
    num: '13',
    es: '13. Las perífrasis verbales (PV)',
    hy: '13. Բայական կառույցներ (PV)',
    blocks: [
      {
        type: 'p',
        es: 'Una perífrasis verbal es una construcción formada por un verbo auxiliar (conjugado) + posible nexo (que, a, de) + un verbo en forma no personal (infinitivo, gerundio o participio) que funcionan como una unidad verbal.',
        hy: 'Բայական կառույցը կազմվում է խոնարհված օժանդակ բայից + հնարավոր կապակցող մասնիկից (que, a, de) + բայի անդեմ ձևից (infinitivo, gerundio կամ participio), որոնք միասին արտահայտում են մեկ բայական իմաստ։'
      },
      { type: 'sub', es: 'Perífrasis de infinitivo', hy: 'Անորոշ դերբայով բայական կառույցներ' },
      {
        type: 'table',
        headers: [
          { es: 'Construcción', hy: 'Կառույց' },
          { es: 'Partes de la estructura', hy: 'Կառույցի մասերը' },
          { es: 'Significado', hy: 'Նշանակություն' }
        ],
        rows: [
          [
            { es: 'Tener que estudiar', hy: 'Պետք է սովորել' },
            { es: 'tener (auxiliar) + que (nexo) + estudiar (infinitivo)', hy: 'tener (օժանդակ բայ) + que (կապակցող մասնիկ) + estudiar (անորոշ դերբայ)' },
            { es: 'Obligación', hy: 'Պարտավորություն' }
          ],
          [
            { es: 'Poder salir', hy: 'Կարողանալ դուրս գալ' },
            { es: 'poder (auxiliar) + salir (infinitivo, sin nexo)', hy: 'poder (օժանդակ բայ) + salir (անորոշ դերբայ՝ առանց կապակցող մասնիկի)' },
            { es: 'Posibilidad', hy: 'Հնարավորություն' }
          ],
          [
            { es: 'Ir a jugar', hy: 'Պատրաստվել խաղալու' },
            { es: 'ir (auxiliar) + a (preposición/nexo) + jugar (infinitivo)', hy: 'ir (օժանդակ բայ) + a (նախդիր/կապ) + jugar (անորոշ դերբայ)' },
            { es: 'Acción próxima', hy: 'Մոտալուտ գործողություն' }
          ],
          [
            { es: 'Empezar a correr', hy: 'Սկսել վազել' },
            { es: 'empezar (auxiliar) + a (nexo) + correr (infinitivo)', hy: 'empezar (օժանդակ բայ) + a (կապ) + correr (անորոշ դերբայ)' },
            { es: 'Inicio', hy: 'Սկիզբ' }
          ],
          [
            { es: 'Volver a intentar', hy: 'Կրկին փորձել' },
            { es: 'volver (auxiliar) + a (nexo) + intentar (infinitivo)', hy: 'volver (օժանդակ բայ) + a (կապ) + intentar (անորոշ դերբայ)' },
            { es: 'Repetición', hy: 'Կրկնություն' }
          ],
          [
            { es: 'Dejar de hablar', hy: 'Դադարել խոսել' },
            { es: 'dejar (auxiliar) + de (nexo) + hablar (infinitivo)', hy: 'dejar (օժանդակ բայ) + de (կապ) + hablar (անորոշ դերբայ)' },
            { es: 'Interrupción', hy: 'Դադարեցում' }
          ]
        ]
      },
      { type: 'sub', es: 'Perífrasis de gerundio', hy: 'Ընթացք արտահայտող դերբայով կառույցներ' },
      {
        type: 'table',
        headers: [
          { es: 'Construcción (haz clic para traducir)', hy: 'Կառույց և թարգմանություն' },
          { es: 'Partes de la estructura', hy: 'Կառույցի մասերը' }
        ],
        rows: [
          [
            { es: 'Estoy leyendo.', hy: 'Ես կարդում եմ (հիմա, ընթացքի մեջ)։' },
            { es: 'estoy (auxiliar «estar») + leyendo (gerundio de «leer»): acción en curso.', hy: 'estoy («estar» օժանդակ բայ) + leyendo («leer» բայի ընթացք արտահայտող դերբայ)՝ ընթացքի մեջ գտնվող գործողություն։' }
          ],
          [
            { es: 'Sigue estudiando.', hy: 'Նա շարունակում է սովորել։' },
            { es: 'sigue (auxiliar «seguir») + estudiando (gerundio de «estudiar»): continuidad.', hy: 'sigue («seguir» օժանդակ բայ) + estudiando («estudiar»-ի gerundio)՝ շարունակականություն։' }
          ],
          [
            { es: 'Lleva dos horas trabajando.', hy: 'Նա արդեն երկու ժամ աշխատում է։' },
            { es: 'lleva (auxiliar «llevar») + trabajando (gerundio de «trabajar»): duración acumulada.', hy: 'lleva («llevar» օժանդակ բայ) + trabajando («trabajar»-ի gerundio)՝ տևողություն։' }
          ],
          [
            { es: 'Va mejorando.', hy: 'Նա աստիճանաբար բարելավվում է։' },
            { es: 'va (auxiliar «ir») + mejorando (gerundio de «mejorar»): proceso gradual.', hy: 'va («ir» օժանդակ բայ) + mejorando («mejorar»-ի gerundio)՝ աստիճանական գործընթաց։' }
          ]
        ]
      },
      { type: 'sub', es: 'Construcciones de participio', hy: 'Անցյալ դերբայով կառույցներ' },
      {
        type: 'table',
        headers: [
          { es: 'Construcción (haz clic para traducir)', hy: 'Կառույց և թարգմանություն' },
          { es: 'Partes de la estructura', hy: 'Կառույցի մասերը' }
        ],
        rows: [
          [
            { es: 'Tengo preparadas las maletas.', hy: 'Ճամպրուկներս պատրաստել եմ։' },
            { es: 'tengo (auxiliar «tener») + preparadas (participio femenino plural concordado con «maletas»).', hy: 'tengo («tener» օժանդակ բայ) + preparadas (անցյալ դերբայ՝ իգական հոգնակի, համաձայնեցված «maletas»-ի հետ)։' }
          ],
          [
            { es: 'Llevo escritos tres capítulos.', hy: 'Արդեն երեք գլուխ գրել եմ։' },
            { es: 'llevo (auxiliar «llevar») + escritos (participio irregular masculino plural de «escribir»).', hy: 'llevo («llevar» օժանդակ բայ) + escritos («escribir» բայի անկանոն անցյալ դերբայ՝ արական հոգնակի)։' }
          ]
        ]
      }
    ]
  },
  {
    id: 'tema-14',
    num: '14',
    es: '14. Análisis completo de los verbos del examen',
    hy: '14. Քննության բայերի ամբողջական վերլուծություն',
    blocks: [
      { type: 'sub', es: '1. Sumergió', hy: '1. Ընկղմեց' },
      {
        type: 'table',
        headers: [{ es: 'Elemento', hy: 'Տարր' }, { es: 'Respuesta correcta y explicación', hy: 'Ճիշտ պատասխան և բացատրություն' }],
        rows: [
          [
            { es: 'Infinitivo', hy: 'Անորոշ ձև' },
            { es: 'Sumergir (raíz sumerg- + terminación -ir)', hy: 'Sumergir («ընկղմել»՝ sumerg- արմատ + -ir անորոշի վերջավորություն)' }
          ],
          [
            { es: 'Persona', hy: 'Դեմք' },
            { es: '3.ª persona (él/ella: marcada por la terminación -ió)', hy: '3-րդ դեմք (նա՝ ցույց է տալիս -ió վերջավորությունը)' }
          ],
          [
            { es: 'Número', hy: 'Թիվ' },
            { es: 'Singular (un solo sujeto)', hy: 'Եզակի թիվ (մեկ ենթակա)' }
          ],
          [
            { es: 'Tiempo', hy: 'Ժամանակ' },
            { es: 'Pretérito perfecto simple (acción pasada acabada: -ió)', hy: 'Անցյալ կատարյալ պարզ (ավարտված անցյալ գործողություն՝ -ió)' }
          ],
          [
            { es: 'Modo', hy: 'Եղանակ' },
            { es: 'Indicativo (expresa un hecho real)', hy: 'Սահմանական եղանակ (արտահայտում է իրական փաստ)' }
          ],
          [
            { es: 'Voz', hy: 'Սեռ' },
            { es: 'Activa (el sujeto realiza la acción)', hy: 'Ներգործական սեռ (ենթական ինքն է կատարում գործողությունը)' }
          ],
          [
            { es: 'Aspecto', hy: 'Կերպ' },
            { es: 'Perfectivo (acción presentada como completa)', hy: 'Կատարյալ կերպ (գործողությունը ներկայացվում է որպես ավարտված)' }
          ],
          [
            { es: 'Conjugación', hy: 'Խոնարհում' },
            { es: '3.ª conjugación (porque el infinitivo termina en -ir)', hy: '3-րդ խոնարհում (քանի որ անորոշ ձևն ավարտվում է -ir-ով)' }
          ]
        ]
      },
      {
        type: 'note',
        labelEs: 'Respuesta completa para el examen',
        labelHy: 'Ամբողջական պատասխան քննության համար',
        es: 'Sumergió: tercera persona del singular del pretérito perfecto simple de indicativo, voz activa, aspecto perfectivo, tercera conjugación.',
        hy: 'Sumergió՝ 3-րդ դեմք, եզակի թիվ, սահմանական եղանակի անցյալ կատարյալ պարզ ժամանակ, ներգործական սեռ, կատարյալ կերպ, 3-րդ խոնարհում։'
      },
      { type: 'sub', es: '2. Ceremonioso', hy: '2. Հանդիսավոր' },
      {
        type: 'list',
        items: [
          { es: 'Categoría gramatical: adjetivo calificativo (NO es verbo).', hy: 'Խոսքի մասը՝ որակական ածական (բայ չէ)։' },
          { es: 'Partes de la palabra: ceremoni- (LEX: de «ceremonia») + -os- (MDS: «lleno de, con abundancia de») + -o (MFG: masculino).', hy: 'Բառի մասնիկները՝ ceremoni- (արմատ՝ «արարողություն») + -os- (վերջածանց՝ «լի, հատկանիշով հարուստ») + -o (արական սեռ)։' },
          { es: 'Género y número: masculino singular.', hy: 'Սեռը և թիվը՝ արական, եզակի։' }
        ]
      },
      { type: 'sub', es: '3. Quiero conversar', hy: '3. Ուզում եմ զրուցել' },
      {
        type: 'table',
        headers: [{ es: 'Elemento', hy: 'Տարր' }, { es: 'Respuesta y explicación', hy: 'Պատասխան և բացատրություն' }],
        rows: [
          [
            { es: 'Verbo conjugado', hy: 'Խոնարհված բայ' },
            { es: 'Quiero (quie-r- + -o: 1.ª pers. sing.)', hy: 'Quiero («ուզում եմ»՝ -o վերջավորությամբ 1-ին դեմք եզակի)' }
          ],
          [
            { es: 'Infinitivo', hy: 'Անորոշ ձև' },
            { es: 'Querer (termina en -er)', hy: 'Querer («ուզել, սիրել»՝ ավարտվում է -er-ով)' }
          ],
          [
            { es: 'Persona', hy: 'Դեմք' },
            { es: '1.ª persona (yo)', hy: '1-ին դեմք (ես)' }
          ],
          [
            { es: 'Número', hy: 'Թիվ' },
            { es: 'Singular', hy: 'Եզակի թիվ' }
          ],
          [
            { es: 'Tiempo', hy: 'Ժամանակ' },
            { es: 'Presente (acción actual)', hy: 'Ներկա ժամանակ (ներկա պահին կատարվող)' }
          ],
          [
            { es: 'Modo', hy: 'Եղանակ' },
            { es: 'Indicativo', hy: 'Սահմանական եղանակ' }
          ],
          [
            { es: 'Voz', hy: 'Սեռ' },
            { es: 'Activa', hy: 'Ներգործական սեռ' }
          ],
          [
            { es: 'Aspecto', hy: 'Կերպ' },
            { es: 'Imperfectivo', hy: 'Անկատար կերպ' }
          ],
          [
            { es: 'Conjugación de querer', hy: 'Querer-ի խոնարհումը' },
            { es: '2.ª conjugación (-er)', hy: '2-րդ խոնարհում (-er վերջավորությամբ)' }
          ],
          [
            { es: 'Conversar', hy: 'Conversar' },
            { es: 'Infinitivo, 1.ª conjugación (convers- + -ar)', hy: 'Անորոշ դերբայ («զրուցել»), 1-ին խոնարհում (-ar)' }
          ]
        ]
      },
      {
        type: 'p',
        es: 'Según el análisis escolar aplicado en la foto del examen: PV de infinitivo.',
        hy: 'Ըստ լուսանկարում կիրառված դպրոցական վերլուծության՝ PV de infinitivo։'
      },
      { type: 'sub', es: '4. Podía saltarse', hy: '4. Կարող էր բաց թողնել' },
      {
        type: 'table',
        headers: [{ es: 'Elemento', hy: 'Տարր' }, { es: 'Respuesta y explicación', hy: 'Պատասխան և բացատրություն' }],
        rows: [
          [
            { es: 'Tipo', hy: 'Տեսակ' },
            { es: 'Perífrasis verbal de infinitivo (poder + infinitivo)', hy: 'Անորոշ դերբայով բայական կառույց (poder + infinitivo)' }
          ],
          [
            { es: 'Verbo auxiliar', hy: 'Օժանդակ բայ' },
            { es: 'Podía (pod- + -ía: imperfecto de indicativo)', hy: 'Podía («կարող էր / կարող էի»՝ pod- արմատ + -ía անցյալ անկատարի վերջավորություն)' }
          ],
          [
            { es: 'Infinitivo del auxiliar', hy: 'Օժանդակ բայի անորոշ ձև' },
            { es: 'Poder (termina en -er)', hy: 'Poder («կարողանալ»՝ ավարտվում է -er-ով)' }
          ],
          [
            { es: 'Persona', hy: 'Դեմք' },
            { es: '1.ª o 3.ª persona (yo podía / él, ella podía)', hy: '1-ին կամ 3-րդ դեմք (ես կարող էի / նա կարող էր — ձևերը նույնն են)' }
          ],
          [
            { es: 'Número', hy: 'Թիվ' },
            { es: 'Singular', hy: 'Եզակի թիվ' }
          ],
          [
            { es: 'Tiempo', hy: 'Ժամանակ' },
            { es: 'Pretérito imperfecto (terminación -ía)', hy: 'Անցյալ անկատար (-ía վերջավորությամբ)' }
          ],
          [
            { es: 'Modo', hy: 'Եղանակ' },
            { es: 'Indicativo', hy: 'Սահմանական եղանակ' }
          ],
          [
            { es: 'Voz', hy: 'Սեռ' },
            { es: 'Activa', hy: 'Ներգործական սեռ' }
          ],
          [
            { es: 'Aspecto', hy: 'Կերպ' },
            { es: 'Imperfectivo', hy: 'Անկատար կերպ' }
          ],
          [
            { es: 'Conjugación de poder', hy: 'Poder-ի խոնարհումը' },
            { es: '2.ª conjugación (-er)', hy: '2-րդ խոնարհում (-er)' }
          ],
          [
            { es: 'Saltarse', hy: 'Saltarse' },
            { es: 'Infinitivo «saltar» (1.ª conjugación, -ar) + pronombre «se»', hy: '«Saltar» անորոշ դերբայ (1-ին խոնարհում՝ -ar) + «se» դերանուն' }
          ],
          [
            { es: 'Se', hy: 'Se մասնիկը' },
            { es: 'Pronombre personal átono unido al final del infinitivo (enclítico)', hy: 'Անշեշտ անձնական դերանուն՝ միացված անորոշ դերբայի վերջին (saltar + se)' }
          ]
        ]
      },
      { type: 'sub', es: '5. Deseo hablar', hy: '5. Ցանկանում եմ խոսել' },
      {
        type: 'table',
        headers: [{ es: 'Elemento', hy: 'Տարր' }, { es: 'Respuesta y explicación', hy: 'Պատասխան և բացատրություն' }],
        rows: [
          [
            { es: 'Verbo conjugado', hy: 'Խոնարհված բայ' },
            { es: 'Deseo (dese- + -o: 1.ª pers. sing. presente)', hy: 'Deseo («ցանկանում եմ»՝ dese- արմատ + -o ներկայի 1-ին դեմքի վերջավորություն)' }
          ],
          [
            { es: 'Infinitivo', hy: 'Անորոշ ձև' },
            { es: 'Desear (termina en -ar)', hy: 'Desear («ցանկանալ»՝ ավարտվում է -ar-ով)' }
          ],
          [
            { es: 'Persona', hy: 'Դեմք' },
            { es: '1.ª persona (yo)', hy: '1-ին դեմք (ես)' }
          ],
          [
            { es: 'Número', hy: 'Թիվ' },
            { es: 'Singular', hy: 'Եզակի թիվ' }
          ],
          [
            { es: 'Tiempo', hy: 'Ժամանակ' },
            { es: 'Presente', hy: 'Ներկա ժամանակ' }
          ],
          [
            { es: 'Modo', hy: 'Եղանակ' },
            { es: 'Indicativo', hy: 'Սահմանական եղանակ' }
          ],
          [
            { es: 'Voz', hy: 'Սեռ' },
            { es: 'Activa', hy: 'Ներգործական սեռ' }
          ],
          [
            { es: 'Aspecto', hy: 'Կերպ' },
            { es: 'Imperfectivo', hy: 'Անկատար կերպ' }
          ],
          [
            { es: 'Conjugación de desear', hy: 'Desear-ի խոնարհումը' },
            { es: '1.ª conjugación (-ar)', hy: '1-ին խոնարհում (-ar)' }
          ],
          [
            { es: 'Hablar', hy: 'Hablar' },
            { es: 'Infinitivo, 1.ª conjugación (habl- + -ar)', hy: 'Անորոշ դերբայ («խոսել»), 1-ին խոնարհում (-ar)' }
          ]
        ]
      },
      { type: 'sub', es: '6. Estoy leyendo', hy: '6. Կարդում եմ' },
      {
        type: 'table',
        headers: [{ es: 'Elemento', hy: 'Տարր' }, { es: 'Respuesta y explicación', hy: 'Պատասխան և բացատրություն' }],
        rows: [
          [
            { es: 'Tipo', hy: 'Տեսակ' },
            { es: 'Perífrasis verbal de gerundio (estar + gerundio: acción en desarrollo)', hy: 'Ընթացք արտահայտող դերբայով բայական կառույց (estar + gerundio՝ հիմա ընթացող գործողություն)' }
          ],
          [
            { es: 'Verbo auxiliar', hy: 'Օժանդակ բայ' },
            { es: 'Estoy (1.ª pers. sing. irregular de «estar»)', hy: 'Estoy («estar» օժանդակ բայի ներկայի 1-ին դեմքի անկանոն ձևը)' }
          ],
          [
            { es: 'Infinitivo del auxiliar', hy: 'Օժանդակ բայի անորոշ ձև' },
            { es: 'Estar (termina en -ar)', hy: 'Estar («լինել / գտնվել»՝ ավարտվում է -ar-ով)' }
          ],
          [
            { es: 'Persona', hy: 'Դեմք' },
            { es: '1.ª persona (yo)', hy: '1-ին դեմք (ես)' }
          ],
          [
            { es: 'Número', hy: 'Թիվ' },
            { es: 'Singular', hy: 'Եզակի թիվ' }
          ],
          [
            { es: 'Tiempo', hy: 'Ժամանակ' },
            { es: 'Presente', hy: 'Ներկա ժամանակ' }
          ],
          [
            { es: 'Modo', hy: 'Եղանակ' },
            { es: 'Indicativo', hy: 'Սահմանական եղանակ' }
          ],
          [
            { es: 'Voz', hy: 'Սեռ' },
            { es: 'Activa', hy: 'Ներգործական սեռ' }
          ],
          [
            { es: 'Aspecto', hy: 'Կերպ' },
            { es: 'Imperfectivo', hy: 'Անկատար կերպ' }
          ],
          [
            { es: 'Conjugación de estar', hy: 'Estar-ի խոնարհումը' },
            { es: '1.ª conjugación (-ar)', hy: '1-ին խոնարհում (-ar)' }
          ],
          [
            { es: 'Leyendo', hy: 'Leyendo' },
            { es: 'Gerundio del verbo «leer» (raíz le- + terminación -yendo)', hy: '«Leer» («կարդալ») բայի gerundio ձևը՝ le- արմատ + -yendo վերջավորություն' }
          ],
          [
            { es: 'Conjugación de leer', hy: 'Leer-ի խոնարհումը' },
            { es: '2.ª conjugación (-er)', hy: '2-րդ խոնարհում (-er)' }
          ]
        ]
      },
      {
        type: 'note',
        labelEs: 'Atención (Nueva gramática de la lengua española)',
        labelHy: 'Ուշադրություն (NGLE)',
        es: 'En el examen, el profesor aceptó «quiero conversar» y «deseo hablar» como PV de infinitivo. Según un análisis gramatical más estricto, «querer + infinitivo» puede considerarse una construcción semiperifrástica y «desear + infinitivo» no suele considerarse una verdadera perífrasis verbal. Es importante conocer esta diferencia, pero también atender a los criterios del profesor.',
        hy: 'Քննության մեջ ուսուցիչն ընդունել է quiero conversar և deseo hablar կառույցները որպես PV de infinitivo։ Ավելի խիստ քերականական վերլուծության համաձայն՝ querer + infinitivo-ն կարող է համարվել կիսապերիֆրազային կառույց, իսկ desear + infinitivo-ն սովորաբար չի համարվում իսկական perífrasis verbal։ Այս տարբերությունը կարևոր է իմանալ, սակայն դպրոցական քննության համար պետք է հասկանալ նաև ուսուցչի պահանջները։'
      }
    ]
  },
  {
    id: 'tema-15',
    num: '15',
    es: '15. Sinónimos y antónimos',
    hy: '15. Հոմանիշներ և հականիշներ',
    blocks: [
      {
        type: 'p',
        es: 'Este tema también aparece en las fotos del cuaderno.',
        hy: 'Այս թեման նույնպես երևում է տետրի լուսանկարներում։'
      },
      {
        type: 'list',
        items: [
          { es: 'Sinónimos: Son palabras que tienen un significado igual o parecido.', hy: 'Հոմանիշները նույն կամ մոտ իմաստ ունեցող բառերն են։' },
          { es: 'Antónimos: Son palabras que tienen significados opuestos.', hy: 'Հականիշները հակառակ իմաստ ունեցող բառերն են։' }
        ]
      },
      {
        type: 'table',
        headers: [
          { es: 'Palabra', hy: 'Բառ' },
          { es: 'Sinónimo', hy: 'Հոմանիշ' },
          { es: 'Antónimo', hy: 'Հականիշ' }
        ],
        rows: [
          [{ es: 'Feliz', hy: 'Երջանիկ' }, { es: 'Alegre', hy: 'Ուրախ' }, { es: 'Triste', hy: 'Տխուր' }],
          [{ es: 'Rápido', hy: 'Արագ' }, { es: 'Veloz', hy: 'Արագաշարժ' }, { es: 'Lento', hy: 'Դանդաղ' }],
          [{ es: 'Bonito', hy: 'Գեղեցիկ' }, { es: 'Hermoso', hy: 'Չքնաղ' }, { es: 'Feo', hy: 'Տգեղ' }],
          [{ es: 'Fácil', hy: 'Հեշտ' }, { es: 'Sencillo', hy: 'Պարզ' }, { es: 'Difícil', hy: 'Դժվար' }],
          [{ es: 'Grande', hy: 'Մեծ' }, { es: 'Enorme', hy: 'Հսկայական' }, { es: 'Pequeño', hy: 'Փոքր' }],
          [{ es: 'Valiente', hy: 'Քաջ' }, { es: 'Corajudo', hy: 'Արի' }, { es: 'Cobarde', hy: 'Վախկոտ' }],
          [{ es: 'Cerca', hy: 'Մոտ' }, { es: 'Próximo', hy: 'Մերձակա' }, { es: 'Lejos', hy: 'Հեռու' }],
          [{ es: 'Antiguo', hy: 'Հին' }, { es: 'Viejo', hy: 'Հնացած' }, { es: 'Moderno', hy: 'Ժամանակակից' }],
          [{ es: 'Empezar', hy: 'Սկսել' }, { es: 'Comenzar', hy: 'Սկզբնավորել' }, { es: 'Terminar', hy: 'Ավարտել' }],
          [{ es: 'Frío', hy: 'Ցուրտ' }, { es: 'Helado', hy: 'Սառցե' }, { es: 'Caliente', hy: 'Տաք' }]
        ]
      }
    ]
  },
  {
    id: 'tema-16',
    num: '16',
    es: '16. Ortografía y acentuación',
    hy: '16. Ուղղագրություն և շեշտադրություն',
    blocks: [
      {
        type: 'p',
        es: 'En la foto del examen muchas palabras aparecen corregidas en rojo precisamente por la acentuación. Por ello conviene repasar estas reglas:',
        hy: 'Քննության լուսանկարում բազմաթիվ բառեր կարմիրով ուղղված են հենց շեշտադրության պատճառով։ Այս պատճառով խորհուրդ է տրվում կրկնել նաև հետևյալ կանոնները։'
      },
      {
        type: 'table',
        headers: [
          { es: 'Tipo', hy: 'Տեսակ' },
          { es: 'Regla', hy: 'Կանոն' },
          { es: 'Ejemplos y por qué llevan tilde', hy: 'Օրինակներ և շեշտանշանի պատճառը' }
        ],
        rows: [
          [
            { es: 'Agudas', hy: 'Վերջնաշեշտ' },
            { es: 'La sílaba tónica es la última. Llevan tilde principalmente cuando terminan en vocal, -n o -s.', hy: 'Շեշտը վերջին վանկի վրա է։ Շեշտանշան են ստանում հիմնականում ձայնավորով, n կամ s-ով ավարտվելիս։' },
            {
              es: 'a-vión (acaba en -n), Pa-rís (acaba en -s), in-for-ma-ción (acaba en -n).',
              hy: 'avión («ինքնաթիռ», ավարտվում է -n-ով), París («Փարիզ», -s-ով), información («տեղեկություն», -n-ով)։'
            }
          ],
          [
            { es: 'Llanas', hy: 'Նախավերջնաշեշտ' },
            { es: 'La sílaba tónica es la penúltima. Llevan tilde cuando NO terminan en vocal, -n ni -s.', hy: 'Շեշտը նախավերջին վանկի վրա է։ Շեշտանշան են ստանում, եթե հիմնականում չեն ավարտվում ձայնավորով, n կամ s-ով։' },
            {
              es: 'fá-cil (acaba en -l), di-fí-cil (acaba en -l), ár-bol (acaba en -l).',
              hy: 'fácil («հեշտ», ավարտվում է -l-ով), difícil («դժվար», -l-ով), árbol («ծառ», -l-ով) — չեն ավարտվում ձայնավորով, n կամ s-ով։'
            }
          ],
          [
            { es: 'Esdrújulas', hy: 'Երրորդվանկաշեշտ' },
            { es: 'La sílaba tónica es la antepenúltima. Llevan tilde siempre.', hy: 'Շեշտը վերջից երրորդ վանկի վրա է։ Միշտ ունեն շեշտանշան։' },
            {
              es: 'có-di-go, mi-cró-fo-no, gra-má-ti-ca (siempre llevan tilde).',
              hy: 'código («կոդ»), micrófono («խոսափող»), gramática («քերականություն») — միշտ ստանում են շեշտանշան։'
            }
          ],
          [
            { es: 'Sobresdrújulas', hy: 'Նախաերրորդվանկաշեշտ' },
            { es: 'La sílaba tónica es anterior a la antepenúltima. Llevan tilde siempre.', hy: 'Շեշտը վերջից երրորդ վանկից ավելի առաջ է։ Միշտ ունեն շեշտանշան։' },
            {
              es: 'ex-plí-ca-me-lo (explica + me + lo), dí-ga-se-lo (diga + se + lo).',
              hy: 'explícamelo («բացատրի՛ր դա ինձ»՝ explica + me + lo), dígaselo («ասե՛ք դա նրան»՝ diga + se + lo) — միշտ ստանում են շեշտանշան։'
            }
          ]
        ]
      },
      { type: 'sub', es: 'Palabras importantes del examen', hy: 'Քննության կարևոր բառերը' },
      {
        type: 'table',
        headers: [
          { es: 'Palabra correcta', hy: 'Ճիշտ ուղղագրություն' },
          { es: '¿Por qué lleva tilde?', hy: 'Ինչո՞ւ է շեշտանշան դրվում' }
        ],
        rows: [
          [{ es: 'Comunicación', hy: 'Հաղորդակցություն' }, { es: 'Aguda terminada en -n (co-mu-ni-ca-CIÓN).', hy: 'Վերջնաշեշտ բառ է, որն ավարտվում է -n տառով։' }],
          [{ es: 'Información', hy: 'Տեղեկություն' }, { es: 'Aguda terminada en -n (in-for-ma-CIÓN).', hy: 'Վերջնաշեշտ բառ է, որն ավարտվում է -n տառով։' }],
          [{ es: 'Avión', hy: 'Ինքնաթիռ' }, { es: 'Aguda terminada en -n (a-VIÓN).', hy: 'Վերջնաշեշտ բառ է, որն ավարտվում է -n տառով։' }],
          [{ es: 'París', hy: 'Փարիզ' }, { es: 'Aguda terminada en -s (Pa-RÍS).', hy: 'Վերջնաշեշտ բառ է, որն ավարտվում է -s տառով։' }],
          [{ es: 'Micrófono', hy: 'Խոսափող' }, { es: 'Esdrújula (mi-CRÓ-fo-no): siempre lleva tilde.', hy: 'Երրորդվանկաշեշտ է (mi-CRÓ-fo-no)՝ միշտ ունի շեշտանշան։' }],
          [{ es: 'Código', hy: 'Կոդ' }, { es: 'Esdrújula (CÓ-di-go): siempre lleva tilde.', hy: 'Երրորդվանկաշեշտ է (CÓ-di-go)՝ միշտ ունի շեշտանշան։' }],
          [{ es: 'Función', hy: 'Գործառույթ' }, { es: 'Aguda terminada en -n (fun-CIÓN).', hy: 'Վերջնաշեշտ բառ է, որն ավարտվում է -n տառով։' }],
          [{ es: 'Lingüística', hy: 'Լեզվաբանական' }, { es: 'Esdrújula (lin-GÜÍS-ti-ca); la diéresis «ü» indica que la u se pronuncia.', hy: 'Երրորդվանկաշեշտ է (միշտ շեշտանշանով), իսկ «ü» երկու կետը ցույց է տալիս, որ «u» տառը կարդացվում է։' }],
          [{ es: 'Justificación', hy: 'Հիմնավորում' }, { es: 'Aguda terminada en -n (jus-ti-fi-ca-CIÓN).', hy: 'Վերջնաշեշտ բառ է, որն ավարտվում է -n տառով։' }],
          [{ es: 'Acción', hy: 'Գործողություն' }, { es: 'Aguda terminada en -n (ac-CIÓN).', hy: 'Վերջնաշեշտ բառ է, որն ավարտվում է -n տառով։' }],
          [{ es: 'Metafísicas', hy: 'Մետաֆիզիկական' }, { es: 'Esdrújula (me-ta-FÍ-si-cas): siempre lleva tilde.', hy: 'Երրորդվանկաշեշտ է (me-ta-FÍ-si-cas)՝ միշտ ունի շեշտանշան։' }],
          [{ es: 'Difícilmente', hy: 'Դժվարությամբ' }, { es: 'Adverbio en -mente: conserva la tilde del adjetivo «difícil» (llana en -l).', hy: '-mente վերջածանցով մակբայը պահպանում է «difícil» ածականի շեշտանշանը։' }],
          [{ es: 'Sumergió', hy: 'Ընկղմեց' }, { es: 'Aguda terminada en vocal -o (su-mer-GIÓ).', hy: 'Վերջնաշեշտ բառ է, որն ավարտվում է ձայնավորով (-o)։' }],
          [{ es: 'Podía', hy: 'Կարող էր' }, { es: 'Hiato de vocal cerrada tónica «í» + abierta «a» (po-DÍ-a): siempre lleva tilde.', hy: 'Շեշտված «í» + բաց «a» հիատուս (po-DÍ-a)՝ միշտ ստանում է շեշտանշան։' }],
          [{ es: 'Aterrizará', hy: 'Վայրէջք կկատարի' }, { es: 'Aguda terminada en vocal -a (a-te-rri-za-RÁ).', hy: 'Վերջնաշեշտ բառ է, որն ավարտվում է ձայնավորով (-a)։' }]
        ]
      }
    ]
  }
];
