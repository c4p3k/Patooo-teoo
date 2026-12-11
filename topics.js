// Konten belajar: diambil dari catatan 13 materi kuliah Patologi Mulut & Maksilofasial FKG Unair.
// Hal yang berasal dari textbook ditandai [+textbook]. Cocokkan dengan materi dosen sebelum ujian.

export const topics = [
  {
    slug: "inflamasi-degenerasi-nekrosis",
    no: 1,
    title: "Inflamasi, Degenerasi & Nekrosis",
    group: "Dasar Patologi",
    summary: [
      { heading: "Inflamasi (radang)", points: [
        "Respons pembuluh darah dan jaringan terhadap infeksi atau kerusakan.",
        "5 tanda kardinal: calor, rubor, tumor, dolor, functio laesa.",
        "Akut: neutrofil dominan. Kronis: makrofag, limfosit, sel plasma.",
        "Edema utama terjadi karena retraksi sel endotel."
      ]},
      { heading: "Degenerasi & nekrosis", points: [
        "Degenerasi hidropik terjadi saat pompa ion gagal karena energi kurang. Ini cedera reversibel.",
        "Nekrosis = kematian sel ireversibel: koagulatif, likuefaktif, kaseosa, fibrinoid, lemak.",
        "Apoptosis tidak menimbulkan radang, nekrosis menimbulkan radang."
      ]}
    ],
    flashcards: [
      { q: "Sebutkan 5 tanda kardinal radang.", a: "Calor (panas), rubor (kemerahan), tumor (bengkak), dolor (nyeri), functio laesa (gangguan fungsi)." },
      { q: "Sel apa yang dominan pada inflamasi akut?", a: "Neutrofil (PMN)." },
      { q: "Pola nekrosis yang khas pada kematian jaringan kaseosa?", a: "Seperti keju, khas tuberkulosis." },
      { q: "Perbedaan utama nekrosis dan apoptosis?", a: "Nekrosis: sel membengkak lalu pecah dan menimbulkan radang. Apoptosis: sel mengecil, terprogram, tidak menimbulkan radang." }
    ],
    quiz: [
      { q: "Pada inflamasi kronis, sel yang dominan adalah...", options: ["Neutrofil", "Eosinofil", "Makrofag dan limfosit", "Basofil"], answer: 2, explanation: "Inflamasi kronis didominasi makrofag, limfosit, dan sel plasma." },
      { q: "Nekrosis pada infark organ padat umumnya berpola...", options: ["Likuefaktif", "Koagulatif", "Kaseosa", "Fibrinoid"], answer: 1, explanation: "Iskemia pada organ padat menghasilkan nekrosis koagulatif, arsitektur jaringan masih terlihat." },
      { q: "Pankreatitis menyebabkan nekrosis tipe...", options: ["Lemak", "Kaseosa", "Likuefaktif", "Koagulatif"], answer: 0, explanation: "Lipase pankreas merusak jaringan lemak sehingga disebut nekrosis lemak." }
    ]
  },
  {
    slug: "karies-pulpitis-periapikal",
    no: 2,
    title: "Karies, Pulpitis & Penyakit Periapikal",
    group: "Gigi & Pulpa",
    summary: [
      { heading: "Karies", points: [
        "Demineralisasi enamel dan dentin oleh asam dari fermentasi gula oleh bakteri.",
        "Bakteri utama: Streptococcus mutans, S. sobrinus, Lactobacillus.",
        "Dentin karies: soft (harus diangkat), firm (boleh dipertahankan), hard (sehat)."
      ]},
      { heading: "Pulpitis & periapikal", points: [
        "Pulpitis reversibel bisa pulih. Pulpitis ireversibel tidak. Nekrosis pulpa tidak merespons tes listrik maupun termal.",
        "Pulpa hanya mendapat suplai darah dari foramen apikal, jadi mudah mati saat infeksi.",
        "Alur periapikal: akut (neutrofil) lalu kronis (limfosit, makrofag) lalu granuloma lalu abses."
      ]}
    ],
    flashcards: [
      { q: "Bakteri utama penyebab karies?", a: "Streptococcus mutans (juga S. sobrinus dan Lactobacillus)." },
      { q: "Dentin karies yang harus diangkat disebut?", a: "Soft dentin (dentin terinfeksi)." },
      { q: "Apa itu phoenix abscess?", a: "Abses akut yang muncul lagi dari dalam granuloma periapikal akibat infeksi yang masih ada." },
      { q: "Ciri pulpitis reversibel?", a: "Nyeri tajam sebentar saat rangsang dingin atau manis, nyeri hilang beberapa detik setelah rangsang dihilangkan." }
    ],
    quiz: [
      { q: "Dentin karies yang masih boleh dipertahankan adalah...", options: ["Soft dentin", "Firm dentin", "Dentin nekrotik", "Dentin tersier"], answer: 1, explanation: "Firm dentin masih bisa remineralisasi bila pulpa vital." },
      { q: "Granuloma periapikal terbentuk dari...", options: ["Pulpitis reversibel", "Periodontitis apikalis kronis yang berlanjut", "Karies hard dentin", "Hiperemia pulpa"], answer: 1, explanation: "Radang kronis periapikal yang terus berlanjut membentuk massa jaringan granulasi." },
      { q: "Sel dominan pada periodontitis apikalis akut adalah...", options: ["Neutrofil", "Limfosit", "Sel plasma", "Histiosit"], answer: 0, explanation: "Fase akut didominasi neutrofil; kronis didominasi limfosit dan makrofag." }
    ]
  },
  {
    slug: "kista-odontogen",
    no: 3,
    title: "Kista Odontogen & Non-Odontogen",
    group: "Lesi Rahang",
    summary: [
      { heading: "Definisi", points: [
        "Kista = rongga patologis berisi cairan atau setengah cair, dilapisi epitel, dengan dinding jaringan ikat.",
        "Isi kista bukan pus atau darah."
      ]},
      { heading: "Jenis penting", points: [
        "Radikuler: kista periapikal, paling sering (sekitar 53,5%).",
        "Dentigerous: mengelilingi mahkota gigi impaksi, paling sering M3 bawah.",
        "OKC: agresif, rekurensi tinggi, berhubungan dengan sindrom Gorlin.",
        "COC: ada ghost cell dan kalsifikasi, sering dengan odontoma.",
        "Gingival cyst of the newborn: hilang sendiri, tidak perlu terapi."
      ]}
    ],
    flashcards: [
      { q: "Kista rahang yang paling sering?", a: "Kista radikuler (kista periapikal), sekitar 53,5%." },
      { q: "Kista yang mengelilingi mahkota gigi impaksi?", a: "Kista dentigerous (folikuler)." },
      { q: "Kista dengan ghost cell dan kalsifikasi?", a: "Calcifying odontogenic cyst (COC), juga disebut Gorlin cyst." },
      { q: "Mengapa OKC harus diwaspadai?", a: "Agresif dan destruktif lokal, rekurensi tinggi, dan terkait sindrom Gorlin." }
    ],
    quiz: [
      { q: "Kista yang paling sering terjadi pada rahang adalah...", options: ["Dentigerous", "Radikuler", "OKC", "Gingival cyst"], answer: 1, explanation: "Kista radikuler adalah yang paling sering, sekitar 53,5%." },
      { q: "Kista yang hilang sendiri tanpa terapi adalah...", options: ["OKC", "Dentigerous", "Gingival cyst of the newborn", "Kista radikuler"], answer: 2, explanation: "Epstein pearls dan Bohn nodules pada bayi baru lahir hilang sendiri." },
      { q: "Kista ganas dan rekurensi tinggi yang terkait sindrom Gorlin adalah...", options: ["Kista radikuler", "OKC", "Kista dermoid", "Kista branchiogenik"], answer: 1, explanation: "OKC dikenal agresif dan terkait sindrom basal cell nevus (Gorlin)." }
    ]
  },
  {
    slug: "tumor-odontogen",
    no: 4,
    title: "Tumor Odontogen (Jinak & Ganas)",
    group: "Lesi Rahang",
    summary: [
      { heading: "Ameloblastoma", points: [
        "Tumor odontogen jinak paling penting; paling sering di angulus mandibula, usia 30-50 tahun.",
        "HPA: pulau epitel dengan sel palisade, reverse polarity, dan stellate reticulum di tengah.",
        "Rontgen: multilokuler seperti soap bubble, bisa menyebabkan resorpsi akar.",
        "Terapi: reseksi en bloc, karena eksisi kurang luas sering kambuh."
      ]},
      { heading: "Tumor lain", points: [
        "AOT: remaja, sering anterior maksila, pola rosette, sering berhubungan dengan gigi impaksi.",
        "Ameloblastik fibroma: anak, campuran epitel dan jaringan fibromyxoid.",
        "Ameloblastic carcinoma: ganas, dengan atipia dan nyeri; terapi bedah radikal."
      ]}
    ],
    flashcards: [
      { q: "Ciri HPA ameloblastoma?", a: "Pulau epitel dengan sel palisade dan reverse polarity; bagian tengah berbentuk stellate reticulum." },
      { q: "Lokasi tersering ameloblastoma?", a: "Angulus mandibula (sekitar 80% di mandibula)." },
      { q: "Ciri rontgen khas ameloblastoma?", a: "Multilokuler dengan gambaran soap bubble atau honeycomb, dan bisa menyebabkan resorpsi akar." },
      { q: "Tumor odontogen remaja dengan pola rosette di anterior maksila?", a: "Adenomatoid odontogenic tumour (AOT)." }
    ],
    quiz: [
      { q: "Terapi yang dianjurkan untuk ameloblastoma adalah...", options: ["Kuretase saja", "Reseksi en bloc dengan rekonstruksi", "Kemoterapi", "Observasi"], answer: 1, explanation: "Reseksi en bloc mengurangi risiko kambuh." },
      { q: "Tumor odontogen ganas dengan atipia dan nyeri adalah...", options: ["AOT", "Ameloblastik fibroma", "Ameloblastic carcinoma", "Odontoma"], answer: 2, explanation: "Ameloblastic carcinoma adalah tumor odontogen ganas yang memerlukan bedah radikal." },
      { q: "Usia tersering ameloblastoma adalah...", options: ["Anak di bawah 10 tahun", "Remaja 10-20 tahun", "Dewasa 30-50 tahun", "Di atas 70 tahun"], answer: 2, explanation: "Ameloblastoma paling sering terjadi pada usia 30-50 tahun." }
    ]
  },
  {
    slug: "kelainan-perkembangan",
    no: 5,
    title: "Kelainan Perkembangan Oral & Paraoral",
    group: "Kelainan Bawaan",
    summary: [
      { heading: "Rahang & wajah", points: [
        "Hemihipertrofi (hiperplasia) membuat satu sisi wajah membesar.",
        "Parry-Romberg: atrofi progresif satu sisi wajah.",
        "Macrognathia: rahang terlalu besar, berhubungan dengan akromegali dan penyakit Paget."
      ]},
      { heading: "Lidah & gigi", points: [
        "Makroglosia paling sering pada sindrom Beckwith-Wiedemann.",
        "Median rhomboid glossitis: area merah di garis tengah dorsal lidah, rentan candida.",
        "Geographic tongue: bercak yang berpindah.",
        "Fusi (dua benih menyatu), geminasi (satu benih terbelah), concrescence (hanya sementum menyatu).",
        "Dens in dente = invaginasi; dens evaginatus = evaginasi."
      ]}
    ],
    flashcards: [
      { q: "Perbedaan hemihipertrofi dan Parry-Romberg?", a: "Hemihipertrofi: satu sisi membesar. Parry-Romberg: satu sisi mengecil secara progresif." },
      { q: "Apa itu median rhomboid glossitis?", a: "Area merah licin berbentuk belah ketupat di garis tengah dorsal lidah, di depan papila sirkumvalata, rentan candida." },
      { q: "Beda geographic tongue dan median rhomboid glossitis?", a: "Geographic tongue: bercak merah yang berpindah. Median rhomboid: area atrofi tetap di garis tengah." },
      { q: "Beda fusi dan concrescence?", a: "Fusi: dua benih gigi menyatu sebelum atau sesudah kalsifikasi. Concrescence: penyatuan hanya lewat sementum setelah akar terbentuk." }
    ],
    quiz: [
      { q: "Makroglosia paling sering dikaitkan dengan sindrom...", options: ["Down", "Beckwith-Wiedemann", "Treacher Collins", "Pierre Robin"], answer: 1, explanation: "Sindrom Beckwith-Wiedemann paling sering berhubungan dengan makroglosia." },
      { q: "Dens in dente paling sering pada gigi...", options: ["Molar 1 bawah", "Insisivus lateral maksila", "Kaninus bawah", "Premolar 2 atas"], answer: 1, explanation: "Dens in dente paling sering pada insisivus lateral maksila." },
      { q: "Talon cusp terletak di...", options: ["Bukal molar", "Lingual insisivus", "Oklusal premolar", "Palatum"], answer: 1, explanation: "Talon cusp adalah tonjol seperti cakar di sisi lingual insisivus." }
    ]
  },
  {
    slug: "tumor-jinak-jaringan",
    no: 6,
    title: "Tumor Jinak Jaringan Lunak & Keras",
    group: "Lesi Jinak",
    summary: [
      { heading: "Jaringan lunak", points: [
        "Fibroma: lesi reaktif akibat iritasi, dengan hiperparakeratosis dan kolagen padat.",
        "Giant cell fibroma: banyak fibroblas multinukleus, sering di gingiva.",
        "Hemangioma: fase proliferasi lalu involusi. Lymphangioma: tidak involusi, bisa krepitasi.",
        "Schwannoma: pola Antoni A dan B, sering di lidah, S-100 positif."
      ]},
      { heading: "Tulang & kartilago", points: [
        "Osteoma: tulang matang, asimtomatik, sklerotik.",
        "Osteoblastoma: nyeri, bisa disangka osteosarkoma pada biopsi.",
        "Cementoblastoma: melekat pada akar, gigi biasanya vital.",
        "Cemento-osseous dysplasia: perempuan dewasa keturunan Afrika, gigi vital, biasanya observasi saja."
      ]}
    ],
    flashcards: [
      { q: "Fibroma termasuk neoplasma sejati?", a: "Tidak, lebih tepat disebut lesi reaktif akibat iritasi kronis." },
      { q: "Ciri khas giant cell fibroma secara HPA?", a: "Banyak fibroblas stellate besar dan multinukleus di jaringan ikat superfisial." },
      { q: "Beda hemangioma dan lymphangioma?", a: "Hemangioma mengalami involusi. Lymphangioma tidak involusi dan bisa terasa krepitasi." },
      { q: "Tumor tulang yang melekat pada akar gigi?", a: "Cementoblastoma." }
    ],
    quiz: [
      { q: "Lesi yang paling mungkin disangka osteosarkoma pada biopsi adalah...", options: ["Osteoma", "Osteoblastoma", "Chondroma", "Cementoblastoma"], answer: 1, explanation: "Osteoblas pada osteoblastoma bisa tampak besar dan atipik." },
      { q: "Cemento-osseous dysplasia paling sering pada...", options: ["Laki-laki muda", "Perempuan dewasa", "Anak", "Lansia laki-laki"], answer: 1, explanation: "COD lebih sering pada perempuan dewasa, dan sering pada keturunan Afrika." },
      { q: "Schwannoma paling sering ditemukan di...", options: ["Gingiva", "Lidah", "Palatum keras", "Bibir"], answer: 1, explanation: "Schwannoma oral paling sering di lidah." }
    ]
  },
  {
    slug: "neoplasma-kelenjar-liur",
    no: 7,
    title: "Neoplasma Kelenjar Liur",
    group: "Kelenjar Liur",
    summary: [
      { heading: "Epidemiologi", points: [
        "Dari 5.739 kasus (Alsanie, 2022): 65% jinak dan 35% ganas.",
        "Kelenjar parotis paling sering terlibat."
      ]},
      { heading: "Jinak & ganas", points: [
        "Pleomorphic adenoma: jinak paling sering, parotis, bisa kambuh bila eksisi tidak lengkap.",
        "Warthin tumor: laki-laki perokok 50-70 tahun, kutub bawah parotis, stroma limfoid.",
        "Mucoepidermoid carcinoma: ganas paling sering, dibagi derajat rendah, menengah, tinggi.",
        "Adenoid cystic carcinoma: kelenjar minor palatum, pola kribriform, invasi perineural."
      ]}
    ],
    flashcards: [
      { q: "Tumor jinak kelenjar liur paling sering?", a: "Pleomorphic adenoma, paling sering di kelenjar parotis." },
      { q: "Tumor kelenjar liur ganas paling sering?", a: "Mucoepidermoid carcinoma." },
      { q: "Pola HPA khas adenoid cystic carcinoma?", a: "Pola kribriform (seperti saringan berlubang) dan pola solid, dengan invasi perineural." },
      { q: "Profil penderita Warthin tumor?", a: "Laki-laki perokok usia 50-70 tahun, biasanya di kutub bawah parotis." }
    ],
    quiz: [
      { q: "Kelenjar tempat AdCC paling sering adalah...", options: ["Parotis", "Submandibula", "Kelenjar minor palatum", "Sublingual"], answer: 2, explanation: "AdCC paling sering di kelenjar minor palatum." },
      { q: "Tumor kelenjar liur yang paling sering di kelenjar parotis adalah...", options: ["Warthin tumor", "Pleomorphic adenoma", "Acinic cell", "Salivary duct carcinoma"], answer: 1, explanation: "Pleomorphic adenoma adalah tumor jinak paling sering di parotis." },
      { q: "Derajat mucoepidermoid carcinoma yang prognosisnya paling buruk adalah...", options: ["Low grade", "Intermediate grade", "High grade", "Semua sama"], answer: 2, explanation: "High grade memiliki sel epidermoid dominan, atipia berat, dan prognosis buruk." }
    ]
  },
  {
    slug: "penyakit-non-neoplastik-kelenjar-liur",
    no: 8,
    title: "Penyakit Non-Neoplastik Kelenjar Liur",
    group: "Kelenjar Liur",
    summary: [
      { heading: "Batu & radang", points: [
        "Sialolitiasis: batu liur, paling sering di kelenjar submandibula.",
        "Gejala khas: nyeri dan bengkak saat makan.",
        "Sialadenitis: radang akut atau kronis, sering karena batu atau bakteri.",
        "Mumps: infeksi virus, parotis bengkak bilateral."
      ]},
      { heading: "Kista & lainnya", points: [
        "Mucocele: lesi berisi lendir di bibir bawah, tanpa epitel sejati.",
        "Ranula: mucocele di dasar mulut dari kelenjar sublingual, bisa menjalar ke leher (plunging ranula).",
        "Sialosis: pembesaran parotis tanpa radang, bilateral, sering pada bulimia atau alkoholik.",
        "Sjögren syndrome: autoimun, menyebabkan xerostomia dan xeroftalmia."
      ]}
    ],
    flashcards: [
      { q: "Lokasi tersering sialolit?", a: "Kelenjar submandibula (sekitar 80%)." },
      { q: "Gejala khas sialolitiasis?", a: "Nyeri dan bengkak saat makan." },
      { q: "Beda mucocele dan ranula?", a: "Mucocele: lesi bibir atau mukosa minor. Ranula: mucocele di dasar mulut dari kelenjar sublingual." },
      { q: "Ciri sialosis?", a: "Pembesaran parotis bilateral tanpa radang, sering pada bulimia, alkohol, dan DM." }
    ],
    quiz: [
      { q: "Mucocele tidak memiliki...", options: ["Lendir", "Dinding jaringan granulasi", "Epitel sejati", "Makrofag berbusa"], answer: 2, explanation: "Mucocele tidak punya epitel sejati." },
      { q: "Pembesaran parotis bilateral tanpa radang sering dikaitkan dengan...", options: ["Sialolit", "Sialosis", "Mumps", "Ranula"], answer: 1, explanation: "Sialosis adalah pembesaran tanpa radang, sering pada bulimia dan alkoholik." },
      { q: "Penyakit autoimun dengan xerostomia dan xeroftalmia adalah...", options: ["Mumps", "Sialolitiasis", "Sjögren syndrome", "Sialosis"], answer: 2, explanation: "Sjögren syndrome menyebabkan mulut dan mata kering." }
    ]
  },
  {
    slug: "lesi-potensial-ganas",
    no: 9,
    title: "Lesi Mukosa Potensial Ganas (OPMD)",
    group: "Lesi Mukosa",
    summary: [
      { heading: "Konsep", points: [
        "OPMD: kelainan mukosa dengan risiko lebih tinggi berkembang menjadi karsinoma sel skuamosa.",
        "Erythroplakia punya risiko tertinggi, lalu leukoplakia.",
        "Lesi non-homogen lebih berisiko daripada homogen."
      ]},
      { heading: "Derajat displasia", points: [
        "Ringan: atipia di 1/3 bawah epitel.",
        "Sedang: sampai 2/3 bawah.",
        "Berat: lebih dari 2/3, belum menembus membran basal.",
        "Karsinoma in situ: atipia seluruh ketebalan epitel."
      ]},
      { heading: "Lesi lain", points: [
        "OSF: terkait mengunyah pinang, trismus, sering di Asia.",
        "OLP: striae Wickham, sawtooth rete ridges, civatte bodies."
      ]}
    ],
    flashcards: [
      { q: "Lesi dengan risiko ganas tertinggi?", a: "Erythroplakia (bercak merah)." },
      { q: "Displasia berat berarti atipia sampai mana?", a: "Lebih dari 2/3 ketebalan epitel, belum menembus membran basal." },
      { q: "Faktor risiko utama OSF?", a: "Mengunyah pinang (areca nut / betel quid)." },
      { q: "Tanda HPA khas OLP?", a: "Sawtooth rete ridges dan civatte bodies (sel apoptotik)." }
    ],
    quiz: [
      { q: "Pada leukoplakia, lesi yang lebih berisiko ganas adalah...", options: ["Homogen", "Non-homogen", "Tipis dan halus", "Yang berada di gingiva"], answer: 1, explanation: "Lesi non-homogen berbintik dan berbenjol lebih berisiko." },
      { q: "Atipia di seluruh ketebalan epitel disebut...", options: ["Displasia ringan", "Displasia sedang", "Karsinoma in situ", "Hiperplasia"], answer: 2, explanation: "Karsinoma in situ berarti atipia di seluruh epitel, membran basal masih utuh." },
      { q: "Trismus dan fibrosis submukosa paling sering dikaitkan dengan...", options: ["OLP", "OSF", "Erythroplakia", "Epulis"], answer: 1, explanation: "OSF menyebabkan trismus dan terkait kebiasaan mengunyah pinang." }
    ]
  },
  {
    slug: "epulis",
    no: 10,
    title: "Epulis",
    group: "Lesi Gingiva",
    summary: [
      { heading: "Definisi", points: [
        "Epulis = massa jinak di gingiva, kebanyakan lesi reaktif akibat iritasi kronis."
      ]},
      { heading: "Jenis", points: [
        "Pyogenic granuloma: banyak kapiler dan PMN, sering pada kehamilan.",
        "Peripheral giant cell granuloma (PGCG): sel raksasa multinukleus, sering rahang bawah anterior, bisa kambuh.",
        "Fibrous epulis: keras, tidak sakit, sering karena gigi tiruan yang tidak pas.",
        "Ossifying epulis: ada kalsifikasi atau tulang di jaringan fibrosa."
      ]}
    ],
    flashcards: [
      { q: "Definisi epulis?", a: "Massa jinak di gingiva, kebanyakan reaktif akibat iritasi kronis." },
      { q: "Epulis dengan banyak kapiler dan PMN, sering pada kehamilan?", a: "Pyogenic granuloma." },
      { q: "Ciri HPA PGCG?", a: "Stroma fibroblas dengan banyak sel raksasa multinukleus." },
      { q: "Beda pyogenic granuloma dan PGCG secara HPA?", a: "Pyogenic granuloma: kapiler dan PMN. PGCG: sel raksasa multinukleus dalam stroma fibroblas." }
    ],
    quiz: [
      { q: "Epulis yang paling sering pada wanita hamil adalah...", options: ["PGCG", "Pyogenic granuloma", "Fibrous epulis", "Ossifying epulis"], answer: 1, explanation: "Pyogenic granuloma sering pada kehamilan." },
      { q: "Epulis dengan sel raksasa multinukleus adalah...", options: ["Fibrous epulis", "Pyogenic granuloma", "PGCG", "Congenital epulis"], answer: 2, explanation: "PGCG memiliki sel raksasa multinukleus dalam stroma fibroblas." },
      { q: "Epulis yang keras dan tidak sakit, biasanya dari iritasi gigi tiruan, adalah...", options: ["Pyogenic granuloma", "PGCG", "Fibrous epulis", "Ossifying epulis"], answer: 2, explanation: "Fibrous epulis keras dan tidak sakit." }
    ]
  },
  {
    slug: "hematologi",
    no: 11,
    title: "Penyakit Hematologi & Manifestasi Oral",
    group: "Hematologi",
    summary: [
      { heading: "Neutropenia & agranulositosis", points: [
        "Neutropenia: neutrofil di bawah 2.000/µL.",
        "Tanda oral: ulkus nekrotik nyeri, gingivitis ulseratif, tanpa pus.",
        "Penyebab tersering: obat dan infeksi virus."
      ]},
      { heading: "Leukemia & LCH", points: [
        "Leukemia: perdarahan gusi, petekie, pembesaran gingiva, pucat.",
        "LCH (histiositosis sel Langerhans): lesi punched-out di rahang, gigi goyah, sering pada anak.",
        "Diagnosis LCH: HPA dan imunohistokimia CD1a dan langerin."
      ]}
    ],
    flashcards: [
      { q: "Mengapa neutropenia tidak tampak sebagai pus?", a: "Karena tidak ada neutrofil yang membentuk nanah." },
      { q: "Batas neutropenia?", a: "Neutrofil kurang dari 2.000/µL." },
      { q: "Lesi rahang punched-out pada anak, sel khas?", a: "Histiositosis sel Langerhans (LCH), sel Langerhans CD1a+ dan langerin+." },
      { q: "Tanda oral leukemia?", a: "Perdarahan gusi, petekie, pembesaran gingiva, dan pucat." }
    ],
    quiz: [
      { q: "Ulkus nekrotik nyeri tanpa pus sering terlihat pada...", options: ["Neutropenia", "Sialolitiasis", "Epulis", "Fibroma"], answer: 0, explanation: "Neutropenia menghilangkan respons pembentukan pus." },
      { q: "Lesi punched-out pada rahang dan gigi goyah pada anak adalah tanda...", options: ["LCH", "Ameloblastoma", "Mucocele", "Sjögren"], answer: 0, explanation: "LCH menyebabkan lesi tulang punched-out dan gigi goyah." },
      { q: "Nilai neutrofil normal dewasa kira-kira...", options: ["0,1-0,6", "2,0-7,5 x10^3/µL", "150-450", "4,3-5"], answer: 1, explanation: "Nilai neutrofil dilengkapi dari textbook karena terpotong di slide." }
    ]
  },
  {
    slug: "tumor-ganas",
    no: 12,
    title: "Teori Tumor Ganas",
    group: "Onkologi",
    summary: [
      { heading: "Jinak vs ganas", points: [
        "Ganas: pertumbuhan cepat, batas tidak tegas, atipia, metastasis.",
        "Jinak: pertumbuhan lambat, terenkapsulasi, sel mirip normal."
      ]},
      { heading: "Karsinoma sel skuamosa", points: [
        "Faktor risiko: rokok, alkohol, pinang, HPV.",
        "Tanda diferensiasi: keratin pearl dan intercellular bridges.",
        "Derajat: well, moderately, dan poorly differentiated.",
        "Penyebaran oral utama: limfatik ke kelenjar leher."
      ]}
    ],
    flashcards: [
      { q: "Tanda diferensiasi skuamosa pada HPA?", a: "Keratin pearl dan intercellular bridges." },
      { q: "Penyebaran utama karsinoma oral?", a: "Limfatik ke kelenjar leher." },
      { q: "Karsinoma berasal dari jaringan apa?", a: "Epitel. Sarkoma berasal dari mesenkim." },
      { q: "Tanda bahaya lesi di mulut?", a: "Ulkus lebih dari 2 minggu, lesi menetap, benjolan keras di leher, gigi goyah tanpa sebab." }
    ],
    quiz: [
      { q: "Karsinoma sel skuamosa oral paling sering terjadi pada...", options: ["Anak", "Laki-laki 50-70 tahun", "Bayi", "Perempuan muda"], answer: 1, explanation: "Penderita laki-laki usia 50-70 tahun paling sering." },
      { q: "Pada poorly differentiated SCC, yang tidak ditemukan adalah...", options: ["Inti pleomorfik", "Banyak mitosis", "Keratin pearl", "Invasi"], answer: 2, explanation: "Poorly differentiated tidak membentuk keratin pearl." },
      { q: "Melanoma berasal dari sel...", options: ["Fibroblas", "Melanosit", "Endotel", "Osteoblas"], answer: 1, explanation: "Melanoma berasal dari melanosit." }
    ]
  },
  {
    slug: "sistemik-autoimun",
    no: 13,
    title: "Manifestasi Oral Penyakit Sistemik & Autoimun",
    group: "Sistemik",
    summary: [
      { heading: "HIV/AIDS", points: [
        "Kandidiasis oral: tanda paling umum.",
        "Hairy leukoplakia: bercak putih berbulu di lateral lidah, disebabkan EBV.",
        "Sarkoma Kaposi: lesi ungu-merah, disebabkan HHV-8."
      ]},
      { heading: "Penyakit lain", points: [
        "Endokarditis: butuh antibiotik profilaksis sebelum tindakan.",
        "Gagal ginjal: uremic stomatitis dan perdarahan, perlu penyesuaian dosis.",
        "DM tidak terkontrol: periodontitis berat, kandidiasis, penyembuhan lambat.",
        "Pemfigus vulgaris: antibodi terhadap desmoglein, akantolisis, lepuh pecah jadi erosi."
      ]}
    ],
    flashcards: [
      { q: "Virus penyebab hairy leukoplakia?", a: "Epstein-Barr virus (EBV)." },
      { q: "Virus penyebab sarkoma Kaposi?", a: "HHV-8." },
      { q: "Target antibodi pada pemfigus vulgaris?", a: "Desmoglein (protein perekat antar-sel epitel)." },
      { q: "Ciri HPA candidiasis?", a: "Hifa dan pseudohifa yang tampak magenta pada pewarnaan PAS." }
    ],
    quiz: [
      { q: "Tanda oral awal HIV yang paling umum adalah...", options: ["Kandidiasis", "Sialolit", "Ameloblastoma", "Epulis"], answer: 0, explanation: "Kandidiasis oral adalah tanda paling umum pada HIV." },
      { q: "Pada pemfigus vulgaris, sel terlepas karena...", options: ["Akantolisis", "Nekrosis koagulatif", "Kalsifikasi", "Hiperkeratosis"], answer: 0, explanation: "Akantolisis adalah lepasnya hubungan antar-sel epitel." },
      { q: "Pasien dengan endokarditis yang akan dicabut giginya membutuhkan...", options: ["Antibiotik profilaksis", "Dialisis", "Radioterapi", "Steroid"], answer: 0, explanation: "Antibiotik profilaksis diperlukan untuk mencegah infeksi katup jantung." }
    ]
  }
];

export const groups = [...new Set(topics.map((t) => t.group))];
