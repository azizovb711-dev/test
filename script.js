// 101 ta test ma'lumotlari
const testData = [
    {
        question: "Falsafa so'zining lug'aviy ma'nosi to'g'ri ko'rsatilgan javobni belgilang?",
        options: [
            "Lotincha, phileo – sevaman va sophia – donolik",
            "Yunoncha, phileo – sevaman va sophia – bilish",
            "Lotincha, philo – sevaman va sophi – donishmandlik",
            "Yunoncha, phileo – sevaman va sophia – donolik"
        ],
        correct: 3
    },
    {
        question: "Dunyoqarash bu",
        options: [
            "Insonni olamga va o'ziga nisbatan munosabatini harakterlovchi qarashlar, baholar, emotsiyalar yig'indisi",
            "Kishilarda mavjud bilimlar yig'indisi",
            "Inson ongi tomonidan jamiyatda obyektiv mavjud bo'lgan ijtimoiy munosabatlarning in'ikosidir.",
            "Shaxsning nuqtai nazarlari yig'indisi"
        ],
        correct: 0
    },
    {
        question: "Ontologiya bu",
        options: [
            "Fanning mohiyati va tabiati haqidagi ta'limot",
            "To'g'ri fikrlash shakllari haqidagi ta'limot",
            "Jarayonlarning umumiy mohiyatga ega ekanligi haqidagi ta'limot",
            "Borliq va uning fundamental prinsiplari haqidagi ta'limot"
        ],
        correct: 3
    },
    {
        question: "Gnoseologiya bu",
        options: [
            "Olamning mohiyati va tuzilishi haqidagi ta'limot",
            "Fanning rivojlanishi va funksiyalari haqidagi ta'limot",
            "Tafakkurning mantiqiy shakllari va qonunlari haqidagi ta'limot",
            "Bilishning tabiati va mohiyati haqidagi ta'limot"
        ],
        correct: 3
    },
    {
        question: "Aksiologiya bu",
        options: [
            "Adolat nazariyasi",
            "Rivojlanish haqidagi ta'limot",
            "Qadriyatlar haqidagi ta'limot",
            "Bir guruh odamlarning boshqalaridan ustunligi haqidagi nazariya"
        ],
        correct: 2
    },
    {
        question: "Idealizm uchun harakterli bo'lgan ta'rif",
        options: [
            "Ong birlamchi bo'lib, materiya ongdan mustaqil holda mavjud bo'lmaydi",
            "Materiya va ong ikki ilk ibtido bo'lib bir-biridan mustaqil holda mavjud bo'ladi",
            "Bu qat'iy ziddiyatsiz bo'lgan tabiat haqidagi mulohazalar tizimi",
            "Ong birlamchi bo'lib materiya mavjud emas"
        ],
        correct: 0
    },
    {
        question: "Dualizm uchun harakterli bo'lgan tezisni belgilang?",
        options: [
            "Materiya va ong ikki ilk ibtido bo'lib bir-biridan mustaqil holda mavjud bo'ladi",
            "Ong birlamchi bo'lib, materiya undan mustaqil ravishda mavjud bo'lmaydi",
            "Bu qat'iy ziddiyatsiz bo'lgan tabiat haqidagi mulohazalar tizimi",
            "Ong birlamchi bo'lib materiya mavjud emas"
        ],
        correct: 0
    },
    {
        question: "Qaysi falsafiy yo'nalish tarafdorlarining ta'kidlashicha 'hech qanday buyumlar mavjud emas. Biz faqat buyumlar haqida gapirishga ko'nikganmiz; haqiqatda esa faqat bizning tafakkurimiz va bizning idrokimiz bilan 'Men'imiz mavjud'dir",
        options: [
            "Subyektiv idealistlar",
            "Dualistlar",
            "Obyektiv idealistlar",
            "Materialistlar"
        ],
        correct: 0
    },
    {
        question: "Agnostitsizm bu...",
        options: [
            "Bilish nazariyasidagi olamni monand anglash mumkinligini inkor etuvchi yo'nalish",
            "Inson tajribasiga ishonchsizlik",
            "Olamdagi barcha jarayonlarni o'zaro alaqodorlik va rivojlanishda ko'ruvchi nuqtai nazar",
            "Olamni bilishni ratsional yo'llarini inkor etish"
        ],
        correct: 0
    },
    {
        question: "Olamni bilish imkoniyatini inkor etuvchi ta'limot",
        options: [
            "Agnostitsizm",
            "Materializm",
            "Dogmatika",
            "Pozitivizm"
        ],
        correct: 0
    },
    {
        question: "Borliq shakllari to'g'ri ko'rsatilgan qatorni belgilang?",
        options: [
            "Tabiat borlig'i, Jamiyat borlig'i, Inson borlig'i, Ideal borliq, Noumenal borliq, Fenomenal borliq",
            "Inson borlig'i, Ideal borliq, Abstrakt borliq, koinot borlig'i, virtual borliq, Xayvonot borlig'i",
            "Tabiat borlig'i, Vizual borliq, madaniyat borlig'i, Xaqiqat borlig'i, Fenomenal borliq",
            "Ijtimiy borliq, Iqtisodiy borliq, Siyosiy borliq, Falsafiy borliq, Vizual borliq"
        ],
        correct: 0
    },
    {
        question: "Metodologiya qanday usullarni o'rganadi?",
        options: [
            "Bilish va o'zgaruvchan faoliyat usullarini",
            "O'zgaruvchan faoliyat usullarini",
            "Borlik to'g'risidagi falsafiy bilim",
            "Olamni anglash, bilish nazariyasi"
        ],
        correct: 0
    },
    {
        question: "O'rta asr falsafasiga oid 'Bilim – bu kuchdir' iborasi qaysi mutafakkirga tegishli",
        options: [
            "Bekon",
            "Geraklit",
            "Pifagor",
            "Dekart"
        ],
        correct: 0
    },
    {
        question: "Qaysi mutafakkir o'z asarida 'Inson o'z tabiatiga ko'ra ijtimoiy tafakkurga ega bo'lgan jonzod' iborasini ishlatgan?",
        options: [
            "Bekon o'z asarlarida",
            "Aristotel 'Siyosat' asarida",
            "Alisher Navoiy 'Xamsa'da",
            "Dekart o'z asarlarida"
        ],
        correct: 1
    },
    {
        question: "Sharq mutafakkirlaridan qaysi biriga 'Ikkinchi muallim' unvoniga muyassar bo'lgan?",
        options: [
            "Moturidiy",
            "Yassaviy",
            "Forobiy",
            "Najmiddin Kubro"
        ],
        correct: 2
    },
    {
        question: "'Oddiy javharlar paydo bo'lish va yo'q bo'lishni bilmaydi' degan g'oya qaysi mutafakkirga tegishli?",
        options: [
            "Beruniy",
            "Yassaviy",
            "Forobiy",
            "Ibn Sino"
        ],
        correct: 0
    },
    {
        question: "«Upanishadalar»ning ma'nosi nima?",
        options: [
            "«Sirli bilim»",
            "«To'rt qoida»",
            "«Sirli kitob»",
            "«Katta axloq»"
        ],
        correct: 0
    },
    {
        question: "«Falsafa» atamasini birinchi bo'lib qo'llagan allomu bu...?",
        options: [
            "Aflotun",
            "Arastu",
            "Pifagor",
            "Suqrot"
        ],
        correct: 2
    },
    {
        question: "«Falsafa»ni «hikmatni qadrlash ilmi» deya ta'riflagan mutafakkir kim?",
        options: [
            "Abu Bakr Roziy",
            "Abu Nasr Forobiy",
            "Abu Rayhon Beruniy",
            "Abu Ali ibn Sino"
        ],
        correct: 1
    },
    {
        question: "«Fozil odamlar shahri» asari muallifi kim?",
        options: [
            "Abu Nasr Forobiy",
            "Abu Rayhon Beruniy",
            "Abu Ali Ibn Sino",
            "Abu Bakr Xorazmiy"
        ],
        correct: 0
    },
    {
        question: "«Kategoriyalar» asarining muallifi kim?",
        options: [
            "Arastu",
            "Immanuil Kant",
            "Ogust Kont",
            "Fridrix Vilgelm Gegel"
        ],
        correct: 0
    },
    {
        question: "Aqliy bilish bu ....?",
        options: [
            "Bilishning yuqori bosqichi, faqat insonlargagina xos bo'lgan bilishdir",
            "Barcha tirik mavjudotlarga xos bo'lgan, sezgilar vositasida bilishdir",
            "Bilishning oliy bosqichi, faqat insonlarga xos bo'lgan bilish",
            "Intuitsiya"
        ],
        correct: 0
    },
    {
        question: "Antropologiya nimani o'rganadi?",
        options: [
            "Inson mohiyatini, uning tabiat va jamiyatdagi o'rnini o'rganadi",
            "Tabiat va tabiat hodisalarini o'rganadi",
            "Tabiat va jamiyatning estetik tomonlarini o'rganadi",
            "Jamiyatning iqtisodiy tomonlarini o'rganadi"
        ],
        correct: 0
    },
    {
        question: "Bilish darajalari qaysilar?",
        options: [
            "Quyi, yuqori, oliy",
            "Past, o'rtacha, o'ta yuqori",
            "Ilmiy, falsafiy, diniy",
            "Aqliy, ruhiy, hissiy"
        ],
        correct: 0
    },
    {
        question: "Bilish nima?",
        options: [
            "Insonning tabiat, jamiyat va o'zi to'g'risida bilimlar xosil qilishga qaratilgan, aqliy, ma'naviy, faoliyat turi",
            "Bilimning natijasi",
            "Bilish insonni hayvondan ajratib turadigan xislat bo'lib, hissiyotga tayanadigan ilmiy mezon",
            "Insonni bilish imkoniyatlari"
        ],
        correct: 0
    },
    {
        question: "Bilish obyekti bu...?",
        options: [
            "Tadqiqotchi-olim, faylasuf, san'atkor va boshqalarning, umuman insonning bilimlar hosil qilish uchun ilmiy faoliyati qaratilgan narsa, hodisa va munosabatlar",
            "Bilim sohalari, texnik fanlar, insonning bilim bilan shug'ullanishi",
            "Har bir hodisa mohiyatini bir tomondan namoyon bo'lishi",
            "Eng kichik zarralar bilish obyekti va munosabatlari"
        ],
        correct: 0
    },
    {
        question: "Bilishning subyekti nima?",
        options: [
            "Bilish bilan shug'ullanuvchi va butun insoniyat bilishning subyekti",
            "Tadqiqotchi-olim, faylasuf, san'atkor va boshqalarning, umuman insonning bilimlar hosil qilish uchun ilmiy faoliyati qaratilgan narsa, hodisa va munosabatlar",
            "Jamiyatning muhim elementi bo'lib, faqatgina tabiatshunoslikni o'rganuvchilar",
            "Borliq"
        ],
        correct: 0
    },
    {
        question: "Gnostiklar bu ...?",
        options: [
            "«Dunyoni bilish mumkin» deb hisoblaydigan faylasuflar",
            "«Dunyoni to'liq bilish mumkin emas» deb hisoblaydigan faylasuflar",
            "«Dunyoni anglash mumkin emas» deb hisoblaydigan faylasuflar",
            "«Dunyoni to'liq o'rganish mumkin emas» deb hisoblaydigan faylasuflar"
        ],
        correct: 0
    },
    {
        question: "Jamiyat moddiy hayoti ehtiyojlariga qaysilar kiradi?",
        options: [
            "Oziq-ovqat, kiyim-kechak, turar joy, moddiy ne'matlar ishlab chiqarish, moddiy boyliklar, tabiiy zahiralar",
            "Kitoblar, texnika va texnologiya, internet",
            "Suv, havo, neft, gaz, oziq ovqatlar,bilim",
            "Ma'naviy tadbirlar, ma'rifiy suhbatlar, oziq ovqatlar"
        ],
        correct: 0
    },
    {
        question: "Individual ong bilan ijtimoiy ongning bir-biridan farqi nimada?",
        options: [
            "Individual ongning subyekti alohida shaxs bo'lsa, ijtimoiy ongning subyekti jamiat hisoblanadi",
            "Individual ong bilan ijtimoiy ongning farqi yo'q",
            "Individual ongning subyekti jamiyat, ijtimoiy ongning subyekti alohida shaxs",
            "Individual ongning subyekti xalq, elat, millat bo'lsa, ijtimoiy ong subyekti alohida inson"
        ],
        correct: 0
    },
    {
        question: "In'ikos nima?",
        options: [
            "Voqelikda narsa va hodisalarning inson miyasida aks etishi",
            "Voqelikda narsa va hodisalarning o'lchovi",
            "Voqelikda narsa va hodisalarning o'zaro aloqasi",
            "Voqelikda narsa va hodisalarning mikro va makro tuzilishi"
        ],
        correct: 0
    },
    {
        question: "Qadimgi Hindiston dastlabki yozma manbalari va eposlri qaysilar...?",
        options: [
            "Vedalar, Ramayana, Mahabharata, Kalala va Dimna",
            "Tavrotda, Ramayana, Mahabharata",
            "Injilda, Ramayana, Mahabharata, Kalala va Dimna",
            "Avesto, Alpomish,Go'ro'g'li,Avazxon dostonlari"
        ],
        correct: 0
    },
    {
        question: "Qonun bu…?",
        options: [
            "Olamdagi narsa va hodisalarning muhim, zaruriy, umumiy va takrorlanib turuvchi aloqadorliklarini ifodalaydi",
            "Qonun zaruriy bog'lanishlarni o'rganadi",
            "Qonun aloqadorliklarni, hodisalarni o'rganadi",
            "Narsa va hodisalarning miqdoriy tarzda namoyon bo'lishi"
        ],
        correct: 0
    },
    {
        question: "Metafizika so'zining lug'aviy ma'nosi nima?",
        options: [
            "Grekcha so'z bo'lib 'fizikadan keyin' degan ma'noni anglatadi",
            "Grekcha so'z bo'lib 'uslub' degan ma'noni anglatadi",
            "Yunoncha so'z bo'lib 'uslubiyat' degan ma'noni anglatadi",
            "Lotincha so'z bo'lib 'donishmandlik' degan ma'noni anglatadi"
        ],
        correct: 0
    },
    {
        question: "Mifologiya bu ...?",
        options: [
            "Mif-«afsona», logos-«ta'limot»",
            "Mif-«sarguzasht», logos-«ta'limot»",
            "Mif-«dunyoqarash», logos-«ta'limot»",
            "Mif-«ilohiyat», logos-«ta'limot»"
        ],
        correct: 0
    },
    {
        question: "Neopozitivizm qanday ma'noni anglatadi?",
        options: [
            "Neo–«yangi» va pozitiv – «ijobiy»",
            "Neo-«yangi» va pozitiv- «amaliy»",
            "Pozitiv-«qarshi» va neo-«yangilik»",
            "Neo-«yangi» va pozitiv-«faollik»"
        ],
        correct: 0
    },
    {
        question: "Odatiy ong bu ...?",
        options: [
            "Hayotiy tajriba asosida vujudga kelgan oddiy xulosalar, qarashlar majmuidir",
            "Nazariyotchilar, olimlar ishlab chiqqan nazariy qarashlar va ilmiy bilimlar tizimi",
            "Jamiyatning ichki strukturasini belgilaydigan ijtimoiy ong shakli",
            "Ilmiy ong shakli"
        ],
        correct: 0
    },
    {
        question: "Nazariy ong deganda nima tushunasiz?",
        options: [
            "Nazariyotchilar, olimlar ishlab chiqqan nazariy qarashlar va ilmiy bilimlar tizimi",
            "Xayotiy tajriba asosida vujudga kelgan oddiy xulosalar, qarashlar majmuidir",
            "Jamiyatning ichki strukturasini belgilaydigan ijtimoiy ong shakli",
            "Kundalik ong shakli"
        ],
        correct: 0
    },
    {
        question: "Ong nima?",
        options: [
            "Ong – oliy in'ikos shakli",
            "Ong – moddiylikni miyada aks etishi",
            "Ong – biologik harakat",
            "Ong – miyaning mahsuli"
        ],
        correct: 0
    },
    {
        question: "Pifagorchilar ta'limotiga ko'ra olamning asosida nima yotadi?",
        options: [
            "Sonlar",
            "Suv",
            "Havo",
            "Atom"
        ],
        correct: 0
    },
    {
        question: "Sinergetika ta'limotining asoschisi kim?",
        options: [
            "N.Prigojin",
            "Pifagor",
            "Arastu",
            "Abu Nasr Farobiy"
        ],
        correct: 0
    },
    {
        question: "F.Nitsshe o'zining 'Zardo'sht tavallosi' asarida qanday g'oya ilgari surilgan?",
        options: [
            "Kuchli shaxslarni tarbiyalash goyasi",
            "Irodasiz kishilarni yetaklash g'oyasi",
            "Mahluqlik g'oyasi",
            "Xalqchillik g'oyasi"
        ],
        correct: 0
    },
    {
        question: "Diniy dunyoqarash ilmiy tilda qanday ataladi...?",
        options: [
            "Teologik",
            "Gnoseologik",
            "Sotsiologik",
            "Sofistik"
        ],
        correct: 0
    },
    {
        question: "Harakat turlari qaysilar?",
        options: [
            "Mexanik, fizik, kimyoviy, biologik, ijtimoiy",
            "Ijtimoiy, sotsiologik, biologik, fizik, mexanik",
            "Mexanik, fizik, jismoniy, biologik, madaniy",
            "Mexanik, kimyoviy, biologik, ijtimoiy, jismoniy"
        ],
        correct: 0
    },
    {
        question: "Hindlar 'Veda'ni kim tomonidan aytilgan so'zlar deb biladi?",
        options: [
            "Braxma",
            "Ram",
            "Lakshman",
            "Krishna"
        ],
        correct: 0
    },
    {
        question: "Ekzistensiya so'zining tom ma'nosi nima?",
        options: [
            "Mavjud bo'lmoq",
            "Himoyalanish",
            "Erkinlik",
            "Ihtiyorlik"
        ],
        correct: 0
    },
    {
        question: "Yunon tilida 'baxs va suhbatlashish san'ati' degan ma'nolarni ifodalaydigan falsafiy ta'limot bu…?",
        options: [
            "Dialektika",
            "Materializm",
            "Metafizika",
            "Plyuralizm"
        ],
        correct: 0
    },
    {
        question: "Quyidagilardan qaysi biri dialektik bilimlar sohasiga tegishli?",
        options: [
            "Rivojlanish va o'zgarishlar haqidagi ta'limot",
            "Axloq haqidagi ta'limot",
            "Hayot haqidagi ta'limot",
            "Qonunlar va usullarni o'rganuvchi fan"
        ],
        correct: 0
    },
    {
        question: "Fanning mohiyati bu - ...?",
        options: [
            "Borliq to'g'risidagi obyektiv bilimlarni aniqlash va tizimlashtirish",
            "Borliq to'g'risidagi subyektiv bilimlar",
            "Dalillarsiz aniqlash",
            "Hujjatlarni yig'ish"
        ],
        correct: 0
    },
    {
        question: "Falsafiy bilimning muhim tarkibiy qismlari to'g'ri ko'rsatilgan javobni belgilang?",
        options: [
            "Ontologiya, gnoseologiya, ijtimoiy falsafa, etika, aksiologiya, logika, estetika, falsafiy antropologiya",
            "Fenomenologiya, gnoseologiya, fan metodologiyasi, ijtimoiy falsafa, etika, aksiologiya, falsafiy antropologiya",
            "Pragmatizm, pozitivizm, strukturalizm, etika, estetika, aksiologiya, fenomenologiya",
            "Ontologiya, ma'naviyat asoslari, g'oyalar falsafasi, falsafa tarixi, antropologiya"
        ],
        correct: 0
    },
    {
        question: "Markaziy Osiyoda ma'naviy-falsafiy merosning eng qadimgisi qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
            "Avesto",
            "Talmut",
            "Injil",
            "Qur'oni Karim"
        ],
        correct: 0
    },
    {
        question: "'Ezgu fikr, ezgu so'z, ezgu amal' g'oyasi kim tomonidan ilgari surilgan?",
        options: [
            "Zardusht",
            "Moniy",
            "Nasafiy",
            "Budda"
        ],
        correct: 0
    },
    {
        question: "'Ahmoqni maqtagan aslida unga yomonlik qiladi' ushbu fikr kimga tegishli?",
        options: [
            "Demokrit",
            "Epikur",
            "Suqrot",
            "Platon"
        ],
        correct: 0
    },
    {
        question: "Milet maktab asoschisi kim?",
        options: [
            "Fales",
            "Geraklit",
            "Demokrit",
            "Pifagor"
        ],
        correct: 0
    },
    {
        question: "Milet maktabining qaysi namoyondasi olamning asosiga suvni qo'ygan?",
        options: [
            "Fales",
            "Geraklit",
            "Demokrit",
            "Pifagor"
        ],
        correct: 0
    },
    {
        question: "'Ayni bir daryoga ikki marta tushishi mumkin emas, ikkinchi marta tushayotgan odamga yangi suvlar oqadi' degan fikr qaysi faylasufga tegishli?",
        options: [
            "Geraklit",
            "Suqrot",
            "Arastu",
            "Platon"
        ],
        correct: 0
    },
    {
        question: "'Osmon har bir insonning jamiyatdagi o'rnini belgilaydi, uni taqdirlaydi, uni jazolaydi' bu fikr kim tegishli?",
        options: [
            "Konfutsiy",
            "Nyaya",
            "Lao Szi",
            "Budda"
        ],
        correct: 0
    },
    {
        question: "Qadimgi hind falsafiy maktablarining ikki guruhi qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
            "Astika va Nastika",
            "Vedanta, Sankxya",
            "Yoga, Vaysheshika",
            "Nyaya va Mimansa"
        ],
        correct: 0
    },
    {
        question: "Dunyo bo'linmas bo'lakchalar (atomlar)dan tashkil topgan, degan ta'limotni ilgari surgan yunon faylasufi kim?",
        options: [
            "Demokrit",
            "Fales",
            "Geraklit",
            "Anaksimen"
        ],
        correct: 0
    },
    {
        question: "Sharq mutafakkirlaridan kim borliq muammosini hal qilishda «Vujudi vojib» va «Vujudi mumkin» ning o'zaro nisbatiga murojaat qiladi?",
        options: [
            "Forobiy",
            "Al – Xorazmiy",
            "At – Termiziy",
            "Beruniy"
        ],
        correct: 0
    },
    {
        question: "Falsafaning qaysi sohasida borliq va yo'qlik, mavjudlik va nomavjudlik muammolariga doir masalalar o'rganiladi?",
        options: [
            "Ontologiyada",
            "Gnoseologiyada",
            "Aksiologiyada",
            "Ijtimoiy falsafada"
        ],
        correct: 0
    },
    {
        question: "Qadimgi Sharqda ilk marotaba qaysi manbada borliq masalalari tahlil qilingan?",
        options: [
            "Veda va Upanishadalarda",
            "Konfutsiy ta'limotida",
            "Islom falsafasida",
            "Daosizmda"
        ],
        correct: 0
    },
    {
        question: "Ontologiya tushunchasini falsafada birinchi bor kim qo'llagan?",
        options: [
            "X.Volf",
            "D.Yum",
            "J.Berkli",
            "I.Kant"
        ],
        correct: 0
    },
    {
        question: "Falsafa tarixida dualizmning yorqin vakili sifatida o'rin olgan faylasuf kim?",
        options: [
            "R.Dekart",
            "Gegel",
            "Shelling",
            "Spinoza"
        ],
        correct: 0
    },
    {
        question: "'Men fikrlayapman demak, demak men mavjudman' iborasi muallifi kim?",
        options: [
            "Dekart",
            "Spinoza",
            "Kant",
            "F.Nitsshe"
        ],
        correct: 0
    },
    {
        question: "Insonning ongli faoliyati, inson tafakkuri, ijtimoiy guruhlarning faoliyati, o'zaro munosabatlari, jamiyat miqyosidagi ijtimoiy fikrlar harakatning qanday turiga kiradi?",
        options: [
            "Ijtimoiy harakat",
            "Biologik harakat",
            "Fizik harakat",
            "Ximik harakat"
        ],
        correct: 0
    },
    {
        question: "Ong va ong osti hodisalarni ilk bor mufassal o'rgangan faylasuf kim?",
        options: [
            "Z.Freyd",
            "K.Yung",
            "Gegel",
            "Fromm"
        ],
        correct: 0
    },
    {
        question: "«O'zingni bilsang, olamni bilasan» degan ibora qaysi muallif qalamiga mansub?",
        options: [
            "Suqrot",
            "Aflotun",
            "Aristotel",
            "Demokrit"
        ],
        correct: 0
    },
    {
        question: "'Dialektika' so'zining ma'nosini toping",
        options: [
            "yun. Dialektika – suhbat qurish san'ati",
            "yun. Dialektika – sezgi, xis-tuyg'u",
            "yun. Dialektika – ong",
            "yun. Dialektika – ongsizlik"
        ],
        correct: 0
    },
    {
        question: "Dialektika kategoriyalarini tizimga solish va formal mantiqiy fikrlashning umumiy qonunlarini ishlab chiqishga urinish kimning ijodi bilan bog'liq?",
        options: [
            "Arastu",
            "Aflotun",
            "Suqrot",
            "Demokrit"
        ],
        correct: 0
    },
    {
        question: "'Sof aqlning tanqidi' asrining muallifi kim?",
        options: [
            "Kant",
            "Fixte",
            "Shelling",
            "Gegel"
        ],
        correct: 0
    },
    {
        question: "Falsafada 'narsa o'zida' g'oyasi kimga tegishli?",
        options: [
            "Kant",
            "Shelling",
            "Gegel",
            "Fixte"
        ],
        correct: 0
    },
    {
        question: "Inson ongi yordamida oladigan dunyo haqidagi ma'lumotlarning eng oliy darajasi nima?",
        options: [
            "Bilim",
            "Hissiyot",
            "Sezgi",
            "Tasavvur"
        ],
        correct: 0
    },
    {
        question: "Ratsionalizm bu...",
        options: [
            "Aqliy bilim",
            "Xissiy bilim",
            "Emperik bilim",
            "Tajribaviy bilim"
        ],
        correct: 0
    },
    {
        question: "Ilmiy bilish darajalarini ko'rsating",
        options: [
            "Empirik va nazariy",
            "Xissiy va amaliy",
            "Transendental va aqliy",
            "Empirik va amaliy"
        ],
        correct: 0
    },
    {
        question: "Falsafa metodlari qaysilar?",
        options: [
            "Dialetika, metafizika, sofistika, eklektika",
            "Tarixiy, obyektiv, subyektiv",
            "Doimiy, vaqtinchalik, mavsumiy",
            "Analiz, induksiya, deduksiya"
        ],
        correct: 0
    },
    {
        question: "«Sinergetika» so'zining ma'nosi?",
        options: [
            "Kelishuv, hamkorlik, o'zaro ta'sir",
            "Yurakdan, chin dildan degani",
            "O'ylamoq, hayol surmoq",
            "Kuzatish, chuqur tahlil qilish"
        ],
        correct: 0
    },
    {
        question: "Insonning ijtimoiy xususiyatlari?",
        options: [
            "Sotsiologizm",
            "Psixologizm",
            "Biologizm",
            "Eklektika"
        ],
        correct: 0
    },
    {
        question: "«Ekzistensial falsafa» qachon paydo bo'lgan?",
        options: [
            "XX asrning 30 yillarida",
            "XIX asrning 30 yillarida",
            "XII asrning 30 yillarida",
            "XXI asrning boshlarida"
        ],
        correct: 0
    },
    {
        question: "Oqib turgan daryoga ikki marta tushib bo'lmaydi degan fikr asoschisi:",
        options: [
            "Geraklit",
            "Arastu",
            "Aflotun",
            "Epikur"
        ],
        correct: 0
    },
    {
        question: "Atomistik nazariyaga asos solgan qadimgi yunon faylasufi?",
        options: [
            "Demokrit",
            "Pifagor",
            "Anaksimen",
            "Lukresiy"
        ],
        correct: 0
    },
    {
        question: "Olamdagi barcha narsa-hodisalarning sababi o't (olov)deb hisoblagan faylasuf?",
        options: [
            "Geraklit",
            "Sokrat",
            "Levklipp",
            "Anaksimen"
        ],
        correct: 0
    },
    {
        question: "Markaziy Osiyo mutafakkirlaridan 'Muallimi as-soniy' (Ikkinchi muallim') unvoniga sazovor bo'lgan?",
        options: [
            "Forobiy",
            "Ibn Sino",
            "Beruniy",
            "Farg'oniy"
        ],
        correct: 0
    },
    {
        question: "Markaziy Osiyoda keng tarqalgan tasavvuf tariqatlarining asoschilari qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
            "Yassaviy, Naqshband, Kubro",
            "Farg'oniy, Marg'inoniy, Naqshband",
            "Moturudiy, Xos Hojib, Yassaviy",
            "Zamahshariy, Firdavsiy, Kubro"
        ],
        correct: 0
    },
    {
        question: "'Dil ba yoru dast ba kor' iborasi kimga tegishli?",
        options: [
            "Bahovuddin Naqshband",
            "Yusuf Xos Hojib",
            "Abduholiq G'ijduvoniy",
            "Ahmad Yugnakiy"
        ],
        correct: 0
    },
    {
        question: "Yevropa o'rta asrlar falsafasining yirik namoyandalari?",
        options: [
            "Avreliy Avgustin, Foma Akvinskiy",
            "Foma Akvinskiy, Spinoza",
            "Leybnis, Avreliy Avgustin",
            "Galiley, Lametri"
        ],
        correct: 0
    },
    {
        question: "Tomizm falsafasining asoschisi kim?",
        options: [
            "Foma Akvinskiy",
            "Jak Mariten",
            "Peyr Abelyar",
            "Tomas Gobbs"
        ],
        correct: 0
    },
    {
        question: "Falsafaning gnoseologik vazifalari?",
        options: [
            "olamni bilish uchun umumiy metodlar tizimini yaratish",
            "olamning negizida muayyan mohiyat yotishini tan olish",
            "olamning mavjudligini tan olish",
            "inson ongini o'rganish"
        ],
        correct: 0
    },
    {
        question: "Ilm yetmagan joyda e'tiqodni qo'llash kerak. Bu g'oyani ifodalovchi hozirgi zamon falsafiy oqimi?",
        options: [
            "Neotomizm",
            "Neokantchilik",
            "Neopozitivizm",
            "Germinevtika"
        ],
        correct: 0
    },
    {
        question: "Aqlga muvofiq narsalarning barchasi mavjud, mavjud narsalarning barchasi aqlga muvofiq g'oyasining muallifi?",
        options: [
            "Dekart",
            "Shelling",
            "Gegel",
            "Kant"
        ],
        correct: 2
    },
    {
        question: "Fazo tushunchasi quyidagilarni ifodalaydi:",
        options: [
            "narsalarning ko'lami, hajmi, o'zaro joylashish tartibi",
            "narsalarning uzunligini",
            "narsalarning katta-kichikligini",
            "yuqoridagilarning hammasi"
        ],
        correct: 0
    },
    {
        question: "Bilish bosqichlari qaysi qatorda berilgan?",
        options: [
            "hissiy bilish, aqliy bilish",
            "Sezgi, tushuncha, hissiy idrok",
            "aqliy bilish, tasavvur, xayol xulosa",
            "tushuncha, tasavvur"
        ],
        correct: 0
    },
    {
        question: "Bilish jarayoni quyidagilarni ochishga qaratilgan",
        options: [
            "Haqiqatni",
            "Praktikani",
            "voqealar tartibini",
            "tarixiy hodisalarni"
        ],
        correct: 0
    },
    {
        question: "Haqiqat, bu...",
        options: [
            "narsa - hodisa to'g'risidagi bilimning ularga mos kelishi",
            "adolat to'g'risidagi fikr",
            "narsa - hodisalarning realligini his etish",
            "narsa - hodisalar to'g'risidagi ma'lumot"
        ],
        correct: 0
    },
    {
        question: "Nisbiy haqiqat, bu...",
        options: [
            "bilish jarayonida to'ldirilishi mumkin bo'lgan bilim",
            "davr o'tishi bilan o'zgarmaydigan bilim",
            "nazariy bilim",
            "vaqtinchalik tasavvurlar"
        ],
        correct: 0
    },
    {
        question: "Barcha fanlar uchun xos bo'lgan metodlar, bu...",
        options: [
            "eng umumiy ilmiy metodlar",
            "ilmiy metodlar",
            "umumiy ilmiy metodlar",
            "fanlarni o'qitish metodikasi"
        ],
        correct: 0
    },
    {
        question: "Ruhiy dunyo inson borlig'ining muhim jihati ekinligidan kelib chiqib, uning o'ziga xos modeli - 'u', 'men', 'mendan yuqori'ni yaratgan faylasuf:",
        options: [
            "Freyd",
            "Nitsshe",
            "Kant",
            "Xaydegger"
        ],
        correct: 0
    },
    {
        question: "Borliq muammosini o'rganadigan falsafaning sohasi?",
        options: [
            "Praksiologiya",
            "Gnoseologiya",
            "Metodologiya",
            "Ontologiya"
        ],
        correct: 3
    },
    {
        question: "Antropologiya fani nimani o'rganadi?",
        options: [
            "jonsiz tabiatni o'rganadi",
            "jonli mavjudotlarning barchasini o'rganadi",
            "tabiat hodisalarini o'rganadi",
            "insonni o'rganadi"
        ],
        correct: 3
    },
    {
        question: "Jamiyatning tabiatdan farq qilishiga sabab bo'luvchi eng asosiy omil nimada?",
        options: [
            "ijtimoiy qonunlar asosida rivojlanishida",
            "tabiiy qonunlardan mustaqil bo'lganligida",
            "ijtimoiy taraqqiyotning o'ta noyobligida",
            "tabiat bilan rivojlanishida"
        ],
        correct: 0
    },
    {
        question: "Ratsionalizm ta'limotining tub mohiyati nima?",
        options: [
            "dunyoni bilish mumkin deb hisoblaydigan",
            "bilishda sezgi a'zolarini hal qiluvchi ahamiyatini e'tirof etuvchi ta'limot",
            "bilishda aqlning roli hal qiluvchi ahamiyatga ega deb hisoblovchi ta'limot",
            "ta'limot umuminsoniy manfaatlarning ustuvorligini tan oluvchi ta'limot"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let userAnswers = [];
let startTime;
let timerInterval;
let isAnswerChecked = false;
let currentCorrectIndex = 0;

// Testni boshlash
function startTest() {
    currentQuestion = 0;
    userAnswers = [];
    isAnswerChecked = false;
    startTime = new Date();

    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);

    document.querySelector('.btn-next').disabled = true;
    document.querySelector('.btn-finish').disabled = true;
    document.querySelector('.btn-next').style.display = 'flex';

    document.getElementById('results').classList.remove('show');
    document.getElementById('feedback').classList.remove('show');

    showQuestion();
}

// Vaqtni yangilash
function updateTimer() {
    const now = new Date();
    const diff = Math.floor((now - startTime) / 1000);
    const minutes = Math.floor(diff / 60);
    const seconds = diff % 60;
    document.getElementById('timer').textContent = `⏱️ ${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Savolni ko'rsatish
function showQuestion() {
    if (currentQuestion >= testData.length) {
        finishTest();
        return;
    }

    const questionData = testData[currentQuestion];

    // Variantlarni aralashtirish
    const shuffledOptions = [...questionData.options];
    const correctAnswer = shuffledOptions[questionData.correct];

    // Variantlarni aralashtirish
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }

    // Yangi to'g'ri javob indeksini topish
    currentCorrectIndex = shuffledOptions.indexOf(correctAnswer);

    const questionHTML = `
                <div class="question-container">
                    <div class="question-number">Savol ${currentQuestion + 1}/${testData.length}</div>
                    <div class="question-text">${questionData.question}</div>
                    <div class="options-container">
                        ${shuffledOptions.map((option, index) => `
                            <div class="option" onclick="selectOption(${index})">
                                <div class="option-letter">${String.fromCharCode(65 + index)}</div>
                                <div class="option-text">${option}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

    document.getElementById('question-area').innerHTML = questionHTML;

    const progress = ((currentQuestion) / testData.length) * 100;
    document.getElementById('progress').style.width = `${progress}%`;

    isAnswerChecked = false;
    document.querySelector('.btn-next').disabled = true;
}

// Variantni tanlash
function selectOption(selectedIndex) {
    if (isAnswerChecked) return;

    const options = document.querySelectorAll('.option');
    const selectedOption = options[selectedIndex];
    const correctOption = options[currentCorrectIndex];

    // Barcha variantlardan oldingi klasslarni olib tashlash
    options.forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });

    // Tanlangan variantni belgilash
    selectedOption.classList.add('selected');

    // Javobni tekshirish
    const isCorrect = selectedIndex === currentCorrectIndex;

    // Natijani ko'rsatish
    if (isCorrect) {
        selectedOption.classList.add('correct');
        showFeedback('✅ Toʻgʻri javob!', 'correct');
    } else {
        selectedOption.classList.add('incorrect');
        correctOption.classList.add('correct');
        showFeedback(`❌ Notoʻgʻri! Toʻgʻri javob: ${String.fromCharCode(65 + currentCorrectIndex)}`, 'incorrect');
    }

    // Javobni saqlash
    userAnswers[currentQuestion] = {
        selected: selectedIndex,
        correct: currentCorrectIndex,
        isCorrect: isCorrect
    };

    isAnswerChecked = true;
    document.querySelector('.btn-next').disabled = false;

    // Agar oxirgi savol bo'lsa
    if (currentQuestion === testData.length - 1) {
        document.querySelector('.btn-next').style.display = 'none';
        document.querySelector('.btn-finish').disabled = false;
    }
}

// Feedback ko'rsatish
function showFeedback(message, type) {
    const feedback = document.getElementById('feedback');
    feedback.textContent = message;
    feedback.className = `feedback ${type} show`;
}

// Keyingi savol
function nextQuestion() {
    if (currentQuestion < testData.length - 1) {
        currentQuestion++;
        showQuestion();
        document.getElementById('feedback').classList.remove('show');
    } else {
        finishTest();
    }
}

// Testni yakunlash
function finishTest() {
    clearInterval(timerInterval);

    let correctCount = 0;
    let resultsHTML = '';

    // Har bir savolni tekshirish
    testData.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const hasAnswer = userAnswer !== undefined;
        const isCorrect = hasAnswer ? userAnswer.isCorrect : false;

        if (isCorrect) correctCount++;

        resultsHTML += `
                    <div class="result-item ${isCorrect ? 'result-correct' : 'result-incorrect'}" style="margin: 10px 0; padding: 10px; border-radius: 8px;">
                        <strong>${index + 1}. ${question.question}</strong><br>
                        ${hasAnswer ?
                `Sizning javob: ${String.fromCharCode(65 + userAnswer.selected)} | 
                             To'g'ri javob: ${String.fromCharCode(65 + userAnswer.correct)}` :
                '❌ Javob berilmagan'
            }
                    </div>
                `;
    });

    // Umumiy natija
    const percentage = (correctCount / testData.length) * 100;
    const grade = getGrade(percentage);

    document.getElementById('final-score').textContent = `${correctCount}/${testData.length}`;
    document.getElementById('final-grade').textContent = `${grade} (${percentage.toFixed(1)}%)`;
    document.getElementById('detailed-results').innerHTML = resultsHTML;
    document.getElementById('results').classList.add('show');

    // Tugmalarni o'chirish
    document.querySelector('.btn-next').disabled = true;
    document.querySelector('.btn-finish').disabled = true;

    // Progress bar to'liq
    document.getElementById('progress').style.width = '100%';
}

// Baholash
function getGrade(percentage) {
    if (percentage >= 90) return '🏆 A\'lo';
    if (percentage >= 80) return '👍 Yaxshi';
    if (percentage >= 70) return '👌 Qoniqarli';
    if (percentage >= 60) return '⚠️ Qoniqarsiz';
    return '❌ Yomon';
}

// Dastlabki test ma'lumotlarini ko'rsatish
document.getElementById('question-area').innerHTML = `
            <div class="question-container" style="text-align: center;">
                <div class="question-text">
                    <h3>101 ta Test Tayyor!</h3>
                    <p>Jami: ${testData.length} ta savol</p>
                    <p>Har bir savol 4 ta variantli</p>
                    <p>Variantni belgilaganingizda darhol natijani ko'rasiz</p>
                </div>
                <button class="btn btn-start" onclick="startTest()" style="margin: 20px auto;">
                    🚀 Testni Boshlash
                </button>
            </div>
        `;