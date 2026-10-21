// ============================================================
// BİLGEN PASLANMAZ - ÜRÜN VERİTABANI
// Hiyerarşi: Zeytinyağı Tankları (Ana Odak) > Diğer Ürün Grupları
// Tüm zeytinyağı tankları: 304 kalite paslanmaz krom, konik tabanlı,
// posa tahliye vanalı ve ayaklı modeller.
// ============================================================

export const productCategories = [
    { id: 'zeytinyagi', label: 'Zeytinyağı Tankları', slug: 'premium-304-kalite-zeytinyagi-tanklari' },
    { id: 'standli', label: 'Stantlı Setler', slug: 'stantli-setler' },
    { id: 'teshir', label: 'Gıda Teşhir Deposu', slug: 'gida-teshir-deposu' },
    { id: 'su', label: 'Su Deposu', slug: 'paslanmaz-su-deposu' },
    { id: 'masa', label: 'Paslanmaz Masa', slug: 'paslanmaz-masa' },
    { id: 'tasima', label: 'Yağ Taşıma Kabı', slug: '25-litre-yag-tasima-kabi' },
];

export const products = [
    // ============================================================
    // ZEYTİNYAĞI TANKLARI (ANA ODAK - 304 KALİTE PASLANMAZ KROM)
    // Düz tabanlı, ayaklı.
    // ============================================================
    {
        id: '25l',
        category: 'zeytinyagi',
        name: '304 Paslanmaz Krom 25 Litre Düz Tabanlı Ev Tipi Zeytinyağı Tankı',
        titleTag: '304 Paslanmaz Krom 25 Litre Düz Tabanlı Zeytinyağı Tankı Fiyatı',
        description: 'Ev tipi ve butik üreticiler için tasarlanan <strong>25 litre AISI 304 kalite paslanmaz krom çelik depo</strong>, gıda temasına uygun hijyenik yapısıyla zeytinyağı ve diğer sıvı gıdaların güvenle saklanmasını sağlar. Plastik ve camın koku yapma, kırılma ve güneş ışığı geçirme gibi dezavantajlarına karşı dayanıklı bir alternatiftir; ürünlerinizi tat, koku ve ışık kaybı olmadan korur. <br><br>✅ <strong>Tamamı 304 Kalite:</strong> Gıda uyumlu paslanmaz krom çelikten imal edilmiştir.<br>✅ <strong>Düz Taban:</strong> Tezgah üstü kullanım için dengeli yapı.<br>✅ <strong>Ayaklı Model:</strong> Ayaklar sayesinde zeminden yüksekte, hijyenik kullanım sağlar.<br>✅ <strong>Çok Amaçlı Kullanım:</strong> Zeytinyağı, süt, pekmez ve benzeri sıvı gıdaları saklamak için uygundur.<br>ℹ️ <em>Kompakt tasarımı ile ev, mutfak ve butik üretim alanlarına değer katar.</em>',
        capacity: '25 Litre',
        capacities: ['25 Litre'],
        price: '5.200 TL',
        priceNote: 'KDV ve DHL kargo dahil',
        type: 'Düz Taban / Ayaklı',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: '30 cm',
        bodyHeight: '50 cm',
        standHeight: '-',
        features: ['Düz Taban', 'Ayaklı Model', '304 Kalite Krom Çelik'],
        images: [
            'images/products/25L/25litre.png',
            'images/products/25L/WhatsApp Image 2026-09-15 at 15.29.30.jpeg',
            'images/products/25L/WhatsApp Image 2026-09-1z5 at 15.29.30.jpeg'
        ]
    },
    {
        id: '50l',
        category: 'zeytinyagi',
        name: '304 Paslanmaz Krom 50 Litre Konik Tabanlı Zeytinyağı Tankı',
        titleTag: '304 Paslanmaz Krom 50 Litre Konik Tabanlı Zeytinyağı Tankı Fiyatı',
        description: 'Ev ve küçük işletmeler için <strong>50 litre kapasiteli konik tabanlı paslanmaz krom zeytinyağı tankı</strong>. <br><br>✅ <strong>304 Kalite Krom:</strong> Tamamı paslanmaz krom çelikten imal, zeytinyağınızı ışık ve ısıdan korur.<br>✅ <strong>Konik Taban:</strong> Posa ve tortu birikmez, temizlik kolaydır.<br>✅ <strong>Posa Tahliye Vanası:</strong> Dipteki posayı pratikçe alabilirsiniz.<br>✅ <strong>Ayaklı Model:</strong> Hijyenik ve dengeli kullanım.<br>✅ <strong>Çift Vanalı:</strong> Uzun ömürlü saklama ve depolama için ideal.',
        capacity: '50 Litre',
        capacities: ['50 Litre'],
        price: '8.200 TL',
        priceNote: 'KDV ve DHL kargo dahil',
        type: 'Konik Taban / Dikey',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: '40 cm',
        bodyHeight: '80 cm',
        standHeight: '-',
        features: ['Konik Taban', 'Posa Tahliye Vanası', 'Ayaklı Model', '304 Kalite Krom Çelik'],
        images: [
            'images/products/50L/50litre.png',
            'images/products/50L/WhatsApp Image 2026-09-15 at 15.32.21.jpeg',
            'images/products/50L/WhatsApp Image 2026-09-15 dat 15.32.21.jpeg',
            'images/products/50L/WhatsApp Image 20r26-09-15 at 15.32.21.jpeg',
            'images/products/50L/WhatsAppsd Image 2026-09-15 at 15.32.21.jpeg'
        ]
    },
    {
        id: '100l',
        category: 'zeytinyagi',
        name: '304 Paslanmaz Krom 100 Litre Konik Tabanlı Zeytinyağı Tankı',
        titleTag: '304 Paslanmaz Krom 100 Litre Konik Tabanlı Zeytinyağı Tankı Fiyatı',
        description: 'Aileler ve butik üreticiler için <strong>100 litre kapasiteli konik tabanlı paslanmaz krom zeytinyağı tankı</strong>. <br><br>✅ <strong>304 Kalite Krom:</strong> Gıda güvenliğine uygun, koku ve tat bırakmayan malzeme.<br>✅ <strong>Konik Taban:</strong> Posa tahliye vanası ile tortu tabanda birikmez.<br>✅ <strong>Kilitlenebilir Kapak:</strong> Üstten hava ve toz girişini engeller, daha güvenli ve hijyenik depolama sağlar.<br>✅ <strong>Ayaklı Model:</strong> Dengeli ve hijyenik yapı.<br>✅ <strong>Posa Tahliye Vanası:</strong> Kolay boşaltım ve temizlik.<br>✅ <strong>Çift Vanalı:</strong> Depolama ve saklama için tam donanımlı.',
        capacity: '100 Litre',
        capacities: ['100 Litre'],
        type: 'Konik Taban / Dikey',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: '45 cm',
        bodyHeight: '70 cm',
        standHeight: '40 cm',
        features: ['Konik Taban', 'Kilitlenebilir Kapak', 'Posa Tahliye Vanası', 'Ayaklı Model', '304 Kalite Krom Çelik'],
        images: [
            'images/products/100L/100litre-1.png',
            'images/products/100L/100litre-paslanmaz-zeytinyagıtankı.png',
            'images/products/100L/304paslanmazkromzeytınyagıtankı.jpeg',
            'images/products/100L/paslanmaz-zeytinyagı-konik-alt.png',
            'images/products/100L/stainless-valve.png',
            'images/products/100L/WhatsApp Image 2026-09-15 at 15.13.11.jpeg',
            'images/products/100L/WhatsApp Image 2026-09-15 at 1kkkkkk4.46.58.jpeg'
        ]
    },
    {
        id: '200l',
        category: 'zeytinyagi',
        name: '304 Paslanmaz Krom 200 Litre Konik Tabanlı Zeytinyağı Tankı',
        titleTag: '304 Paslanmaz Krom 200 Litre Konik Tabanlı Zeytinyağı Tankı Fiyatı',
        description: 'Küçük ölçekli üreticiler için <strong>200 litre kapasiteli konik tabanlı paslanmaz krom zeytinyağı tankı</strong>. <br><br>✅ <strong>304 Kalite Krom:</strong> Asidik zeytinyağına karşı tam direnç.<br>✅ <strong>Konik Taban:</strong> Posa ve tortu birikmez, tam boşaltım sağlar.<br>✅ <strong>Kilitlenebilir Kapak:</strong> Üstten hava ve toz girişini engeller; güvenli ve hijyenik depolama sunar.<br>✅ <strong>Posa Tahliye Vanası:</strong> Dip temizliği zahmetsiz.<br>✅ <strong>Ayaklı Model:</strong> Güçlü ve dengeli.<br>✅ <strong>Çift Vanalı:</strong> Profesyonel saklama deposu.',
        capacity: '200 Litre',
        capacities: ['200 Litre'],
        type: 'Konik Taban / Dikey',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: '65 cm',
        bodyHeight: '70 cm',
        standHeight: '40 cm',
        features: ['Konik Taban', 'Kilitlenebilir Kapak', 'Posa Tahliye Vanası', 'Ayaklı Model', '304 Kalite Krom Çelik'],
        images: [
            'images/products/200L/paslanmaz-çelik-200litre.png',
            'images/products/200L/WhatsApp Idmage 2026-09-15 at 15.32.21.jpeg',
            'images/products/200L/WhatssApp Image 2026-09-15 at 15.32.21.jpeg',
            'images/products/200L/paslanmazz-zeytinyagi-tankı-200lt.jpg',
            'images/products/200L/musluk.png'
        ]
    },
    {
        id: '300l',
        category: 'zeytinyagi',
        name: '304 Paslanmaz Krom 300 Litre Konik Tabanlı Zeytinyağı Tankı',
        titleTag: '304 Paslanmaz Krom 300 Litre Konik Tabanlı Zeytinyağı Tankı Fiyatı',
        description: 'Orta ölçekli üretim için <strong>300 litre kapasiteli konik tabanlı paslanmaz krom zeytinyağı tankı</strong>. <br><br>✅ <strong>304 Kalite Krom:</strong> Yüksek hijyen ve uzun ömür.<br>✅ <strong>Konik Taban:</strong> Tortusuz, tam boşaltım.<br>✅ <strong>Kilitlenebilir Kapak:</strong> Üstten hava, toz ve dış etkileri engelleyerek depolamayı daha güvenli hale getirir.<br>✅ <strong>Posa Tahliye Vanası:</strong> Dip posayı kolayca alın.<br>✅ <strong>Ayaklı Model:</strong> Profesyonel ve dengeli.<br>✅ <strong>Çift Vanalı:</strong> Endüstriyel saklama standardı.',
        capacity: '300 Litre',
        capacities: ['300 Litre'],
        type: 'Konik Taban / Dikey',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: '65 cm',
        bodyHeight: '100 cm',
        standHeight: '40 cm',
        features: ['Konik Taban', 'Kilitlenebilir Kapak', 'Posa Tahliye Vanası', 'Ayaklı Model', '304 Kalite Krom Çelik'],
        images: [
            'images/products/300L/300-litre-paslanmazzeytinyagı-tankı.png',
            'images/products/300L/300litre-paslanmaz-zeytinyagı-tankı.png',
            'images/products/300L/bilgen-paslanmaz-zeytinyagi-tankı300-litre.png',
            'images/products/300L/bilgenpaslanmaz-300litre.png',
            'images/products/300L/musluk.png',
            'images/products/300L/WhatqsApp Image 2026-09-15 at 15.26.49.jpeg'
        ]
    },
    {
        id: '460l',
        category: 'zeytinyagi',
        name: '304 Paslanmaz Krom 460 Litre Konik Tabanlı Zeytinyağı Tankı',
        titleTag: '304 Paslanmaz Krom 460 Litre Konik Tabanlı Zeytinyağı Tankı Fiyatı',
        description: 'Yüksek kapasiteli profesyonel depolama için <strong>460 litre konik tabanlı paslanmaz krom zeytinyağı tankı</strong>. <br><br>✅ <strong>304 Kalite Krom:</strong> Zeytinyağının asidite oranını korur.<br>✅ <strong>Konik Taban:</strong> Tortu birikmez, kolay temizlik.<br>✅ <strong>Posa Tahliye Vanası:</strong> Sezon sonu tam boşaltım.<br>✅ <strong>Ayaklı Model:</strong> Endüstriyel güç ve denge.<br>✅ <strong>Çift Vanalı:</strong> Büyük ölçekli saklama deposu.',
        capacity: '460 Litre',
        capacities: ['460 Litre'],
        type: 'Konik Taban / Dikey',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: '65 cm',
        bodyHeight: '150 cm',
        standHeight: '40 cm',
        features: ['Konik Taban', 'Posa Tahliye Vanası', 'Ayaklı Model', '304 Kalite Krom Çelik'],
        images: [
            'images/products/460L/460litre-paslanmaz-zeytinyagıtankı.png',
            'images/products/460L/460litre-çelik-zeytinyagi-tanki.png',
            'images/products/460L/460litre.png',
            'images/koniktaban-paslanmaz.png',
            'images/products/460L/musluk.png',
        ]
    },
    {
        id: '580l',
        category: 'zeytinyagi',
        name: '304 Paslanmaz Krom 580 Litre Zeytinyağı Depolama Tankı',
        titleTag: '304 Paslanmaz Krom 580 Litre Zeytinyağı Depolama Tankı Fiyatı',
        description: 'Profesyonel üreticiler için <strong>580 litre kapasiteli 304 kalite paslanmaz krom zeytinyağı tankı</strong>. <br><br>✅ <strong>304 Kalite Krom:</strong> Yüksek hijyen standardı.<br>✅ <strong>Posa Tahliye Vanası:</strong> Zahmetsiz boşaltım.<br>✅ <strong>Ayaklı Model:</strong> Güvenli ve dengeli.<br>✅ <strong>Çift Vanalı:</strong> Büyük hacimli saklama deposu.',
        capacity: '580 Litre',
        capacities: ['580 Litre'],
        type: 'Dikey',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: '-',
        bodyHeight: '-',
        standHeight: '-',
        features: ['Posa Tahliye Vanası', 'Ayaklı Model', '304 Kalite Krom Çelik'],
        images: [
            'images/products/580L/580litre-paslanmaz-zeytinyagı-tankı.png',
            'images/products/580L/580-litre-paslanmaz.png',
            'images/products/580L/bilgen-paslanmaz-zeytinyagı-tankı-580litre.png',
            'images/products/580L/580-litre-zeytinyagi-tanki.png'
        ]
    },
    {
        id: '750l',
        category: 'zeytinyagi',
        name: '304 Paslanmaz Krom 750 Litre Zeytinyağı Depolama Tankı',
        titleTag: '304 Paslanmaz Krom 750 Litre Zeytinyağı Depolama Tankı Fiyatı',
        description: 'Büyük ölçekli üretim ve depolama için <strong>750 litre kapasiteli 304 kalite paslanmaz krom zeytinyağı tankı</strong>. <br><br>✅ <strong>304 Kalite Krom:</strong> Gıda güvenliğine tam uyum.<br>✅ <strong>Posa Tahliye Vanası:</strong> Endüstriyel boşaltım.<br>✅ <strong>Ayaklı Model:</strong> Ağırlığa dayanıklı güçlü yapı.<br>✅ <strong>Çift Vanalı:</strong> Profesyonel saklama deposu.',
        capacity: '750 Litre',
        capacities: ['750 Litre'],
        type: 'Dikey',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: '-',
        bodyHeight: '-',
        standHeight: '-',
        features: ['Posa Tahliye Vanası', 'Ayaklı Model', '304 Kalite Krom Çelik'],
        images: [
            'images/products/580L/580-litre-paslanmaz.png',
            'images/products/460L/460litre.png',
        ]
    },
    {
        id: '1ton',
        category: 'zeytinyagi',
        name: '304 Paslanmaz Krom 1000 Litre 1 Ton Zeytinyağı Depolama Tankı',
        titleTag: '304 Paslanmaz Krom 1000 Litre 1 Ton Zeytinyağı Depolama Tankı Fiyatı',
        description: 'Endüstriyel ve fabrika kullanımı için <strong>1 ton (1000 litre) kapasiteli 304 kalite paslanmaz krom zeytinyağı tankı</strong>. <br><br>✅ <strong>304 Kalite Krom:</strong> Maksimum hijyen ve dayanıklılık.<br>✅ <strong>Posa Tahliye Vanası:</strong> Endüstriyel tahliye sistemi.<br>✅ <strong>Ayaklı / Güçlendirilmiş:</strong> Tonlarca ağırlığa dayanıklı.<br>✅ <strong>Çift Vanalı:</strong> Fabrika ölçeğinde depolama çözümü.',
        capacity: '1000 Litre (1 Ton)',
        capacities: ['1000 Litre', '1 Ton'],
        type: 'Dikey',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: '-',
        bodyHeight: '-',
        standHeight: '-',
        features: ['Posa Tahliye Vanası', 'Ayaklı Model', '304 Kalite Krom Çelik'],
        images: [
            'images/products/1Ton/1Ton-paslanmaz-tank.png',
            'images/products/1Ton/1ton-olive-oil-tank.png',
            'images/products/1Ton/olive-oil-tank-1Ton.png'
        ]
    },

    // ============================================================
    // STANTLI SETLER
    // ============================================================
    {
        id: 'standli-set',
        category: 'standli',
        name: '304 Paslanmaz Krom Depo Teşhir ve Stant Paketi',
        titleTag: '304 Paslanmaz Krom Depo Teşhir ve Stant Paketi',
        description: 'Zeytinyağını müşterilerine doğrudan sunan zeytin mağazaları, şarküteriler, yöresel ürün satış noktaları ve doğal ürün dükkanları için tasarlanan <strong>AISI 304 paslanmaz krom teşhir ve stant paketi</strong>. Zeytinyağı ürünlerinizi satış alanında düzenli, hijyenik ve dikkat çekici biçimde sergilemenize yardımcı olan bu profesyonel çözüm; <strong>2 adet 50 litre tank, 1 adet 100 litre tank ve ek saklama alanlı özel teşhir standını</strong> bir arada sunar. Düz tabanlı tanklar stant üzerinde dengeli durur, krom musluklar ise zeytinyağını müşterilerinize pratik şekilde sunmanızı sağlar.<br><br>✅ <strong>İşletmelere Özel Paket:</strong> Zeytinyağı satışı yapan mağazalar, doğal ürün dükkanları ve şarküteriler için ideal teşhir çözümü.<br>✅ <strong>Paket İçeriği:</strong> 2 adet 50 litre tank, 1 adet 100 litre tank ve özel teşhir standı.<br>✅ <strong>AISI 304 Paslanmaz Krom:</strong> Gıda güvenliğine uygun, dayanıklı ve uzun ömürlü malzeme.<br>✅ <strong>Krom Musluklar:</strong> Zeytinyağı alımını ve ürün sunumunu pratik hale getirir.<br>✅ <strong>Hijyenik Teşhir:</strong> Kolay temizlenen yüzeyler sayesinde ürünlerinizi güvenle sergileyin.<br>✅ <strong>Ek Saklama Alanı:</strong> Satış alanında düzen sağlayan, kullanışlı ve profesyonel stant tasarımı.',
        capacity: '2 x 50 Litre + 1 x 100 Litre',
        capacities: ['2 x 50 Litre', '1 x 100 Litre'],
        type: 'Düz Tabanlı Teşhir ve Stant Paketi',
        material: 'AISI 304 Paslanmaz Krom Çelik',
        diameter: 'Standard',
        bodyHeight: 'Standard',
        standHeight: 'Ayaklı Stant',
        features: ['Düz Tabanlı Tanklar', 'Krom Musluklar', 'Özel Teşhir Standı', 'Ek Saklama Alanı', 'AISI 304 Paslanmaz Krom'],
        images: [
            'images/products/3lü depo stant set/AISI 304 Krom Depo  Teşhir ve Stant PaketiÜrünlerinizi en şık, hijyenik ve profesyonel şekilde s.jpg',
            'images/products/3lü depo stant set/AISI 304 Krom Depo  Teşhir ve Stant PaketiÜrünlerinizi en şık, hijyenik ve profesyonel şekilde s (1).jpg'
        ]
    },

    // ============================================================
    // GIDA TEŞHİR DEPOSU
    // ============================================================
    {
        id: 'gida-teshir',
        category: 'teshir',
        name: '304 Paslanmaz Krom Gıda Teşhir Deposu',
        titleTag: '304 Paslanmaz Krom Gıda Teşhir Deposu',
        description: 'Market, bakliyatçı ve toptancılar için <strong>304 kalite paslanmaz krom gıda teşhir deposu</strong>. Salça, zeytin, turşu, baharat ve bakliyat gibi ürünlerin hem saklanması hem teşhiri için hijyenik çözüm.',
        capacity: '50-100 Litre',
        capacities: ['50 Litre', '100 Litre'],
        type: 'Teşhir / Saklama',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: 'Standard',
        bodyHeight: 'Standard',
        standHeight: '-',
        features: ['Teşhir', 'Gıda Güvenliği', 'Kolay Temizlik', '304 Kalite Krom Çelik'],
        images: [
            'images/products/gıda/paslanmaz-teşhir-kabı.png',
            'images/products/gıda/stainless-food-barrel.png',
            'images/products/gıda/WhatsApp Image 2026-09-15 at 15.32.20.jpeg'
        ]
    },

    // ============================================================
    // SU DEPOSU
    // ============================================================
    {
        id: 'su-deposu',
        category: 'su',
        name: '304 Paslanmaz Krom Su Deposu',
        titleTag: '304 Paslanmaz Krom Su Deposu Fiyatı',
        description: 'İçme ve kullanma suyu için <strong>304 kalite paslanmaz krom su deposu</strong>. Koku yapmaz, paslanmaz, uzun ömürlü ve hijyenik su depolama çözümü.',
        capacity: 'Çoklu Kapasite',
        capacities: ['500 Litre', '1000 Litre', '2000 Litre'],
        type: 'Dikey',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: 'Standard',
        bodyHeight: 'Standard',
        standHeight: 'Opsiyonel',
        features: ['Hijyenik', 'Paslanmaz', 'Koku Yapmaz', '304 Kalite Krom Çelik'],
        images: [
            'images/products/200L/bilgen-paslanmaz.png'
        ]
    },

    // ============================================================
    // PASLANMAZ MASA
    // ============================================================
    {
        id: 'paslanmaz-masa',
        category: 'masa',
        name: '304 Paslanmaz Krom Masa',
        titleTag: '304 Paslanmaz Krom Masa',
        description: 'Mutfak, laboratuvar ve endüstriyel kullanım için <strong>304 paslanmaz krom masa</strong>. Hijyenik, dayanıklı ve kolay temizlenebilir çalışma yüzeyi.',
        capacity: 'Özel Ölçü',
        capacities: ['Özel Ölçü'],
        type: 'Masa / Tezgah',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: 'Özel Ölçü',
        bodyHeight: 'Standart',
        standHeight: 'Ayaklı',
        features: ['Hijyenik Yüzey', 'Dayanıklı', 'Kolay Temizlik', '304 Kalite Krom Çelik'],
        images: [
            'images/products/masa/304paslanmazkrom-masa.png',
            'images/products/masa/paslanmazmasa2.png'
        ]
    },

    // ============================================================
    // YAĞ TAŞIMA KABI
    // ============================================================
    {
        id: 'yag-tasima',
        category: 'tasima',
        name: '304 Krom Paslanmaz 25 Litre Yağ Taşıma Kabı',
        titleTag: '304 Krom Paslanmaz 25 Litre Yağ Taşıma Kabı',
        description: 'Zeytinyağını güvenle taşımak için <strong>304 krom paslanmaz 25 litre yağ taşıma kabı</strong>. Sağlam kapağı ve sızdırmaz yapısıyla nakliyede güvenli taşıma sağlar.',
        capacity: '25 Litre',
        capacities: ['25 Litre'],
        type: 'Taşıma Kabı',
        material: 'AISI 304 Paslanmaz Krom',
        diameter: '30 cm',
        bodyHeight: '50 cm',
        standHeight: '-',
        features: ['Sızdırmaz', 'Sağlam Kapak', 'Kolay Taşıma', '304 Kalite Krom Çelik'],
        images: [
            'images/products/yagtasımakabı/304krombilgenyagtasımakabı.png'
        ]
    },
];

// Zeytinyağı tanklarının tam kapasite listesi (SEO ve ürün sayfası için)
export const oliveOilTankCapacities = [
    '25 Litre',
    '50 Litre',
    '100 Litre',
    '200 Litre',
    '300 Litre',
    '460 Litre',
    '580 Litre',
    '750 Litre',
    '1000 Litre (1 Ton)',
];