// Meeneemlijst Jin Long, overgenomen uit nieuwe-afhaallijst-2026.pdf (nummers en prijzen zoals op de lijst).
window.LIJST = [
  { id: 'soepen', t: 'Soepen', items: [
    [1, 'Kippensoep', '', '4,00'],
    [2, 'Tomatensoep', '', '4,00'],
    [3, 'Haaivinnensoep', '', '4,20'],
    [4, 'Champignonsoep', '', '4,20'],
    [5, 'Suan La soep', '', '5,80'],
    [6, 'Wan Tan soep', '', '6,00']
  ]},
  { id: 'voor', t: 'Voor- en bijgerechten', items: [
    [7, 'Kroepoek', '', '3,00'],
    [8, 'Pansit Goreng', '', '3,00'],
    [9, 'Pisang Goreng', '', '3,80'],
    [10, 'Kleine Chin. Loempia', '4 stuks', '4,90'],
    [11, 'Loempia', '', '5,20'],
    [12, 'Loempia stoofvlees', '', '8,40'],
    [13, 'Saté Babi', 'varkensvlees, 3 stokjes', '5,20'],
    [14, 'Saté Ajam', 'kipfilet, 3 stokjes', '5,20'],
    [15, 'Patat', '', '2,90'],
    [16, 'Pai Qui', 'varkensribbetjes', '6,30'],
    [17, 'Witte rijst', '', '2,90'],
    [18, 'Kippenboutje', '', '2,50'],
    [19, 'Atjar', '', '2,50'],
    [20, 'Diverse sauzen', 'vanaf', '3,00']
  ]},
  { id: 'nasi', t: 'Nasi / Bami goreng', items: [
    [21, 'Nasi / Bami klein', '', '5,40'],
    [22, 'Nasi / Bami met ei en vlees', '', '7,20'],
    [23, 'Nasi / Bami met 3 stokjes saté', '', '11,80'],
    [24, 'Nasi / Bami speciaal', 'babi pangang en 2 st. saté', '16,40'],
    [25, 'Nasi / Bami met gesneden kipfilet', 'en groente (apart)', '12,00'],
    [26, 'Nasi / Bami met varkensvlees', 'en groente (apart)', '12,00'],
    [27, 'Nasi / Bami met garnalen', 'en groente (apart)', '16,50'],
    [28, 'Nasi / Bami met gesneden ossenhaas', '', '16,80'],
    [29, 'Nasi / Bami met Babi Pangang', 'bedekt', '12,50'],
    [30, 'Chin. Nasi / Chin. Bami', 'kleine garnalen, Tsa Sieuw en groente', '13,30'],
    [31, 'Nasi / Bami Singapore', 'kleine garnalen, Tsa Sieuw, groente en kerrie', '13,30'],
    [32, 'Kai Yuk Fan / Ming', 'nasi/bami, kip, babi pangang en 2 st. saté', '18,90'],
    [33, 'Foe Yuk Fan / Ming', 'nasi/bami, foe yong hai, babi pangang en 2 st. saté', '18,90'],
    [34, 'Ko Yuk Fan / Ming', 'nasi/bami, koe loe yuk, babi pangang en 2 st. saté', '18,90'],
    [35, 'Tjap Yuk Fan / Ming', 'nasi/bami, tjap tjoy, babi pangang en 2 st. saté', '18,90'],
    [36, 'Hay Yuk Fan / Ming', 'nasi/bami, geb. garnalen, babi pangang en 2 st. saté', '18,90'],
    [37, 'Hong Yuk Fan / Ming', 'nasi/bami, runderstoof, babi pangang en 2 st. saté', '19,50'],
    [38, 'Nasi / Bami "Jin Long"', 'nasi/bami, foe yong hai, babi pangang, koe loe yuk en 2 st. saté', '21,90']
  ]},
  { id: 'mihoen', t: 'Mihoen', items: [
    [39, 'Mihoen met varkensvlees', '', '12,90'],
    [40, 'Mihoen met kipfilet', '', '12,90'],
    [41, 'Mihoen met garnalen', '', '17,00'],
    [42, 'Mihoen met Babi Pangang', 'bedekt', '14,20'],
    [43, 'Mihoen Singapore', 'kleine garnalen, Tsa Sieuw, groente en kerrie', '14,20'],
    [44, 'Mihoen "Jin Long"', 'mihoen, foe yong hai, babi pangang, koe loe yuk en 2 st. saté', '23,40']
  ]},
  { id: 'omelet', t: 'Omelet', rijst: true, items: [
    [47, 'Foe Yong Hai met kipfilet', '', '13,30'],
    [48, 'Foe Yong Hai met krab', '', '13,90'],
    [49, 'Foe Yong Hai met Chinese garnalen', '', '17,00']
  ]},
  { id: 'groente', t: 'Groente', rijst: true, items: [
    [50, '¾ Tjap Tjoy met varkensvlees', '', '10,80'],
    [51, 'Tjap Tjoy met varkensvlees', '', '13,00'],
    [52, 'Tjap Tjoy met kipfilet', '', '13,00'],
    [53, 'Tjap Tjoy met ossenhaas', '', '16,50'],
    [54, 'Tjap Tjoy met Chinese garnalen', '', '16,50'],
    [55, 'Tjap Tjoy "Jin Long"', 'tjap tjoy, foe yong hai, babi pangang, koe loe yuk en 2 st. saté', '24,90'],
    [56, 'Tjap kan Choy', 'kipfilet, garnalen, ossenhaas en groente', '18,90']
  ]},
  { id: 'vega', t: 'Vegetarisch', rijst: true, items: [
    [57, 'Foe Yong Hai', '', '12,80'],
    [58, 'Tjap Tjoy', '', '12,80'],
    [59, 'Tau Fu met kerriesaus', '', '12,90'],
    [60, 'Tau Fu met Chin. champignons', '', '13,50']
  ]},
  { id: 'rund', t: 'Rundvlees', rijst: true, items: [
    [61, 'Ossenhaas met kerriesaus', '', '19,40'],
    [62, 'Ossenhaas met champignons', '', '19,40'],
    [63, 'Ossenhaas met Chin. champignons', '', '20,90'],
    [64, 'Tau Si Ngau Yuk', 'ossenhaas met pittige zwarte bonensaus', '20,90']
  ]},
  { id: 'vlees', t: 'Vlees', rijst: true, items: [
    [65, '¾ Babi Pangang', '', '12,50'],
    [66, 'Babi Pangang', '', '16,00'],
    [67, 'Babi Pangang met kerriesaus', '', '16,70'],
    [68, 'Babi Ketjap', '', '16,70'],
    [69, 'Tsa Sieuw', '', '17,90'],
    [70, 'Geroosterd speenvarken', '', '17,90'],
    [71, 'Varkenshaas met kerriesaus', '', '15,00'],
    [72, 'Varkenshaas met champignons', '', '15,00'],
    [73, 'Varkenshaas met ananas', '', '15,00'],
    [74, 'Tau Si Yuk', 'varkenshaas met pittige zwarte bonensaus', '16,40'],
    [75, 'Koe Loe Yuk', '', '16,00'],
    [76, 'Cantonese Koe Loe Yuk', 'gepaneerde varkenshaas met zoetzure saus', '16,90']
  ]},
  { id: 'kip', t: 'Kip', rijst: true, items: [
    [77, 'Ajam Pangang', '', '15,50'],
    [78, 'Ajam Ketjap', '', '15,00'],
    [79, 'Kipfilet met kerriesaus', '', '15,00'],
    [80, 'Kipfilet met champignons', '', '15,00'],
    [81, 'Kipfilet met ananas', '', '15,00'],
    [82, 'Kipfilet met tomatensaus', '', '15,00'],
    [83, 'Kipfilet met broccoli', '', '15,00'],
    [84, 'Kipfilet met Chin. champignons', '', '15,90'],
    [85, 'Kipfilet met cashewnoten', '', '16,40'],
    [86, 'Koe Loe Kai', '', '16,00'],
    [87, 'Tau Si Kai', 'kipfilet met pittige zwarte bonensaus', '16,40'],
    [88, 'Kung Pao Kai', 'kipfilet met pittige zoete saus', '16,90'],
    [89, 'Sam Choy Kai', 'gepaneerde kipfilet in zoetzure saus met paprika en ananas', '16,90']
  ]},
  { id: 'eend', t: 'Eend', rijst: true, items: [
    [90, 'Shau Ap', 'geroosterde originele Peking eend met pruimensaus', '20,90'],
    [91, 'Tong Ko Ap', 'geroosterde Peking eend met Chin. champignons', '19,50']
  ]},
  { id: 'vis', t: 'Garnalen & vis', rijst: true, items: [
    [92, 'Gebakken garnalen', '8 stuks', '18,90'],
    [93, 'Garnalen met kerriesaus', '', '18,90'],
    [94, 'Garnalen met champignons', '', '18,90'],
    [95, 'Garnalen met Chin. champignons', '', '18,90'],
    [96, 'Tau Si Ha', 'garnalen met pittige zwarte bonensaus', '19,50'],
    [97, 'Kung Pao Ha', 'garnalen in pikante zoete saus', '19,90'],
    [98, 'Ka Lee Yu Ping', 'gepaneerde tongfilet met kerriesaus', '17,00'],
    [99, 'Wu Lu Yu Ping', 'tongfilet met pikante saus', '17,00']
  ]},
  { id: 'indisch', t: 'Indisch & rijsttafels', items: [
    [100, 'Nasi / Bami Rames', '', '12,50'],
    [101, 'Nasi / Bami Rames speciaal', 'kippenboutje en 2 st. saté', '15,50'],
    [102, 'Gado Gado', '', '10,50'],
    [103, 'Indische Rijsttafel', 'voor 1 persoon', '21,90'],
    [104, 'Indische Rijsttafel', 'voor 2 personen', '35,00'],
    [105, 'Chinese Rijsttafel', 'voor 2 personen: babi pangang, koe loe yuk, tjap tjoy, kip kerrie, saté en kroepoek', '35,00'],
    [106, 'Chinees Indisch Rijsttafel', "voor 4 personen: gep. garnalen, koe loe yuk, babi pangang, tjap tjoy, kung pao kai, daging roedjak, daging smoor, sajoer, saté, foe yong hai, kroepoek en mini loempia's", '85,00']
  ]}
];
