// Afhaalprijslijst Lotus (overgetypt uit hun menukaart-afbeeldingen, 2026).
// Item: [nummer, naam, omschrijving, prijs, kenmerken]  kenmerken: g = glutenvrij, v = vegetarisch
window.KAART = [
  { id: 'soepen', t: 'Soepen', items: [
    [1, 'Kippensoep', '', '5,70', 'g'],
    [2, 'Tomatensoep', '', '5,70', ''],
    [3, 'Haaienvinnensoep', '', '5,70', 'g'],
    [4, 'Wan Tan soep', 'kipbouillon met vleesflensjes', '7,70', ''],
    [5, 'Shanghai Wan Tan soep', 'kipbouillon met garnaalflensjes en vleesflensjes', '8,20', ''],
    [6, 'Peking soep', 'licht gebonden soep met taufu, pikante groenten en vlees', '8,00', ''],
    [7, 'Tom Yam Koong', 'pikante Thaise garnalensoep', '8,00', 'g'],
    [8, 'Maissoep', 'licht gebonden soep met kippenvlees en mais', '5,70', 'g'],
    [9, 'Groentensoep', '', '5,70', 'gv']
  ]},
  { id: 'voor', t: 'Voor- en bijgerechten', items: [
    [10, 'Loempia speciaal', 'handgemaakte Chinese loempia', '6,50', ''],
    [11, 'Mini Loempia met zoetzure saus', '8 stuks', '5,50', 'v'],
    [12, 'Vietnamese Loempia met zoetzure saus', '2 stuks', '5,50', ''],
    [13, 'Kroepoek', '', '4,00', ''],
    [14, 'Pangsit met zoetzure saus', '6 stuks', '6,00', ''],
    [15, 'Paikwak geroosterde varkens spareribs', '', '8,30', 'g'],
    [16, 'Saté Babi', 'varkensvlees, 3 stokjes', '8,00', ''],
    [17, 'Saté Ajam', 'kippenvlees, 3 stokjes', '8,00', ''],
    [18, 'Saté Oedang', 'garnalen, 3 stokjes', '10,70', ''],
    [19, 'Saté pittig varkensvlees in ketjap saus', '3 stokjes', '8,00', ''],
    [20, 'Pisang Goreng', 'gebakken banaan', '5,80', 'v'],
    [21, 'Satésaus', 'pindasaus', '3,50', ''],
    [22, 'Patat', '', '3,50', ''],
    [23, 'Dimsum Ha kau', 'Chinese dumpling, garnaal', '9,00', ''],
    [24, 'Dimsum Siu Mai', 'Chinese dumpling, gemengd vlees', '7,00', ''],
    [25, 'Dimsum Au Yuk', 'Chinese dumpling, biefstuk', '8,00', ''],
    [26, 'Gebakken Dimsum combinatie', '4 soorten', '10,00', ''],
    [27, 'Pikante Kroepoek', '', '4,00', 'v'],
    [28, 'Atjar', '', '3,50', 'v']
  ]},
  { id: 'nasi', t: 'Nasi en bami', items: [
    [30, 'Nasi Goreng met ei en varkensvlees', '', '8,00', 'g'],
    [31, 'Nasi Goreng speciaal', 'met ¼ kip en 2 stokjes saté', '15,50', ''],
    [32, 'Nasi Goreng speciaal compleet', 'met Babi Pangang, Koe Lu Yuk, kip en saté', '19,00', ''],
    [33, 'Nasi Goreng à la Singapore', 'gebakken nasi met garnalen, varkensvlees, groenten en kerrie', '15,00', 'g'],
    [34, 'Yeung Chow Fan', 'speciale Chinese nasi met garnalen en vlees', '15,00', 'g'],
    [35, 'Nasi Goreng kip', 'droog gebakken nasi met kippenvlees en groenten', '14,00', 'g'],
    [36, 'Bami Goreng met ei en varkensvlees', '', '8,00', ''],
    [37, 'Bami Goreng speciaal', 'met ¼ kip en 2 stokjes saté', '15,50', ''],
    [38, 'Bami Goreng speciaal compleet', 'met Babi Pangang, Koe Lu Yuk, kip en saté', '19,00', ''],
    [39, 'Chinese bami goreng', 'vegetarische Chinese bami', '13,50', 'v'],
    [40, 'Canton Chow Min garnalen en groente', 'gebakken Chinese bami met varkensvlees, garnalen en groenten', '16,00', ''],
    [41, 'Bami Goreng kip', 'droog gebakken Chinese bami met kippenvlees en groenten', '15,00', '']
  ]},
  { id: 'meihoen', t: 'Meihoen', items: [
    [50, 'Meihoen Goreng', 'vegetarische meihoen', '13,50', 'gv'],
    [51, 'Meihoen Goreng met kippenvlees', '', '14,50', 'g'],
    [52, 'Meihoen Goreng met varkensvlees', '', '14,50', 'g'],
    [53, 'Meihoen Goreng met Chinese garnalen', '', '20,50', 'g'],
    [54, 'Meihoen Goreng à la Singapore', 'met garnalen, varkensvlees, groenten en kerrie', '17,50', 'g'],
    [55, 'Meihoen Goreng speciaal compleet', 'met Babi Pangang, Koe Loe Yuk, kip en saté', '20,50', ''],
    [56, 'Meihoen Goreng met biefstuk', '', '18,50', 'g']
  ]},
  { id: 'ei', t: 'Eiergerechten', rijst: true, items: [
    [60, 'Foe Yong Hai varkensvlees', '', '14,50', ''],
    [61, 'Foe Yong Hai kippenvlees', '', '14,50', ''],
    [62, 'Foe Yong Hai Chinese garnalen', '', '20,50', ''],
    [63, 'Foe Yong Hai krab', '', '20,50', '']
  ]},
  { id: 'groenten', t: 'Groentengerechten', rijst: true, items: [
    [70, 'Tjap Tjoy varkensvlees', '', '14,50', 'g'],
    [71, 'Tjap Tjoy kippenvlees', '', '14,50', 'g'],
    [72, 'Tjap Tjoy biefstuk', '', '17,50', 'g'],
    [73, 'Tjap Tjoy garnalen', '', '20,50', 'g'],
    [74, 'Tjap Tjoy Peking eend', '', '17,50', 'g'],
    [75, 'Tjap Tjoy Lotus', 'met varkensvlees, kip en garnalen', '19,50', 'g'],
    [76, 'Broccoli kip', '', '16,70', 'g'],
    [77, 'Broccoli bief', '', '18,50', 'g']
  ]},
  { id: 'vega', t: 'Vegetarisch', rijst: true, items: [
    [80, 'Chai Tjap Tjoy', 'schotel met diverse groenten', '13,50', 'gv'],
    [81, 'Sam Zee taugé', 'taugé groenten met diverse soorten paddenstoelen', '13,50', 'gv'],
    [82, 'Chai Foe Hai', 'Foe Yong Hai met groenten', '13,50', 'v'],
    [83, 'Low Hon Chai', 'authentiek Boeddhistische groenten', '14,70', 'gv'],
    [84, 'Gado Gado', 'vegetarische schotel met taugé, kroepoek en pindasaus', '13,50', 'v']
  ]},
  { id: 'varken', t: 'Varkensvlees', rijst: true, items: [
    [90, 'Babi Pangang', 'krokant gebakken varkensfilet met atjar en Pangang saus', '18,00', ''],
    [91, 'Babi ketjap', 'krokant gebakken varkensfilet met pikante ketjap saus', '18,00', 'g'],
    [92, 'Cha Siu Pangang', 'geroosterde varkensfilet met Pangang saus', '19,00', ''],
    [93, 'Cha Siu honingsaus', 'geroosterde varkensfilet met honing en sojasaus', '19,00', 'g'],
    [94, 'Siu Yuk', 'krokant gebakken speenvarkenslappen met pikante roedjaksaus', '20,00', 'g'],
    [95, 'Koe Loe Yuk', 'gepaneerde varkensballetjes met zoetzure saus', '18,00', '']
  ]},
  { id: 'kip', t: 'Kip', rijst: true, items: [
    [100, 'Kipfilet in kerriesaus', '', '17,00', 'g'],
    [101, 'Kipfilet met champignons', '', '17,00', 'g'],
    [102, 'Kip Tausi', 'kipfilet in zwarte bonensaus', '17,00', 'g'],
    [103, 'Po Low kip', 'kipfilet met ananas in zoetzure saus', '17,00', 'g'],
    [104, 'Kip à la Malaka', 'gebakken kipfilet met satésaus', '17,00', ''],
    [105, 'Koe Loe Kai', 'gepaneerde kipballetjes met zoetzure saus', '18,00', ''],
    [106, 'Cho Kou Kai', 'kipfilet met Chinese champignons in speciale pikante Tausi saus', '17,00', 'g'],
    [107, 'Tjieuw Jim Kai', 'droog gebakken kipfilet met verse peper en uien', '18,00', ''],
    [108, 'Ketjap kip', 'kipfilet in pikante ketjap saus', '17,00', 'g'],
    [109, 'Sa-tea kip', 'kipfilet met pikante Sa-tea saus', '18,50', 'g']
  ]},
  { id: 'bief', t: 'Biefstuk', rijst: true, items: [
    [110, 'Tausi bief', 'gesneden biefstuk in zwarte bonensaus', '19,50', 'g'],
    [111, 'Kerrie bief', 'gesneden biefstuk in kerriesaus', '19,50', 'g'],
    [112, 'Ketjap bief', 'gesneden biefstuk in ketjap saus', '19,50', 'g'],
    [113, 'Po Low bief', 'gesneden biefstuk met ananas in zoetzure saus', '19,50', 'g'],
    [114, 'Hak Tjieuw Ngau', 'gesneden biefstuk in zwarte pepersaus', '19,50', 'g']
  ]},
  { id: 'eend', t: 'Peking eend', rijst: true, items: [
    [120, 'Peking eend met ananas in zoetzure saus', '', '20,50', ''],
    [121, 'Peking eend met sinaasappelsaus', '', '20,50', ''],
    [122, 'Siu Ap', 'geroosterde eend', '20,50', '']
  ]},
  { id: 'vis', t: 'Garnalen en vis', rijst: true, items: [
    [130, 'Oedang Goreng', 'gepaneerde garnalen met zoetzure saus', '22,50', ''],
    [131, 'Kat Lid Ha', 'gebakken garnalen met zoetzure saus', '22,50', ''],
    [132, 'Tijn Ha Lok', 'gebakken garnalen in uiensaus', '22,50', ''],
    [133, 'Tausi Ha in zwarte bonensaus', '', '22,50', 'g'],
    [134, 'Koe Loe Ha', 'gepaneerde garnalen in balletjes met zoetzure saus', '22,50', ''],
    [135, 'Chinese garnalen in kerriesaus', '', '22,50', 'g'],
    [136, 'Chinese garnalen in pikante roedjaksaus', '', '22,50', ''],
    [137, 'Chinese garnalen met champignons', '', '22,50', 'g'],
    [138, 'Tieuw Jim Ha', 'gegrilde garnalen met verse kruiden', '23,00', ''],
    [139, 'Sei Choi tongfilet', 'poksoi met oester-knoflooksaus', '24,00', ''],
    [140, 'Sang Kwak', 'gevulde tongfilet met zalm en garnalen in kreeftsaus', '26,50', '']
  ]},
  { id: 'indisch', t: 'Indisch', items: [
    [146, 'Nasi Rames speciaal', 'Indische schotel met diverse Indische gerechten', '19,50', ''],
    [147, 'Bami Rames speciaal', 'Indische schotel met diverse Indische gerechten', '19,50', ''],
    [148, 'Dagingsmoor', 'gesmoorde pikante rundvlees', '18,00', ''],
    [149, 'Kerriesmoor', 'gesmoorde kerrie rundvlees', '18,00', ''],
    [150, 'Ajam Pangang', 'gebakken kip met Pangang saus', '17,50', ''],
    [152, 'Bali Kai', 'kipfilet in Boemboe Bali saus', '18,00', ''],
    [153, 'Bali bief', 'gesneden biefstuk in Boemboe Bali saus', '19,50', ''],
    [154, 'Bali Ha', 'garnalen in Boemboe Bali saus', '24,00', ''],
    [155, 'Bali Babi', 'varkensvlees in Boemboe Bali saus', '18,00', ''],
    [156, 'Babi Roedjak', 'varkensvlees in pikante kruidensaus', '18,00', ''],
    [157, 'Ajam Roedjak', 'kipfilet in pikante kruidensaus', '19,00', ''],
    [158, 'Daging Roedjak', 'gesneden biefstuk in pikante kruidensaus', '19,50', ''],
    [159, 'Sambal Oedang', 'garnalen in sambalsaus', '23,50', ''],
    [160, 'Sun Yung Kai', 'kipfilet in knoflook-sambalsaus', '19,00', '']
  ]},
  { id: 'cantonees', t: 'Cantonees', items: [
    [161, 'Sam Siu combinatie', 'een gecombineerde schotel bestaande uit geroosterde varkensfilet, Babi Pangang en krokante speenvarkenslappen', '20,00', 'g'],
    [162, 'Chinese biefstuk à la Canton', 'gebakken ossenhaas biefstukjes op Cantonese wijze bereid in pikante uiensaus', '23,00', ''],
    [163, 'Babi Pangang Lotus', 'krokant gebakken Babi Pangang in Cantonese uiensaus', '19,00', ''],
    [164, 'Sang Tjau Kwak', 'gebakken kip met ananas in zoetzure saus op Cantonese style', '18,00', ''],
    [165, 'Cha Siu Pangang Ananas', 'geroosterde varkensfilet met ananas in zoetzure saus', '19,00', 'g'],
    [166, 'Kippenlever met knoflook in zwarte bonensaus', '', '17,50', 'g'],
    [167, 'Yu Heung Kai', 'kipfilet met verse kruiden', '18,00', 'g']
  ]},
  { id: 'szechuan', t: 'Szechuaans', items: [
    [170, 'Koon-Po Ha', 'garnalen met pikante Koon-Po saus', '23,50', ''],
    [171, 'Koon-Po Kai', 'kipfilet met pikante Koon-Po saus', '19,00', ''],
    [172, 'Koon-Po Au', 'ossenhaas met pikante Koon-Po saus', '20,50', ''],
    [173, 'Szechuan Au Si', 'krokant gebakken ossenhaas reepjes met zoet pikante saus', '21,00', ''],
    [174, 'Tjieuw Yim Lam', 'gebakken lamskotelet met verse bosuien, peper en ui', '24,50', ''],
    [175, 'Ma-Po taufu', 'taufu met rundergehakt in pikante Ma-Po saus', '19,00', ''],
    [176, 'Tausi Pangang', 'gesneden Babi Pangang met Tausi saus', '18,50', ''],
    [177, 'Tjeung Chong Ngau', 'roergebakken ossenhaas in oestersaus met tonen van gember en lente-ui', '20,50', 'g'],
    [178, 'Szechuan Ngau', 'fijn gekruide ossenhaas, vijf verschillende smaakvariaties van kruiden en pepers', '20,50', 'g'],
    [179, 'Sa-Tea beef', 'gesneden ossenhaas met pikante Sa-Tea saus', '20,50', 'g']
  ]},
  { id: 'thais', t: 'Thais', items: [
    [180, 'Nua Phad Prau', 'ossenhaas met Thaise kruiden, verse koriander, basilicum en pepers', '21,00', ''],
    [181, 'Thaise rode curry', 'kipfilet in Thaise rode kerrie', '20,50', ''],
    [182, 'Thaise groene curry', 'kipfilet in Thaise groene kerrie', '20,50', ''],
    [183, 'Kai Nam Nanhoy', 'kipfilet in een pittig Thais sausje met aubergine', '20,50', ''],
    [184, 'Prad Prik king gamba’s', 'gamba’s gestoofd met groenten en groene kerrie', '23,50', '']
  ]}
];
