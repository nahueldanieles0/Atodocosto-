/* ==========================================================================
   TODO A COSTO - Catálogo de demostración
   --------------------------------------------------------------------------
   Trabajo práctico: réplica de una tienda de electrodomésticos.

   Datos: nombres, marcas y precios son reales y públicos, relevados del
   catálogo de la tienda de referencia. Las imágenes se guardan localmente en
   assets/productos/ y sólo se usan con fines académicos.

   Cantidad de productos: 5 por categoría (la mitad de los 10 que muestra el
   sitio original en cada carrusel).
   ========================================================================== */
window.CATALOGO = [
    {
        "id":  "ofertas",
        "titulo":  "APROVECHÁ ESTAS OFERTAS ÚNICAS",
        "tabs":  [
                     {
                         "id":  "lavado",
                         "label":  "LAVADO",
                         "productos":  [
                                           {
                                               "nombre":  "LAVARROPAS DREAN LFDR0710ISG0 CARGA FRONTAL GRIS",
                                               "marca":  "DREAN",
                                               "img":  "assets/productos/lavarropas-drean-lfdr0710isg0-carga-frontal-gris-inverter.jpg",
                                               "precio":  759999.0,
                                               "lista":  759999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  63334.0
                                           },
                                           {
                                               "nombre":  "LAVARROPAS ELECTROLUX ELAF207W 7 KG CARGA FRONTAL INVERTER",
                                               "marca":  "ELECTROLUX",
                                               "img":  "assets/productos/lavarropas-electrolux-elaf207w-7-kilos-carga-frontal-inverter.jpg",
                                               "precio":  649999.0,
                                               "lista":  826399.0,
                                               "cuotasN":  14,
                                               "cuotasV":  46429.0
                                           },
                                           {
                                               "nombre":  "LAVARROPAS TCL P6065FLW 6.5 KG CARGA FRONTAL MOON WHITE INVERTER",
                                               "marca":  "TCL",
                                               "img":  "assets/productos/lavarropas-tcl-p6065flw-6-kg-carga-frontal-inverter.jpg",
                                               "precio":  617599.0,
                                               "lista":  617599.0,
                                               "cuotasN":  12,
                                               "cuotasV":  51467.0
                                           },
                                           {
                                               "nombre":  "LAVARROPAS PANORAMIC PAN-WMCVSL CARGA SUPERIOR 4 KG",
                                               "marca":  "PANORAMIC",
                                               "img":  "assets/productos/lavarropas-panaramic-pan-wmcvsl-carga-superior-6-kilos.jpg",
                                               "precio":  400499.0,
                                               "lista":  460573.0,
                                               "cuotasN":  14,
                                               "cuotasV":  28608.0
                                           },
                                           {
                                               "nombre":  "LAVARROPAS SAMSUNG WW65A40000S 6.5 KG CARGA FRONTAL SILVER",
                                               "marca":  "SAMSUNG",
                                               "img":  "assets/productos/lavarropas-samsung-ww65a40000s-c-frontal-silver.jpg",
                                               "precio":  957199.0,
                                               "lista":  1148639.0,
                                               "cuotasN":  14,
                                               "cuotasV":  68372.0
                                           }
                                       ]
                     },
                     {
                         "id":  "aires",
                         "label":  "AIRES ACONDICIONADOS",
                         "productos":  [
                                           {
                                               "nombre":  "AIRE ACONDICIONADO TCL SPLIT 3350W F/C TACA-3350FCSD/ELITE 5 ON-OFF",
                                               "marca":  "TCL",
                                               "img":  "assets/productos/aireacondicionadotcl-split3350w-fc-taca-3350fcsd-elite5-on-off.jpg",
                                               "precio":  759999.0,
                                               "lista":  873999.0,
                                               "cuotasN":  14,
                                               "cuotasV":  54286.0
                                           },
                                           {
                                               "nombre":  "AIRE ACONDICIONADO NEBA SPLIT 6000W F/C AC6000",
                                               "marca":  "NEBA",
                                               "img":  "assets/productos/aire-neba-split-6000w-ac6000.jpg",
                                               "precio":  1175799.0,
                                               "lista":  1352169.0,
                                               "cuotasN":  14,
                                               "cuotasV":  83986.0
                                           },
                                           {
                                               "nombre":  "AIRE ACONDICIONADO BGH SPLIT 3600W F/C BS35WCDW SILENT AIR ON/OFF",
                                               "marca":  "BGH",
                                               "img":  "assets/productos/aireacondicionado-bgh-split3600w-fc-bs35wcdw-silentair-on-off-.jpg",
                                               "precio":  849999.0,
                                               "lista":  951999.0,
                                               "cuotasN":  14,
                                               "cuotasV":  60715.0
                                           },
                                           {
                                               "nombre":  "AIRE ACONDICIONADO BGH SPLIT 3650W F/C BSI37WCNX INVERTER SILENT AIR",
                                               "marca":  "BGH",
                                               "img":  "assets/productos/aire-acondicionado-bgh-split-3650w-fc-bsi37wcnx-inverter-silent-air.jpg",
                                               "precio":  985899.0,
                                               "lista":  985899.0,
                                               "cuotasN":  14,
                                               "cuotasV":  70422.0
                                           },
                                           {
                                               "nombre":  "AIRE ACONDICIONADO PHILCO DE VENTANA  3300W FRIO SOLO PHW32CA3AN",
                                               "marca":  "PHILCO",
                                               "img":  "assets/productos/aire-acondicionado-philco-de-ventana-phw32ca3an.jpg",
                                               "precio":  878599.0,
                                               "lista":  1036749.0,
                                               "cuotasN":  14,
                                               "cuotasV":  62758.0
                                           }
                                       ]
                     },
                     {
                         "id":  "smarttv",
                         "label":  "SMART TV",
                         "productos":  [
                                           {
                                               "nombre":  "SMART TV NOBLEX 58\" LED DB58X7580 ULTRA HD 4K ANDROID",
                                               "marca":  "NOBLEX",
                                               "img":  "assets/productos/noblex-58-led-db58x7580-ultra-hd-4k.jpg",
                                               "precio":  885899.0,
                                               "lista":  1018789.0,
                                               "cuotasN":  14,
                                               "cuotasV":  63279.0
                                           },
                                           {
                                               "nombre":  "SMART TV PHILCO 43\" LED PLD43FS25AH  FHD",
                                               "marca":  "PHILIPS",
                                               "img":  "assets/productos/smarttvphilco43-ledpld43fs25ahfhd.jpg",
                                               "precio":  529999.0,
                                               "lista":  529999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  44167.0
                                           },
                                           {
                                               "nombre":  "SMART TV ENOVA 75\" QLED TE75UG12-TDF FRAMELESS",
                                               "marca":  "ENOVA",
                                               "img":  "assets/productos/smart-tv-enova-75-qled-te75ug12-tdf.jpg",
                                               "precio":  1849799.0,
                                               "lista":  2219759.0,
                                               "cuotasN":  14,
                                               "cuotasV":  132129.0
                                           },
                                           {
                                               "nombre":  "SMART TV RCA 65\" LED G65P7UHD-F UHD 4K",
                                               "marca":  "RCA",
                                               "img":  "assets/productos/smart-tv-rca-65--led-g65p7uhd-f-uhd-4k.jpg",
                                               "precio":  1130999.0,
                                               "lista":  1130999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  94250.0
                                           },
                                           {
                                               "nombre":  "SMART TV BGH 32\" LED B3226G5G HD GOOGLE TV",
                                               "marca":  "BGH",
                                               "img":  "assets/productos/smart-tv-32-bgh-b3226g5g-hd-google-tv.jpg",
                                               "precio":  350199.0,
                                               "lista":  350199.0,
                                               "cuotasN":  12,
                                               "cuotasV":  29184.0
                                           }
                                       ]
                     },
                     {
                         "id":  "heladeras",
                         "label":  "HELADERAS",
                         "productos":  [
                                           {
                                               "nombre":  "FREEZER GAFA FGHI202B-M 200 LTS HORIZONTAL BLANCO INVERTER",
                                               "marca":  "GAFA",
                                               "img":  "assets/productos/freezer-gafa-fghi202b-200-lts-inverter.jpg",
                                               "precio":  585699.0,
                                               "lista":  714559.0,
                                               "cuotasN":  14,
                                               "cuotasV":  41836.0
                                           },
                                           {
                                               "nombre":  "HELADERA PHILCO PHNC304P NO FROST PLATA 299 LTS",
                                               "marca":  "PHILCO",
                                               "img":  "assets/productos/heladrea-philco-phnc304p-no-frost-plata.jpg",
                                               "precio":  1094399.0,
                                               "lista":  1291390.0,
                                               "cuotasN":  14,
                                               "cuotasV":  78172.0
                                           },
                                           {
                                               "nombre":  "HELADERA GAFA HGF-311P PLATA CICLICA 319LT",
                                               "marca":  "GAFA",
                                               "img":  "assets/productos/heladera-gafa-hgf-311p-plata-ciclica-319lt.jpg",
                                               "precio":  795499.0,
                                               "lista":  795499.0,
                                               "cuotasN":  12,
                                               "cuotasV":  66292.0
                                           },
                                           {
                                               "nombre":  "HELADERA DREAN HDR280F50B CICLICA 277 LTS",
                                               "marca":  "DREAN",
                                               "img":  "assets/productos/heladera-drean-hdr280f50b-ciclica-277litros-blanca.jpg",
                                               "precio":  699999.0,
                                               "lista":  799999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  58334.0
                                           },
                                           {
                                               "nombre":  "HELADERA WHIRLPOOL WRM46MK INOX NO FROST 383 LTS",
                                               "marca":  "WHIRLPOOL",
                                               "img":  "assets/productos/heladera-whirlpool-wrm46mk-inox-top-mount.jpg",
                                               "precio":  1153599.0,
                                               "lista":  1153599.0,
                                               "cuotasN":  12,
                                               "cuotasV":  96134.0
                                           }
                                       ]
                     },
                     {
                         "id":  "termotanques",
                         "label":  "TERMOTANQUES",
                         "productos":  [
                                           {
                                               "nombre":  "TERMOTANQUE SHERMAN TPGP080MSH13 80 LTS MG CARGA SUPERIOR",
                                               "marca":  "SHERMAN",
                                               "img":  "assets/productos/termotanque-tpgp080msh13.jpg",
                                               "precio":  467099.0,
                                               "lista":  467099.0,
                                               "cuotasN":  12,
                                               "cuotasV":  38925.0
                                           },
                                           {
                                               "nombre":  "TERMOTANQUE SHERMAN TECC085ESHK2 85 LTS ELECTRICO CARGA INFERIOR",
                                               "marca":  "SHERMAN",
                                               "img":  "assets/productos/termotanque-sherman-electrico-tecc085eshk2-85-l.jpg",
                                               "precio":  498299.0,
                                               "lista":  498299.0,
                                               "cuotasN":  12,
                                               "cuotasV":  41525.0
                                           },
                                           {
                                               "nombre":  "TERMOTANQUE SAIAR TPG120 120 LTS MG CARGA SUPERIOR",
                                               "marca":  "SAIAR",
                                               "img":  "assets/productos/1019.jpg",
                                               "precio":  759699.0,
                                               "lista":  835669.0,
                                               "cuotasN":  14,
                                               "cuotasV":  54265.0
                                           },
                                           {
                                               "nombre":  "TERMOTANQUE SAIAR TEPC055ESARIK2 55 LTS ELECTRICO CARGA SUPERIOR",
                                               "marca":  "SAIAR",
                                               "img":  "assets/productos/1014.jpg",
                                               "precio":  518599.0,
                                               "lista":  518599.0,
                                               "cuotasN":  12,
                                               "cuotasV":  43217.0
                                           },
                                           {
                                               "nombre":  "TERMOTANQUE SE├æORIAL TESZ-65 50 LTS ELECTRICO CARGA SUPERIOR",
                                               "marca":  "SE├æORIAL",
                                               "img":  "assets/productos/976.jpg",
                                               "precio":  409999.0,
                                               "lista":  409999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  34167.0
                                           }
                                       ]
                     }
                 ]
    },
    {
        "id":  "regalos",
        "titulo":  "REGALÁ ALGO MÁS QUE AMOR",
        "tabs":  [
                     {
                         "id":  "cocina",
                         "label":  "PEQUEÑOS COCINA",
                         "productos":  [
                                           {
                                               "nombre":  "PICADORA DAEWOO DFP-510MN NEGRA 500W",
                                               "marca":  "DAEWOO",
                                               "img":  "assets/productos/picadora-daewoo-dfp-510mn-negra.jpg",
                                               "precio":  39899.0,
                                               "lista":  39899.0,
                                               "cuotasN":  14,
                                               "cuotasV":  2850.0
                                           },
                                           {
                                               "nombre":  "LICUADORA LILIANA GLASSLIC AL340 NEGRO 850W",
                                               "marca":  "LILIANA",
                                               "img":  "assets/productos/licuadora-liliana-glasslic-al340-negro.jpg",
                                               "precio":  94999.0,
                                               "lista":  94999.0,
                                               "cuotasN":  14,
                                               "cuotasV":  6786.0
                                           },
                                           {
                                               "nombre":  "TOSTADORA PHILIPS HD2510/90 650W",
                                               "marca":  "PHILIPS",
                                               "img":  "assets/productos/tostadora-hd2510-90-650w.jpg",
                                               "precio":  62999.0,
                                               "lista":  62999.0,
                                               "cuotasN":  14,
                                               "cuotasV":  4500.0
                                           },
                                           {
                                               "nombre":  "FREIDORA DE AIRE SMARTLIFE SL-AF0050DB DIG 5L",
                                               "marca":  "SMARTLIFE",
                                               "img":  "assets/productos/freidora-de-aire-smartlife-sl-af0050db-dig-5l.jpg",
                                               "precio":  77599.0,
                                               "lista":  77599.0,
                                               "cuotasN":  14,
                                               "cuotasV":  5543.0
                                           },
                                           {
                                               "nombre":  "FREIDORA DE AIRE PEABODY PE-AFD720N S/ACEITE DIGITAL 7.2 LTS",
                                               "marca":  "PEABODY",
                                               "img":  "assets/productos/freidora-peabody-pe-afd720n-sin-aceite-digital.jpg",
                                               "precio":  140199.0,
                                               "lista":  140199.0,
                                               "cuotasN":  14,
                                               "cuotasV":  10015.0
                                           }
                                       ]
                     },
                     {
                         "id":  "cuidado",
                         "label":  "CUIDADO PERSONAL",
                         "productos":  [
                                           {
                                               "nombre":  "PLANCHA DE PELO BELLISSIMA CERAMIC LONG PLATES 11259 B9 100",
                                               "marca":  "BELLISSIMA",
                                               "img":  "assets/productos/plancha-bellissima-b9-100-11259.jpg",
                                               "precio":  35199.0,
                                               "lista":  35199.0,
                                               "cuotasN":  14,
                                               "cuotasV":  2515.0
                                           },
                                           {
                                               "nombre":  "PLANCHA DE PELO GAMA ELEGANCE AVOCADO",
                                               "marca":  "GAMA",
                                               "img":  "assets/productos/plancha-gama-elegance-avocado.jpg",
                                               "precio":  86199.0,
                                               "lista":  99000.0,
                                               "cuotasN":  14,
                                               "cuotasV":  6158.0
                                           },
                                           {
                                               "nombre":  "PLANCHA PARA PELO PHILIPS BHS515/00 SERIE 5000",
                                               "marca":  "PHILIPS",
                                               "img":  "assets/productos/plancha-de-pelo-philips-bhs51500-serie-5000.jpg",
                                               "precio":  89999.0,
                                               "lista":  89999.0,
                                               "cuotasN":  14,
                                               "cuotasV":  6429.0
                                           },
                                           {
                                               "nombre":  "DEPILADORA PHILIPS BRE708/00 SERIE 8000 INALAMBRICA",
                                               "marca":  "PHILIPS",
                                               "img":  "assets/productos/depiladora-philips-bre708-serie-8000-inalambrica.jpg",
                                               "precio":  129999.0,
                                               "lista":  399999.0,
                                               "cuotasN":  14,
                                               "cuotasV":  9286.0
                                           },
                                           {
                                               "nombre":  "PLANCHA GAMA ELEGANCE LED AVOCADO 3913",
                                               "marca":  "GAMA",
                                               "img":  "assets/productos/plancha-gama-elegance-led-avocado-3913.jpg",
                                               "precio":  101699.0,
                                               "lista":  120999.0,
                                               "cuotasN":  14,
                                               "cuotasV":  7265.0
                                           }
                                       ]
                     },
                     {
                         "id":  "bicicletas",
                         "label":  "BICICLETAS",
                         "productos":  [
                                           {
                                               "nombre":  "BICICLETA TOTEM RODADO 29 MTB TALLE M CELESTE",
                                               "marca":  "TOTEM",
                                               "img":  "assets/productos/bicicleta-totem-rodado-29-mtb-talle-m-celeste.jpg",
                                               "precio":  380799.0,
                                               "lista":  380799.0,
                                               "cuotasN":  14,
                                               "cuotasV":  27200.0
                                           },
                                           {
                                               "nombre":  "BICICLETA GRAVITY RODADO 29  BENZ T M/L NEGRO/VERDE 21V",
                                               "marca":  "GRAVITY",
                                               "img":  "assets/productos/bicicleta-gravity-rodado-29-benz-t-m-l-negro-verde-21-v.jpg",
                                               "precio":  335099.0,
                                               "lista":  335099.0,
                                               "cuotasN":  14,
                                               "cuotasV":  23936.0
                                           },
                                           {
                                               "nombre":  "BICICLETA KANY R29 MTB BK-AL2902 TALLE M AZUL",
                                               "marca":  "KANY",
                                               "img":  "assets/productos/bicicletakanyr29-mtb-bk-al2902-tallem--azul.jpg",
                                               "precio":  399999.0,
                                               "lista":  549999.0,
                                               "cuotasN":  14,
                                               "cuotasV":  28572.0
                                           },
                                           {
                                               "nombre":  "BICICLETA DRAKO RODADO 16 NAVY FULL CUADRO ALUMINIO",
                                               "marca":  "DRAKO",
                                               "img":  "assets/productos/bicicleta-drako-rodado-16-navy-full-cuadro-aluminio.jpg",
                                               "precio":  286499.0,
                                               "lista":  286499.0,
                                               "cuotasN":  14,
                                               "cuotasV":  20465.0
                                           },
                                           {
                                               "nombre":  "BICICLETA TOMASELLI RODADO 26 SKY SHIMANO TOURNEY 21 VEL",
                                               "marca":  "TOMASELLI",
                                               "img":  "assets/productos/1081.jpg",
                                               "precio":  347599.0,
                                               "lista":  347599.0,
                                               "cuotasN":  14,
                                               "cuotasV":  24829.0
                                           }
                                       ]
                     },
                     {
                         "id":  "notebooks",
                         "label":  "NOTEBOOKS",
                         "productos":  [
                                           {
                                               "nombre":  "NOTEBOOK ASUS X1504ZA VIVOBOOK CORE I5 8GB 512GB SSD 15.6 FHD SIN SIST. OP.",
                                               "marca":  "ASUS",
                                               "img":  "assets/productos/notebook-asus-x1504za-vivobook-core-i5-8gb-512gb-ssd-15-6-fhd-sin-sist--op-.jpg",
                                               "precio":  1156799.0,
                                               "lista":  1156799.0,
                                               "cuotasN":  12,
                                               "cuotasV":  96400.0
                                           },
                                           {
                                               "nombre":  "NOTEBOOK GFAST N-154 N4020 4GB 120SSD 14.1HD WIN11",
                                               "marca":  "GFAST",
                                               "img":  "assets/productos/notebook-gfast-n-154-n4020-4gb-120ssd-14-1hd-win11.jpg",
                                               "precio":  469999.0,
                                               "lista":  499999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  39167.0
                                           },
                                           {
                                               "nombre":  "NOTEBOOK ACER ASPIRE LITE INTEL I3 N355 8/256GB 14\"+ MOCHILA XPANDPACK NEGRA",
                                               "marca":  "ACER",
                                               "img":  "assets/productos/notebookaceraspire-liteinteli3n355.jpg",
                                               "precio":  985999.0,
                                               "lista":  985999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  82167.0
                                           },
                                           {
                                               "nombre":  "NOTEBOOK LENOVO IP SLIM 3 15ARP10 16GB 512GB",
                                               "marca":  "LENOVO",
                                               "img":  "assets/productos/notebooklenovoip-slim3-15arp10-16gb-512gb.jpg",
                                               "precio":  2253899.0,
                                               "lista":  2253899.0,
                                               "cuotasN":  12,
                                               "cuotasV":  187825.0
                                           },
                                           {
                                               "nombre":  "NOTEBOOK HP 15-FC0251LA R5 8GB 512GB 15.6 FHD",
                                               "marca":  "HP",
                                               "img":  "assets/productos/notebook-hp-15fc0251la-r5-8gb-512gb.jpg",
                                               "precio":  1522299.0,
                                               "lista":  1522299.0,
                                               "cuotasN":  12,
                                               "cuotasV":  126859.0
                                           }
                                       ]
                     },
                     {
                         "id":  "celulares",
                         "label":  "CELULAR",
                         "productos":  [
                                           {
                                               "nombre":  "CELULAR MOTOROLA G06 AZUL 4+64 GB NFC",
                                               "marca":  "MOTOROLA",
                                               "img":  "assets/productos/celular-motorola-g06-nfc-64-4-gb-azul.jpg",
                                               "precio":  189999.0,
                                               "lista":  259999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  15834.0
                                           },
                                           {
                                               "nombre":  "CELULAR MOTOROLA G06 NARANJA 4+64 GB NFC",
                                               "marca":  "MOTOROLA",
                                               "img":  "assets/productos/celular-motorola-g06-nfc-64-4-gb-naranja.jpg",
                                               "precio":  189999.0,
                                               "lista":  259999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  15834.0
                                           },
                                           {
                                               "nombre":  "CELULAR SAMSUNG GALAXY A16 4/128 BLACK",
                                               "marca":  "SAMSUNG",
                                               "img":  "assets/productos/celular-samsung-galaxy-a16-4-128-black.jpg",
                                               "precio":  359999.0,
                                               "lista":  469999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  30000.0
                                           },
                                           {
                                               "nombre":  "CELULAR MOTOROLA G17 ROSA 4 + 256 GB",
                                               "marca":  "MOTOROLA",
                                               "img":  "assets/productos/celular-motorola-g17-rosa-4-256-gb.jpg",
                                               "precio":  369999.0,
                                               "lista":  449999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  30834.0
                                           },
                                           {
                                               "nombre":  "CELULAR SAMSUNG GALAXY A27 8/256 5G BLACK",
                                               "marca":  "SAMSUNG",
                                               "img":  "assets/productos/celularsamsunggalaxya27-8-256-5g-black-.jpg",
                                               "precio":  799999.0,
                                               "lista":  999999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  66667.0
                                           }
                                       ]
                     }
                 ]
    },
    {
        "id":  "airelibre",
        "titulo":  "EMPEZÁ A DISFRUTAR AL AIRE LIBRE",
        "tabs":  [
                     {
                         "id":  "jardin",
                         "label":  "MUEBLES DE JARDÍN",
                         "productos":  [
                                           {
                                               "nombre":  "REPOSERA VOSS 2000 MIAMI DAKAR",
                                               "marca":  "VOSS 2000",
                                               "img":  "assets/productos/reposera-voss2000-miami-dakar.jpg",
                                               "precio":  216099.0,
                                               "lista":  216099.0,
                                               "cuotasN":  14,
                                               "cuotasV":  15436.0
                                           },
                                           {
                                               "nombre":  "CANASTO PARA SILLAS HILGERT PLEGABLES ART 0711",
                                               "marca":  "HILGERT",
                                               "img":  "assets/productos/canastoparasillas-hilgertplegables-art0711-.jpg",
                                               "precio":  104299.0,
                                               "lista":  104299.0,
                                               "cuotasN":  14,
                                               "cuotasV":  7450.0
                                           },
                                           {
                                               "nombre":  "GAZEBO PLEGABLE AVELINO T7982 VERDE",
                                               "marca":  "AVELINO S.A.",
                                               "img":  "assets/productos/gazebo-plegable-avelino-t981-verde.jpg",
                                               "precio":  259099.0,
                                               "lista":  259099.0,
                                               "cuotasN":  14,
                                               "cuotasV":  18508.0
                                           },
                                           {
                                               "nombre":  "SILLA PLEGABLE CRIVEL YC-049 BLANCO",
                                               "marca":  "CRIVEL",
                                               "img":  "assets/productos/silla-plegable-crivel-yc-049-blanco.jpg",
                                               "precio":  55799.0,
                                               "lista":  55799.0,
                                               "cuotasN":  14,
                                               "cuotasV":  3986.0
                                           },
                                           {
                                               "nombre":  "SOMBRILLA CRIVEL SJB-3M C/MANIVELA",
                                               "marca":  "CRIVEL",
                                               "img":  "assets/productos/sombrilla-crivel-sjb-3m-con-manivela-blanca.jpg",
                                               "precio":  95499.0,
                                               "lista":  95499.0,
                                               "cuotasN":  14,
                                               "cuotasV":  6822.0
                                           }
                                       ]
                     },
                     {
                         "id":  "camping",
                         "label":  "CAMPING",
                         "productos":  [
                                           {
                                               "nombre":  "SILLA MOR OVERSIZE 2132 ALUMINIO AZUL",
                                               "marca":  "MOR",
                                               "img":  "assets/productos/silla-mor-oversize-2132-azul-aluminio.jpg",
                                               "precio":  88999.0,
                                               "lista":  88999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  7417.0
                                           },
                                           {
                                               "nombre":  "REPOSERA MOR 2107 BLANCO ALUMINIO 4 POS",
                                               "marca":  "MOR",
                                               "img":  "assets/productos/reposera-mor-summer-aluminio-blanco.jpg",
                                               "precio":  80899.0,
                                               "lista":  80899.0,
                                               "cuotasN":  12,
                                               "cuotasV":  6742.0
                                           },
                                           {
                                               "nombre":  "BOLSA DE DORMIR SPINIT CLASSIC 2 NEGRA. ART.260035",
                                               "marca":  "SPINIT",
                                               "img":  "assets/productos/bolsa-de-dormir-spinit-classic-2-negra--art-260035.jpg",
                                               "precio":  32799.0,
                                               "lista":  32799.0,
                                               "cuotasN":  12,
                                               "cuotasV":  2734.0
                                           },
                                           {
                                               "nombre":  "REPOSERA MOR 2155 SUMMER 4 POSICION ALUMINIO NEGRO",
                                               "marca":  "MOR",
                                               "img":  "assets/productos/reposera-mor-negro-summer-2155-aluminio.jpg",
                                               "precio":  80899.0,
                                               "lista":  80899.0,
                                               "cuotasN":  12,
                                               "cuotasV":  6742.0
                                           },
                                           {
                                               "nombre":  "CARPA OUTDOORS EASYCAMP 7002 NARANJA",
                                               "marca":  "OUTDOORS",
                                               "img":  "assets/productos/carpa-outdoors-easycamp-7002.jpg",
                                               "precio":  54099.0,
                                               "lista":  54099.0,
                                               "cuotasN":  12,
                                               "cuotasV":  4509.0
                                           }
                                       ]
                     },
                     {
                         "id":  "herramientas",
                         "label":  "HERRAMIENTAS",
                         "productos":  [
                                           {
                                               "nombre":  "DESMALEZADORA TOAY JLD53ME 52CC VERDE",
                                               "marca":  "TOAY",
                                               "img":  "assets/productos/desmalezadora-toay-jld53me-52cc-verde.jpg",
                                               "precio":  183899.0,
                                               "lista":  183899.0,
                                               "cuotasN":  12,
                                               "cuotasV":  15325.0
                                           },
                                           {
                                               "nombre":  "CORTACERCO LUSQTOFF COL550-8 ELECTRICO 550 W",
                                               "marca":  "LUSQTOFF",
                                               "img":  "assets/productos/cortacero-lusqtoff-col550-8-electrico.jpg",
                                               "precio":  136399.0,
                                               "lista":  136399.0,
                                               "cuotasN":  12,
                                               "cuotasV":  11367.0
                                           },
                                           {
                                               "nombre":  "CORTADORA DE CESPED PETRI 3/4 HP CON BOLSA",
                                               "marca":  "PETRI",
                                               "img":  "assets/productos/50.jpg",
                                               "precio":  319999.0,
                                               "lista":  319999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  26667.0
                                           },
                                           {
                                               "nombre":  "DESMALEZADORA PETRI CG520-HB 52CC",
                                               "marca":  "PETRI",
                                               "img":  "assets/productos/desmalezadora-petri-cg520-hb-52-cc.jpg",
                                               "precio":  245599.0,
                                               "lista":  245599.0,
                                               "cuotasN":  12,
                                               "cuotasV":  20467.0
                                           },
                                           {
                                               "nombre":  "CUBIERTA BRIDGESTONE 215/50 R17 91V TURANZA T001",
                                               "marca":  "BRIDGESTONE",
                                               "img":  "assets/productos/cubiertabridgestone-215-50r1791v-turanzat001-.jpg",
                                               "precio":  307399.0,
                                               "lista":  307399.0,
                                               "cuotasN":  12,
                                               "cuotasV":  25617.0
                                           }
                                       ]
                     },
                     {
                         "id":  "fitness",
                         "label":  "FITNESS DEPORTE",
                         "productos":  [
                                           {
                                               "nombre":  "BICICLETA GIMNASIA RANDERS ARG-456 VERTICAL",
                                               "marca":  "RANDERS",
                                               "img":  "assets/productos/bicicleta-de-gimnasia-randers-arg-456.jpg",
                                               "precio":  591599.0,
                                               "lista":  591599.0,
                                               "cuotasN":  12,
                                               "cuotasV":  49300.0
                                           },
                                           {
                                               "nombre":  "CINTA SEMIKON TE-004F/2AS MOTOR 1.25HP",
                                               "marca":  "SEMIKON",
                                               "img":  "assets/productos/cinta-semikon-te-004f-2as-motor-1-25-hp.jpg",
                                               "precio":  964599.0,
                                               "lista":  964599.0,
                                               "cuotasN":  12,
                                               "cuotasV":  80384.0
                                           },
                                           {
                                               "nombre":  "CINTA RANDERS ARG-366X  MOTORIZADA ULTRAPLANA",
                                               "marca":  "RANDERS",
                                               "img":  "assets/productos/cinta-randers-arg-366-x-motorizada-ultraplana.jpg",
                                               "precio":  536299.0,
                                               "lista":  536299.0,
                                               "cuotasN":  12,
                                               "cuotasV":  44692.0
                                           },
                                           {
                                               "nombre":  "GIMNASIO SEMIKON TE-1203DG  50 KG GRIS PLATA",
                                               "marca":  "SEMIKON",
                                               "img":  "assets/productos/gimnasio-semikon-te-1203dg.jpg",
                                               "precio":  1091899.0,
                                               "lista":  1091899.0,
                                               "cuotasN":  12,
                                               "cuotasV":  90992.0
                                           },
                                           {
                                               "nombre":  "BICICLETA GIMNASIA SEMIKON TE-851AP TIPO SPINNING",
                                               "marca":  "SEMIKON",
                                               "img":  "assets/productos/28702072.jpg",
                                               "precio":  522599.0,
                                               "lista":  522599.0,
                                               "cuotasN":  12,
                                               "cuotasV":  43550.0
                                           }
                                       ]
                     },
                     {
                         "id":  "termicos",
                         "label":  "TÉRMICOS",
                         "productos":  [
                                           {
                                               "nombre":  "CONSERVADORA MOR 75L AZUL 25108191",
                                               "marca":  "MOR",
                                               "img":  "assets/productos/conservadora-mor-75l-azul-25108191.jpg",
                                               "precio":  90999.0,
                                               "lista":  90999.0,
                                               "cuotasN":  12,
                                               "cuotasV":  7584.0
                                           },
                                           {
                                               "nombre":  "CONSERVADORA REEBOK RBK-CBG-BK NEGRO",
                                               "marca":  "REEBOK",
                                               "img":  "assets/productos/conservadora-reebok-rbk-cbg-bk-negro.jpg",
                                               "precio":  91099.0,
                                               "lista":  91099.0,
                                               "cuotasN":  12,
                                               "cuotasV":  7592.0
                                           },
                                           {
                                               "nombre":  "SUPERTERMO TERMOLAR 1095CI 5 LTS GRIS/VERDE",
                                               "marca":  "TERMOLAR",
                                               "img":  "assets/productos/supertermo-termolar-1095ci-5-litros-gris-verde.jpg",
                                               "precio":  23699.0,
                                               "lista":  23699.0,
                                               "cuotasN":  12,
                                               "cuotasV":  1975.0
                                           },
                                           {
                                               "nombre":  "TERMO KANJIHOME KJH-PE10M-V 1 LT VERDE",
                                               "marca":  "KANJIHOME",
                                               "img":  "assets/productos/termo-kanjihome-kjh-pe10m-v-1-litro-verde.jpg",
                                               "precio":  84199.0,
                                               "lista":  84199.0,
                                               "cuotasN":  12,
                                               "cuotasV":  7017.0
                                           },
                                           {
                                               "nombre":  "CONSERVADORA TERMOLAR 3500CIPV 8 LTS GRIS/VERDE",
                                               "marca":  "TERMOLAR",
                                               "img":  "assets/productos/conservadora-termolar-3500cipv-8-litros-gris-verde.jpg",
                                               "precio":  28899.0,
                                               "lista":  28899.0,
                                               "cuotasN":  12,
                                               "cuotasV":  2409.0
                                           }
                                       ]
                     }
                 ]
    }
];
