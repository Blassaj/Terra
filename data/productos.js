/* ==========================================================================
   LISTA DE PRECIOS - Terra Mercado Natural
   ==========================================================================
   Este es el ÚNICO archivo que hay que tocar para actualizar precios.

   Cada producto es una línea:
     { nombre: "Arroz negro",  unidad: "kg",  precio: 13000 },

   - precio:    número sin puntos ni signo $ (ej: 13000). Con 0 se muestra "Consultar".
   - unidad:    "kg" (se vende por peso, desde 250 g) o la presentación
                ("200 grs", "unidad", "1 litro", etc.).
   - sinStock:  agregá  sinStock: true  para que no se pueda pedir.
                Borrá esa parte cuando vuelva a haber stock.
   - variedad:  agregá  variedad: true  si el cliente tiene que aclarar sabor/variedad.
   - sinTacc:   en la categoría (arriba de "items") marca todos sus productos sin TACC.

   Cuidado: no borres comas, comillas ni llaves. Cada línea termina en coma.
   Los textos van entre comillas "dobles" (o 'simples' si el nombre lleva comillas).
   ========================================================================== */

const PRODUCTOS = [

  {
    categoria: "Arroz",
    items: [
      { nombre: "Arroz Yamaní integral", unidad: "kg", precio: 3050 },
      { nombre: "Arroz negro",           unidad: "kg", precio: 13000 },
      { nombre: "Arroz rojo",            unidad: "kg", precio: 11150 },
    ],
  },

  {
    categoria: "Avena",
    items: [
      { nombre: "Avena instantánea",                   unidad: "kg",      precio: 3400 },
      { nombre: "Avena gruesa",                        unidad: "kg",      precio: 3400 },
      { nombre: 'Avena "Cumana" Instantánea sin TACC', unidad: "400 grs", precio: 3500 },
      { nombre: 'Avena "Cumana" Tradicional sin TACC', unidad: "400 grs", precio: 3500 },
      { nombre: 'Avena "Cumana" Harina sin TACC',      unidad: "400 grs", precio: 3500 },
    ],
  },

  {
    categoria: "Cereales",
    items: [
      { nombre: "Copos de maíz sin azúcar", unidad: "kg", precio: 4255 },
      { nombre: "Copos de maíz con azúcar", unidad: "kg", precio: 5000 },
      { nombre: "Almohaditas de avellana",  unidad: "kg", precio: 10800 },
      { nombre: "Almohaditas de limón",     unidad: "kg", precio: 10750 },
      { nombre: "Almohaditas de frutilla",  unidad: "kg", precio: 10750 },
      { nombre: "Almohaditas de maní",      unidad: "kg", precio: 10750 },
      { nombre: "Almohaditas de chocolate", unidad: "kg", precio: 12000 },
      { nombre: "Aritos frutados",          unidad: "kg", precio: 8300 },
      { nombre: "Bolitas con chocolate",    unidad: "kg", precio: 8800 },
      { nombre: "Quinoa pop",               unidad: "kg", precio: 10600 },
      { nombre: "Bastoncitos de salvado",   unidad: "kg", precio: 5900 },
    ],
  },

  {
    categoria: "Azúcares y cacao",
    items: [
      { nombre: "Azúcar mascabo",                         unidad: "kg",      precio: 6800 },
      { nombre: "Cacao amargo",                           unidad: "kg",      precio: 31000 },
      { nombre: "Cascarillas de cacao",                   unidad: "kg",      precio: 6800 },
      { nombre: 'Cacao "El Quilla" sin TACC - Apto APLV', unidad: "450 grs", precio: 4700 },
      { nombre: 'Cacao "El Quilla" sin TACC - Apto APLV', unidad: "200 grs", precio: 2300 },
    ],
  },

  {
    categoria: "Frutos secos",
    items: [
      { nombre: "Orejones de durazno",                unidad: "kg", precio: 22100 },
      { nombre: "Ciruela dagen",                      unidad: "kg", precio: 14200 },
      { nombre: "Orejones de pera",                   unidad: "kg", precio: 24310 },
      { nombre: "Higos negros",                       unidad: "kg", precio: 20800 },
      { nombre: "Bananas chip en rodajas",            unidad: "kg", precio: 17000 },
      { nombre: "Pasas de uva Jumbo",                 unidad: "kg", precio: 10500 },
      { nombre: "Pasas de uva rubia",                 unidad: "kg", precio: 11050 },
      { nombre: "Almendra Non Pareil entera",         unidad: "kg", precio: 32400 },
      { nombre: "Nuez Chandler sin cáscara/mariposa", unidad: "kg", precio: 24000 },
      { nombre: "Avellanas peladas",                  unidad: "kg", precio: 39000 },
      { nombre: "Arándanos deshidratados rojos",      unidad: "kg", precio: 22400 },
      { nombre: "Castañas de Cajú sin sal",           unidad: "kg", precio: 22400 },
      { nombre: "Dátiles con carozo",                 unidad: "kg", precio: 9500 },
      { nombre: "Tomates secos",                      unidad: "kg", precio: 23000 },
      { nombre: "Pistachos",                          unidad: "kg", precio: 44000 },
      { nombre: "Maní pelado sin sal",                unidad: "kg", precio: 5800 },
    ],
  },

  {
    categoria: "Mix y granolas",
    items: [
      { nombre: "Granola Natural",                                     unidad: "kg",      precio: 11000 },
      { nombre: 'Granola "Integra"',                                   unidad: "350 grs", precio: 9500 },
      { nombre: "Granola Kuati",                                       unidad: "200 grs", precio: 6300 },
      { nombre: "Mix Eco (almendras, nueces, maní y pasas)",           unidad: "kg",      precio: 13260 },
      { nombre: "Mix Europeo (almendras, nuez, cajú, pasas y maní)",   unidad: "kg",      precio: 14300 },
      { nombre: "Mix Tropical (nuez, banana, ananá y pasas)",          unidad: "kg",      precio: 13500 },
      { nombre: "Mix Salado (maíz frito, maní salado, girasol)",       unidad: "kg",      precio: 6500 },
      { nombre: "Mix Premium (maní, avellana, cajú, almendra y nuez)", unidad: "kg",      precio: 23300 },
    ],
  },

  {
    categoria: "Harinas",
    items: [
      { nombre: "Harina integral",                    unidad: "kg",      precio: 1800 },
      { nombre: "Harina de arroz",                    unidad: "kg",      precio: 2400 },
      { nombre: "Harina de avena",                    unidad: "kg",      precio: 3200 },
      { nombre: "Harina de Mandioca (Fariña)",        unidad: "kg",      precio: 5650 },
      { nombre: "Salvado de avena",                   unidad: "kg",      precio: 3400 },
      { nombre: "Salvado de trigo",                   unidad: "kg",      precio: 2000 },
      { nombre: "Harina de garbanzo",                 unidad: "kg",      precio: 2500 },
      { nombre: "Harina glutinada",                   unidad: "kg",      precio: 1700 },
      { nombre: "Harina de soja",                     unidad: "kg",      precio: 3000 },
      { nombre: "Harina de Centeno",                  unidad: "kg",      precio: 3100 },
      { nombre: "Harina de almendras",                unidad: "kg",      precio: 7400 },
      { nombre: "Harina de algarroba",                unidad: "kg",      precio: 7000 },
      { nombre: "Harina de coco",                     unidad: "kg",      precio: 9850 },
      { nombre: "Fécula de mandioca sin TACC",        unidad: "kg",      precio: 3800 },
      { nombre: "Harina de trigo sarraceno sin TACC", unidad: "500 grs", precio: 3900 },
    ],
  },

  {
    categoria: "Premezclas sin TACC",
    sinTacc: true,
    items: [
      { nombre: '"Gula" Galletitas de limón (base legumbres)',    unidad: "200 grs", precio: 4500 },
      { nombre: '"Gula" Galletitas de vainilla (base legumbres)', unidad: "200 grs", precio: 4500 },
      { nombre: '"Dicomere" premezcla universal',                 unidad: "500 grs", precio: 0 },
      { nombre: '"Doña Pacha" Para torta matera',                 unidad: "500 grs", precio: 3900 },
      { nombre: '"Doña Pacha" Para pizza',                        unidad: "500 grs", precio: 3900 },
      { nombre: '"Doña Pacha" Universal',                         unidad: "500 grs", precio: 3900 },
      { nombre: '"Delicel" Bizcochuelo de chocolate',             unidad: "500 grs", precio: 3150 },
      { nombre: '"Delicel" Bizcochuelo de vainilla',              unidad: "500 grs", precio: 3150 },
      { nombre: '"Delicel" Universal',                            unidad: "500 grs", precio: 3150 },
      { nombre: '"Vida" Universal',                               unidad: "500 grs", precio: 3400 },
      { nombre: '"Vida" Garbanzos',                               unidad: "500 grs", precio: 4050 },
      { nombre: '"Vida" Arroz',                                   unidad: "500 grs", precio: 2950 },
    ],
  },

  {
    categoria: "Legumbres",
    items: [
      { nombre: "Arveja entera",    unidad: "kg", precio: 2200 },
      { nombre: "Arveja partida",   unidad: "kg", precio: 2050 },
      { nombre: "Lenteja",          unidad: "kg", precio: 4400 },
      { nombre: "Lentejón",         unidad: "kg", precio: 6170 },
      { nombre: "Garbanzo",         unidad: "kg", precio: 3600 },
      { nombre: "Poroto Alubia",    unidad: "kg", precio: 4000 },
      { nombre: "Poroto Pallares",  unidad: "kg", precio: 9400 },
      { nombre: "Poroto Mung",      unidad: "kg", precio: 2650 },
      { nombre: "Poroto de Soja",   unidad: "kg", precio: 2000 },
      { nombre: "Poroto Negro",     unidad: "kg", precio: 2900 },
      { nombre: "Poroto Aduki",     unidad: "kg", precio: 3950 },
      { nombre: "Poroto Colorado",  unidad: "kg", precio: 5900 },
      { nombre: "Poroto Lupino",    unidad: "kg", precio: 6200 },
      { nombre: "Poroto Regina",    unidad: "kg", precio: 6900 },
      { nombre: "Soja texturizada", unidad: "kg", precio: 2900 },
      { nombre: "Maíz Pisingallo",  unidad: "kg", precio: 3000 },
    ],
  },

  {
    categoria: "Semillas",
    items: [
      { nombre: "Mix de semillas (chía, sésamo, lino y girasol)", unidad: "kg",      precio: 5000 },
      { nombre: "Semillas de Chía",                               unidad: "kg",      precio: 12100 },
      { nombre: "Semillas de Girasol pelado",                     unidad: "kg",      precio: 5700 },
      { nombre: "Semillas de Lino",                               unidad: "kg",      precio: 5200 },
      { nombre: "Semillas de Mijo",                               unidad: "kg",      precio: 3300 },
      { nombre: "Semillas de Sésamo integral",                    unidad: "kg",      precio: 4500 },
      { nombre: "Semillas de Amapola",                            unidad: "kg",      precio: 18900 },
      { nombre: "Semillas de Alpiste",                            unidad: "kg",      precio: 2220 },
      { nombre: "Semillas de Quinoa",                             unidad: "kg",      precio: 16000 },
      { nombre: "Semillas de Zapallo",                            unidad: "kg",      precio: 14800 },
      { nombre: "Semillas de Psyllium",                           unidad: "kg",      precio: 37000 },
      { nombre: 'Mix de semillas "Natural Seed" sin TACC',        unidad: "250 grs", precio: 3300 },
      { nombre: 'Mix de semillas "Dicomere"',                     unidad: "200 grs", precio: 2000 },
      { nombre: 'Semillas de chía "Cumana" sin TACC',             unidad: "250 grs", precio: 2220 },
      { nombre: 'Semillas de quinoa "Cumana" sin TACC',           unidad: "250 grs", precio: 3150 },
    ],
  },

  {
    categoria: "Suplementos en polvo",
    items: [
      { nombre: "Maca Peruana Kalpa",          unidad: "150 grs", precio: 3000 },
      { nombre: "Maca Negra",                  unidad: "150 grs", precio: 2100 },
      { nombre: "Harina de Coca (suplemento)", unidad: "90 grs",  precio: 2000 },
      { nombre: "Graviola",                    unidad: "100 grs", precio: 2000 },
      { nombre: "Colágeno",                    unidad: "100 grs", precio: 2000 },
      { nombre: "Moringa",                     unidad: "100 grs", precio: 2000 },
      { nombre: "Calcio",                      unidad: "100 grs", precio: 2000 },
    ],
  },

  {
    categoria: "Chocolatería",
    items: [
      { nombre: "Rocklets",                unidad: "200 grs", precio: 6600 },
      { nombre: "Almendras con chocolate", unidad: "200 grs", precio: 10780 },
      { nombre: "Cereal con chocolate",    unidad: "200 grs", precio: 8600 },
      { nombre: "Pasas con chocolate",     unidad: "200 grs", precio: 7400 },
    ],
  },

  {
    categoria: "Pastelería",
    items: [
      { nombre: "Coco rallado",                         unidad: "kg",      precio: 15890 },
      { nombre: "Coco en escamas",                      unidad: "kg",      precio: 25400 },
      { nombre: "Chips de chocolate negro",             unidad: "kg",      precio: 14750 },
      { nombre: "Chips de chocolate blanco",            unidad: "kg",      precio: 14200 },
      { nombre: "Polvo de hornear",                     unidad: "kg",      precio: 8540 },
      { nombre: 'Polvo de hornear sin TACC "Dicomere"', unidad: "250 grs", precio: 2800 },
      { nombre: "Gelatina sin sabor",                   unidad: "kg",      precio: 31200 },
      { nombre: 'Extracto de vainilla "El Castillo"',   unidad: "100 grs", precio: 11600 },
    ],
  },

  {
    categoria: "Sal y condimentos",
    items: [
      { nombre: "Sal del Himalaya fina",           unidad: "1 kg", precio: 3600 },
      { nombre: "Sal del Himalaya gruesa",         unidad: "1 kg", precio: 4200 },
      { nombre: "Canela",                          unidad: "kg",   precio: 18000 },
      { nombre: "Cúrcuma",                         unidad: "kg",   precio: 11000 },
      { nombre: "Jengibre molido",                 unidad: "kg",   precio: 16600 },
      { nombre: "Chimichurri",                     unidad: "kg",   precio: 9500 },
      { nombre: "Adobo para pizza",                unidad: "kg",   precio: 9500 },
      { nombre: "Ajo en polvo",                    unidad: "kg",   precio: 11500 },
      { nombre: "Pimentón ahumado",                unidad: "kg",   precio: 13500 },
      { nombre: "Pimentón dulce",                  unidad: "kg",   precio: 10300 },
      { nombre: "Provenzal",                       unidad: "kg",   precio: 11550 },
      { nombre: "Orégano",                         unidad: "kg",   precio: 10200 },
      { nombre: "Cebolla deshidratada en escamas", unidad: "kg",   precio: 23500 },
      { nombre: "Ají molido",                      unidad: "kg",   precio: 10000 },
      { nombre: "Pimienta negra en grano",         unidad: "kg",   precio: 14980 },
      { nombre: "Clavo de olor",                   unidad: "kg",   precio: 65800 },
    ],
  },

  {
    categoria: "Aceites y aderezos",
    items: [
      { nombre: 'Aceite neutro en aerosol "Chia Graal" sin TACC', unidad: "190 ml",   precio: 11700 },
      { nombre: 'Aceite de coco neutro "EntreNuts" sin TACC',     unidad: "360 cc",   precio: 8120 },
      { nombre: 'Aceite de coco virgen "EntreNuts" sin TACC',     unidad: "360 cc",   precio: 13900 },
      { nombre: 'Aceite de Oliva "Finca Arezzo" extra virgen',    unidad: "2 litros", precio: 17000 },
      { nombre: 'Aceite de Oliva "Finca Arezzo" extra virgen',    unidad: "1 litro",  precio: 9700 },
      { nombre: "Aceituna Mallorca",                              unidad: "500 grs",  precio: 5700 },
      { nombre: 'Aceto Balsámico "Receta de Entonces"',           unidad: "250 ml",   precio: 7800 },
      { nombre: 'Salsa de Soja "Receta de Entonces"',             unidad: "180 ml",   precio: 5500 },
      { nombre: 'Vinagre de manzana "Pampa Gourmet" sin TACC',    unidad: "250 cc",   precio: 8610 },
      { nombre: '"Nutrileva" Levadura natural sin TACC',          unidad: "200 grs",  precio: 10570 },
      { nombre: '"Nutrileva" Levadura sabor queso sin TACC',      unidad: "200 grs",  precio: 12810 },
    ],
  },

  {
    categoria: "Pasta de maní, miel y mermeladas",
    items: [
      { nombre: '"Entre Nuts" Pasta de maní Natural (sin sal, sin azúcar, sin TACC)',   unidad: "370 grs", precio: 3350 },
      { nombre: '"Entre Nuts" Pasta de maní Chocolate (sin sal, sin azúcar, sin TACC)', unidad: "370 grs", precio: 3350 },
      { nombre: '"Entre Nuts" Pasta de maní Coco (sin sal, sin azúcar, sin TACC)',      unidad: "370 grs", precio: 3350 },
      { nombre: '"Entre Nuts" Pasta de maní Crocante (sin sal, sin azúcar, sin TACC)',  unidad: "370 grs", precio: 3350 },
      { nombre: '"Entre Nuts" Pasta de maní Stevia (sin sal, sin azúcar, sin TACC)',    unidad: "370 grs", precio: 3350 },
      { nombre: '"Croppers" Pasta de maní',                                             unidad: "305 grs", precio: 3360 },
      { nombre: '"Croppers" Manteca de maní',                                           unidad: "305 grs", precio: 3360 },
      { nombre: "Miel Multiflora con propóleo",                                         unidad: "480 grs", precio: 8890 },
      { nombre: '"El Brocal" Mermelada (consultar variedad)',                           unidad: "400 grs", precio: 6300, variedad: true },
      { nombre: '"La Tranquilina" Mermelada (consultar variedad)',                      unidad: "400 grs", precio: 6800, variedad: true },
      { nombre: '"Masseube" Mermelada (consultar variedad)',                            unidad: "350 grs", precio: 9400, variedad: true },
      { nombre: '"Cuarto Creciente" Mermelada (consultar variedad)',                    unidad: "400 grs", precio: 4800, variedad: true },
    ],
  },

  {
    categoria: "Kiosco saludable",
    items: [
      { nombre: "Dátiles rellenos 60% cacao",                           unidad: "unidad", precio: 4350 },
      { nombre: 'Barritas de arroz "Crowi"',                            unidad: "unidad", precio: 550 },
      { nombre: 'Barra de quinoa inflada y chocolate "Wik" sin gluten', unidad: "unidad", precio: 1650 },
      { nombre: 'Barritas "CeralBar"',                                  unidad: "unidad", precio: 1150 },
      { nombre: 'Barritas "Integra"',                                   unidad: "unidad", precio: 1850 },
      { nombre: 'Barritas "Crudda"',                                    unidad: "unidad", precio: 2400 },
      { nombre: 'Barritas "Brava"',                                     unidad: "unidad", precio: 2160 },
      { nombre: "Barra Gentech",                                        unidad: "unidad", precio: 2750 },
      { nombre: 'Barra protéica "EntreNuts"',                           unidad: "unidad", precio: 1700 },
      { nombre: 'Cubanitos rellenos "Arbanit"',                         unidad: "unidad", precio: 1300 },
      { nombre: 'Barra de Chocolate "Colonial" sin azúcar 55% cacao',   unidad: "unidad", precio: 5300 },
      { nombre: 'Alfajores "Happy Foods" con stevia',                   unidad: "unidad", precio: 2500 },
      { nombre: 'Alfajor "Coprigio" de coco sin azúcar',                unidad: "unidad", precio: 3200 },
      { nombre: 'Alfajor "Crelech" con stevia',                         unidad: "unidad", precio: 1520 },
      { nombre: 'Conito "Crelech" con stevia',                          unidad: "unidad", precio: 1710 },
      { nombre: 'Pochoclos Orgánicos "Bamboo" Sal marina',              unidad: "unidad", precio: 2800 },
      { nombre: 'Pochoclos Orgánicos "Bamboo" Azúcar orgánico',         unidad: "unidad", precio: 2800 },
    ],
  },

  {
    categoria: "Galletitas",
    items: [
      { nombre: '"Integra" Galletitas (consultar variedad)',     unidad: "200 grs", precio: 3900, variedad: true },
      { nombre: '"La Zaranda" Galletitas (consultar variedad)',  unidad: "200 grs", precio: 2900, variedad: true },
      { nombre: '"Almadre" Chips',                               unidad: "170 grs", precio: 3380 },
      { nombre: '"Almadre" Thins',                               unidad: "170 grs", precio: 3800 },
      { nombre: '"Almadre" Pita',                                unidad: "170 grs", precio: 3200 },
      { nombre: '"Limbo" Almendra, nuez, maní y avena',          unidad: "paquete", precio: 2430 },
      { nombre: 'Galletas de arroz "Arrocitas" con cereales',    unidad: "100 grs", precio: 1650 },
      { nombre: 'Galletas de arroz "Arrocitas" dulces',          unidad: "100 grs", precio: 1650 },
      { nombre: 'Galletas Keto de coco "Coprigio" bañadas',      unidad: "100 grs", precio: 6620 },
      { nombre: 'Galleta Keto de coco sin bañar "Coprigio"',     unidad: "100 grs", precio: 6620 },
      { nombre: 'Grisines integrales "Grun" chia y lino',        unidad: "145 grs", precio: 3000 },
      { nombre: 'Grisines integrales "Grun" chia, queso y lino', unidad: "145 grs", precio: 4400 },
      { nombre: 'Materitas "Crelech" con stevia',                unidad: "180 grs", precio: 2500 },
      { nombre: 'Galletitas "Diavegan" sin azúcar',              unidad: "100 grs", precio: 2500 },
    ],
  },

  {
    categoria: "Yerbas, hierbas e infusiones",
    items: [
      { nombre: '"Fronteras" Yerba con hierbas (consultar sabores)', unidad: "500 grs", precio: 6300, variedad: true },
      { nombre: '"Jesper" Yerba Orgánica Tradicional',               unidad: "500 grs", precio: 4400 },
      { nombre: '"Jesper" Yerba Orgánica con Hierbas',               unidad: "500 grs", precio: 4400 },
      { nombre: "Yerba agroecológica con coco",                      unidad: "500 grs", precio: 7550 },
      { nombre: "Hibiscus",                                          unidad: "kg",      precio: 25000 },
      { nombre: "Pasionaria",                                        unidad: "kg",      precio: 16000 },
      { nombre: "Burrito",                                           unidad: "kg",      precio: 20400 },
      { nombre: "Manzanilla",                                        unidad: "kg",      precio: 34000 },
      { nombre: "Melisa",                                            unidad: "kg",      precio: 15200 },
    ],
  },

  {
    categoria: "Endulzantes, bebidas y leches vegetales",
    items: [
      { nombre: "Stevia líquida Jual",                  unidad: "600 cc",     precio: 14300 },
      { nombre: "Stevia Trever",                        unidad: "200 ml",     precio: 7450 },
      { nombre: 'Xilitol "0h Yeah!"',                   unidad: "200 grs",    precio: 9400 },
      { nombre: 'Jugo de Arándanos "Cuarto Creciente"', unidad: "1,5 litros", precio: 2400 },
      { nombre: '"Amande" Leche de almendras Original', unidad: "1 litro",    precio: 8500 },
      { nombre: '"Biba" Leche de avena',                unidad: "1 litro",    precio: 3340 },
    ],
  },

  {
    categoria: "Pastas y conservas",
    items: [
      { nombre: '"Doña Dominga" Pastas (consultar variedad)', unidad: "400 grs", precio: 5860, variedad: true },
      { nombre: '"Legume" Pastas (consultar variedad)',       unidad: "284 grs", precio: 4480, variedad: true },
      { nombre: '"Wakas" Pastas (consultar variedad)',        unidad: "250 grs", precio: 3700, variedad: true },
      { nombre: 'Tomate triturado "Cristo de los Cerros"',    unidad: "480 grs", precio: 6000 },
    ],
  },

  {
    categoria: "Congelados",
    items: [
      { nombre: '"Alkimyk Food" Milanesas de soja orgánicas',     unidad: "360 grs",    precio: 8000 },
      { nombre: '"Via Veg" Milanesas de Garbanzos',               unidad: "220 grs",    precio: 3850 },
      { nombre: '"Via Veg" Milanesas de Lentejas',                unidad: "220 grs",    precio: 3850 },
      { nombre: '"Casa Vegana" Toques de garbanzos - Lentejas',   unidad: "420 grs",    precio: 6000 },
      { nombre: '"Casa Vegana" Hamburguesas Lentejón canadiense', unidad: "4 unidades", precio: 6000 },
      { nombre: '"Casa Vegana" Hamburguesas Aduki y remolacha',   unidad: "4 unidades", precio: 6000 },
      { nombre: '"Casa Vegana" Hamburguesas Quinoa Mediterránea', unidad: "4 unidades", precio: 6000 },
      { nombre: '"Karinat" Mix Frutos Rojos',                     unidad: "300 grs",    precio: 8600 },
      { nombre: '"Karinat" Arándanos',                            unidad: "300 grs",    precio: 8700 },
      { nombre: '"Biomac" Frutos del Bosque',                     unidad: "500 grs",    precio: 12300 },
    ],
  },

  {
    categoria: "Cosmética natural",
    items: [
      { nombre: 'Crema facial diurna "Veganis"',             unidad: "unidad",       precio: 10800 },
      { nombre: 'Shampoo líquido "Veganis"',                 unidad: "unidad",       precio: 13900 },
      { nombre: 'Acondicionador líquido "Veganis"',          unidad: "unidad",       precio: 13900 },
      { nombre: 'Bits dentífrico en perlas "Meraki"',        unidad: "unidad",       precio: 8400 },
      { nombre: 'Hisopos sin plástico "Meraki"',             unidad: "100 unidades", precio: 3200 },
      { nombre: 'Desodorante "Botanika" Roll On Aloe Vera',  unidad: "60 ml",        precio: 9100 },
      { nombre: "Pasta Dental Ayurvédica Sudanta",           unidad: "200 grs",      precio: 5450 },
      { nombre: "Cepillos de dientes de Bambú para niños",   unidad: "unidad",       precio: 2860 },
      { nombre: "Cepillos de dientes de Bambú para adultos", unidad: "unidad",       precio: 2860 },
    ],
  },
];
