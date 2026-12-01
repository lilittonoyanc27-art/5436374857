export const SIMULACRO_1 = {
  id: 'sim-1',
  titleEs: 'Simulacro de examen 1 — Estructura 1.º ESO',
  titleHy: 'Փորձնական քննություն 1 — 1.º ESO կառուցվածքով',
  introEs: 'Simulacro completo con 7 bloques (A–G), puntuación máxima de 10 puntos y botón «Ver respuesta» en cada bloque.',
  introHy: 'Ամբողջական փորձնական քննություն՝ 7 բաժնով (A–G), առավելագույնը 10 միավոր և յուրաքանչյուր բաժնում «Տեսնել պատասխանը» կոճակով։',
  parts: [
    {
      id: 's1-a',
      code: 'A',
      titleEs: 'A. Funciones del lenguaje',
      titleHy: 'A. Լեզվի գործառույթները',
      maxPoints: 1.5,
      promptEs: 'Identifica la función del lenguaje y justifica tu respuesta.',
      promptHy: 'Որոշի՛ր լեզվի գործառույթը և հիմնավորի՛ր պատասխանդ։',
      questions: [
        { es: '1. El tren sale a las nueve de la mañana.', hy: '1. Գնացքը մեկնում է առավոտյան ժամը իննին։' },
        { es: '2. ¡Estoy muy orgulloso de mi equipo!', hy: '2. Ես շատ հպարտ եմ իմ թիմով։' },
        { es: '3. Por favor, abre la ventana.', hy: '3. Խնդրում եմ բացի՛ր պատուհանը։' },
        { es: '4. ¿Me escuchas bien?', hy: '4. Լավ լսո՞ւմ ես ինձ։' },
        { es: '5. «Rápido» es un adjetivo.', hy: '5. «Rápido»-ն ածական է։' },
        { es: '6. Tus ojos son dos estrellas.', hy: '6. Քո աչքերը երկու աստղ են։' }
      ],
      answers: [
        { es: '1. Referencial: transmite información objetiva sobre un horario.', hy: '1. Տեղեկատվական՝ փոխանցում է օբյեկտիվ տեղեկություն ժամանակացույցի մասին։' },
        { es: '2. Expresiva: el emisor manifiesta su sentimiento de orgullo.', hy: '2. Զգացական՝ խոսողն արտահայտում է հպարտության զգացում։' },
        { es: '3. Apelativa: el emisor pide al receptor que realice una acción.', hy: '3. Ներգործող՝ խոսողը խնդրում է կատարել գործողություն։' },
        { es: '4. Fática: comprueba si el canal de comunicación funciona correctamente.', hy: '4. Կապ հաստատող՝ ստուգում է, արդյոք կապը ճիշտ է գործում։' },
        { es: '5. Metalingüística: utiliza la lengua para explicar una categoría gramatical.', hy: '5. Մետալեզվական՝ լեզուն բացատրում է քերականական հասկացություն։' },
        { es: '6. Poética: utiliza una metáfora para embellecer el mensaje.', hy: '6. Գեղարվեստական՝ օգտագործում է փոխաբերություն խոսքը գեղեցկացնելու համար։' }
      ]
    },
    {
      id: 's1-b',
      code: 'B',
      titleEs: 'B. Modalidades oracionales',
      titleHy: 'B. Նախադասությունների տեսակները',
      maxPoints: 1.0,
      promptEs: 'Indica la modalidad de cada oración.',
      promptHy: 'Որոշի՛ր յուրաքանչյուր նախադասության տեսակը։',
      questions: [
        { es: '1. Mañana tenemos un examen.', hy: '1. Վաղը քննություն ունենք։' },
        { es: '2. ¿Dónde está mi mochila?', hy: '2. Որտե՞ղ է իմ ուսապարկը։' },
        { es: '3. ¡Qué alegría verte!', hy: '3. Ի՜նչ ուրախություն քեզ տեսնելը։' },
        { es: '4. No hables durante la clase.', hy: '4. Մի՛ խոսիր դասի ժամանակ։' },
        { es: '5. Ojalá ganemos el partido.', hy: '5. Երանի՜ հաղթենք խաղը։' },
        { es: '6. Quizás Pedro llegue tarde.', hy: '6. Գուցե Պեդրոն ուշանա։' }
      ],
      answers: [
        { es: '1. Enunciativa afirmativa (informa sobre un hecho).', hy: '1. Պատմողական հաստատական։' },
        { es: '2. Interrogativa (formula una pregunta).', hy: '2. Հարցական։' },
        { es: '3. Exclamativa (expresa alegría/emoción).', hy: '3. Բացականչական։' },
        { es: '4. Exhortativa o imperativa (expresa una prohibición).', hy: '4. Հրամայական (արգելք)։' },
        { es: '5. Desiderativa (expresa un deseo).', hy: '5. Ցանկության արտահայտում։' },
        { es: '6. Dubitativa (expresa duda o posibilidad).', hy: '6. Կասկածական։' }
      ]
    },
    {
      id: 's1-c',
      code: 'C',
      titleEs: 'C. Análisis verbal',
      titleHy: 'C. Բայերի ձևաբանական վերլուծություն',
      maxPoints: 1.5,
      promptEs: 'Analiza morfológicamente las siguientes formas verbales.',
      promptHy: 'Կատարի՛ր բայերի ձևաբանական ամբողջական վերլուծություն։',
      questions: [
        { es: '1. Escribió.', hy: '1. Գրեց։' },
        { es: '2. Comíamos.', hy: '2. Ուտում էինք։' },
        { es: '3. Estoy estudiando.', hy: '3. Սովորում եմ (հիմա)։' },
        { es: '4. Podía correr.', hy: '4. Կարող էր վազել։' },
        { es: '5. Habían terminado.', hy: '5. Ավարտել էին։' }
      ],
      answers: [
        { es: '1. Escribió: 3.ª pers. singular, pretérito perfecto simple de indicativo, voz activa, aspecto perfectivo, 3.ª conjugación (escribir).', hy: '1. Escribió՝ 3-րդ դեմք եզակի, անցյալ կատարյալ պարզ, սահմանական, ներգործական, կատարյալ կերպ, 3-րդ խոնարհում։' },
        { es: '2. Comíamos: 1.ª pers. plural, pretérito imperfecto de indicativo, voz activa, aspecto imperfectivo, 2.ª conjugación (comer).', hy: '2. Comíamos՝ 1-ին դեմք հոգնակի, անցյալ անկատար, սահմանական, ներգործական, անկատար կերպ, 2-րդ խոնարհում։' },
        { es: '3. Estoy estudiando: perífrasis verbal de gerundio. «Estoy»: 1.ª pers. sing., presente de indicativo, voz activa, imperfectivo, 1.ª conj. (estar) + «estudiando»: gerundio de estudiar (1.ª conj.).', hy: '3. Estoy estudiando՝ ընթացքի բայական կառույց (PV de gerundio)։' },
        { es: '4. Podía correr: perífrasis verbal de infinitivo. «Podía»: 1.ª o 3.ª pers. sing., pretérito imperfecto de indicativo, voz activa, imperfectivo, 2.ª conj. (poder) + «correr»: infinitivo (2.ª conj.).', hy: '4. Podía correr՝ անորոշ դերբայով բայական կառույց (PV de infinitivo)։' },
        { es: '5. Habían terminado: 3.ª pers. plural, pretérito pluscuamperfecto de indicativo, voz activa, aspecto perfecto/perfectivo, 1.ª conjugación (terminar).', hy: '5. Habían terminado՝ 3-րդ դեմք հոգնակի, վաղակատար անցյալ, սահմանական, ներգործական, կատարյալ կերպ, 1-ին խոնարհում։' }
      ]
    },
    {
      id: 's1-d',
      code: 'D',
      titleEs: 'D. Determinantes, pronombres y adverbios',
      titleHy: 'D. Որոշիչներ, դերանուններ և մակբայներ',
      maxPoints: 1.5,
      promptEs: 'Rodea los determinantes, subraya los pronombres y encuadra los adverbios.',
      promptHy: 'Շրջանի մեջ վերցրո՛ւ որոշիչները, ընդգծի՛ր դերանունները և քառակուսու մեջ վերցրո՛ւ մակբայները։',
      questions: [
        { es: '1. Mi hermano llegó ayer y me llamó.', hy: '1. Եղբայրս երեկ ժամանեց և զանգեց ինձ։' },
        { es: '2. Ella compró dos camisetas muy bonitas.', hy: '2. Նա երկու շատ գեղեցիկ շապիկ գնեց։' },
        { es: '3. Aquí puedes encontrar tu libro.', hy: '3. Այստեղ կարող ես գտնել քո գիրքը։' },
        { es: '4. Nosotros vivimos bastante lejos del colegio.', hy: '4. Մենք բավականին հեռու ենք ապրում դպրոցից։' }
      ],
      answers: [
        { es: '1. Determinante: «Mi» (posesivo). Adverbio: «ayer» (tiempo). Pronombre: «me» (personal átono).', hy: '1. Որոշիչ՝ Mi · Մակբայ՝ ayer · Դերանուն՝ me։' },
        { es: '2. Pronombre: «Ella» (personal). Determinante: «dos» (numeral). Adverbio: «muy» (cantidad).', hy: '2. Դերանուն՝ Ella · Որոշիչ՝ dos · Մակբայ՝ muy։' },
        { es: '3. Adverbio: «Aquí» (lugar). Determinante: «tu» (posesivo).', hy: '3. Մակբայ՝ Aquí · Որոշիչ՝ tu։' },
        { es: '4. Pronombre: «Nosotros» (personal). Adverbios: «bastante» (cantidad), «lejos» (lugar). Determinante: «el» en «del» (artículo contracto de + el).', hy: '4. Դերանուն՝ Nosotros · Մակբայներ՝ bastante, lejos · Հոդ՝ el (del-ի մեջ)։' }
      ]
    },
    {
      id: 's1-e',
      code: 'E',
      titleEs: 'E. Lexemas y morfemas',
      titleHy: 'E. Բառարմատներ և ձևույթներ',
      maxPoints: 2.0,
      promptEs: 'Divide las palabras en lexemas y morfemas e indica su tipo de formación.',
      promptHy: 'Բաժանի՛ր բառերն արմատների և ձևույթների, ապա որոշի՛ր բառակազմության տեսակը։',
      questions: [
        { es: '1. Desleal · 2. Floristas · 3. Lavaplatos · 4. Enrojecer · 5. Niñas · 6. Difícilmente · 7. Intercontinental.', hy: 'Բաժանել մասերի և նշել՝ simple, derivada, compuesta, թե parasintética։' }
      ],
      answers: [
        { es: '1. Desleal: des (MDP) + leal (LEX) → Derivada.', hy: '1. Ածանցավոր (derivada)։' },
        { es: '2. Floristas: flor (LEX) + ista (MDS) + s (MFN) → Derivada.', hy: '2. Ածանցավոր (derivada)։' },
        { es: '3. Lavaplatos: lava (base léxica 1) + platos (base léxica 2) → Compuesta.', hy: '3. Բարդ (compuesta)։' },
        { es: '4. Enrojecer: en (MDP) + roj (LEX) + ecer (MDS*) → Parasintética (prefijo y sufijo simultáneos).', hy: '4. Պարասինթետիկ (parasintética)։' },
        { es: '5. Niñas: niñ (LEX) + a (MFG) + s (MFN) → Simple.', hy: '5. Պարզ (simple)։' },
        { es: '6. Difícilmente: difícil (LEX) + mente (MDS) → Derivada.', hy: '6. Ածանցավոր (derivada)։' },
        { es: '7. Intercontinental: inter (MDP) + continent (LEX) + al (MDS) → Derivada (existe «continental»).', hy: '7. Ածանցավոր (derivada), քանի որ գոյություն ունի continental բառը։' }
      ]
    },
    {
      id: 's1-f',
      code: 'F',
      titleEs: 'F. Nexos',
      titleHy: 'F. Կապակցող բառեր',
      maxPoints: 0.5,
      promptEs: 'Identifica el nexo y su tipo.',
      promptHy: 'Գտի՛ր կապակցող բառը և որոշի՛ր դրա տեսակը։',
      questions: [
        { es: '1. Quiero salir, pero estoy cansado.', hy: '1. Ուզում եմ դուրս գալ, բայց հոգնած եմ։' },
        { es: '2. No fui al colegio porque estaba enfermo.', hy: '2. Դպրոց չգնացի, որովհետև հիվանդ էի։' },
        { es: '3. ¿Quieres agua o zumo?', hy: '3. Ջո՞ւր ես ուզում, թե՞ հյութ։' },
        { es: '4. Estaba lloviendo, por eso no salimos.', hy: '4. Անձրև էր գալիս, այդ պատճառով դուրս չեկանք։' },
        { es: '5. Si estudias, aprobarás.', hy: '5. Եթե սովորես, կհանձնես։' }
      ],
      answers: [
        { es: '1. «pero» — Nexo adversativo.', hy: '1. Հակադրական։' },
        { es: '2. «porque» — Nexo causal.', hy: '2. Պատճառական։' },
        { es: '3. «o» — Nexo disyuntivo.', hy: '3. Բաժանարար։' },
        { es: '4. «por eso» — Nexo consecutivo.', hy: '4. Հետևանքային։' },
        { es: '5. «si» — Nexo condicional.', hy: '5. Պայմանական։' }
      ]
    },
    {
      id: 's1-g',
      code: 'G',
      titleEs: 'G. Situación comunicativa',
      titleHy: 'G. Հաղորդակցման իրավիճակ',
      maxPoints: 2.0,
      promptEs: 'Escribe una situación comunicativa que suceda en un avión y que contenga todos los elementos de la comunicación y, al menos, dos funciones del lenguaje. Indica cada elemento y justifica las funciones.',
      promptHy: 'Գրի՛ր ինքնաթիռում տեղի ունեցող հաղորդակցման իրավիճակ, որը ներառում է հաղորդակցության բոլոր տարրերը և լեզվի առնվազն երկու գործառույթ։ Նշի՛ր յուրաքանչյուր տարրը և հիմնավորի՛ր գործառույթները։',
      questions: [],
      answers: [
        {
          es: 'Respuesta modelo: Durante un vuelo de Madrid a París, una azafata habla por el micrófono y anuncia: «— Señores pasajeros, el avión aterrizará en París dentro de treinta minutos. Por favor, abróchense los cinturones de seguridad.» Un pasajero responde: «— Muchas gracias por la información.»',
          hy: 'Օրինակելի պատասխան՝ Մադրիդից Փարիզ թռիչքի ժամանակ բորտուղեկցորդուհին խոսափողով հայտարարում է. «— Հարգելի՛ ուղևորներ, ինքնաթիռը երեսուն րոպեից վայրէջք կկատարի Փարիզում։ Խնդրում եմ ամրացնել անվտանգության գոտիները»։ Ուղևորներից մեկը պատասխանում է. «— Շատ շնորհակալություն տեղեկության համար»։'
        },
        {
          es: 'Elementos: Emisor = La azafata · Receptor = Los pasajeros · Mensaje = El anuncio sobre el aterrizaje y la petición de abrocharse los cinturones · Canal = Oral y auditivo (micrófono y altavoces del avión) · Código = La lengua española · Contexto = Un avión que está a punto de aterrizar en París.',
          hy: 'Տարրերը՝ Ուղարկող՝ բորտուղեկցորդուհի · Ստացող՝ ուղևորներ · Հաղորդագրություն՝ վայրէջքի հայտարարությունը և գոտիներն ամրացնելու խնդրանքը · Կապուղի՝ բանավոր/լսողական (խոսափող և բարձրախոսներ) · Կոդ՝ իսպաներեն · Համատեքստ՝ Փարիզում վայրէջք կատարող ինքնաթիռ։'
        },
        {
          es: 'Función referencial: «El avión aterrizará en París dentro de treinta minutos» — transmite información objetiva sobre el vuelo.',
          hy: 'Տեղեկատվական գործառույթ՝ փոխանցում է օբյեկտիվ տեղեկություն թռիչքի մասին։'
        },
        {
          es: 'Función apelativa: «Por favor, abróchense los cinturones de seguridad» — pide a los pasajeros que realicen una acción.',
          hy: 'Ներգործող գործառույթ՝ խնդրում է ուղևորներին կատարել գործողություն։'
        }
      ]
    }
  ]
};

export const SIMULACRO_2 = {
  id: 'sim-2',
  titleEs: 'Examen Completo — «Una mañana en el aeropuerto»',
  titleHy: 'Ամբողջական փորձնական քննություն — «Մի առավոտ օդանավակայանում»',
  introEs: '1.º ESO · 1.ª Evaluación · Puntuación máxima: 10 puntos · Tiempo recomendado: 60 min. Cuida la presentación, la caligrafía y la ortografía. Justifica tus respuestas.',
  introHy: '1.º ESO · 1-ին գնահատում · Առավելագույն միավոր՝ 10 · Ժամանակը՝ 60 րոպե։ Ուշադրություն դարձրու ուղղագրությանը և հիմնավորիր պատասխաններդ։',
  readingTitleEs: 'Una mañana en el aeropuerto',
  readingTitleHy: 'Մի առավոտ օդանավակայանում',
  readingParagraphs: [
    {
      es: 'El pasado domingo, Alejandro llegó al aeropuerto con su hermana. Estaban muy nerviosos porque era la primera vez que viajaban solos. Habían preparado cuidadosamente sus maletas la noche anterior.',
      hy: 'Անցյալ կիրակի Ալեխանդրոն իր քրոջ հետ ժամանեց օդանավակայան։ Նրանք շատ անհանգիստ էին, որովհետև առաջին անգամ էին միայնակ ճանապարհորդում։ Նախորդ երեկոյան նրանք խնամքով պատրաստել էին իրենց ճամպրուկները։'
    },
    {
      es: 'Mientras esperaban, una empleada del aeropuerto anunció por los altavoces: «— Señores pasajeros, el vuelo a Barcelona saldrá dentro de cuarenta minutos. Por favor, preparen sus documentos.»',
      hy: 'Մինչ նրանք սպասում էին, օդանավակայանի աշխատակցուհին բարձրախոսներով հայտարարեց. «— Հարգելի՛ ուղևորներ, դեպի Բարսելոնա թռիչքը կմեկնարկի քառասուն րոպեից։ Խնդրում եմ պատրաստել ձեր փաստաթղթերը։»'
    },
    {
      es: 'Alejandro miró a su hermana y dijo: «— ¡Qué emoción! Ojalá tengamos un buen viaje.» Ella sonrió y respondió: «— No te preocupes. Todo saldrá bien.»',
      hy: 'Ալեխանդրոն նայեց քրոջը և ասաց. «— Ի՜նչ հուզիչ է։ Երանի՜ լավ ճանապարհորդություն ունենանք։» Նա ժպտաց և պատասխանեց. «— Մի՛ անհանգստացիր։ Ամեն ինչ լավ կլինի։»'
    },
    {
      es: 'Finalmente, los dos hermanos recogieron sus mochilas y caminaron hacia la puerta de embarque.',
      hy: 'Վերջապես երկու եղբայրն ու քույրը վերցրին իրենց ուսապարկերը և քայլեցին դեպի ինքնաթիռ նստելու դարպասը։'
    }
  ],
  parts: [
    {
      id: 's2-a',
      code: 'A',
      titleEs: 'A. Comprensión y tipos de texto',
      titleHy: 'A. Տեքստի ընկալում և տեսակի որոշում',
      maxPoints: 1.0,
      promptEs: 'Responde con oraciones completas y justifica tu respuesta.',
      promptHy: 'Պատասխանի՛ր ամբողջական նախադասություններով և հիմնավորի՛ր։',
      questions: [
        { es: '1. ¿Qué tipo de texto predomina? Justifica tu respuesta.', hy: '1. Տեքստի ո՞ր տեսակն է գերակշռում։ Հիմնավորի՛ր։' },
        { es: '2. ¿Por qué estaban nerviosos los hermanos?', hy: '2. Ինչո՞ւ էին քույրն ու եղբայրը անհանգիստ։' },
        { es: '3. ¿Qué otro tipo de texto aparece en la narración?', hy: '3. Տեքստի ո՞ր այլ տեսակն է հանդիպում պատմության մեջ։' }
      ],
      answers: [
        { es: '1. Predomina el texto narrativo, porque relata acontecimientos reales o imaginarios que les suceden a unos personajes (Alejandro y su hermana) en un tiempo y un lugar determinados.', hy: '1. Գերակշռում է պատմողական տեքստը, որովհետև պատմում է հերոսների հետ որոշակի ժամանակում և վայրում տեղի ունեցող դեպքերի մասին։' },
        { es: '2. Estaban nerviosos porque era la primera vez que viajaban solos.', hy: '2. Անհանգիստ էին, որովհետև առաջին անգամ էին միայնակ ճանապարհորդում։' },
        { es: '3. También aparece el texto dialogado, ya que los personajes conversan directamente con guiones de diálogo.', hy: '3. Հանդիպում է նաև երկխոսական տեքստ, քանի որ հերոսներն ուղղակի զրուցում են։' }
      ]
    },
    {
      id: 's2-b',
      code: 'B',
      titleEs: 'B. Funciones del lenguaje y modalidades',
      titleHy: 'B. Լեզվի գործառույթներ և նախադասությունների տեսակներ',
      maxPoints: 1.5,
      promptEs: 'Indica la función del lenguaje y la modalidad oracional de cada enunciado.',
      promptHy: 'Որոշի՛ր լեզվի գործառույթներն ու նախադասությունների տեսակները։',
      questions: [
        { es: '1. El vuelo a Barcelona saldrá dentro de cuarenta minutos.', hy: '1. Դեպի Բարսելոնա թռիչքը կմեկնարկի քառասուն րոպեից։' },
        { es: '2. Por favor, preparen sus documentos.', hy: '2. Խնդրում եմ պատրաստել ձեր փաստաթղթերը։' },
        { es: '3. ¡Qué emoción!', hy: '3. Ի՜նչ հուզիչ է։' },
        { es: '4. Ojalá tengamos un buen viaje.', hy: '4. Երանի՜ լավ ճանապարհորդություն ունենանք։' }
      ],
      answers: [
        { es: '1. Función referencial (informa de un dato objetivo) · Modalidad enunciativa afirmativa.', hy: '1. Տեղեկատվական գործառույթ · Պատմողական հաստատական։' },
        { es: '2. Función apelativa (pide una acción al receptor) · Modalidad exhortativa/imperativa.', hy: '2. Ներգործող գործառույթ · Հրամայական։' },
        { es: '3. Función expresiva (manifiesta entusiasmo) · Modalidad exclamativa.', hy: '3. Զգացական գործառույթ · Բացականչական։' },
        { es: '4. Función expresiva (expresa deseo del emisor) · Modalidad desiderativa.', hy: '4. Զգացական գործառույթ · Ցանկության արտահայտում։' }
      ]
    },
    {
      id: 's2-c',
      code: 'C',
      titleEs: 'C. Análisis morfológico',
      titleHy: 'C. Ձևաբանական վերլուծություն',
      maxPoints: 1.5,
      promptEs: 'Realiza el análisis morfológico completo de las siguientes palabras.',
      promptHy: 'Կատարի՛ր ամբողջական ձևաբանական վերլուծություն։',
      questions: [
        { es: '1. Llegó · 2. Esperaban · 3. Habían preparado · 4. Nerviosos · 5. Cuidadosamente.', hy: '1. Ժամանեց · 2. Սպասում էին · 3. Պատրաստել էին · 4. Անհանգիստ · 5. Խնամքով։' }
      ],
      answers: [
        { es: '1. Llegó: verbo (llegar), 3.ª pers. singular, pretérito perfecto simple de indicativo, voz activa, aspecto perfectivo, 1.ª conjugación.', hy: '1. Llegó՝ բայ (llegar), 3-րդ դեմք եզակի, անցյալ կատարյալ պարզ, սահմանական, ներգործական, կատարյալ կերպ, 1-ին խոնարհում։' },
        { es: '2. Esperaban: verbo (esperar), 3.ª pers. plural, pretérito imperfecto de indicativo, voz activa, aspecto imperfectivo, 1.ª conjugación.', hy: '2. Esperaban՝ բայ (esperar), 3-րդ դեմք հոգնակի, անցյալ անկատար, սահմանական, ներգործական, անկատար կերպ, 1-ին խոնարհում։' },
        { es: '3. Habían preparado: verbo (preparar), 3.ª pers. plural, pretérito pluscuamperfecto de indicativo, voz activa, aspecto perfecto/perfectivo, 1.ª conjugación.', hy: '3. Habían preparado՝ բայ (preparar), 3-րդ դեմք հոգնակի, վաղակատար անցյալ, սահմանական, ներգործական, կատարյալ կերպ, 1-ին խոնարհում։' },
        { es: '4. Nerviosos: adjetivo calificativo, género masculino, número plural.', hy: '4. Nerviosos՝ որակական ածական, արական սեռ, հոգնակի թիվ։' },
        { es: '5. Cuidadosamente: adverbio de modo, palabra invariable.', hy: '5. Cuidadosamente՝ ձևի մակբայ, չփոփոխվող բառ։' }
      ]
    },
    {
      id: 's2-d',
      code: 'D',
      titleEs: 'D. Determinantes, pronombres y adverbios',
      titleHy: 'D. Որոշիչներ, դերանուններ և մակբայներ',
      maxPoints: 1.5,
      promptEs: 'Encuentra los determinantes, pronombres y adverbios.',
      promptHy: 'Գտի՛ր որոշիչները, դերանունները և մակբայները։',
      questions: [
        { es: '1. Ella preparó cuidadosamente sus maletas.', hy: '1. Նա խնամքով պատրաստեց իր ճամպրուկները։' },
        { es: '2. Los dos hermanos estaban muy nerviosos.', hy: '2. Երկու քույրն ու եղբայրը շատ անհանգիստ էին։' },
        { es: '3. Finalmente, ella recogió su mochila.', hy: '3. Վերջապես նա վերցրեց իր ուսապարկը։' }
      ],
      answers: [
        { es: '1. Pronombre: «Ella». Adverbio: «cuidadosamente» (modo). Determinante: «sus» (posesivo).', hy: '1. Դերանուն՝ Ella · Մակբայ՝ cuidadosamente · Որոշիչ՝ sus։' },
        { es: '2. Determinantes: «Los» (artículo determinado) y «dos» (numeral). Adverbio: «muy» (cantidad).', hy: '2. Որոշիչներ՝ Los, dos · Մակբայ՝ muy։' },
        { es: '3. Adverbio: «Finalmente» (tiempo/orden). Pronombre: «ella». Determinante: «su» (posesivo).', hy: '3. Մակբայ՝ Finalmente · Դերանուն՝ ella · Որոշիչ՝ su։' }
      ]
    },
    {
      id: 's2-e',
      code: 'E',
      titleEs: 'E. Lexemas y morfemas',
      titleHy: 'E. Բառարմատներ և ձևույթներ',
      maxPoints: 2.0,
      promptEs: 'Divide las palabras en morfemas e indica su tipo de formación.',
      promptHy: 'Բաժանի՛ր բառերը ձևույթների և որոշի՛ր կազմության տեսակը։',
      questions: [
        { es: '1. Intranquilo · 2. Cuidadosamente · 3. Pasatiempos · 4. Enrojecer · 5. Hermanos.', hy: 'Բաժանել մասերի և նշել կազմության տեսակը։' }
      ],
      answers: [
        { es: '1. Intranquilo: in (MDP) + tranquil (LEX) + o (MFG) → Derivada.', hy: '1. Ածանցավոր (derivada)։' },
        { es: '2. Cuidadosamente: cuid (LEX) + ados (MDS) + a (MFG) + mente (MDS) (o cuidadosa + mente) → Derivada.', hy: '2. Ածանցավոր (derivada)։' },
        { es: '3. Pasatiempos: pasa (base 1) + tiempos (base 2) → Compuesta.', hy: '3. Բարդ (compuesta)։' },
        { es: '4. Enrojecer: en (MDP) + roj (LEX) + ecer (MDS*) → Parasintética.', hy: '4. Պարասինթետիկ (parasintética)։' },
        { es: '5. Hermanos: herman (LEX) + o (MFG) + s (MFN) → Simple.', hy: '5. Պարզ (simple)։' }
      ]
    },
    {
      id: 's2-f',
      code: 'F',
      titleEs: 'F. Situación comunicativa',
      titleHy: 'F. Հաղորդակցման իրավիճակ',
      maxPoints: 2.0,
      promptEs: 'Señala los seis elementos de la comunicación y dos funciones en el anuncio.',
      promptHy: 'Նշի՛ր հաղորդակցության վեց տարրերը և երկու գործառույթ։',
      questions: [
        { es: '1. Analiza el anuncio de la empleada del aeropuerto.', hy: '1. Վերլուծի՛ր օդանավակայանի աշխատակցուհու հայտարարությունը։' },
        { es: '2. Identifica y justifica dos funciones presentes en su anuncio.', hy: '2. Որոշի՛ր և հիմնավորի՛ր հայտարարության երկու գործառույթները։' }
      ],
      answers: [
        { es: '1. Emisor: la empleada del aeropuerto · Receptor: los pasajeros (Alejandro, su hermana y el resto) · Mensaje: la salida del vuelo a Barcelona en 40 minutos y la petición de preparar los documentos · Canal: oral/auditivo mediante los altavoces · Código: la lengua española · Contexto: la sala de espera de un aeropuerto antes de embarcar.', hy: '1. Ուղարկող՝ օդանավակայանի աշխատակցուհին · Ստացող՝ ուղևորները · Հաղորդագրություն՝ Բարսելոնա թռիչքի և փաստաթղթերի մասին հայտարարությունը · Կապուղի՝ բարձրախոսներ (բանավոր/լսողական) · Կոդ՝ իսպաներեն · Համատեքստ՝ օդանավակայանի սպասասրահ։' },
        { es: '2. Función referencial («el vuelo a Barcelona saldrá dentro de cuarenta minutos», porque aporta información objetiva) y función apelativa («Por favor, preparen sus documentos», porque pide a los pasajeros que realicen una acción).', hy: '2. Տեղեկատվական (օբյեկտիվ տեղեկություն թռիչքի մասին) և ներգործող (խնդրանք պատրաստել փաստաթղթերը)։' }
      ]
    },
    {
      id: 's2-g',
      code: 'G',
      titleEs: 'G. Nexos y ortografía',
      titleHy: 'G. Կապակցող բառեր և ուղղագրություն',
      maxPoints: 0.5,
      promptEs: 'Determina los tipos de nexos y la clasificación acentual.',
      promptHy: 'Որոշի՛ր կապակցող բառերի տեսակները և շեշտադրությունը։',
      questions: [
        { es: '1. Estaban nerviosos porque viajaban solos.', hy: '1. Անհանգիստ էին, որովհետև միայնակ էին ճանապարհորդում։' },
        { es: '2. Mientras esperaban, escucharon un anuncio.', hy: '2. Մինչ սպասում էին, լսեցին մի հայտարարություն։' },
        { es: '3. Clasifica la palabra «emoción».', hy: '3. Դասակարգի՛ր «emoción» բառը ըստ շեշտի։' },
        { es: '4. Clasifica la palabra «teléfono».', hy: '4. Դասակարգի՛ր «teléfono» բառը ըստ շեշտի։' }
      ],
      answers: [
        { es: '1. Nexo «porque» — causal (indica el motivo).', hy: '1. «porque» — պատճառական կապակցող բառ։' },
        { es: '2. Nexo «mientras» — temporal (indica simultaneidad).', hy: '2. «mientras» — ժամանակային կապակցող բառ։' },
        { es: '3. «Emoción» (e-mo-ción): palabra aguda, lleva tilde porque termina en -n.', hy: '3. «Emoción»՝ վերջնաշեշտ (aguda), ունի շեշտ, քանի որ վերջանում է -n-ով։' },
        { es: '4. «Teléfono» (te-lé-fo-no): palabra esdrújula, siempre lleva tilde.', hy: '4. «Teléfono»՝ երրորդվանկաշեշտ (esdrújula), միշտ ունի շեշտ։' }
      ]
    }
  ]
};

export const TEST_QUESTIONS = [
  {
    qEs: '1. ¿Qué categoría gramatical tiene «ayer»?',
    qHy: '1. Խոսքի ո՞ր մասին է պատկանում «ayer» բառը։',
    options: ['Sustantivo', 'Adverbio de tiempo', 'Determinante', 'Adjetivo'],
    correct: 1,
    expEs: '«Ayer» es un adverbio de tiempo porque es invariable e indica cuándo ocurrió la acción.',
    expHy: '«Ayer»-ը ժամանակի մակբայ է, քանի որ չփոփոխվող է և ցույց է տալիս գործողության ժամանակը։'
  },
  {
    qEs: '2. En la oración «¿Me escuchas bien?», ¿qué función del lenguaje predomina?',
    qHy: '2. «¿Me escuchas bien?» նախադասության մեջ լեզվի ո՞ր գործառույթն է գերակշռում։',
    options: ['Referencial', 'Poética', 'Fática', 'Metalingüística'],
    correct: 2,
    expEs: 'Es función fática porque sirve para comprobar si el canal de comunicación funciona.',
    expHy: 'Կապ հաստատող (fática) գործառույթ է, քանի որ ստուգում է կապուղու աշխատանքը։'
  },
  {
    qEs: '3. ¿Qué tipo de palabra es «enrojecer» según su formación?',
    qHy: '3. Բառակազմության ո՞ր տեսակին է պատկանում «enrojecer» բառը։',
    options: ['Simple', 'Derivada', 'Compuesta', 'Parasintética'],
    correct: 3,
    expEs: 'Es parasintética porque añade simultáneamente el prefijo «en-» y la terminación «-ecer» a «roj-».',
    expHy: 'Պարասինթետիկ է, քանի որ նախածանցն ու վերջածանցը միաժամանակ են ավելանում։'
  },
  {
    qEs: '4. ¿Qué modalidad oracional tiene «Ojalá aprobemos el examen»?',
    qHy: '4. Նախադասության ո՞ր տեսակին է պատկանում «Ojalá aprobemos el examen»-ը։',
    options: ['Desiderativa', 'Dubitativa', 'Exhortativa', 'Enunciativa'],
    correct: 0,
    expEs: 'Es desiderativa porque expresa un deseo mediante «ojalá».',
    expHy: 'Ցանկության արտահայտում է (desiderativa), քանի որ ցանկություն է արտահայտում։'
  },
  {
    qEs: '5. ¿Qué aspecto verbal tiene «cantábamos» (pretérito imperfecto)?',
    qHy: '5. Ի՞նչ կերպ ունի «cantábamos» բայը։',
    options: ['Perfectivo', 'Imperfectivo', 'Pasivo', 'Infinitivo'],
    correct: 1,
    expEs: 'El pretérito imperfecto tiene aspecto imperfectivo porque no destaca el principio ni el final de la acción.',
    expHy: 'Անցյալ անկատարը ունի անկատար կերպ (imperfectivo)։'
  },
  {
    qEs: '6. En «Este libro es nuevo», ¿qué categoría es «Este»?',
    qHy: '6. «Este libro es nuevo» նախադասության մեջ ի՞նչ խոսքի մաս է «Este»-ն։',
    options: ['Pronombre demostrativo', 'Adverbio de lugar', 'Determinante demostrativo', 'Preposición'],
    correct: 2,
    expEs: 'Es un determinante demostrativo porque acompaña al sustantivo «libro».',
    expHy: 'Ցուցական որոշիչ է, քանի որ ուղեկցում է «libro» գոյականին։'
  },
  {
    qEs: '7. ¿A qué conjugación pertenece el verbo «sumergió»?',
    qHy: '7. Ո՞ր խոնարհման խմբին է պատկանում «sumergió» բայը։',
    options: ['Primera (-ar)', 'Segunda (-er)', 'Tercera (-ir)', 'No tiene conjugación'],
    correct: 2,
    expEs: 'Su infinitivo es «sumergir», que termina en «-ir», por tanto es de la tercera conjugación.',
    expHy: 'Անորոշ ձևը «sumergir» է (-ir), հետևաբար պատկանում է 3-րդ խոնարհմանը։'
  },
  {
    qEs: '8. ¿Qué tipo de nexo es «por eso» en «Llovía, por eso no salimos»?',
    qHy: '8. Կապակցող բառի ո՞ր տեսակն է «por eso»-ն։',
    options: ['Causal', 'Adversativo', 'Consecutivo', 'Copulativo'],
    correct: 2,
    expEs: '«Por eso» introduce la consecuencia de la lluvia, por lo que es un nexo consecutivo.',
    expHy: '«Por eso»-ն ցույց է տալիս հետևանք, ուստի հետևանքային կապակցող բառ է։'
  },
  {
    qEs: '9. ¿Por qué «niñas» es una palabra simple?',
    qHy: '9. Ինչո՞ւ է «niñas» բառը պարզ (simple)։',
    options: ['Porque tiene dos lexemas', 'Porque tiene un lexema y solo morfemas flexivos', 'Porque lleva un sufijo derivativo', 'Porque es invariable'],
    correct: 1,
    expEs: '«Niñas» consta de un solo lexema (niñ-) más morfemas flexivos de género (-a) y número (-s), sin derivativos.',
    expHy: 'Ունի մեկ բառարմատ և միայն քերականական ձևույթներ՝ առանց ածանցների։'
  },
  {
    qEs: '10. ¿Qué tipo de texto indica pasos ordenados para hacer una receta o actividad?',
    qHy: '10. Տեքստի ո՞ր տեսակն է նշում քայլերի հաջորդականությունը։',
    options: ['Narrativo', 'Argumentativo', 'Instructivo', 'Descriptivo'],
    correct: 2,
    expEs: 'El texto instructivo indica los pasos que debemos seguir para realizar una actividad.',
    expHy: 'Հրահանգային տեքստը (instructivo) ներկայացնում է կատարման քայլերը։'
  },
  {
    qEs: '11. ¿Qué propiedad textual falla si un texto sobre compras mete una frase sobre elefantes?',
    qHy: '11. Տեքստի ո՞ր հատկությունն է խախտվում, երբ գնումների տեքստում փղերի մասին նախադասություն է հայտնվում։',
    options: ['Coherencia', 'Conjugación', 'Acentuación', 'Voz pasiva'],
    correct: 0,
    expEs: 'Falla la coherencia, porque las ideas no mantienen una relación lógica con el tema global.',
    expHy: 'Խախտվում է տրամաբանական կապը (coherencia)։'
  },
  {
    qEs: '12. En «El examen fue corregido por el profesor», ¿cuál es la voz del verbo?',
    qHy: '12. «El examen fue corregido por el profesor» նախադասության մեջ ի՞նչ սեռ ունի բայը։',
    options: ['Voz activa', 'Voz pasiva', 'Modo imperativo', 'Perífrasis de gerundio'],
    correct: 1,
    expEs: 'Es voz pasiva (ser + participio) porque el sujeto («el examen») recibe la acción.',
    expHy: 'Կրավորական սեռ է (ser + participio), քանի որ ենթական կրում է գործողությունը։'
  },
  {
    qEs: '13. ¿Qué tipo de palabra es «micrófono» según su acentuación?',
    qHy: '13. Շեշտադրության ո՞ր տեսակին է պատկանում «micrófono» բառը։',
    options: ['Aguda', 'Llana', 'Esdrújula', 'Sobresdrújula'],
    correct: 2,
    expEs: 'Mi-cró-fo-no lleva el acento en la antepenúltima sílaba, así que es esdrújula y siempre lleva tilde.',
    expHy: 'Շեշտը վերջից երրորդ վանկի վրա է (esdrújula) և միշտ շեշտանշան է կրում։'
  },
  {
    qEs: '14. ¿Qué tipo de palabra es «intercontinental»?',
    qHy: '14. Բառակազմության ո՞ր տեսակին է պատկանում «intercontinental» բառը։',
    options: ['Simple', 'Compuesta', 'Derivada', 'Parasintética'],
    correct: 2,
    expEs: 'Es derivada (no parasintética) porque existe previamente «continental», a la que se añade «inter-».',
    expHy: 'Ածանցավոր է (derivada), քանի որ «continental» բառն արդեն գոյություն ունի։'
  },
  {
    qEs: '15. En «Ella compró una mochila, pero la olvidó», ¿qué es «la»?',
    qHy: '15. «Ella compró una mochila, pero la olvidó» նախադասության մեջ ի՞նչ է «la»-ն։',
    options: ['Artículo determinado', 'Pronombre personal átono', 'Adverbio', 'Conjunción'],
    correct: 1,
    expEs: '«La» va delante del verbo y sustituye a «la mochila», por tanto es un pronombre personal átono.',
    expHy: '«La»-ն փոխարինում է «mochila» գոյականին, ուստի անշեշտ անձնական դերանուն է։'
  },
  {
    qEs: '16. ¿Cuál de estas palabras es INVARIABLE?',
    qHy: '16. Տրվածներից ո՞ր բառն է չփոփոխվող (invariable)։',
    options: ['Inteligente', 'Nosotros', 'Aunque', 'Felicidad'],
    correct: 2,
    expEs: '«Aunque» es una conjunción y las conjunciones son palabras invariables.',
    expHy: '«Aunque»-ն շաղկապ է, իսկ շաղկապները չփոփոխվող խոսքի մաս են։'
  },
  {
    qEs: '17. ¿Qué tipo de perífrasis verbal es «Estoy leyendo»?',
    qHy: '17. Ի՞նչ տեսակի բայական կառույց է «Estoy leyendo»-ն։',
    options: ['PV de infinitivo', 'PV de gerundio', 'PV de participio', 'No es perífrasis'],
    correct: 1,
    expEs: 'Está formada por el auxiliar «estoy» y el gerundio «leyendo»: es una perífrasis verbal de gerundio.',
    expHy: 'Կազմված է օժանդակ բայից և gerundio-ից (PV de gerundio)։'
  },
  {
    qEs: '18. ¿Qué elemento de la comunicación es el sistema de signos (por ejemplo, el español)?',
    qHy: '18. Հաղորդակցության ո՞ր տարրն է նշանների համակարգը (օրինակ՝ լեզուն)։',
    options: ['Canal', 'Contexto', 'Código', 'Mensaje'],
    correct: 2,
    expEs: 'El código es el sistema de signos que emisor y receptor comparten para comunicarse.',
    expHy: 'Կոդը (código) հաղորդակցման համար օգտագործվող նշանների համակարգն է։'
  },
  {
    qEs: '19. ¿Cuál es el antónimo correcto de «generoso»?',
    qHy: '19. Ո՞րն է «generoso» բառի ճիշտ հականիշը։',
    options: ['Dadivoso', 'Cordial', 'Egoísta', 'Sereno'],
    correct: 2,
    expEs: '«Dadivoso» es sinónimo de generoso; su antónimo es «egoísta».',
    expHy: '«Generoso» (առատաձեռն) բառի հականիշը «egoísta» (եսասեր) է։'
  },
  {
    qEs: '20. ¿Qué frase lleva la tilde diacrítica correctamente escrita?',
    qHy: '20. Ո՞ր նախադասության մեջ է տարբերակիչ շեշտանշանը ճիշտ գրված։',
    options: ['Tu hablas con tú hermano.', 'El libro es para él.', 'Mi regalo es para mi.', 'El profesor habla con el.'],
    correct: 1,
    expEs: '«El» (artículo, sin tilde) acompaña a «libro»; «él» (pronombre personal, con tilde) sustituye a la persona.',
    expHy: '«El»-ը հոդ է (առանց շեշտի), իսկ «él»-ը՝ անձնական դերանուն (շեշտով)։'
  }
];

export const PREGUNTAS_DIFICILES = [
  {
    id: 'dif-1',
    qEs: '¿Cuál es la diferencia entre el lexema y el morfema?',
    qHy: 'Ի՞նչ տարբերություն կա բառարմատի և ձևույթի միջև։',
    aEs: 'El lexema contiene el significado léxico principal y los morfemas aportan información adicional o gramatical.',
    aHy: 'Բառարմատը կրում է հիմնական բառային իմաստը, իսկ ձևույթները ավելացնում են լրացուցիչ կամ քերականական տեղեկություն։'
  },
  {
    id: 'dif-2',
    qEs: '¿Cuál es la diferencia entre un prefijo y un sufijo?',
    qHy: 'Ի՞նչ տարբերություն կա նախածանցի և վերջածանցի միջև։',
    aEs: 'El prefijo se coloca delante de la base léxica y el sufijo detrás.',
    aHy: 'Նախածանցը դրվում է բառային հիմքից առաջ, իսկ վերջածանցը՝ հետո։'
  },
  {
    id: 'dif-3',
    qEs: '¿Por qué «niños» es una palabra simple?',
    qHy: 'Ինչո՞ւ է «niños» բառը պարզ։',
    aEs: 'Porque tiene un solo lexema y morfemas flexivos, pero no derivativos.',
    aHy: 'Որովհետև ունի մեկ բառարմատ և քերականական ձևույթներ, բայց չունի բառակազմական ածանցներ։'
  },
  {
    id: 'dif-4',
    qEs: '¿Por qué «florista» es derivada?',
    qHy: 'Ինչո՞ւ է «florista» բառը ածանցավոր։',
    aEs: 'Porque se forma añadiendo el sufijo «-ista» al lexema «flor».',
    aHy: 'Որովհետև կազմվում է «flor» բառարմատին «-ista» վերջածանցն ավելացնելով։'
  },
  {
    id: 'dif-5',
    qEs: '¿Por qué «paraguas» es compuesta?',
    qHy: 'Ինչո՞ւ է «paraguas» բառը բարդ։',
    aEs: 'Porque está formada por dos bases léxicas (para + aguas).',
    aHy: 'Որովհետև կազմված է երկու բառային հիմքերից (para + aguas)։'
  },
  {
    id: 'dif-6',
    qEs: '¿Qué diferencia hay entre un determinante y un pronombre?',
    qHy: 'Ի՞նչ տարբերություն կա որոշիչի և դերանվան միջև։',
    aEs: 'El determinante acompaña al sustantivo y el pronombre puede sustituirlo.',
    aHy: 'Որոշիչն ուղեկցում է գոյականին, իսկ դերանունը կարող է փոխարինել դրան։'
  },
  {
    id: 'dif-7',
    qEs: '¿Por qué el adverbio es invariable?',
    qHy: 'Ինչո՞ւ է մակբայը չփոփոխվող։',
    aEs: 'Porque no presenta variaciones de género y número.',
    aHy: 'Որովհետև չի փոխվում սեռով և թվով։'
  },
  {
    id: 'dif-8',
    qEs: '¿Qué diferencia hay entre una preposición y una conjunción?',
    qHy: 'Ի՞նչ տարբերություն կա նախդիրի և շաղկապի միջև։',
    aEs: 'La preposición introduce un término y establece relaciones de dependencia; la conjunción une elementos u oraciones.',
    aHy: 'Նախդիրը կապում է բառերը կախվածության հարաբերությամբ, իսկ շաղկապը միացնում է բառեր կամ նախադասություններ։'
  },
  {
    id: 'dif-9',
    qEs: '¿Qué diferencia hay entre el canal y el código?',
    qHy: 'Ի՞նչ տարբերություն կա կապուղու և կոդի միջև։',
    aEs: 'El canal es el medio de transmisión y el código es el sistema de signos utilizado.',
    aHy: 'Կապուղին փոխանցման միջոցն է, իսկ կոդը՝ օգտագործվող նշանների համակարգը։'
  },
  {
    id: 'dif-10',
    qEs: '¿Qué diferencia hay entre la función apelativa y la expresiva?',
    qHy: 'Ի՞նչ տարբերություն կա ներգործող և զգացական գործառույթների միջև։',
    aEs: 'La apelativa intenta influir en el receptor y la expresiva manifiesta sentimientos del emisor.',
    aHy: 'Ներգործողը փորձում է ազդել ստացողի վրա, իսկ զգացականն արտահայտում է խոսողի զգացմունքները։'
  },
  {
    id: 'dif-11',
    qEs: '¿Qué diferencia hay entre un texto narrativo y uno descriptivo?',
    qHy: 'Ի՞նչ տարբերություն կա պատմողական և նկարագրական տեքստերի միջև։',
    aEs: 'El narrativo cuenta acontecimientos y el descriptivo explica cómo es algo o alguien.',
    aHy: 'Պատմողականը պատմում է դեպքերի մասին, իսկ նկարագրականը բացատրում է, թե ինչպիսին է ինչ-որ բան կամ մեկը։'
  },
  {
    id: 'dif-12',
    qEs: '¿Qué diferencia hay entre un texto expositivo y uno argumentativo?',
    qHy: 'Ի՞նչ տարբերություն կա բացատրական և փաստարկային տեքստերի միջև։',
    aEs: 'El expositivo explica información y el argumentativo defiende una opinión.',
    aHy: 'Բացատրականը ներկայացնում է տեղեկություն, իսկ փաստարկայինը պաշտպանում է տեսակետ։'
  },
  {
    id: 'dif-13',
    qEs: '¿Qué diferencia hay entre el aspecto perfectivo y el imperfectivo?',
    qHy: 'Ի՞նչ տարբերություն կա կատարյալ և անկատար կերպերի միջև։',
    aEs: 'El perfectivo presenta la acción como completa y el imperfectivo no destaca sus límites.',
    aHy: 'Կատարյալը ներկայացնում է գործողությունը որպես ավարտված, իսկ անկատարը չի ընդգծում դրա սահմանները։'
  },
  {
    id: 'dif-14',
    qEs: '¿Qué diferencia hay entre la voz activa y la pasiva?',
    qHy: 'Ի՞նչ տարբերություն կա ներգործական և կրավորական սեռերի միջև։',
    aEs: 'En la voz activa el sujeto realiza la acción y en la pasiva el sujeto recibe la acción.',
    aHy: 'Ներգործական սեռում ենթական կատարում է գործողությունը, իսկ կրավորականում՝ կրում է այն։'
  },
  {
    id: 'dif-15',
    qEs: '¿Cuáles son las formas no personales del verbo?',
    qHy: 'Որո՞նք են բայի անդեմ ձևերը։',
    aEs: 'Infinitivo, gerundio y participio.',
    aHy: 'Անորոշ դերբայ (infinitivo), ընթացք արտահայտող դերբայ (gerundio) և անցյալ դերբայ (participio)։'
  }
];

export const PREGUNTAS_DESARROLLO = [
  {
    id: 'des-1',
    qEs: '1. Explica la diferencia entre la comunicación verbal y no verbal.',
    qHy: '1. Բացատրի՛ր բառային և ոչ բառային հաղորդակցության տարբերությունը։',
    aEs: 'La comunicación verbal utiliza palabras (puede ser oral o escrita), mientras que la comunicación no verbal transmite información sin palabras, mediante gestos, miradas, posturas, sonidos o imágenes.',
    aHy: 'Բառային հաղորդակցությունն օգտագործում է բառեր (բանավոր կամ գրավոր), իսկ ոչ բառայինը՝ ժեստեր, հայացքներ, դիմախաղ, ձայներ կամ պատկերներ։'
  },
  {
    id: 'des-2',
    qEs: '2. Explica la diferencia entre un morfema derivativo y uno flexivo.',
    qHy: '2. Բացատրի՛ր բառակազմական և քերականական ձևույթների տարբերությունը։',
    aEs: 'El morfema derivativo (prefijo o sufijo) crea nuevas palabras y cambia el significado del lexema (flor → florista); el morfema flexivo solo aporta información gramatical como género, número o persona sin crear una palabra nueva (niñ-o-s).',
    aHy: 'Բառակազմական ձևույթը (նախածանց կամ վերջածանց) նոր բառ է կազմում, իսկ քերականականը միայն նշում է սեռը, թիվը կամ բայական հատկանիշները՝ առանց նոր բառ ստեղծելու։'
  },
  {
    id: 'des-3',
    qEs: '3. ¿Puede una oración interrogativa tener función fática? Pon un ejemplo.',
    qHy: '3. Կարո՞ղ է հարցական նախադասությունն ունենալ կապ հաստատող գործառույթ։ Բե՛ր օրինակ։',
    aEs: 'Sí. Aunque su modalidad sea interrogativa porque formula una pregunta, su función es fática si se usa para comprobar el canal de comunicación. Ejemplo: «¿Me escuchas?» o «¿Sigues ahí?»',
    aHy: 'Այո՛։ Թեև նախադասության տեսակը հարցական է, դրա գործառույթը կապ հաստատող է, եթե ստուգում է կապը։ Օրինակ՝ «¿Me escuchas?»։'
  },
  {
    id: 'des-4',
    qEs: '4. ¿Todas las construcciones que tienen dos verbos forman perífrasis verbales?',
    qHy: '4. Երկու բայ պարունակող բոլոր կառույցնե՞րն են բայական պերիֆրազներ։',
    aEs: 'No. Para ser una perífrasis verbal, el verbo auxiliar debe perder parte de su significado original y funcionar junto con la forma no personal como una única unidad verbal. Por eso, en el análisis estricto, construcciones como «deseo hablar» no suelen considerarse verdaderas perífrasis, aunque conviene conocer el criterio del profesor.',
    aHy: 'Ո՛չ։ Իսկական պերիֆրազ լինելու համար երկու բայերը պետք է գործեն որպես մեկ բայական միավոր։ Խիստ վերլուծությամբ «deseo hablar»-ը սովորաբար չի համարվում իսկական պերիֆրազ, սակայն պետք է հաշվի առնել նաև դպրոցական մոտեցումը։'
  },
  {
    id: 'des-5',
    qEs: '5. ¿Por qué «niñas» no es una palabra derivada?',
    qHy: '5. Ինչո՞ւ «niñas» բառը ածանցավոր չէ։',
    aEs: 'Porque solo contiene un lexema (niñ-) y morfemas flexivos de género (-a) y número (-s). No lleva ningún prefijo ni sufijo derivativo, por lo tanto es una palabra simple.',
    aHy: 'Որովհետև ունի միայն մեկ բառարմատ և քերականական ձևույթներ (-a, -s), առանց որևէ նախածանցի կամ վերջածանցի, ուստի պարզ բառ է։'
  },
  {
    id: 'des-6',
    qEs: '6. ¿Qué diferencia hay entre un texto instructivo y uno expositivo?',
    qHy: '6. Ի՞նչ տարբերություն կա հրահանգային և բացատրական տեքստերի միջև։',
    aEs: 'El texto expositivo explica e informa objetivamente sobre un tema (por ejemplo, qué es el sistema solar), mientras que el texto instructivo indica los pasos ordenados que debemos seguir para hacer una actividad (como una receta o las reglas de un juego).',
    aHy: 'Բացատրական տեքստը օբյեկտիվ տեղեկություն է հաղորդում որևէ թեմայի մասին, իսկ հրահանգայինը ներկայացնում է գործողություն կատարելու հաջորդական քայլերը։'
  },
  {
    id: 'des-7',
    qEs: '7. ¿Puede haber varias funciones del lenguaje en un mismo mensaje?',
    qHy: '7. Կարո՞ղ են միևնույն հաղորդագրության մեջ լինել լեզվի մի քանի գործառույթներ։',
    aEs: 'Sí, en un mismo mensaje suelen aparecer varias funciones a la vez, aunque normalmente una predomina. Por ejemplo, en un anuncio de avión puede haber función referencial (dar un horario) y apelativa (pedir que se abrochen los cinturones).',
    aHy: 'Այո՛, մեկ հաղորդագրության մեջ կարող են համադրվել մի քանի գործառույթներ, օրինակ՝ տեղեկատվականը և ներգործողը։'
  },
  {
    id: 'des-8',
    qEs: '8. ¿Por qué «intercontinental» no es una palabra parasintética?',
    qHy: '8. Ինչո՞ւ «intercontinental» բառը պարասինթետիկ չէ։',
    aEs: 'Porque el prefijo «inter-» y el sufijo «-al» no se añaden a la vez: primero existe la palabra derivada «continental» y después se le añade «inter-». Por eso es una palabra derivada.',
    aHy: 'Որովհետև նախածանցն ու վերջածանցը միաժամանակ չեն ավելանում. «continental» բառն արդեն գոյություն ունի, ուստի այն ածանցավոր (derivada) է։'
  },
  {
    id: 'des-9',
    qEs: '9. ¿Qué diferencia hay entre un adjetivo y un adverbio?',
    qHy: '9. Ի՞նչ տարբերություն կա ածականի և մակբայի միջև։',
    aEs: 'El adjetivo es una palabra variable que expresa cualidades del sustantivo y concuerda con él en género y número. El adverbio es invariable y modifica a un verbo, a un adjetivo o a otro adverbio.',
    aHy: 'Ածականը փոփոխվող է, լրացնում է գոյականին և համաձայնեցվում է սեռով ու թվով։ Մակբայը չփոփոխվող է և լրացնում է բային, ածականին կամ մեկ այլ մակբայի։'
  },
  {
    id: 'des-10',
    qEs: '10. ¿Qué diferencia hay entre una oración desiderativa y una dubitativa?',
    qHy: '10. Ի՞նչ տարբերություն կա ցանկություն և կասկած արտահայտող նախադասությունների միջև։',
    aEs: 'La oración desiderativa expresa un deseo del hablante («Ojalá apruebe»), mientras que la dubitativa expresa duda, incertidumbre o posibilidad («Quizás llueva esta tarde»).',
    aHy: 'Ցանկության նախադասությունը (desiderativa) արտահայտում է մաղթանք կամ ցանկություն, իսկ կասկածականը (dubitativa)՝ կասկած կամ հավանականություն։'
  }
];

export const FRASES_CLAVE = [
  { es: 'Se trata de una palabra derivada porque...', hy: 'Սա ածանցավոր բառ է, որովհետև...' },
  { es: 'Está formada por...', hy: 'Այն կազմված է...' },
  { es: 'Pertenece a la tercera conjugación.', hy: 'Պատկանում է երրորդ խոնարհման խմբին։' },
  { es: 'Expresa una acción terminada.', hy: 'Արտահայտում է ավարտված գործողություն։' },
  { es: 'Acompaña al sustantivo.', hy: 'Ուղեկցում է գոյականին։' },
  { es: 'Sustituye al sustantivo.', hy: 'Փոխարինում է գոյականին։' },
  { es: 'Modifica al verbo.', hy: 'Լրացնում է բային։' },
  { es: 'Transmite información objetiva.', hy: 'Փոխանցում է օբյեկտիվ տեղեկություն։' },
  { es: 'Expresa los sentimientos del emisor.', hy: 'Արտահայտում է խոսողի զգացմունքները։' },
  { es: 'Intenta influir en el receptor.', hy: 'Փորձում է ներգործել հաղորդագրություն ստացողի վրա։' },
  { es: 'Indica una relación de causa.', hy: 'Ցույց է տալիս պատճառական հարաբերություն։' },
  { es: 'Defiende una opinión mediante argumentos.', hy: 'Պաշտպանում է տեսակետը փաստարկների միջոցով։' },
  { es: 'Presenta una acción en desarrollo.', hy: 'Ներկայացնում է ընթացքի մեջ գտնվող գործողություն։' },
  { es: 'Se clasifica como...', hy: 'Դասակարգվում է որպես...' },
  { es: 'La respuesta correcta es... porque...', hy: 'Ճիշտ պատասխանն է... որովհետև...' }
];

export const FLASHCARDS = [
  {
    qEs: '¿Qué es la comunicación?',
    qHy: 'Ի՞նչ է հաղորդակցությունը։',
    aEs: 'Es el proceso mediante el cual una persona transmite información a otra utilizando un sistema de signos.',
    aHy: 'Գործընթաց է, որի միջոցով մի մարդ տեղեկություն է փոխանցում մեկ այլ մարդու՝ օգտագործելով նշանների համակարգ։'
  },
  {
    qEs: '¿Cuáles son los 6 elementos de la comunicación?',
    qHy: 'Որո՞նք են հաղորդակցության 6 տարրերը։',
    aEs: 'Emisor, receptor, mensaje, canal, código y contexto.',
    aHy: 'Ուղարկող (emisor), ստացող (receptor), հաղորդագրություն (mensaje), կապուղի (canal), կոդ (código) և համատեքստ (contexto)։'
  },
  {
    qEs: '¿Qué diferencia hay entre comunicación verbal y no verbal?',
    qHy: 'Ո՞րն է բառային և ոչ բառային հաղորդակցության տարբերությունը։',
    aEs: 'La verbal usa palabras (oral o escrita); la no verbal usa gestos, miradas, imágenes u otros signos.',
    aHy: 'Բառայինն օգտագործում է բառեր, իսկ ոչ բառայինը՝ ժեստեր, հայացքներ, պատկերներ և այլ նշաններ։'
  },
  {
    qEs: '¿Cuáles son las 6 funciones del lenguaje?',
    qHy: 'Որո՞նք են լեզվի 6 գործառույթները։',
    aEs: 'Referencial, expresiva, apelativa, fática, metalingüística y poética.',
    aHy: 'Տեղեկատվական, զգացական, ներգործող, կապ հաստատող, մետալեզվական և գեղարվեստական։'
  },
  {
    qEs: '¿Cuándo se usa la función referencial?',
    qHy: 'Ե՞րբ է օգտագործվում տեղեկատվական գործառույթը։',
    aEs: 'Cuando se transmite información objetiva sobre hechos o datos. Ejemplo: «Hoy es martes».',
    aHy: 'Երբ փոխանցվում է օբյեկտիվ տեղեկություն փաստերի կամ տվյալների մասին։'
  },
  {
    qEs: '¿Cuándo se usa la función apelativa?',
    qHy: 'Ե՞րբ է օգտագործվում ներգործող գործառույթը։',
    aEs: 'Cuando el emisor intenta influir en el receptor mediante órdenes, peticiones, consejos o preguntas.',
    aHy: 'Երբ խոսողը փորձում է ազդել ստացողի վրա հրամաններով, խնդրանքներով կամ խորհուրդներով։'
  },
  {
    qEs: '¿Para qué sirve la función fática?',
    qHy: 'Ինչի՞ համար է կապ հաստատող գործառույթը։',
    aEs: 'Para iniciar, mantener, comprobar o finalizar la comunicación. Ejemplo: «¿Me escuchas?»',
    aHy: 'Հաղորդակցությունը սկսելու, պահպանելու, ստուգելու կամ ավարտելու համար։'
  },
  {
    qEs: '¿Para qué sirve la función metalingüística?',
    qHy: 'Ինչի՞ համար է մետալեզվական գործառույթը։',
    aEs: 'Para hablar de la propia lengua y explicar sus reglas o el significado de las palabras.',
    aHy: 'Հենց լեզվի, բառերի իմաստի կամ քերականական կանոնների մասին խոսելու համար։'
  },
  {
    qEs: '¿Cuáles son las 6 modalidades oracionales?',
    qHy: 'Որո՞նք են նախադասությունների 6 տեսակները։',
    aEs: 'Enunciativa, interrogativa, exclamativa, exhortativa (imperativa), desiderativa y dubitativa.',
    aHy: 'Պատմողական, հարցական, բացականչական, հրամայական, ցանկության և կասկածական։'
  },
  {
    qEs: '¿Cuáles son las 3 propiedades del texto?',
    qHy: 'Որո՞նք են տեքստի 3 հատկությունները։',
    aEs: 'Coherencia (sentido lógico global), cohesión (conexión lingüística) y adecuación (adaptación a la situación).',
    aHy: 'Տրամաբանական կապ (coherencia), կապակցվածություն (cohesión) և համապատասխանություն (adecuación)։'
  },
  {
    qEs: '¿Cuáles son los 6 tipos de textos?',
    qHy: 'Որո՞նք են տեքստերի 6 տեսակները։',
    aEs: 'Narrativo, descriptivo, expositivo, instructivo, argumentativo y dialogado.',
    aHy: 'Պատմողական, նկարագրական, բացատրական, հրահանգային, փաստարկային և երկխոսական։'
  },
  {
    qEs: '¿Qué diferencia hay entre palabras variables e invariables?',
    qHy: 'Ո՞րն է փոփոխվող և չփոփոխվող բառերի տարբերությունը։',
    aEs: 'Variables (sustantivo, adjetivo, determinante, pronombre, verbo) cambian de forma; invariables (adverbio, preposición, conjunción, interjección) no cambian.',
    aHy: 'Փոփոխվող բառերը փոխվում են սեռով, թվով, դեմքով, ժամանակով, իսկ չփոփոխվողները՝ ոչ։'
  },
  {
    qEs: '¿Cómo distinguir determinante, pronombre y adverbio?',
    qHy: 'Ինչպե՞ս տարբերել որոշիչը, դերանունը և մակբայը։',
    aEs: 'El determinante acompaña al sustantivo; el pronombre lo sustituye; el adverbio es invariable y modifica al verbo, adjetivo u otro adverbio.',
    aHy: 'Որոշիչն ուղեկցում է գոյականին, դերանունը փոխարինում է դրան, իսկ մակբայը լրացնում է բային, ածականին կամ այլ մակբայի։'
  },
  {
    qEs: '¿Qué es un nexo y qué diferencia hay entre causal y consecutivo?',
    qHy: 'Ի՞նչ է կապակցող բառը և ո՞րն է պատճառականի ու հետևանքայինի տարբերությունը։',
    aEs: 'El nexo une palabras u oraciones. Causal indica motivo («porque»); consecutivo indica resultado («por eso»).',
    aHy: 'Կապակցող բառը միացնում է բառեր կամ նախադասություններ. պատճառականը ցույց է տալիս պատճառ (porque), հետևանքայինը՝ հետևանք (por eso)։'
  },
  {
    qEs: '¿Qué significan LEX, MDP, MDS, MFG y MFN?',
    qHy: 'Ի՞նչ են նշանակում LEX, MDP, MDS, MFG և MFN հապավումները։',
    aEs: 'LEX = lexema · MDP = morfema derivativo prefijo · MDS = morfema derivativo sufijo · MFG = morfema flexivo de género · MFN = morfema flexivo de número.',
    aHy: 'LEX՝ բառարմատ, MDP՝ նախածանց, MDS՝ վերջածանց, MFG՝ սեռի ձևույթ, MFN՝ թվի ձևույթ։'
  },
  {
    qEs: '¿Cómo se clasifican las palabras según su formación?',
    qHy: 'Ինչպե՞ս են դասակարգվում բառերն ըստ կազմության։',
    aEs: 'Simple (niños), derivada (florista), compuesta (lavaplatos) y parasintética (enrojecer).',
    aHy: 'Պարզ (simple), ածանցավոր (derivada), բարդ (compuesta) և պարասինթետիկ (parasintética)։'
  },
  {
    qEs: '¿Cuándo una palabra es parasintética y no derivada?',
    qHy: 'Ե՞րբ է բառը պարասինթետիկ, այլ ոչ թե ածանցավոր։',
    aEs: 'Cuando prefijo y sufijo se añaden simultáneamente (enrojecer), o hay composición + derivación a la vez (quinceañero). Si existe la palabra intermedia (continental → intercontinental), es derivada.',
    aHy: 'Երբ նախածանցն ու վերջածանցը միաժամանակ են ավելանում (enrojecer)։ Եթե միջանկյալ բառը գոյություն ունի (continental), ապա ածանցավոր է։'
  },
  {
    qEs: '¿Qué 8 datos hay que poner en el análisis morfológico de un verbo?',
    qHy: 'Ի՞նչ 8 տվյալ պետք է նշել բայի ձևաբանական վերլուծության մեջ։',
    aEs: 'Infinitivo, persona, número, tiempo verbal, modo, voz, aspecto y conjugación.',
    aHy: 'Անորոշ ձև, դեմք, թիվ, ժամանակ, եղանակ, սեռ, կերպ և խոնարհում։'
  },
  {
    qEs: '¿Cuál es la diferencia entre aspecto perfectivo e imperfectivo?',
    qHy: 'Ո՞րն է կատարյալ և անկատար կերպերի տարբերությունը։',
    aEs: 'Perfectivo presenta la acción acabada o delimitada (comió); imperfectivo la presenta en desarrollo o habitual (comía).',
    aHy: 'Կատարյալը ներկայացնում է ավարտված գործողություն, իսկ անկատարը՝ ընթացքի մեջ կամ սովորական գործողություն։'
  },
  {
    qEs: '¿Cómo se reconoce la voz pasiva?',
    qHy: 'Ինչպե՞ս ճանաչել կրավորական սեռը։',
    aEs: 'El sujeto recibe la acción y se forma con el verbo «ser» conjugado + participio (fue construido).',
    aHy: 'Ենթական կրում է գործողությունը, և կառույցը կազմվում է «ser» + participio ձևով։'
  },
  {
    qEs: '¿Cuáles son las tres formas no personales del verbo?',
    qHy: 'Որո՞նք են բայի երեք անդեմ ձևերը։',
    aEs: 'Infinitivo (-ar, -er, -ir), gerundio (-ando, -iendo) y participio (-ado, -ido).',
    aHy: 'Infinitivo (-ar, -er, -ir), gerundio (-ando, -iendo) և participio (-ado, -ido)։'
  },
  {
    qEs: '¿Qué es una perífrasis verbal?',
    qHy: 'Ի՞նչ է բայական կառույցը (perífrasis verbal)։',
    aEs: 'Unión de un verbo auxiliar conjugado + forma no personal que funcionan como una sola unidad verbal (Estoy leyendo, Podía correr).',
    aHy: 'Խոնարհված օժանդակ բայի և անդեմ ձևի միացումը, որոնք միասին մեկ բայական իմաստ են արտահայտում։'
  },
  {
    qEs: '¿Cuáles son las reglas de acentuación de agudas, llanas y esdrújulas?',
    qHy: 'Որո՞նք են agudas, llanas և esdrújulas բառերի շեշտադրության կանոնները։',
    aEs: 'Agudas: tilde si terminan en vocal, -n o -s. Llanas: tilde si NO terminan en vocal, -n ni -s. Esdrújulas y sobresdrújulas: siempre llevan tilde.',
    aHy: 'Agudas՝ շեշտ ձայնավորով, n, s-ով ավարտվելիս։ Llanas՝ եթե չեն ավարտվում դրանցով։ Esdrújulas՝ միշտ շեշտով։'
  },
  {
    qEs: '¿Qué es la tilde diacrítica? Da dos ejemplos.',
    qHy: 'Ի՞նչ է տարբերակիչ շեշտանշանը։ Բե՛ր երկու օրինակ։',
    aEs: 'Sirve para diferenciar monosílabos de distinta categoría gramatical: el (artículo) / él (pronombre), tu (determinante) / tú (pronombre).',
    aHy: 'Տարբերում է նույն գրությամբ, բայց տարբեր խոսքի մասի բառերը՝ el/él, tu/tú, mi/mí։'
  }
];

export const CHECKLIST_ITEMS = [
  { id: 'chk-1', es: 'Los seis elementos de la comunicación', hy: 'Հաղորդակցության 6 տարրերը' },
  { id: 'chk-2', es: 'Las seis funciones del lenguaje', hy: 'Լեզվի 6 գործառույթները' },
  { id: 'chk-3', es: 'Las modalidades oracionales', hy: 'Նախադասության տեսակները' },
  { id: 'chk-4', es: 'Los tipos de textos', hy: 'Տեքստերի տեսակները' },
  { id: 'chk-5', es: 'Las categorías gramaticales', hy: 'Խոսքի մասերը' },
  { id: 'chk-6', es: 'Determinante, pronombre y adverbio', hy: 'Տարբերությունները (որոշիչ, դերանուն, մակբայ)' },
  { id: 'chk-7', es: 'Los tipos de nexos', hy: 'Կապակցող բառերը' },
  { id: 'chk-8', es: 'LEX, MDP, MDS, MF', hy: 'Բառի կառուցվածքը' },
  { id: 'chk-9', es: 'Simple, derivada, compuesta y parasintética', hy: 'Բառակազմություն' },
  { id: 'chk-10', es: 'El análisis morfológico del verbo', hy: 'Բայի վերլուծություն' },
  { id: 'chk-11', es: 'Perfectivo e imperfectivo', hy: 'Բայի կերպերը' },
  { id: 'chk-12', es: 'Infinitivo, gerundio y participio', hy: 'Անդեմ ձևերը' },
  { id: 'chk-13', es: 'Sinónimos y antónimos', hy: 'Հոմանիշներ և հականիշներ' },
  { id: 'chk-14', es: 'Ortografía y tildes', hy: 'Ուղղագրություն' },
  { id: 'chk-15', es: 'Escribir una situación comunicativa', hy: 'Իրավիճակի կազմում' }
];
