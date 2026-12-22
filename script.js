(() => {
  "use strict";

  const books = [
    { id: "midnight-library", authorId: "matt-haig", title: "Полночная библиотека", author: "Мэтт Хейг", genre: "Фантастика", rating: 4.7, year: 2020, cover: "", description: "Между жизнью и смертью есть библиотека, и в ней — бесконечные полки с книгами. Каждая рассказывает о том, как могла бы сложиться жизнь Норы, если бы она сделала другой выбор. История о сожалениях, надежде и маленьких радостях, из которых и состоит жизнь." },
    { id: "little-life", authorId: "hanya-yanagihara", title: "Маленькая жизнь", author: "Ханья Янагихара", genre: "Современная проза", rating: 4.8, year: 2015, cover: "", description: "История четырёх друзей, переехавших в Нью-Йорк после университета. Их пути расходятся, но в центре повествования остаётся Джуд — человек, чьё прошлое меняет всё вокруг. Роман о дружбе, любви и способности быть рядом." },
    { id: "normal-people", authorId: "sally-rooney", title: "Нормальные люди", author: "Салли Руни", genre: "Романтика", rating: 4.4, year: 2018, cover: "", description: "Коннелл и Марианна учатся в одной школе в небольшом ирландском городе. Они притягиваются и отдаляются, снова находят друг друга и пытаются понять, как быть собой рядом с другим человеком." },
    { id: "dune", authorId: "frank-herbert", title: "Дюна", author: "Фрэнк Герберт", genre: "Фантастика", rating: 4.9, year: 1965, cover: "", description: "На пустынной планете Арракис разворачивается история Пола Атрейдеса. Здесь добывают пряность, здесь проверяются верность и мужество, а будущее целой галактики зависит от тех, кто научился слышать пустыню." },
    { id: "becoming", authorId: "michelle-obama", title: "Становление", author: "Мишель Обама", genre: "Биография", rating: 4.6, year: 2018, cover: "", description: "Откровенная история женщины, которая постоянно искала свой голос и своё место. Мишель Обама рассказывает о детстве, семье, работе и годах в Белом доме — с теплом, честностью и удивительным вниманием к деталям." },
    { id: "sapiens", authorId: "yuval-harari", title: "Sapiens. Краткая история", author: "Юваль Ной Харари", genre: "Нон-фикшн", rating: 4.5, year: 2011, cover: "", description: "Как человек разумный стал властелином планеты? Путешествие через когнитивную, сельскохозяйственную и научную революции помогает взглянуть на историю человечества свежим взглядом." },
    { id: "secret-garden", authorId: "frances-burnett", title: "Таинственный сад", author: "Фрэнсис Бёрнетт", genre: "Классика", rating: 4.3, year: 1911, cover: "", description: "После переезда в английское поместье Мэри находит ключ к заброшенному саду. Вместе с новыми друзьями она возвращает саду жизнь и открывает, как забота и любопытство меняют людей." },
    { id: "educated", authorId: "tara-westover", title: "Ученица", author: "Тара Вестовер", genre: "Биография", rating: 4.6, year: 2018, cover: "", description: "Тара выросла в семье, которая не доверяла школам и врачам. Её путь к образованию начался в семнадцать лет и привёл от родных гор в университеты Кембриджа и Гарварда." },
    { id: "ocean-end", authorId: "neil-gaiman", title: "Океан в конце дороги", author: "Нил Гейман", genre: "Фэнтези", rating: 4.5, year: 2013, cover: "", description: "Возвращение в родной город пробуждает детские воспоминания о странной соседке и событиях, которые не укладываются в привычное представление о мире. Сказка для взрослых о памяти и смелости." },
    { id: "tiny-beautiful", authorId: "cheryl-strayed", title: "Крошечные прекрасные вещи", author: "Шерил Стрэйд", genre: "Нон-фикшн", rating: 4.2, year: 2012, cover: "", description: "Письма и ответы на самые сложные вопросы о любви, утрате и выборе. Честные, щедрые и удивительно человечные слова, которые напоминают: несовершенство — часть нашего пути." },
    { id: "pride-prejudice", authorId: "jane-austen", title: "Гордость и предубеждение", author: "Джейн Остин", genre: "Классика", rating: 4.7, year: 1813, cover: "", description: "Искромётная история Элизабет Беннет и мистера Дарси — о первом впечатлении, семейных ожиданиях и способности пересмотреть собственные убеждения." },
    { id: "city-stars", authorId: "martha-wells", title: "Город костей", author: "Марта Уэллс", genre: "Фэнтези", rating: 4.1, year: 1995, cover: "", description: "В древнем городе Чарисат торговец реликвиями Хат и его спутница расследуют происхождение артефакта, способного изменить расстановку сил." }
  ];

  const authors = [
    { id: "agatha-christie", name: "Агата Кристи", bio: "Королева детектива, создавшая Эркюля Пуаро и мисс Марпл. Её романы переведены на десятки языков и продолжают удивлять читателей точными загадками и неожиданными развязками.", country: "Великобритания", life: "1890–1976", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85" },
    { id: "stephen-king", name: "Стивен Кинг", bio: "Американский писатель, мастер психологического хоррора и масштабных историй о людях перед лицом неизвестного. Его герои часто обнаруживают, что самые страшные тайны скрываются совсем рядом.", country: "США", life: "1947 — настоящее время", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85" },
    { id: "arthur-conan-doyle", name: "Артур Конан Дойл", bio: "Шотландский автор, подаривший литературе Шерлока Холмса. Врач по образованию, он превратил наблюдательность, логику и внимание к деталям в захватывающее искусство расследования.", country: "Шотландия", life: "1859–1930", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85" },
    { id: "fyodor-dostoevsky", name: "Фёдор Достоевский", bio: "Русский классик, исследовавший свободу, веру, вину и противоречивую природу человека. Его романы звучат как напряжённые внутренние диалоги и остаются предметом новых прочтений.", country: "Россия", life: "1821–1881", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85" },
    { id: "leo-tolstoy", name: "Лев Толстой", bio: "Один из крупнейших русских писателей и мыслителей. В его книгах частная жизнь переплетается с историей, а судьбы героев становятся размышлением о любви, семье и нравственном выборе.", country: "Россия", life: "1828–1910", photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=85" },
    { id: "alexandre-dumas", name: "Александр Дюма", bio: "Французский романист и драматург, чьи приключенческие истории полны дружбы, отваги и ярких поворотов судьбы. Его герои давно стали частью мировой культуры.", country: "Франция", life: "1802–1870", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85" },
    { id: "joanne-rowling", name: "Джоан Роулинг", bio: "Британская писательница, создавшая мир Гарри Поттера, и автор детективных романов о Корморане Страйке. Её истории соединяют тайну, характеры и силу выбора.", country: "Великобритания", life: "1965 — настоящее время", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85" },
    { id: "george-orwell", name: "Джордж Оруэлл", bio: "Английский писатель и журналист, чьи точные, свободные от иллюзий тексты исследуют власть, язык и личную свободу. Его антиутопии остаются актуальными предупреждениями.", country: "Великобритания", life: "1903–1950", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85" },
    { id: "ernest-hemingway", name: "Эрнест Хемингуэй", bio: "Американский писатель и журналист, узнаваемый по сдержанному стилю и вниманию к человеческому достоинству. Его герои проходят через испытания, не теряя внутренней стойкости.", country: "США", life: "1899–1961", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85" },
    { id: "mikhail-bulgakov", name: "Михаил Булгаков", bio: "Русский писатель и драматург, соединявший сатиру, фантастику и тонкую психологию. Его произведения превращают повседневность в пространство моральных и мистических испытаний.", country: "Российская империя / СССР", life: "1891–1940", photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=85" },
    { id: "matt-haig", name: "Мэтт Хейг", bio: "Британский писатель и журналист, создающий проникновенные истории о выборе, надежде и повседневных чудесах.", country: "Великобритания", life: "1975 — настоящее время", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85" },
    { id: "hanya-yanagihara", name: "Ханья Янагихара", bio: "Американская писательница и редактор, известная вниманием к дружбе, памяти и сложным человеческим отношениям.", country: "США", life: "1974 — настоящее время", photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85" },
    { id: "sally-rooney", name: "Салли Руни", bio: "Ирландская писательница, тонко исследующая близость, взросление и социальные границы в жизни молодых людей.", country: "Ирландия", life: "1991 — настоящее время", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85" },
    { id: "frank-herbert", name: "Фрэнк Герберт", bio: "Американский писатель-фантаст, создававший многослойные миры на стыке экологии, политики и философии.", country: "США", life: "1920–1986", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85" },
    { id: "michelle-obama", name: "Мишель Обама", bio: "Адвокат, общественный деятель и автор мемуаров о семье, работе и поиске собственного голоса.", country: "США", life: "1964 — настоящее время", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85" },
    { id: "yuval-harari", name: "Юваль Ной Харари", bio: "Израильский историк и автор книг о прошлом человечества и возможных сценариях его будущего.", country: "Израиль", life: "1976 — настоящее время", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85" },
    { id: "frances-burnett", name: "Фрэнсис Бёрнетт", bio: "Англо-американская писательница, чьи истории о детстве, дружбе и природе стали классикой семейного чтения.", country: "Великобритания / США", life: "1849–1924", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85" },
    { id: "tara-westover", name: "Тара Вестовер", bio: "Американская писательница и историк, чьи мемуары рассказывают о силе образования и самостоятельном выборе.", country: "США", life: "1986 — настоящее время", photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85" },
    { id: "neil-gaiman", name: "Нил Гейман", bio: "Британский автор прозы, комиксов и сценариев, свободно соединяющий миф, фольклор и современную жизнь.", country: "Великобритания", life: "1960 — настоящее время", photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=85" },
    { id: "cheryl-strayed", name: "Шерил Стрэйд", bio: "Американская писательница, известная честными текстами о потере, восстановлении и поиске своего пути.", country: "США", life: "1968 — настоящее время", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85" },
    { id: "jane-austen", name: "Джейн Остин", bio: "Английская писательница, мастер наблюдательной прозы, тонкого юмора и историй о чувствах и общественных условностях.", country: "Великобритания", life: "1775–1817", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85" },
    { id: "martha-wells", name: "Марта Уэллс", bio: "Американская писательница фантастики, создающая необычные миры и запоминающихся героев.", country: "США", life: "1964 — настоящее время", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85" }
  ];

  const authorsById = Object.fromEntries(authors.map(author => [author.id, author]));
  const series = [
    { id: "christie-poirot", authorId: "agatha-christie", name: "Эркюль Пуаро", description: "Расследования бельгийского сыщика и его «маленьких серых клеточек»." },
    { id: "christie-marple", authorId: "agatha-christie", name: "Мисс Марпл", description: "Дела проницательной мисс Марпл из тихой английской деревни." },
    { id: "christie-tommy-tuppence", authorId: "agatha-christie", name: "Томми и Таппенс", description: "Приключения супружеской пары, чьё любопытство постоянно приводит к тайнам." },
    { id: "king-dark-tower", authorId: "stephen-king", name: "Тёмная башня", description: "Фантастический цикл о Стрелке Роланде и его долгом пути к Тёмной башне." },
    { id: "doyle-holmes", authorId: "arthur-conan-doyle", name: "Шерлок Холмс", description: "Истории о великом сыщике и докторе Ватсоне." },
    { id: "dumas-musketeers", authorId: "alexandre-dumas", name: "Три мушкетёра", description: "Приключенческий цикл о д’Артаньяне и его друзьях-мушкетёрах." },
    { id: "rowling-potter", authorId: "joanne-rowling", name: "Гарри Поттер", description: "История взросления юного волшебника и его друзей." },
    { id: "rowling-strike", authorId: "joanne-rowling", name: "Корморан Страйк", description: "Детективные расследования частного сыщика Корморана Страйка и Робин Эллакотт." }
  ];

  const authoredBooks = [
    { id: "christie-styles", authorId: "agatha-christie", title: "Загадочное происшествие в Стайлзе", genre: "Детектив", year: 1920, rating: 4.4, seriesId: "christie-poirot", seriesOrder: 1, coverIndex: 0, description: "Первое дело Эркюля Пуаро: в английском поместье происходит убийство, и каждый гость хранит свою тайну." },
    { id: "christie-ackroyd", authorId: "agatha-christie", title: "Убийство Роджера Экройда", genre: "Детектив", year: 1926, rating: 4.7, seriesId: "christie-poirot", seriesOrder: 4, coverIndex: 1, description: "Пуаро берётся за дело, в котором каждая деталь меняет представление о произошедшем." },
    { id: "christie-orient", authorId: "agatha-christie", title: "Убийство в «Восточном экспрессе»", genre: "Детектив", year: 1934, rating: 4.8, seriesId: "christie-poirot", seriesOrder: 8, coverIndex: 2, description: "Снежная буря останавливает поезд, а Пуаро оказывается перед загадкой в запертой комнате." },
    { id: "christie-vicarage", authorId: "agatha-christie", title: "Убийство в доме викария", genre: "Детектив", year: 1930, rating: 4.5, seriesId: "christie-marple", seriesOrder: 1, coverIndex: 3, description: "В тихой деревне убит нелюбимый всеми полковник. Мисс Марпл внимательно присматривается к соседям." },
    { id: "christie-library", authorId: "agatha-christie", title: "Тело в библиотеке", genre: "Детектив", year: 1942, rating: 4.5, seriesId: "christie-marple", seriesOrder: 3, coverIndex: 4, description: "Утром в библиотеке находят незнакомку, и мисс Марпл помогает распутать странное дело." },
    { id: "christie-secret-adversary", authorId: "agatha-christie", title: "Таинственный противник", genre: "Детектив", year: 1922, rating: 4.2, seriesId: "christie-tommy-tuppence", seriesOrder: 1, coverIndex: 5, description: "Молодые Томми и Таппенс начинают расследование, которое оказывается куда опаснее обычной работы." },
    { id: "christie-n-or-m", authorId: "agatha-christie", title: "Н или М?", genre: "Детектив", year: 1941, rating: 4.1, seriesId: "christie-tommy-tuppence", seriesOrder: 3, coverIndex: 6, description: "Томми и Таппенс ищут в прибрежном пансионе вражеского агента, скрывающегося под чужим именем." },
    { id: "christie-and-then", authorId: "agatha-christie", title: "Десять негритят", genre: "Детектив", year: 1939, rating: 4.8, coverIndex: 7, description: "Десять незнакомцев оказываются отрезаны от мира на острове, где прошлое каждого становится частью загадки." },
    { id: "christie-crooked-house", authorId: "agatha-christie", title: "Кривой домишко", genre: "Детектив", year: 1949, rating: 4.4, coverIndex: 8, description: "В большой семье каждый мог желать смерти патриарху. Расследование открывает мрачные стороны домашней жизни." },

    { id: "king-gunslinger", authorId: "stephen-king", title: "Стрелок", genre: "Фэнтези", year: 1982, rating: 4.3, seriesId: "king-dark-tower", seriesOrder: 1, coverIndex: 9, description: "Роланд, последний Стрелок, пересекает пустыню в погоне за человеком в чёрном." },
    { id: "king-drawing-three", authorId: "stephen-king", title: "Извлечение троих", genre: "Фэнтези", year: 1987, rating: 4.4, seriesId: "king-dark-tower", seriesOrder: 2, coverIndex: 10, description: "На берегу странного моря Роланд открывает двери, ведущие в другие времена и судьбы." },
    { id: "king-waste-lands", authorId: "stephen-king", title: "Бесплодные земли", genre: "Фэнтези", year: 1991, rating: 4.5, seriesId: "king-dark-tower", seriesOrder: 3, coverIndex: 11, description: "Путники продолжают путь через мир, который сдвинулся с места и хранит следы былой цивилизации." },
    { id: "king-shining", authorId: "stephen-king", title: "Сияние", genre: "Ужасы", year: 1977, rating: 4.7, coverIndex: 0, description: "Зимний смотритель и его семья остаются одни в отеле, где прошлое не желает молчать." },
    { id: "king-it", authorId: "stephen-king", title: "Оно", genre: "Ужасы", year: 1986, rating: 4.6, coverIndex: 1, description: "Группа друзей возвращается в родной город, чтобы встретиться с существом, которое приходит из темноты." },
    { id: "king-green-mile", authorId: "stephen-king", title: "Зелёная миля", genre: "Современная проза", year: 1996, rating: 4.8, coverIndex: 2, description: "В тюремном блоке смертников происходит нечто, что заставляет охранников усомниться в привычном устройстве мира." },

    { id: "doyle-scarlet", authorId: "arthur-conan-doyle", title: "Этюд в багровых тонах", genre: "Детектив", year: 1887, rating: 4.5, seriesId: "doyle-holmes", seriesOrder: 1, coverIndex: 3, description: "Первое знакомство Холмса и Ватсона начинается с загадки, оставившей след на стене пустого дома." },
    { id: "doyle-sign-four", authorId: "arthur-conan-doyle", title: "Знак четырёх", genre: "Детектив", year: 1890, rating: 4.4, seriesId: "doyle-holmes", seriesOrder: 2, coverIndex: 4, description: "Таинственное послание и пропавшее сокровище приводят Холмса к расследованию с давней историей." },
    { id: "doyle-hound", authorId: "arthur-conan-doyle", title: "Собака Баскервилей", genre: "Детектив", year: 1902, rating: 4.8, seriesId: "doyle-holmes", seriesOrder: 5, coverIndex: 5, description: "Легенда о призрачной собаке нависает над поместьем Баскервилей и новой загадкой для Холмса." },
    { id: "doyle-lost-world", authorId: "arthur-conan-doyle", title: "Затерянный мир", genre: "Приключения", year: 1912, rating: 4.3, coverIndex: 6, description: "Экспедиция профессора Челленджера обнаруживает плато, где, кажется, сохранился доисторический мир." },
    { id: "doyle-white-company", authorId: "arthur-conan-doyle", title: "Белый отряд", genre: "Исторический роман", year: 1891, rating: 4.1, coverIndex: 7, description: "Рыцарские приключения и дорога через средневековую Европу в романе о чести и товариществе." },

    { id: "dostoevsky-crime", authorId: "fyodor-dostoevsky", title: "Преступление и наказание", genre: "Классика", year: 1866, rating: 4.8, coverIndex: 8, description: "После совершённого преступления Родион Раскольников пытается найти границу между теорией и человеческой совестью." },
    { id: "dostoevsky-idiot", authorId: "fyodor-dostoevsky", title: "Идиот", genre: "Классика", year: 1869, rating: 4.5, coverIndex: 9, description: "Князь Мышкин возвращается в общество, где его доброта и искренность сталкиваются с жестокими страстями." },
    { id: "dostoevsky-brothers", authorId: "fyodor-dostoevsky", title: "Братья Карамазовы", genre: "Классика", year: 1880, rating: 4.9, coverIndex: 10, description: "Семейная драма становится философским разговором о вере, свободе, ответственности и любви." },
    { id: "dostoevsky-white-nights", authorId: "fyodor-dostoevsky", title: "Белые ночи", genre: "Классика", year: 1848, rating: 4.3, coverIndex: 11, description: "Мечтатель встречает Настеньку в летнем Петербурге и проживает несколько тихих, решающих ночей." },

    { id: "tolstoy-war-peace", authorId: "leo-tolstoy", title: "Война и мир", genre: "Классика", year: 1869, rating: 4.9, coverIndex: 0, description: "Судьбы нескольких семей разворачиваются на фоне войн и перемен начала XIX века." },
    { id: "tolstoy-anna", authorId: "leo-tolstoy", title: "Анна Каренина", genre: "Классика", year: 1878, rating: 4.8, coverIndex: 1, description: "Роман о любви, семье и общественных ожиданиях, в котором личные решения меняют жизни многих людей." },
    { id: "tolstoy-resurrection", authorId: "leo-tolstoy", title: "Воскресение", genre: "Классика", year: 1899, rating: 4.4, coverIndex: 2, description: "Князь Нехлюдов встречает женщину, которой когда-то причинил боль, и начинает путь к нравственному пересмотру себя." },
    { id: "tolstoy-childhood", authorId: "leo-tolstoy", title: "Детство", genre: "Классика", year: 1852, rating: 4.2, coverIndex: 3, description: "Тонкие наблюдения за первыми воспоминаниями, семейными отношениями и внутренним миром ребёнка." },

    { id: "dumas-three-musketeers", authorId: "alexandre-dumas", title: "Три мушкетёра", genre: "Приключения", year: 1844, rating: 4.8, seriesId: "dumas-musketeers", seriesOrder: 1, coverIndex: 4, description: "Д’Артаньян приезжает в Париж и находит друзей, с которыми его ждут интриги и приключения." },
    { id: "dumas-twenty-years", authorId: "alexandre-dumas", title: "Двадцать лет спустя", genre: "Приключения", year: 1845, rating: 4.5, seriesId: "dumas-musketeers", seriesOrder: 2, coverIndex: 5, description: "Старые друзья вновь оказываются рядом, когда Францию охватывают политические перемены." },
    { id: "dumas-vicomte", authorId: "alexandre-dumas", title: "Виконт де Бражелон", genre: "Приключения", year: 1847, rating: 4.4, seriesId: "dumas-musketeers", seriesOrder: 3, coverIndex: 6, description: "Завершение цикла о мушкетёрах, дружбе и уходящей эпохе." },
    { id: "dumas-monte-cristo", authorId: "alexandre-dumas", title: "Граф Монте-Кристо", genre: "Приключения", year: 1844, rating: 4.9, coverIndex: 7, description: "Эдмон Дантес возвращается из заточения с новым именем и планом воздать каждому по заслугам." },
    { id: "dumas-queen-margot", authorId: "alexandre-dumas", title: "Королева Марго", genre: "Исторический роман", year: 1845, rating: 4.3, coverIndex: 8, description: "Дворцовые интриги и личные драмы разворачиваются во Франции XVI века." },

    { id: "rowling-philosophers-stone", authorId: "joanne-rowling", title: "Гарри Поттер и философский камень", genre: "Фэнтези", year: 1997, rating: 4.8, seriesId: "rowling-potter", seriesOrder: 1, coverIndex: 9, description: "Одиннадцатилетний Гарри узнаёт о мире волшебства и впервые находит место, которое может назвать домом." },
    { id: "rowling-chamber-secrets", authorId: "joanne-rowling", title: "Гарри Поттер и Тайная комната", genre: "Фэнтези", year: 1998, rating: 4.7, seriesId: "rowling-potter", seriesOrder: 2, coverIndex: 10, description: "В Хогвартсе происходят загадочные события, а Гарри пытается выяснить, кто открыл Тайную комнату." },
    { id: "rowling-azkaban", authorId: "joanne-rowling", title: "Гарри Поттер и узник Азкабана", genre: "Фэнтези", year: 1999, rating: 4.8, seriesId: "rowling-potter", seriesOrder: 3, coverIndex: 11, description: "Тень беглеца из Азкабана приближается к Хогвартсу, а Гарри узнаёт больше о прошлом своих родителей." },
    { id: "rowling-cuckoos-calling", authorId: "joanne-rowling", title: "Зов кукушки", genre: "Детектив", year: 2013, rating: 4.3, seriesId: "rowling-strike", seriesOrder: 1, coverIndex: 0, description: "Корморан Страйк берётся за дело модели, погибшей при загадочных обстоятельствах." },
    { id: "rowling-silkworm", authorId: "joanne-rowling", title: "Шелкопряд", genre: "Детектив", year: 2014, rating: 4.2, seriesId: "rowling-strike", seriesOrder: 2, coverIndex: 1, description: "Исчезновение писателя приводит Страйка и Робин в мир издательских интриг." },
    { id: "rowling-vacancy", authorId: "joanne-rowling", title: "Случайная вакансия", genre: "Современная проза", year: 2012, rating: 4.0, coverIndex: 2, description: "После неожиданной смерти члена городского совета небольшой английский городок оказывается втянут в борьбу за власть." },

    { id: "orwell-1984", authorId: "george-orwell", title: "1984", genre: "Антиутопия", year: 1949, rating: 4.8, coverIndex: 3, description: "Уинстон Смит пытается сохранить внутреннюю свободу в обществе, где за каждым шагом следит Большой Брат." },
    { id: "orwell-animal-farm", authorId: "george-orwell", title: "Скотный двор", genre: "Сатира", year: 1945, rating: 4.6, coverIndex: 4, description: "Фермерские животные свергают хозяина, но новая власть постепенно начинает повторять старые порядки." },
    { id: "orwell-burmese-days", authorId: "george-orwell", title: "Дни в Бирме", genre: "Современная проза", year: 1934, rating: 4.1, coverIndex: 5, description: "Роман о колониальной жизни, одиночестве и цене личного несогласия." },
    { id: "orwell-catalonia", authorId: "george-orwell", title: "Памяти Каталонии", genre: "Мемуары", year: 1938, rating: 4.3, coverIndex: 6, description: "Личные воспоминания Оруэлла о гражданской войне в Испании и людях, которых он встретил." },

    { id: "hemingway-old-man", authorId: "ernest-hemingway", title: "Старик и море", genre: "Классика", year: 1952, rating: 4.7, coverIndex: 7, description: "Старый рыбак Сантьяго отправляется в море и вступает в долгую борьбу с огромной рыбой." },
    { id: "hemingway-farewell", authorId: "ernest-hemingway", title: "Прощай, оружие!", genre: "Классика", year: 1929, rating: 4.5, coverIndex: 8, description: "История любви и потери на фоне Первой мировой войны." },
    { id: "hemingway-sun-also-rises", authorId: "ernest-hemingway", title: "И восходит солнце", genre: "Современная проза", year: 1926, rating: 4.4, coverIndex: 9, description: "Путешествие группы американцев и британцев по послевоенной Европе в поисках опоры и смысла." },
    { id: "hemingway-bells", authorId: "ernest-hemingway", title: "По ком звонит колокол", genre: "Исторический роман", year: 1940, rating: 4.6, coverIndex: 10, description: "Американский доброволец выполняет опасное задание во время гражданской войны в Испании." },

    { id: "bulgakov-master", authorId: "mikhail-bulgakov", title: "Мастер и Маргарита", genre: "Классика", year: 1967, rating: 4.9, coverIndex: 11, description: "В Москве появляется загадочный Воланд, и привычный порядок вещей уступает место фантастическому." },
    { id: "bulgakov-heart", authorId: "mikhail-bulgakov", title: "Собачье сердце", genre: "Сатира", year: 1925, rating: 4.7, coverIndex: 0, description: "Эксперимент профессора Преображенского приводит к неожиданным и тревожным последствиям." },
    { id: "bulgakov-white-guard", authorId: "mikhail-bulgakov", title: "Белая гвардия", genre: "Классика", year: 1925, rating: 4.5, coverIndex: 1, description: "Семья Турбиных пытается сохранить дом и человеческое достоинство среди потрясений гражданской войны." },
    { id: "bulgakov-theatrical", authorId: "mikhail-bulgakov", title: "Театральный роман", genre: "Современная проза", year: 1965, rating: 4.2, coverIndex: 2, description: "Ироничный взгляд на театральную жизнь глазами писателя, оказавшегося внутри сложной творческой машины." }
  ].map(({ coverIndex, ...book }) => ({
    ...book,
    author: authorsById[book.authorId].name,
    cover: books[coverIndex].cover
  }));
  books.push(...authoredBooks);

  const bookCoverIsbns = {
    "midnight-library": "9780525559474",
    "little-life": "9780804172707",
    "normal-people": "9781984822178",
    dune: "9780441172719",
    becoming: "9781524763145",
    sapiens: "9780062316103",
    "secret-garden": "9781074566227",
    educated: "9780399590504",
    "tiny-beautiful": "9780307949332",
    "pride-prejudice": "9780141439518",
    "christie-styles": "1981138196",
    "christie-ackroyd": "9783455650044",
    "christie-secret-adversary": "9781541087040",
    "christie-and-then": "9783551809100",
    "king-gunslinger": "9780452261341",
    "king-drawing-three": "0452262143",
    "king-waste-lands": "9780452267404",
    "king-shining": "9780385121675",
    "king-it": "0670813028",
    "king-green-mile": "9781984898746",
    "doyle-scarlet": "9780192598035",
    "doyle-hound": "9780140435238",
    "doyle-lost-world": "9788883373862",
    "dostoevsky-crime": "9780140449136",
    "dostoevsky-idiot": "9780140447927",
    "dostoevsky-brothers": "9780374528379",
    "dostoevsky-white-nights": "9780241252086",
    "tolstoy-war-peace": "9780140444179",
    "tolstoy-anna": "9780140449174",
    "tolstoy-resurrection": "9780140444957",
    "tolstoy-childhood": "9780140441390",
    "dumas-three-musketeers": "9781434105554",
    "dumas-twenty-years": "9781592248667",
    "dumas-vicomte": "9781434630506",
    "dumas-monte-cristo": "9780140449266",
    "rowling-philosophers-stone": "9780590353403",
    "rowling-chamber-secrets": "9780439064866",
    "rowling-azkaban": "9780439136358",
    "rowling-silkworm": "9780316206877",
    "rowling-vacancy": "9780606357432",
    "orwell-1984": "9780451524935",
    "orwell-animal-farm": "9780451526342",
    "orwell-burmese-days": "0436350246",
    "orwell-catalonia": "9780141183053",
    "hemingway-old-man": "9780684801223",
    "hemingway-farewell": "9780684717975",
    "hemingway-sun-also-rises": "9780099908500",
    "hemingway-bells": "9780684803357",
    "bulgakov-master": "9781517322977",
    "bulgakov-white-guard": "9354990703",
    "bulgakov-theatrical": "9780140455144"
  };
  const bookCoverSources = {
    "ocean-end": "https://m.media-amazon.com/images/I/91q+Aa0wIvL._SL1500_.jpg",
    "city-stars": "https://m.media-amazon.com/images/I/31asop5JFVL._SL500_.jpg",
    "christie-orient": "https://m.media-amazon.com/images/I/41F4ZKgsC0L._SL500_.jpg",
    "christie-vicarage": "https://s.lubimyczytac.pl/upload/books/4987000/4987005/933220-352x500.jpg",
    "christie-library": "https://m.media-amazon.com/images/I/419EuwoKpeL._SL500_.jpg",
    "christie-n-or-m": "https://m.media-amazon.com/images/I/41rrEasT4oL._SL500_.jpg",
    "christie-crooked-house": "https://m.media-amazon.com/images/I/51USemwGyRL._SL500_.jpg",
    "doyle-sign-four": "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1673788089i/77879698.jpg",
    "doyle-white-company": "https://m.media-amazon.com/images/I/117vg4XnysL._SL500_.jpg",
    "dumas-queen-margot": "https://m.media-amazon.com/images/I/31xZr59n70L._SL500_.jpg",
    "rowling-cuckoos-calling": "https://m.media-amazon.com/images/I/51shp3BJAaL._SL500_.jpg",
    "bulgakov-heart": "https://m.media-amazon.com/images/I/41qgOymatXL._SL500_.jpg"
  };
  books.forEach(book => {
    const isbn = bookCoverIsbns[book.id];
    const source = bookCoverSources[book.id];
    if (Boolean(isbn) === Boolean(source)) throw new Error(`Expected one verified cover source for catalog book: ${book.id}`);
    book.cover = source || `https://books.google.com/books/content?vid=ISBN${isbn}&printsec=frontcover&img=1&zoom=1&source=gbs_api`;
  });

  const seedPosts = [
    { id: "p1", kind: "review", bookId: "midnight-library", author: "Анастасия Волкова", initials: "А", tone: "sage", time: "2 часа назад", text: "Эта книга пришла ко мне именно тогда, когда была нужна. Не про то, что все решения правильные, а про то, что жизнь — не одна дверь. Иногда достаточно просто посмотреть на неё с другого угла.", likes: 24, liked: false, comments: 5 },
    { id: "p2", kind: "quote", bookId: "little-life", author: "Даша Белова", initials: "Д", tone: "peach", time: "4 часа назад", text: "«Нам не нужно быть счастливыми, чтобы быть счастливыми друг с другом». Некоторые строки остаются с тобой надолго.", likes: 18, liked: true, comments: 3 },
    { id: "p3", kind: "review", bookId: "normal-people", author: "Михаил Крылов", initials: "М", tone: "lilac", time: "вчера", text: "Тонкая, почти невидимая работа с паузами и недосказанностью. Читаешь — и будто узнаёшь в героях себя в разные годы. Руни умеет показать, как люди меняют друг друга, даже когда не умеют это проговорить.", likes: 37, liked: false, comments: 8 },
    { id: "p4", kind: "quote", bookId: "dune", author: "Катя Ли", initials: "К", tone: "sage", time: "вчера", text: "«Страх убивает разум. Страх — это малая смерть, несущая полное уничтожение». Перечитываю каждый раз перед новым началом.", likes: 31, liked: false, comments: 6 }
  ];

  const STORAGE_KEY = "bookly-state-v1";
  const READING_STATS_KEY = "bookly-reading-stats-v1";
  const READER_DATABASE_NAME = "bookly-reader-library";
  const READER_DATABASE_VERSION = 1;
  const READER_DOCUMENT_STORE = "documents";
  const READER_SOURCE_LOOKUP_TIMEOUT_MS = 30000;
  const MAX_READER_UPLOAD_BYTES = 100 * 1024 * 1024;
  const MAX_EPUB_EXPANDED_BYTES = 250 * 1024 * 1024;
  const GUTENBERG_ORIGIN = "https://www.gutenberg.org";
  const GUTENBERG_DETAIL_DELAY_MS = 2000;
  const GUTENBERG_INITIAL_RESULT_LIMIT = 8;
  const GUTENBERG_CATALOG_ALIASES = {
    "secret-garden": { titles: ["The Secret Garden"], authors: ["Frances Hodgson Burnett", "Frances Eliza Hodgson Burnett"] },
    "pride-prejudice": { titles: ["Pride and Prejudice"], authors: ["Jane Austen"] },
    "doyle-scarlet": { titles: ["A Study in Scarlet"], authors: ["Arthur Conan Doyle"] },
    "doyle-sign-four": { titles: ["The Sign of the Four", "The Sign of Four"], authors: ["Arthur Conan Doyle"] },
    "doyle-hound": { titles: ["The Hound of the Baskervilles"], authors: ["Arthur Conan Doyle"] },
    "doyle-lost-world": { titles: ["The Lost World"], authors: ["Arthur Conan Doyle"] },
    "doyle-white-company": { titles: ["The White Company"], authors: ["Arthur Conan Doyle"] },
    "dostoevsky-crime": { titles: ["Crime and Punishment"], authors: ["Fyodor Dostoevsky", "Fyodor Dostoyevsky"] },
    "dostoevsky-idiot": { titles: ["The Idiot"], authors: ["Fyodor Dostoevsky", "Fyodor Dostoyevsky"] },
    "dostoevsky-brothers": { titles: ["The Brothers Karamazov"], authors: ["Fyodor Dostoevsky", "Fyodor Dostoyevsky"] },
    "dostoevsky-white-nights": { titles: ["White Nights"], authors: ["Fyodor Dostoevsky", "Fyodor Dostoyevsky"] },
    "tolstoy-war-peace": { titles: ["War and Peace"], authors: ["Leo Tolstoy", "Count Leo Tolstoy", "Tolstoy, Leo, graf"] },
    "tolstoy-anna": { titles: ["Anna Karenina"], authors: ["Leo Tolstoy", "Count Leo Tolstoy", "Tolstoy, Leo, graf"] },
    "tolstoy-resurrection": { titles: ["Resurrection"], authors: ["Leo Tolstoy", "Count Leo Tolstoy", "Tolstoy, Leo, graf"] },
    "tolstoy-childhood": { titles: ["Childhood"], authors: ["Leo Tolstoy", "Count Leo Tolstoy", "Tolstoy, Leo, graf"] },
    "dumas-three-musketeers": { titles: ["The Three Musketeers"], authors: ["Alexandre Dumas", "Alexandre Dumas père"] },
    "dumas-twenty-years": { titles: ["Twenty Years After"], authors: ["Alexandre Dumas", "Alexandre Dumas père"] },
    "dumas-vicomte": { titles: ["The Vicomte de Bragelonne", "The Vicomte of Bragelonne"], authors: ["Alexandre Dumas", "Alexandre Dumas père"] },
    "dumas-monte-cristo": { titles: ["The Count of Monte Cristo"], authors: ["Alexandre Dumas", "Alexandre Dumas père"] },
    "dumas-queen-margot": { titles: ["Queen Margot", "Marguerite de Valois"], authors: ["Alexandre Dumas", "Alexandre Dumas père"] }
  };
  const ADMIN_EMAIL = "admin@bookly.demo";
  const ADMIN_PASSWORD_HASH = "b4e0e7556f556413b2d02ea6a59a10532968fcbce34ae7b4e38da0007602247b";
  const genres = [...new Set(books.map(book => book.genre))];
  const shelfNames = { reading: "Читаю", want: "Хочу прочитать", read: "Прочитано" };
  const monthNames = ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"];
  const currentYear = new Date().getFullYear();
  let state = loadState();
  const ACCOUNTS_KEY = "bookly-demo-accounts-v1";
  const SESSION_KEY = "bookly-demo-session-v1";
  let accounts = loadAccounts();
  let activeAccount = readActiveAccount(accounts);
  let timerData = loadTimerData();
  let readingStatsByUser = loadReadingStatsByUser();
  let readingStatsOwner = readingStatsUserKey(activeAccount);
  let readingStats = normalizeReadingStats(readingStatsByUser[readingStatsOwner]);
  let readingStatsStorageWarningShown = false;
  if (activeAccount) state.user.name = activeAccount.name;
  let currentPage = "feed";
  let currentTimerPreset = 25;
  let timerInterval = null;
  let timerAudioContext = null;
  let timerCelebrationTimeout = null;
  let currentShelf = "reading";
  let currentGenre = "all";
  let catalogMode = "books";
  let catalogRoute = "books";
  let selectedAuthorId = "";
  let selectedSeriesId = "";
  let feedFilter = "all";
  let selectedBook = getBook(state.selectedBookId) || books[0];
  let toastTimer;
  let readerActivityTimer = null;
  let readerClockRunning = false;
  let readerLastActivityAt = 0;
  let readerPageActiveMs = 0;
  let readerCurrentPageKey = "";
  let readerText = "";
  let readerPages = [];
  let readerChapters = [];
  let readerDocument = null;
  let readerBinaryFormat = "";
  let readerDisplayMode = "text";
  let readerEpubBook = null;
  let readerEpubRendition = null;
  let readerEpubLocation = null;
  let readerEpubNavigation = [];
  let readerPdfDocument = null;
  let readerPdfPageIndex = 0;
  let readerPdfRenderTask = null;
  let readerBinaryRenderToken = 0;
  let readerSourceController = null;
  const readerSourceLookupCache = new Map();
  let readerDatabasePromise = null;
  let readerLoadToken = 0;
  let readerLayoutTimer = null;
  let gutenbergSearchController = null;
  let gutenbergSearchItems = [];
  let gutenbergVisibleCount = 0;
  let gutenbergDetailsLoading = false;
  let pendingGutenbergImport = null;

  function initialState() {
    return {
      user: { name: "Александра Иванова", bio: "Собираю истории, места и красивые издания. Всегда ищу книгу, которая попадёт в настроение.", genres: ["Современная проза", "Фантастика", "Классика"] },
      goal: 24,
      shelves: { reading: ["normal-people"], want: ["midnight-library", "dune", "little-life"], read: ["sapiens", "secret-garden"] },
      posts: seedPosts,
      comments: {
        "midnight-library": [{ name: "Вика", text: "Очень точно сказано. Прочитала за один вечер!" }, { name: "Лена", text: "Теперь хочу перечитать её осенью." }],
        "little-life": [{ name: "Таня", text: "Эта фраза — всё." }]
      },
      customReviews: {},
      selectedBookId: "midnight-library",
      quoteSaved: false,
      savedPosts: [],
      favoriteBookIds: [],
      following: [],
      appTheme: "light",
      readerProgress: {},
      readerBookmarks: {},
      gutenbergBooksByUser: {},
      readerSettings: { theme: "paper", fontSize: 20, lineHeight: 1.8, speechRate: 1 },
      aiChats: {},
      aiConversations: [],
      activeAIConversationId: "",
      aiSettings: {
        preferredGenres: ["Фантастика", "Современная проза", "Классика"],
        favoriteAuthors: [],
        voiceGender: "female",
        voiceURI: "",
        speechRate: 0.95,
        pitch: 1,
        speakReplies: false
      }
    };
  }

  function saveAccounts() {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  }

  async function seedAdminAccount() {
    const admin = accounts.find(account => account.email === ADMIN_EMAIL);
    accounts.forEach(account => {
      if (account.email !== ADMIN_EMAIL && account.role === "admin") delete account.role;
    });
    if (admin) {
      admin.role = "admin";
    } else {
      accounts.push({
        name: "BOOKLY Admin",
        email: ADMIN_EMAIL,
        passwordHash: ADMIN_PASSWORD_HASH,
        role: "admin",
        createdAt: new Date().toISOString()
      });
    }
    saveAccounts();
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return initialState();
      const parsed = JSON.parse(saved);
      const defaults = initialState();
      const aiChats = parsed.aiChats && typeof parsed.aiChats === "object" ? parsed.aiChats : {};
      const savedConversations = Array.isArray(parsed.aiConversations)
        ? parsed.aiConversations
        : Object.entries(aiChats).map(([bookId, messages]) => ({
          id: `legacy-${bookId}`,
          title: books.find(book => book.id === bookId)?.title || "Обсуждение книги",
          bookId,
          messages,
          updatedAt: ""
        }));
      const aiConversations = savedConversations.filter(conversation =>
        conversation && typeof conversation.id === "string" && Array.isArray(conversation.messages)
      ).map(conversation => ({
        id: conversation.id,
        title: typeof conversation.title === "string" ? conversation.title : "",
        bookId: typeof conversation.bookId === "string" && books.some(book => book.id === conversation.bookId) ? conversation.bookId : "",
        updatedAt: typeof conversation.updatedAt === "string" ? conversation.updatedAt : "",
        messages: conversation.messages.filter(message =>
          message && ["user", "assistant"].includes(message.role) && typeof message.text === "string"
        ).map(message => ({
          role: message.role,
          text: message.text,
          source: ["demo", "provider", "system"].includes(message.source) ? message.source : "demo",
          recommendations: Array.isArray(message.recommendations)
            ? message.recommendations.filter(item => item && books.some(book => book.id === item.bookId)).map(item => ({ bookId: item.bookId, reason: String(item.reason || "") }))
            : [],
          requiresSpoilerConfirmation: Boolean(message.requiresSpoilerConfirmation),
          spoilerPrompt: typeof message.spoilerPrompt === "string" ? message.spoilerPrompt : ""
        }))
      }));
      const aiSettings = { ...defaults.aiSettings, ...(parsed.aiSettings || {}) };
      aiSettings.preferredGenres = Array.isArray(aiSettings.preferredGenres) ? aiSettings.preferredGenres.filter(genre => typeof genre === "string") : defaults.aiSettings.preferredGenres;
      aiSettings.favoriteAuthors = Array.isArray(aiSettings.favoriteAuthors) ? aiSettings.favoriteAuthors.filter(authorId => authors.some(author => author.id === authorId)) : [];
      aiSettings.voiceGender = ["female", "male"].includes(aiSettings.voiceGender) ? aiSettings.voiceGender : "female";
      aiSettings.voiceURI = typeof aiSettings.voiceURI === "string" ? aiSettings.voiceURI : "";
      aiSettings.speechRate = Number.isFinite(Number(aiSettings.speechRate)) ? Math.min(1.25, Math.max(0.75, Number(aiSettings.speechRate))) : defaults.aiSettings.speechRate;
      aiSettings.pitch = Number.isFinite(Number(aiSettings.pitch)) ? Math.min(1.15, Math.max(0.85, Number(aiSettings.pitch))) : defaults.aiSettings.pitch;
      aiSettings.speakReplies = Boolean(aiSettings.speakReplies);
      return {
        ...defaults, ...parsed,
        user: { ...defaults.user, ...(parsed.user || {}) },
        shelves: { ...defaults.shelves, ...(parsed.shelves || {}) },
        posts: Array.isArray(parsed.posts) ? parsed.posts : defaults.posts,
        comments: parsed.comments || defaults.comments,
        customReviews: parsed.customReviews || {},
        savedPosts: Array.isArray(parsed.savedPosts) ? parsed.savedPosts : [],
        favoriteBookIds: Array.isArray(parsed.favoriteBookIds)
          ? [...new Set(parsed.favoriteBookIds.filter(id => typeof id === "string"))]
          : [],
        following: Array.isArray(parsed.following) ? parsed.following : [],
        appTheme: parsed.appTheme === "dark" ? "dark" : "light",
        readerProgress: parsed.readerProgress || {},
        readerBookmarks: parsed.readerBookmarks || {},
        gutenbergBooksByUser: parsed.gutenbergBooksByUser && typeof parsed.gutenbergBooksByUser === "object"
          ? parsed.gutenbergBooksByUser
          : {},
        readerSettings: { ...defaults.readerSettings, ...(parsed.readerSettings || {}) },
        aiChats,
        aiConversations,
        activeAIConversationId: aiConversations.some(conversation => conversation.id === parsed.activeAIConversationId)
          ? parsed.activeAIConversationId
          : aiConversations[0]?.id || "",
        aiSettings
      };
    } catch (error) {
      console.warn("BOOKLY: не удалось прочитать сохранённые данные.", error);
      return initialState();
    }
  }

  function loadAccounts() {
    try {
      const saved = localStorage.getItem(ACCOUNTS_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter(account =>
        account && typeof account.email === "string" &&
        typeof account.name === "string" &&
        typeof account.passwordHash === "string"
      ) : [];
    } catch (error) {
      console.warn("BOOKLY: не удалось прочитать демонстрационные аккаунты.", error);
      return [];
    }
  }

  function readActiveAccount(accountList) {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      if (!session || typeof session.email !== "string") return null;
      return accountList.find(account => account.email === session.email) || null;
    } catch (error) {
      console.warn("BOOKLY: не удалось восстановить демонстрационную сессию.", error);
      return null;
    }
  }

  function readingStatsUserKey(account) {
    return account && typeof account.email === "string" ? account.email.toLocaleLowerCase("en-US") : "guest";
  }

  function loadReadingStatsByUser() {
    try {
      const saved = JSON.parse(localStorage.getItem(READING_STATS_KEY) || "{}");
      return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch (error) {
      console.warn("BOOKLY: не удалось прочитать статистику чтения.", error);
      return {};
    }
  }

  function isDateKey(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00`);
    const [year, month, day] = value.split("-").map(Number);
    return !Number.isNaN(date.getTime()) && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  }

  function normalizeReadingStats(value) {
    const saved = value && typeof value === "object" && !Array.isArray(value) ? value : {};
    const completedBooks = Array.isArray(saved.completedBooks) ? saved.completedBooks.reduce((result, item) => {
      if (!item || !getBook(item.bookId) || !isDateKey(item.date) || result.some(entry => entry.bookId === item.bookId)) return result;
      const completedAt = typeof item.completedAt === "string" && !Number.isNaN(Date.parse(item.completedAt))
        ? item.completedAt
        : `${item.date}T12:00:00.000Z`;
      result.push({ bookId: item.bookId, date: item.date, completedAt });
      return result;
    }, []) : [];
    const pagesRead = Array.isArray(saved.pagesRead) ? saved.pagesRead.filter(item =>
      item && getBook(item.bookId) && Number.isInteger(item.pageNumber) &&
      item.pageNumber >= 1 && isDateKey(item.readAt)
    ).map(item => ({
      bookId: item.bookId,
      pageNumber: item.pageNumber,
      ...(Number.isInteger(item.sectionIndex) && item.sectionIndex >= 0 ? { sectionIndex: item.sectionIndex } : {}),
      readAt: item.readAt
    })).filter((item, index, list) =>
      list.findIndex(entry => entry.bookId === item.bookId && entry.pageNumber === item.pageNumber &&
        (entry.sectionIndex ?? null) === (item.sectionIndex ?? null)) === index
    ) : [];
    const readingSecondsByDay = {};
    if (saved.readingSecondsByDay && typeof saved.readingSecondsByDay === "object" && !Array.isArray(saved.readingSecondsByDay)) {
      Object.entries(saved.readingSecondsByDay).forEach(([date, seconds]) => {
        const amount = Number(seconds);
        if (isDateKey(date) && Number.isFinite(amount) && amount >= 0) readingSecondsByDay[date] = Math.floor(amount);
      });
    }
    const monthlyGoals = {};
    if (saved.monthlyGoals && typeof saved.monthlyGoals === "object" && !Array.isArray(saved.monthlyGoals)) {
      Object.entries(saved.monthlyGoals).forEach(([month, goal]) => {
        const amount = Number(goal);
        if (/^\d{4}-(0[1-9]|1[0-2])$/.test(month) && Number.isInteger(amount) && amount >= 1 && amount <= 100) {
          monthlyGoals[month] = amount;
        }
      });
    }
    return { completedBooks, pagesRead, readingSecondsByDay, monthlyGoals };
  }

  function activateReadingStats(account) {
    readingStatsOwner = readingStatsUserKey(account);
    readingStats = normalizeReadingStats(readingStatsByUser[readingStatsOwner]);
  }

  function saveReadingStats() {
    readingStatsByUser[readingStatsOwner] = readingStats;
    try {
      localStorage.setItem(READING_STATS_KEY, JSON.stringify(readingStatsByUser));
    } catch (error) {
      console.error("BOOKLY: не удалось сохранить статистику чтения.", error);
      if (!readingStatsStorageWarningShown) {
        readingStatsStorageWarningShown = true;
        showToast("Не получилось сохранить статистику чтения.");
      }
    }
  }

  async function hashPassword(password) {
    if (!window.crypto || !window.crypto.subtle || typeof TextEncoder === "undefined") {
      throw new Error("Браузер не поддерживает безопасное хеширование пароля.");
    }
    const data = new TextEncoder().encode(password);
    const digest = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  }

  function setAuthError(formId, message, invalidInput) {
    const errorElement = document.getElementById(`${formId}-error`);
    errorElement.textContent = message;
    document.querySelectorAll(`#${formId} input`).forEach(input => input.removeAttribute("aria-invalid"));
    if (invalidInput) {
      invalidInput.setAttribute("aria-invalid", "true");
      invalidInput.focus();
    }
  }

  function showAuthentication() {
    document.getElementById("auth-screen").hidden = Boolean(activeAccount);
    document.getElementById("app-shell").hidden = !activeAccount;
  }

  function startSession(account) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ email: account.email }));
    } catch (error) {
      console.error("BOOKLY: не удалось сохранить демонстрационную сессию.", error);
      return false;
    }
    activeAccount = account;
    activateReadingStats(activeAccount);
    activateTimerData();
    state.user.name = account.name;
    saveState();
    showAuthentication();
    updateDashboard();
    renderProfile();
    navigate("feed");
    return true;
  }

  function setAuthMode(mode) {
    const registerMode = mode === "register";
    document.getElementById("register-form").hidden = !registerMode;
    document.getElementById("login-form").hidden = registerMode;
    document.getElementById("register-heading").hidden = !registerMode;
    document.getElementById("login-heading").hidden = registerMode;
    setAuthError("register", "");
    setAuthError("login", "");
    const focusTarget = document.getElementById(registerMode ? "register-name" : "login-email");
    focusTarget.focus();
  }

  function initializeAuthentication() {
    showAuthentication();
    if (!activeAccount) setAuthMode("register");

    document.querySelectorAll("[data-auth-mode]").forEach(button => {
      button.addEventListener("click", () => setAuthMode(button.dataset.authMode));
    });

    document.querySelectorAll(".auth-field input").forEach(input => input.addEventListener("input", () => {
      input.removeAttribute("aria-invalid");
      const form = input.closest("form");
      if (form) form.querySelector(".auth-error").textContent = "";
    }));

    document.getElementById("register-form").addEventListener("submit", async event => {
      event.preventDefault();
      const nameInput = document.getElementById("register-name");
      const emailInput = document.getElementById("register-email");
      const passwordInput = document.getElementById("register-password");
      const confirmInput = document.getElementById("register-confirm");
      const name = nameInput.value.trim();
      const email = emailInput.value.trim().toLocaleLowerCase("en-US");
      const password = passwordInput.value;
      if (!name) return setAuthError("register", "Введи своё имя.", nameInput);
      if (!emailInput.validity.valid) return setAuthError("register", "Проверь формат email, например name@example.com.", emailInput);
      if (password.length < 8) return setAuthError("register", "Пароль должен содержать не менее 8 символов.", passwordInput);
      if (password !== confirmInput.value) return setAuthError("register", "Пароли не совпадают.", confirmInput);
      if (accounts.some(account => account.email === email)) return setAuthError("register", "Аккаунт с таким email уже существует.", emailInput);

      try {
        const account = { name, email, passwordHash: await hashPassword(password), createdAt: new Date().toISOString() };
        account.role = "reader";
        accounts.push(account);
        saveAccounts();
        if (!startSession(account)) {
          accounts = accounts.filter(item => item.email !== email);
          saveAccounts();
          setAuthError("register", "Не удалось сохранить сессию в браузере. Попробуй ещё раз.");
        }
      } catch (error) {
        console.error("BOOKLY: регистрация не удалась.", error);
        setAuthError("register", error instanceof Error && error.message.includes("хеширован")
          ? error.message
          : "Не удалось сохранить аккаунт в браузере. Проверь доступное место и попробуй снова.");
      }
    });

    document.getElementById("login-form").addEventListener("submit", async event => {
      event.preventDefault();
      const emailInput = document.getElementById("login-email");
      const passwordInput = document.getElementById("login-password");
      const email = emailInput.value.trim().toLocaleLowerCase("en-US");
      if (!emailInput.validity.valid) return setAuthError("login", "Проверь формат email.", emailInput);
      if (!passwordInput.value) return setAuthError("login", "Введи пароль.", passwordInput);
      const account = accounts.find(item => item.email === email);
      if (!account) return setAuthError("login", "Аккаунт с таким email не найден.", emailInput);
      try {
        if (await hashPassword(passwordInput.value) !== account.passwordHash) {
          return setAuthError("login", "Неверный email или пароль.", passwordInput);
        }
        if (!startSession(account)) setAuthError("login", "Не удалось сохранить сессию в браузере.");
      } catch (error) {
        console.error("BOOKLY: вход не удался.", error);
        setAuthError("login", error instanceof Error ? error.message : "Не удалось выполнить вход.");
      }
    });

    document.getElementById("logout-button").addEventListener("click", () => {
      try {
        localStorage.removeItem(SESSION_KEY);
        pauseTimerSession();
        activeAccount = null;
        showAuthentication();
        document.getElementById("login-form").reset();
        document.getElementById("register-form").reset();
        setAuthMode("login");
      } catch (error) {
        console.error("BOOKLY: не удалось завершить демонстрационную сессию.", error);
        showToast("Не получилось выйти из аккаунта.");
      }
    });
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("BOOKLY: не удалось сохранить данные.", error);
      showToast("Не получилось сохранить изменения в браузере.");
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function getUserGutenbergBooks() {
    const storedBooks = state.gutenbergBooksByUser?.[readingStatsUserKey(activeAccount)];
    return Array.isArray(storedBooks) ? storedBooks : [];
  }

  function getGutenbergBookId(gutenbergId) {
    const owner = readingStatsUserKey(activeAccount);
    let hash = 2166136261;
    for (let index = 0; index < owner.length; index += 1) {
      hash = Math.imul(hash ^ owner.charCodeAt(index), 16777619);
    }
    return `pg-${gutenbergId}-${(hash >>> 0).toString(36)}`;
  }

  function createGutenbergBookRecord(item) {
    return {
      id: item.id,
      gutenbergId: item.gutenbergId,
      isGutenberg: true,
      title: item.title,
      author: item.author,
      genre: "Project Gutenberg",
      rating: null,
      year: null,
      cover: "",
      description: "",
      sourceUrl: item.details.pageUrl,
      languages: item.details.languages,
      sourceRights: item.details.rights
    };
  }

  function saveGutenbergBookToLibrary(book) {
    const owner = readingStatsUserKey(activeAccount);
    state.gutenbergBooksByUser[owner] ||= [];
    if (!state.gutenbergBooksByUser[owner].some(item => item.id === book.id)) {
      state.gutenbergBooksByUser[owner].push(book);
    }
    state.shelves.want = [book.id, ...state.shelves.want.filter(id => id !== book.id)];
    saveState();
  }

  function getBook(id) {
    return books.find(book => book.id === id) || getUserGutenbergBooks().find(book => book.id === id);
  }
  function readCount() { return state.shelves.read.length; }
  function shelfOf(id) { return Object.keys(state.shelves).find(key => state.shelves[key].includes(id)) || ""; }
  function bookCover(book) { return book ? book.cover : books[0].cover; }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  function applyAppTheme() {
    document.body.dataset.theme = state.appTheme === "dark" ? "dark" : "light";
    const button = document.getElementById("theme-toggle");
    if (!button) return;
    const dark = state.appTheme === "dark";
    button.textContent = dark ? "☀" : "☾";
    button.title = dark ? "Светлая тема" : "Тёмная тема";
    button.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
    button.setAttribute("aria-pressed", String(dark));
  }

  function timerStorageKey() {
    return `bookly-timer-v1-${encodeURIComponent(readingStatsUserKey(activeAccount))}`;
  }

  function emptyTimerData() {
    return { sessions: [], goalMinutes: 15, soundEnabled: false, active: null };
  }

  function normalizeTimerData(value) {
    const saved = value && typeof value === "object" && !Array.isArray(value) ? value : {};
    const sessions = Array.isArray(saved.sessions) ? saved.sessions.filter(session =>
      session && typeof session.id === "string" &&
      typeof session.title === "string" &&
      typeof session.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(session.date) &&
      Number.isFinite(Number(session.durationSeconds)) && Number(session.durationSeconds) > 0 &&
      typeof session.startedAt === "string" && !Number.isNaN(Date.parse(session.startedAt)) &&
      typeof session.endedAt === "string" && !Number.isNaN(Date.parse(session.endedAt))
    ).map(session => ({
      id: session.id,
      title: session.title,
      date: session.date,
      durationSeconds: Math.floor(Number(session.durationSeconds)),
      startedAt: session.startedAt,
      endedAt: session.endedAt
    })) : [];
    let active = null;
    if (saved.active && typeof saved.active === "object") {
      const item = saved.active;
      const plannedSeconds = Number(item.plannedSeconds);
      const remainingMs = Number(item.remainingMs);
      if (Number.isInteger(plannedSeconds) && plannedSeconds >= 60 && plannedSeconds <= 86400 &&
        Number.isFinite(remainingMs) && remainingMs >= 0 && remainingMs <= plannedSeconds * 1000 &&
        typeof item.startedAt === "string" && !Number.isNaN(Date.parse(item.startedAt)) &&
        typeof item.bookTitle === "string") {
        active = {
          plannedSeconds,
          remainingMs: Math.floor(remainingMs),
          deadlineAt: typeof item.deadlineAt === "string" && !Number.isNaN(Date.parse(item.deadlineAt)) ? item.deadlineAt : "",
          paused: Boolean(item.paused),
          startedAt: item.startedAt,
          bookId: typeof item.bookId === "string" ? item.bookId : "",
          bookTitle: item.bookTitle
        };
        if (!active.paused && !active.deadlineAt) active = null;
      }
    }
    const goalMinutes = Number(saved.goalMinutes);
    return {
      sessions,
      goalMinutes: Number.isInteger(goalMinutes) && goalMinutes >= 1 && goalMinutes <= 600 ? goalMinutes : 15,
      soundEnabled: Boolean(saved.soundEnabled),
      active
    };
  }

  function loadTimerData() {
    try {
      return normalizeTimerData(JSON.parse(localStorage.getItem(timerStorageKey()) || "null"));
    } catch (error) {
      console.warn("BOOKLY: не удалось прочитать данные таймера.", error);
      return emptyTimerData();
    }
  }

  function saveTimerData() {
    try {
      localStorage.setItem(timerStorageKey(), JSON.stringify(timerData));
      return true;
    } catch (error) {
      console.error("BOOKLY: не удалось сохранить данные таймера.", error);
      showToast("Не получилось сохранить данные таймера.");
      return false;
    }
  }

  function activateTimerData() {
    timerData = loadTimerData();
    renderTimerBooks();
    syncTimerSettings();
    updateTimerDisplay();
    updateTimerStatistics();
    startTimerTicker();
  }

  function renderTimerBooks() {
    const select = document.getElementById("timer-book-select");
    const readingBooks = state.shelves.reading.map(getBook).filter(Boolean);
    const readingIds = new Set(readingBooks.map(book => book.id));
    const catalogBooks = [...books, ...getUserGutenbergBooks()].filter(book => !readingIds.has(book.id));
    const option = book => `<option value="${escapeHTML(book.id)}">${escapeHTML(book.title)}${book.author ? ` — ${escapeHTML(book.author)}` : ""}</option>`;
    select.innerHTML = `<option value="">Без книги</option>${readingBooks.length ? `<optgroup label="Читаю">${readingBooks.map(option).join("")}</optgroup>` : ""}<optgroup label="Каталог">${catalogBooks.map(option).join("")}</optgroup>`;
  }

  function syncTimerSettings() {
    const sound = document.getElementById("timer-sound");
    const goal = document.getElementById("timer-daily-goal");
    const customGoalWrap = document.getElementById("timer-custom-goal-wrap");
    sound.checked = timerData.soundEnabled;
    const goalValue = [15, 30, 45, 60].includes(timerData.goalMinutes) ? String(timerData.goalMinutes) : "custom";
    goal.value = goalValue;
    customGoalWrap.hidden = goalValue !== "custom";
    document.getElementById("timer-custom-goal").value = goalValue === "custom" ? timerData.goalMinutes : 90;
    document.querySelectorAll("[data-timer-preset]").forEach(button => {
      button.classList.toggle("active", Number(button.dataset.timerPreset) === currentTimerPreset);
      button.setAttribute("aria-pressed", String(Number(button.dataset.timerPreset) === currentTimerPreset));
    });
    document.getElementById("timer-custom-toggle").checked = false;
    document.getElementById("timer-custom-minutes").disabled = true;
    if (timerData.active) {
      document.getElementById("timer-book-select").value = timerData.active.bookId;
    } else {
      document.getElementById("timer-book-select").value = "";
    }
  }

  function currentTimerRemainingMs() {
    if (!timerData.active) return 0;
    if (timerData.active.paused) return timerData.active.remainingMs;
    return Math.max(0, Date.parse(timerData.active.deadlineAt) - Date.now());
  }

  function updateTimerDisplay() {
    const active = timerData.active;
    const remaining = currentTimerRemainingMs();
    const seconds = Math.ceil(remaining / 1000);
    const minutes = Math.floor(seconds / 60);
    const secondsPart = seconds % 60;
    document.getElementById("timer-time").textContent = `${String(minutes).padStart(2, "0")}:${String(secondsPart).padStart(2, "0")}`;
    document.getElementById("timer-ring-progress").style.strokeDashoffset = `${565.49 * (active ? 1 - remaining / (active.plannedSeconds * 1000) : 0)}`;
    document.getElementById("timer-live-dot").classList.toggle("active", Boolean(active && !active.paused));
    document.getElementById("timer-book-label").textContent = active
      ? active.bookTitle || "Свободная сессия"
      : "Сессия ещё не началась";
    document.getElementById("timer-clock-caption").textContent = active && active.paused ? "НА ПАУЗЕ" : active ? "МИНУТ ДО ПАУЗЫ" : "ВРЕМЯ ДЛЯ ЧТЕНИЯ";
    document.getElementById("timer-session-status").textContent = active
      ? active.paused ? "Передохни — книга подождёт." : "Один спокойный отрезок времени — только для тебя."
      : "Выбери время и книгу — или просто начни читать.";
    document.getElementById("timer-start").hidden = Boolean(active);
    document.getElementById("timer-pause").hidden = !active || active.paused;
    document.getElementById("timer-resume").hidden = !active || !active.paused;
    document.getElementById("timer-finish").hidden = !active;
    document.getElementById("timer-reset").hidden = !active;
    document.querySelectorAll("[data-timer-preset]").forEach(button => { button.disabled = Boolean(active); });
    document.getElementById("timer-custom-toggle").disabled = Boolean(active);
    document.getElementById("timer-custom-minutes").disabled = Boolean(active) || !document.getElementById("timer-custom-toggle").checked;
    document.getElementById("timer-book-select").disabled = Boolean(active);
  }

  function timerSecondsOnDate(dateKey) {
    return timerData.sessions.reduce((sum, session) => sum + (session.date === dateKey ? session.durationSeconds : 0), 0);
  }

  function formatTimerStatDuration(seconds) {
    return seconds > 0 ? formatReadingDuration(seconds) : "0 мин";
  }

  function updateTimerGoalProgress(celebrate = false) {
    const todaySeconds = timerSecondsOnDate(localDateKey(new Date()));
    const goalSeconds = timerData.goalMinutes * 60;
    const percent = Math.min(100, Math.round(todaySeconds / goalSeconds * 100));
    const progress = document.getElementById("timer-goal-progress");
    progress.setAttribute("aria-valuenow", String(percent));
    document.getElementById("timer-goal-progress-fill").style.width = `${percent}%`;
    document.getElementById("timer-goal-count").textContent = `${Math.floor(todaySeconds / 60)} / ${timerData.goalMinutes} мин`;
    document.getElementById("timer-goal-percent").textContent = `${percent}%`;
    const message = document.getElementById("timer-goal-message");
    message.textContent = percent >= 100 ? "Сегодняшняя цель выполнена. Горжусь твоим ритмом!" : "Каждая страница приближает к цели.";
    message.classList.toggle("complete", percent >= 100);
    if (celebrate && percent >= 100) {
      message.classList.remove("celebration");
      void message.offsetWidth;
      message.classList.add("celebration");
      clearTimeout(timerCelebrationTimeout);
      timerCelebrationTimeout = setTimeout(() => message.classList.remove("celebration"), 1800);
    }
  }

  function updateTimerStatistics() {
    const now = new Date();
    const today = localDateKey(now);
    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
    const weekStartKey = localDateKey(weekStart);
    const month = localMonthKey(now);
    const totals = timerData.sessions.reduce((result, session) => {
      result.total += session.durationSeconds;
      if (session.date === today) result.today += session.durationSeconds;
      if (session.date >= weekStartKey && session.date <= today) result.week += session.durationSeconds;
      if (session.date.slice(0, 7) === month) result.month += session.durationSeconds;
      return result;
    }, { today: 0, week: 0, month: 0, total: 0 });
    document.getElementById("timer-stat-today").textContent = formatTimerStatDuration(totals.today);
    document.getElementById("timer-stat-week").textContent = formatTimerStatDuration(totals.week);
    document.getElementById("timer-stat-month").textContent = formatTimerStatDuration(totals.month);
    document.getElementById("timer-stat-total").textContent = formatTimerStatDuration(totals.total);
    document.getElementById("timer-session-count").textContent = `${timerData.sessions.length} ${pluralize(timerData.sessions.length, ["завершённая сессия", "завершённые сессии", "завершённых сессий"])}`;
    updateTimerGoalProgress();
    renderTimerHistory();
  }

  function renderTimerHistory() {
    const list = document.getElementById("timer-history-list");
    const sessions = [...timerData.sessions].sort((first, second) => second.endedAt.localeCompare(first.endedAt));
    document.getElementById("timer-history-count").textContent = `${sessions.length} ${pluralize(sessions.length, ["запись", "записи", "записей"])}`;
    list.innerHTML = sessions.length ? sessions.map(session => {
      const started = new Date(session.startedAt);
      const ended = new Date(session.endedAt);
      const date = new Date(`${session.date}T12:00:00`);
      return `<article class="timer-history-item"><div class="timer-history-date"><strong>${escapeHTML(date.toLocaleDateString("ru-RU", { day: "numeric", month: "short" }))}</strong><small>${escapeHTML(date.toLocaleDateString("ru-RU", { year: "numeric" }))}</small></div><div class="timer-history-book"><strong>${escapeHTML(session.title || "Свободное чтение")}</strong><small>${started.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })} — ${ended.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}</small></div><span class="timer-history-duration">${escapeHTML(formatReadingDuration(session.durationSeconds))}</span><button class="timer-history-delete" type="button" data-delete-timer-session="${escapeHTML(session.id)}" aria-label="Удалить сессию ${escapeHTML(session.title || "чтения")}">×</button></article>`;
    }).join("") : `<p class="timer-history-empty">Здесь появятся сессии, которые ты завершишь.</p>`;
  }

  function updateTimer() {
    if (timerData.active && !timerData.active.paused && currentTimerRemainingMs() <= 0) {
      finishTimerSession(true);
      return;
    }
    updateTimerDisplay();
  }

  function startTimerTicker() {
    clearInterval(timerInterval);
    if (timerData.active && !timerData.active.paused) timerInterval = setInterval(updateTimer, 1000);
    updateTimer();
  }

  function initializeTimerAudio() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;
    try {
      if (!timerAudioContext) timerAudioContext = new AudioContextConstructor();
      if (timerAudioContext.state === "suspended") {
        timerAudioContext.resume().catch(error => {
          console.warn("BOOKLY: браузер не разрешил включить звук таймера.", error);
          showToast("Браузер не разрешил включить звук таймера.");
        });
      }
    } catch (error) {
      console.warn("BOOKLY: не удалось подготовить звук таймера.", error);
    }
  }

  function playTimerSound() {
    if (!timerData.soundEnabled) return;
    initializeTimerAudio();
    if (!timerAudioContext) {
      showToast("Этот браузер не поддерживает звук таймера.");
      return;
    }
    try {
      const startAt = timerAudioContext.currentTime;
      [660, 880, 990].forEach((frequency, index) => {
        const oscillator = timerAudioContext.createOscillator();
        const gain = timerAudioContext.createGain();
        const noteStart = startAt + index * 0.18;
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.16, noteStart + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.16);
        oscillator.connect(gain);
        gain.connect(timerAudioContext.destination);
        oscillator.start(noteStart);
        oscillator.stop(noteStart + 0.17);
      });
    } catch (error) {
      console.warn("BOOKLY: не удалось воспроизвести звук таймера.", error);
      showToast("Не удалось воспроизвести звук окончания.");
    }
  }

  function startTimerSession() {
    const custom = document.getElementById("timer-custom-toggle").checked;
    const customInput = document.getElementById("timer-custom-minutes");
    const presetButton = document.querySelector(".timer-preset.active");
    const durationMinutes = custom ? Number(customInput.value) : Number(presetButton && presetButton.dataset.timerPreset);
    if (!Number.isInteger(durationMinutes) || durationMinutes < 1 || durationMinutes > 1440) {
      customInput.setAttribute("aria-invalid", "true");
      customInput.focus();
      showToast("Укажи длительность от 1 до 1440 минут.");
      return;
    }
    customInput.removeAttribute("aria-invalid");
    if (timerData.soundEnabled) initializeTimerAudio();
    const selectedBook = getBook(document.getElementById("timer-book-select").value);
    const now = new Date();
    const plannedSeconds = durationMinutes * 60;
    timerData.active = {
      plannedSeconds,
      remainingMs: plannedSeconds * 1000,
      deadlineAt: new Date(now.getTime() + plannedSeconds * 1000).toISOString(),
      paused: false,
      startedAt: now.toISOString(),
      bookId: selectedBook ? selectedBook.id : "",
      bookTitle: selectedBook ? selectedBook.title : ""
    };
    saveTimerData();
    updateTimerDisplay();
    startTimerTicker();
  }

  function pauseTimerSession() {
    if (!timerData.active || timerData.active.paused) return;
    const remainingMs = currentTimerRemainingMs();
    if (remainingMs <= 0) {
      finishTimerSession(true);
      return;
    }
    timerData.active.remainingMs = remainingMs;
    timerData.active.deadlineAt = "";
    timerData.active.paused = true;
    saveTimerData();
    startTimerTicker();
  }

  function resumeTimerSession() {
    if (!timerData.active || !timerData.active.paused) return;
    timerData.active.deadlineAt = new Date(Date.now() + timerData.active.remainingMs).toISOString();
    timerData.active.paused = false;
    if (timerData.soundEnabled) initializeTimerAudio();
    saveTimerData();
    startTimerTicker();
  }

  function finishTimerSession(completed) {
    const active = timerData.active;
    if (!active) return;
    const remainingMs = completed ? 0 : currentTimerRemainingMs();
    const durationSeconds = Math.floor((active.plannedSeconds * 1000 - remainingMs) / 1000);
    const today = localDateKey(new Date());
    const previousTodaySeconds = timerSecondsOnDate(today);
    if (durationSeconds > 0) {
      timerData.sessions.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        title: active.bookTitle || "",
        date: today,
        durationSeconds,
        startedAt: active.startedAt,
        endedAt: new Date().toISOString()
      });
    }
    timerData.active = null;
    saveTimerData();
    clearInterval(timerInterval);
    timerInterval = null;
    updateTimerDisplay();
    updateTimerStatistics();
    const reachedGoal = previousTodaySeconds < timerData.goalMinutes * 60 && timerSecondsOnDate(today) >= timerData.goalMinutes * 60;
    if (reachedGoal) updateTimerGoalProgress(true);
    if (durationSeconds > 0) playTimerSound();
    if (completed) {
      showToast("Сессия завершена. Отличная работа!");
    } else if (durationSeconds > 0) {
      showToast("Время чтения сохранено в истории.");
    }
  }

  function resetTimerSession() {
    if (!timerData.active) return;
    timerData.active = null;
    saveTimerData();
    clearInterval(timerInterval);
    timerInterval = null;
    updateTimerDisplay();
  }

  function initializeTimer() {
    renderTimerBooks();
    syncTimerSettings();
    updateTimerStatistics();
    document.querySelectorAll("[data-timer-preset]").forEach(button => button.addEventListener("click", () => {
      currentTimerPreset = Number(button.dataset.timerPreset);
      document.querySelectorAll("[data-timer-preset]").forEach(preset => {
        const selected = preset === button;
        preset.classList.toggle("active", selected);
        preset.setAttribute("aria-pressed", String(selected));
      });
      document.getElementById("timer-custom-toggle").checked = false;
      document.getElementById("timer-custom-minutes").disabled = true;
    }));
    document.getElementById("timer-custom-toggle").addEventListener("change", event => {
      document.getElementById("timer-custom-minutes").disabled = !event.target.checked || Boolean(timerData.active);
      document.querySelectorAll("[data-timer-preset]").forEach(button => {
        const selected = !event.target.checked && Number(button.dataset.timerPreset) === currentTimerPreset;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
    });
    document.getElementById("timer-start").addEventListener("click", startTimerSession);
    document.getElementById("timer-pause").addEventListener("click", pauseTimerSession);
    document.getElementById("timer-resume").addEventListener("click", resumeTimerSession);
    document.getElementById("timer-finish").addEventListener("click", () => finishTimerSession(false));
    document.getElementById("timer-reset").addEventListener("click", resetTimerSession);
    document.getElementById("timer-sound").addEventListener("change", event => {
      timerData.soundEnabled = event.target.checked;
      if (timerData.soundEnabled) initializeTimerAudio();
      saveTimerData();
    });
    document.getElementById("timer-daily-goal").addEventListener("change", event => {
      const customWrap = document.getElementById("timer-custom-goal-wrap");
      customWrap.hidden = event.target.value !== "custom";
      if (event.target.value !== "custom") {
        timerData.goalMinutes = Number(event.target.value);
        saveTimerData();
        updateTimerGoalProgress();
      }
    });
    document.getElementById("timer-custom-goal").addEventListener("change", event => {
      const minutes = Number(event.target.value);
      if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) {
        event.target.setAttribute("aria-invalid", "true");
        showToast("Укажи цель от 1 до 600 минут.");
        return;
      }
      event.target.removeAttribute("aria-invalid");
      timerData.goalMinutes = minutes;
      saveTimerData();
      updateTimerGoalProgress();
    });
    document.getElementById("timer-history-list").addEventListener("click", event => {
      const button = event.target.closest("[data-delete-timer-session]");
      if (!button) return;
      timerData.sessions = timerData.sessions.filter(session => session.id !== button.dataset.deleteTimerSession);
      saveTimerData();
      updateTimerStatistics();
      showToast("Сессия удалена из истории.");
    });
    startTimerTicker();
  }

  function toggleFavoriteBook(bookId) {
    const isFavorite = state.favoriteBookIds.includes(bookId);
    state.favoriteBookIds = isFavorite
      ? state.favoriteBookIds.filter(id => id !== bookId)
      : [...state.favoriteBookIds, bookId];
    saveState();
    if (currentPage === "shelves") renderShelves();
    else if (currentPage === "catalog") renderCatalog();
    else if (currentPage === "book") renderBookDetail();
    showToast(isFavorite ? "Книга удалена из избранного." : "Книга добавлена в избранное.");
  }

  function getBookRating(book) {
    const ratings = (state.customReviews[book.id] || [])
      .map(review => Number(review.rating))
      .filter(value => Number.isFinite(value) && value >= 1 && value <= 5);
    return ratings.length ? ratings.reduce((sum, value) => sum + value, 0) / ratings.length : book.rating;
  }

  function getReaderProgress(bookId) {
    const progress = state.readerProgress[bookId];
    return progress && Number.isFinite(progress.percent)
      ? Math.max(0, Math.min(100, Math.round(progress.percent)))
      : null;
  }

  function navigate(page, preserveCatalog = false) {
    const allowed = ["feed", "catalog", "book", "shelves", "timer", "marathon", "profile"];
    if (!allowed.includes(page)) return;
    if (page === "catalog" && !preserveCatalog) {
      catalogMode = "books";
      catalogRoute = "books";
      selectedAuthorId = "";
      selectedSeriesId = "";
      currentGenre = "all";
      document.getElementById("book-search").value = "";
      document.getElementById("genre-filter").value = "all";
    }
    currentPage = page;
    document.querySelectorAll(".page").forEach(section => section.classList.toggle("active", section.id === `page-${page}`));
    document.querySelectorAll("[data-page]").forEach(button => button.classList.toggle("active", button.dataset.page === page));
    const labels = { feed: "Лента", catalog: "Каталог книг", book: "Страница книги", shelves: "Мои полки", timer: "Таймер чтения", marathon: "Марафон", profile: "Профиль" };
    document.getElementById("current-breadcrumb").textContent = labels[page];
    if (page === "catalog") renderCatalog();
    if (page === "book") renderBookDetail();
    if (page === "shelves") renderShelves();
    if (page === "timer") {
      renderTimerBooks();
      updateTimerDisplay();
      updateTimerStatistics();
    }
    if (page === "profile") renderProfile();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderBooks(items, container, options = {}) {
    container.innerHTML = items.map(book => {
      const activeShelf = shelfOf(book.id);
      const isFavorite = state.favoriteBookIds.includes(book.id);
      const progress = getReaderProgress(book.id);
      const cover = book.cover
        ? `<img src="${escapeHTML(book.cover)}" alt="Обложка книги «${escapeHTML(book.title)}»" loading="lazy">`
        : `<span class="book-cover-fallback"><small>BOOKLY READER</small><strong>${escapeHTML(book.title)}</strong><small>${escapeHTML(book.author)}</small></span>`;
      const bookRating = getBookRating(book);
      const rating = Number.isFinite(bookRating)
        ? `<span class="cover-rating"><span>★</span>${bookRating.toFixed(1)}</span>`
        : "";
      return `<article class="book-card">
        <div class="cover-wrap" data-open-book="${book.id}" role="button" tabindex="0" aria-label="Открыть книгу «${escapeHTML(book.title)}»">
          ${cover}${rating}
        </div>
        <button class="favorite-toggle ${isFavorite ? "active" : ""}" type="button" data-favorite-book="${book.id}" aria-pressed="${isFavorite}" aria-label="${isFavorite ? "Убрать из" : "Добавить в"} избранное: «${escapeHTML(book.title)}»">${isFavorite ? "♥" : "♡"}</button>
        ${options.sequence && book.seriesOrder ? `<span class="series-book-order">КНИГА ${book.seriesOrder}</span>` : ""}
        <h3 class="book-card-title" data-open-book="${book.id}">${escapeHTML(book.title)}</h3>
        <p class="book-card-author">${escapeHTML(book.author)}</p>
        ${options.description ? `<p class="collection-book-description">${escapeHTML(book.description)}</p>` : ""}
        ${progress !== null ? `<div class="book-reading-progress"><span>${progress}% прочитано</span><div><i style="width:${progress}%"></i></div><button type="button" data-continue-book="${book.id}">Продолжить чтение</button></div>` : ""}
        <div class="book-card-bottom"><span class="book-genre">${escapeHTML(book.genre)}</span>
          <select class="shelf-select" data-book-shelf="${book.id}" aria-label="Полка для книги «${escapeHTML(book.title)}»">
            <option value="" ${!activeShelf ? "selected" : ""}>＋ На полку</option>
            <option value="reading" ${activeShelf === "reading" ? "selected" : ""}>Читаю</option>
            <option value="want" ${activeShelf === "want" ? "selected" : ""}>Хочу прочитать</option>
            <option value="read" ${activeShelf === "read" ? "selected" : ""}>Прочитано</option>
          </select>
        </div>
      </article>`;
    }).join("");
    container.querySelectorAll("[data-open-book]").forEach(element => {
      element.addEventListener("click", () => openBook(element.dataset.openBook));
      element.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openBook(element.dataset.openBook); } });
    });
    container.querySelectorAll("[data-book-shelf]").forEach(select => select.addEventListener("change", () => moveBook(select.dataset.bookShelf, select.value)));
    container.querySelectorAll("[data-favorite-book]").forEach(button => button.addEventListener("click", event => {
      event.stopPropagation();
      toggleFavoriteBook(button.dataset.favoriteBook);
    }));
    container.querySelectorAll("[data-continue-book]").forEach(button => button.addEventListener("click", event => {
      event.stopPropagation();
      openReader(button.dataset.continueBook, "read");
    }));
    if (options.empty) options.empty.classList.toggle("hidden", items.length > 0);
  }

  function renderCatalog() {
    const search = document.getElementById("book-search").value.trim().toLocaleLowerCase("ru");
    const booksView = document.getElementById("catalog-books-view");
    const authorsView = document.getElementById("catalog-authors-view");
    const detailView = document.getElementById("catalog-detail-view");
    const tools = document.querySelector(".catalog-tools");
    const countLabel = document.getElementById("catalog-count-label");
    const isDrilldown = ["author", "series", "standalone"].includes(catalogRoute);
    document.getElementById("catalog-mode-books").classList.toggle("active", catalogMode === "books");
    document.getElementById("catalog-mode-books").setAttribute("aria-selected", String(catalogMode === "books"));
    document.getElementById("catalog-mode-authors").classList.toggle("active", catalogMode === "authors");
    document.getElementById("catalog-mode-authors").setAttribute("aria-selected", String(catalogMode === "authors"));
    tools.classList.toggle("hidden", isDrilldown);
    document.getElementById("catalog-search-field").classList.toggle("hidden", isDrilldown);
    document.getElementById("catalog-book-filters").classList.toggle("hidden", catalogRoute !== "books");
    booksView.classList.toggle("hidden", catalogRoute !== "books");
    authorsView.classList.toggle("hidden", catalogRoute !== "authors");
    detailView.classList.toggle("hidden", !isDrilldown);

    if (catalogRoute === "author") {
      countLabel.textContent = "книг автора";
      renderAuthorDetail();
      return;
    }
    if (catalogRoute === "series" || catalogRoute === "standalone") {
      countLabel.textContent = "книг в коллекции";
      renderBookCollection();
      return;
    }
    if (catalogRoute === "authors") {
      countLabel.textContent = "авторов в каталоге";
      renderAuthors(search);
      return;
    }
    countLabel.textContent = "книг в каталоге";
    const sort = document.getElementById("sort-books").value;
    let filtered = books.filter(book => {
      const collectionName = series.find(item => item.id === book.seriesId)?.name || "";
      const matchesText = `${book.title} ${book.author} ${book.genre} ${collectionName}`.toLocaleLowerCase("ru").includes(search);
      return matchesText && (currentGenre === "all" || book.genre === currentGenre);
    });
    if (sort === "popular") filtered.sort((a, b) => b.rating - a.rating);
    if (sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title, "ru"));
    if (sort === "newest") filtered.sort((a, b) => b.year - a.year);
    document.getElementById("catalog-total").textContent = filtered.length;
    renderBooks(filtered, document.getElementById("book-grid"), { empty: document.getElementById("catalog-empty") });
  }

  function openCatalogMode(mode) {
    catalogMode = mode;
    catalogRoute = mode;
    selectedAuthorId = "";
    selectedSeriesId = "";
    currentGenre = "all";
    document.getElementById("book-search").value = "";
    document.getElementById("genre-filter").value = "all";
    renderCatalog();
  }

  function renderAuthors(search) {
    const normalized = search.toLocaleLowerCase("ru");
    const visibleAuthors = authors.filter(author => {
      const works = books.filter(book => book.authorId === author.id);
      const authorSeries = series.filter(item => item.authorId === author.id);
      const searchable = `${author.name} ${author.bio} ${author.country} ${works.map(book => book.title).join(" ")} ${authorSeries.map(item => `${item.name} ${item.description}`).join(" ")}`.toLocaleLowerCase("ru");
      return searchable.includes(normalized);
    });
    document.getElementById("catalog-total").textContent = visibleAuthors.length;
    const grid = document.getElementById("author-grid");
    grid.innerHTML = visibleAuthors.map(author => {
      const count = books.filter(book => book.authorId === author.id).length;
      return `<button class="author-card" type="button" data-open-author="${author.id}">
        <span class="author-card-photo"><img src="${escapeHTML(author.photo)}" alt="Портрет: ${escapeHTML(author.name)}" loading="lazy"><span>ОТКРЫТЬ КОЛЛЕКЦИЮ ↗</span></span>
        <span class="author-card-copy"><span class="author-card-meta">${escapeHTML(author.country)} · ${count} ${pluralBooks(count)}</span><strong>${escapeHTML(author.name)}</strong><span class="author-card-bio">${escapeHTML(author.bio)}</span></span>
      </button>`;
    }).join("");
    grid.querySelectorAll("[data-open-author]").forEach(button => button.addEventListener("click", () => openAuthor(button.dataset.openAuthor)));
    document.getElementById("authors-empty").classList.toggle("hidden", visibleAuthors.length > 0);
  }

  function openAuthor(authorId) {
    if (!authorsById[authorId]) return;
    catalogMode = "authors";
    catalogRoute = "author";
    selectedAuthorId = authorId;
    selectedSeriesId = "";
    document.getElementById("book-search").value = "";
    renderCatalog();
  }

  function renderAuthorDetail() {
    const author = authorsById[selectedAuthorId];
    if (!author) {
      openCatalogMode("authors");
      return;
    }
    const works = books.filter(book => book.authorId === author.id);
    const authorSeries = series.filter(item => item.authorId === author.id);
    const standalone = works.filter(book => !book.seriesId);
    document.getElementById("catalog-total").textContent = works.length;
    const detail = document.getElementById("catalog-detail-view");
    detail.innerHTML = `
      <button class="back-link catalog-back-link" data-catalog-back="authors">← <span>Все авторы</span></button>
      <article class="author-profile">
        <img src="${escapeHTML(author.photo)}" alt="Портрет: ${escapeHTML(author.name)}">
        <div class="author-profile-copy"><p class="eyebrow">АВТОРСКАЯ КОЛЛЕКЦИЯ</p><h2>${escapeHTML(author.name)}</h2><p class="author-biography">${escapeHTML(author.bio)}</p>
          <div class="author-facts"><span>${escapeHTML(author.country)}</span><span>${escapeHTML(author.life)}</span><span>${works.length} ${pluralBooks(works.length)}</span></div>
        </div>
      </article>
      <section class="author-collections"><div class="collection-section-heading"><div><p class="eyebrow">БИБЛИОГРАФИЯ</p><h2>Серии и циклы</h2></div><span>${authorSeries.length} ${pluralize(authorSeries.length, ["серия", "серии", "серий"])}</span></div>
        <div class="series-grid">${authorSeries.map(item => {
          const count = works.filter(book => book.seriesId === item.id).length;
          const firstBook = works.find(book => book.seriesId === item.id);
          return `<button class="series-card" type="button" data-open-series="${item.id}">
            <span class="series-card-cover">${firstBook ? `<img src="${escapeHTML(firstBook.cover)}" alt="" loading="lazy">` : ""}<span>${String(count).padStart(2, "0")} ${pluralize(count, ["ТОМ", "ТОМА", "ТОМОВ"])}</span></span>
            <span class="series-card-copy"><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(item.description)}</span><small>${count} ${pluralBooks(count)} <b>→</b></small></span>
          </button>`;
        }).join("") || `<p class="catalog-no-series">У автора нет выделенных циклов — произведения собраны отдельно.</p>`}
          ${standalone.length ? `<button class="series-card standalone-card" type="button" data-standalone-author="${author.id}">
            <span class="series-card-cover standalone-cover"><span>BOOKLY<br>LIBRARY</span></span>
            <span class="series-card-copy"><strong>Отдельные произведения</strong><span>Книги вне серий и циклов.</span><small>${standalone.length} ${pluralBooks(standalone.length)} <b>→</b></small></span>
          </button>` : ""}
        </div>
      </section>`;
    detail.querySelector("[data-catalog-back]").addEventListener("click", () => openCatalogMode("authors"));
    detail.querySelectorAll("[data-open-series]").forEach(button => button.addEventListener("click", () => openSeries(button.dataset.openSeries)));
    const standaloneButton = detail.querySelector("[data-standalone-author]");
    if (standaloneButton) standaloneButton.addEventListener("click", () => openStandaloneCollection(standaloneButton.dataset.standaloneAuthor));
  }

  function openSeries(seriesId) {
    const selected = series.find(item => item.id === seriesId);
    if (!selected) return;
    selectedAuthorId = selected.authorId;
    selectedSeriesId = selected.id;
    catalogMode = "authors";
    catalogRoute = "series";
    renderCatalog();
  }

  function openStandaloneCollection(authorId) {
    if (!authorsById[authorId]) return;
    selectedAuthorId = authorId;
    selectedSeriesId = "";
    catalogMode = "authors";
    catalogRoute = "standalone";
    renderCatalog();
  }

  function renderBookCollection() {
    const author = authorsById[selectedAuthorId];
    if (!author) {
      openCatalogMode("authors");
      return;
    }
    const selected = catalogRoute === "series" ? series.find(item => item.id === selectedSeriesId) : null;
    const collectionBooks = books
      .filter(book => book.authorId === author.id && (selected ? book.seriesId === selected.id : !book.seriesId))
      .sort((a, b) => selected ? (a.seriesOrder || 0) - (b.seriesOrder || 0) : a.title.localeCompare(b.title, "ru"));
    document.getElementById("catalog-total").textContent = collectionBooks.length;
    const title = selected ? selected.name : "Отдельные произведения";
    const description = selected ? selected.description : `Самостоятельные книги автора ${author.name}, не входящие в циклы.`;
    const detail = document.getElementById("catalog-detail-view");
    detail.innerHTML = `
      <button class="back-link catalog-back-link" data-catalog-back="author">← <span>${escapeHTML(author.name)}</span></button>
      <header class="collection-header"><p class="eyebrow">${escapeHTML(author.name).toLocaleUpperCase("ru")} · КОЛЛЕКЦИЯ</p><h2>${escapeHTML(title)}</h2><p>${escapeHTML(description)}</p></header>
      <div class="book-grid collection-book-grid" id="collection-book-grid"></div>
      <div class="empty-state hidden" id="collection-empty"><span>▤</span><h3>Пока нет книг</h3><p>Коллекция скоро пополнится.</p></div>`;
    detail.querySelector("[data-catalog-back]").addEventListener("click", () => openAuthor(author.id));
    renderBooks(collectionBooks, document.getElementById("collection-book-grid"), { sequence: Boolean(selected), description: true, empty: document.getElementById("collection-empty") });
  }

  function renderGenreControls() {
    const select = document.getElementById("genre-filter");
    const favoriteSelect = document.getElementById("favorite-genre-input");
    select.innerHTML = `<option value="all">Все жанры</option>${genres.map(genre => `<option value="${escapeHTML(genre)}">${escapeHTML(genre)}</option>`).join("")}`;
    favoriteSelect.innerHTML = genres.map(genre => `<option value="${escapeHTML(genre)}">${escapeHTML(genre)}</option>`).join("");
    document.getElementById("genre-pills").innerHTML = ["all", ...genres].map(genre => `<button class="genre-pill ${genre === currentGenre ? "active" : ""}" data-genre="${escapeHTML(genre)}">${genre === "all" ? "Все книги" : escapeHTML(genre)}</button>`).join("");
    document.querySelectorAll("[data-genre]").forEach(button => button.addEventListener("click", () => {
      currentGenre = button.dataset.genre;
      select.value = currentGenre;
      document.querySelectorAll("[data-genre]").forEach(pill => pill.classList.toggle("active", pill.dataset.genre === currentGenre));
      renderCatalog();
    }));
  }

  function renderFeed() {
    const visible = state.posts.filter(post => feedFilter === "all" || post.kind === feedFilter);
    document.getElementById("feed-list").innerHTML = visible.map(post => {
      const book = getBook(post.bookId) || books[0];
      return `<article class="post-card card">
        <div class="post-head"><span class="avatar ${post.tone ? `avatar-${post.tone}` : ""}">${escapeHTML(post.initials || "А")}</span><div class="post-author"><strong>${escapeHTML(post.author || state.user.name)}</strong><small>${escapeHTML(post.time || "только что")} · ${post.kind === "quote" ? "поделилась цитатой" : "написал(а) рецензию"}</small></div><button class="post-menu ${state.savedPosts.includes(post.id) ? "saved" : ""}" data-save-post="${escapeHTML(post.id)}" aria-label="${state.savedPosts.includes(post.id) ? "Убрать публикацию из сохранённых" : "Сохранить публикацию"}" aria-pressed="${state.savedPosts.includes(post.id)}">${state.savedPosts.includes(post.id) ? "♥" : "···"}</button></div>
        <div class="post-type">${post.kind === "quote" ? "❝ Цитата" : "✦ Рецензия"}</div>
        <div class="post-book" data-open-book="${book.id}"><img src="${escapeHTML(book.cover)}" alt=""><span><strong>${escapeHTML(book.title)}</strong><small>${escapeHTML(book.author)}</small></span></div>
        <p class="post-text ${post.kind === "quote" ? "quote-text" : ""}">${escapeHTML(post.text)}</p>
        <div class="post-footer"><button class="post-action ${post.liked ? "liked" : ""}" data-like="${post.id}" aria-pressed="${Boolean(post.liked)}" aria-label="${post.liked ? "Убрать отметку «Нравится»" : "Нравится"}"><span class="heart">${post.liked ? "♥" : "♡"}</span><span>${post.likes}</span></button><button class="post-action post-comments" data-discuss="${book.id}">◯ ${post.comments || 0} комментариев</button></div>
      </article>`;
    }).join("") || `<div class="empty-state"><span>✦</span><h3>Пока здесь тихо</h3><p>Поделись первой рецензией или любимой цитатой.</p></div>`;
    document.querySelectorAll("[data-like]").forEach(button => button.addEventListener("click", () => {
      const post = state.posts.find(item => item.id === button.dataset.like);
      if (!post) return;
      post.liked = !post.liked;
      post.likes += post.liked ? 1 : -1;
      saveState(); renderFeed();
    }));
    document.querySelectorAll("[data-save-post]").forEach(button => button.addEventListener("click", () => {
      const postId = button.dataset.savePost;
      const saved = state.savedPosts.includes(postId);
      state.savedPosts = saved ? state.savedPosts.filter(id => id !== postId) : [...state.savedPosts, postId];
      saveState(); renderFeed();
      showToast(saved ? "Публикация удалена из сохранённых." : "Публикация сохранена.");
    }));
    document.querySelectorAll("[data-open-book]").forEach(element => element.addEventListener("click", () => openBook(element.dataset.openBook)));
    document.querySelectorAll("[data-discuss]").forEach(element => element.addEventListener("click", () => openBook(element.dataset.discuss, true)));
  }

  function renderShelves() {
    document.querySelectorAll("[data-shelf]").forEach(button => {
      button.classList.toggle("active", button.dataset.shelf === currentShelf);
      const count = button.dataset.shelf === "favorites"
        ? state.favoriteBookIds.length
        : state.shelves[button.dataset.shelf].length;
      button.querySelector("span").textContent = count;
    });
    const allCount = Object.values(state.shelves).reduce((sum, shelf) => sum + shelf.length, 0);
    document.getElementById("shelf-total").textContent = allCount;
    const items = (currentShelf === "favorites" ? state.favoriteBookIds : state.shelves[currentShelf]).map(getBook).filter(Boolean);
    const empty = document.getElementById("shelf-empty");
    empty.querySelector("h3").textContent = currentShelf === "favorites" ? "Пока нет избранных книг" : "Полка пока свободна";
    empty.querySelector("p").textContent = currentShelf === "favorites"
      ? "Нажми на сердечко в карточке книги, чтобы сохранить её здесь."
      : "Выбери книгу из каталога, чтобы начать собирать свою коллекцию.";
    renderBooks(items, document.getElementById("shelf-grid"), { empty });
  }

  function moveBook(bookId, shelf) {
    const book = getBook(bookId);
    if (!book) return;
    const wasRead = state.shelves.read.includes(bookId);
    Object.keys(state.shelves).forEach(key => { state.shelves[key] = state.shelves[key].filter(id => id !== bookId); });
    if (shelf && state.shelves[shelf]) state.shelves[shelf].unshift(bookId);
    state.shelves.read = [...new Set(state.shelves.read)];
    state.shelves.reading = [...new Set(state.shelves.reading)];
    state.shelves.want = [...new Set(state.shelves.want)];
    if (shelf === "read" && !wasRead) recordBookCompletion(bookId);
    saveState();
    updateDashboard();
    if (currentPage === "shelves") renderShelves();
    if (currentPage === "catalog") renderCatalog();
    if (currentPage === "book") renderBookDetail();
    showToast(shelf ? `«${book.title}» — ${shelfNames[shelf]}.` : `«${book.title}» убрана с полки.`);
  }

  function openBook(bookId, focusComments = false) {
    const book = getBook(bookId);
    if (!book) return;
    selectedBook = book;
    state.selectedBookId = book.id;
    saveState();
    navigate("book");
    if (focusComments) setTimeout(() => document.getElementById("comment-input")?.focus(), 100);
  }

  let audioIsPlaying = false;
  let audioProgressPercent = 0;
  let audioStatusMessage = "";
  let audioVoiceList = [];
  let assistantBookId = "";
  let assistantRecognition = null;
  let assistantAbortController = null;
  let assistantRequestToken = 0;
  let assistantIsProcessing = false;
  let assistantIsListening = false;
  let assistantIsSpeaking = false;

  function paginateReaderRanges(text, maxHeight, measureHeight, initialCharLimit) {
    const ranges = [];
    let start = 0;
    let estimate = Math.max(1, Math.floor(initialCharLimit));

    while (start < text.length) {
      let low = start;
      let high = Math.min(text.length, start + estimate);
      let highFits = measureHeight(text.slice(start, high)) <= maxHeight;

      while (highFits && high < text.length) {
        low = high;
        high = Math.min(text.length, start + Math.max(high - start + 1, (high - start) * 2));
        highFits = measureHeight(text.slice(start, high)) <= maxHeight;
      }

      let best = highFits ? high : low;
      if (!highFits) {
        let left = low + 1;
        let right = high - 1;
        while (left <= right) {
          const middle = Math.floor((left + right) / 2);
          if (measureHeight(text.slice(start, middle)) <= maxHeight) {
            best = middle;
            left = middle + 1;
          } else {
            right = middle - 1;
          }
        }
      }

      let end = best;
      if (end < text.length) {
        let boundary = end;
        while (boundary > start && !/\s/.test(text.charAt(boundary - 1))) boundary -= 1;
        if (boundary > start) end = boundary;
      }
      if (end <= start) end = Math.min(text.length, start + 1);
      ranges.push({ start, end });
      start = end;
      estimate = Math.max(1, end - ranges[ranges.length - 1].start);
    }

    return ranges;
  }

  function paginateReaderText(text) {
    if (!text.length) return [];
    const content = document.getElementById("reader-page-text");
    const styles = window.getComputedStyle(content);
    const width = content.clientWidth;
    const maxHeight = content.clientHeight;
    if (!width || !maxHeight) throw new Error("Reader page dimensions are unavailable.");

    const fontSize = Number.parseFloat(styles.fontSize) || state.readerSettings.fontSize;
    const lineHeight = Number.parseFloat(styles.lineHeight) || fontSize * state.readerSettings.lineHeight;
    const approximateCharacters = Math.max(1, Math.floor((maxHeight / lineHeight) * (width / (fontSize * 0.55))));
    const probe = document.createElement("div");
    probe.className = "reader-page-text";
    probe.style.position = "fixed";
    probe.style.top = "0";
    probe.style.left = "-10000px";
    probe.style.width = `${width}px`;
    probe.style.height = "auto";
    probe.style.flex = "none";
    probe.style.minHeight = "0";
    probe.style.maxHeight = "none";
    probe.style.overflow = "visible";
    probe.style.visibility = "hidden";
    probe.style.font = styles.font;
    document.body.appendChild(probe);

    const sections = readerChapters.length
      ? readerChapters
      : [{ title: "Полный текст", startOffset: 0, endOffset: text.length }];
    const pages = [];
    try {
      sections.forEach((chapter, chapterIndex) => {
        const startOffset = Math.max(0, chapter.startOffset);
        const endOffset = Math.min(text.length, chapter.endOffset);
        const chapterText = text.slice(startOffset, endOffset);
        if (!chapterText.trim()) return;
        const ranges = paginateReaderRanges(chapterText, maxHeight, candidate => {
          probe.innerHTML = candidate.split(/\n{2,}/).map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("");
          return probe.scrollHeight;
        }, approximateCharacters);
        ranges.forEach(range => pages.push({
          startOffset: startOffset + range.start,
          endOffset: startOffset + range.end,
          text: chapterText.slice(range.start, range.end),
          chapterIndex
        }));
      });
    } finally {
      probe.remove();
    }
    return pages;
  }

  function getReaderPageIndexForOffset(offset) {
    if (!readerPages.length) return 0;
    const safeOffset = Math.max(0, Math.min(Number(offset) || 0, Math.max(0, readerText.length - 1)));
    const pageIndex = readerPages.findIndex(page => safeOffset >= page.startOffset && safeOffset < page.endOffset);
    return pageIndex < 0 ? readerPages.length - 1 : pageIndex;
  }

  function getReaderLocation(bookId) {
    const saved = state.readerProgress[bookId];
    const offset = Number.isInteger(saved?.offset)
      ? Math.max(0, Math.min(saved.offset, Math.max(0, readerText.length - 1)))
      : 0;
    const pageIndex = getReaderPageIndexForOffset(offset);
    return { pageIndex, offset };
  }

  function getReaderPageCount() {
    return readerPages.length;
  }

  function getReaderPageNumber(pageIndex) {
    return pageIndex + 1;
  }

  function createReaderProgress(pageIndex) {
    const page = readerPages[pageIndex];
    if (!page || !readerPages.length || !readerText.length) return null;
    return {
      offset: page.startOffset,
      pageNumber: getReaderPageNumber(pageIndex),
      pageCount: readerPages.length,
      totalLength: readerText.length,
      percent: Math.round(getReaderPageNumber(pageIndex) / readerPages.length * 100)
    };
  }

  function flushReaderActivity() {
    if (!readerClockRunning) return;
    const now = Date.now();
    const elapsed = Math.min(30000, Math.max(0, now - readerLastActivityAt));
    readerLastActivityAt = now;
    if (!elapsed) return;
    readerPageActiveMs += elapsed;
    const seconds = Math.floor(elapsed / 1000);
    if (seconds > 0) {
      const date = localDateKey(new Date(now));
      readingStats.readingSecondsByDay[date] = (readingStats.readingSecondsByDay[date] || 0) + seconds;
      saveReadingStats();
      renderReadingStatistics();
    }
  }

  function finishReaderPage() {
    if (readerCurrentPageKey && readerPageActiveMs >= 5000) {
      const [bookId, pageValue, sectionValue] = readerCurrentPageKey.split(":");
      const pageNumber = Number(pageValue);
      const sectionIndex = sectionValue === undefined ? undefined : Number(sectionValue);
      const alreadyRecorded = readingStats.pagesRead.some(page =>
        page.bookId === bookId &&
        page.pageNumber === pageNumber &&
        (page.sectionIndex ?? null) === (Number.isInteger(sectionIndex) ? sectionIndex : null)
      );
      if (!alreadyRecorded) {
        readingStats.pagesRead.push({
          bookId,
          pageNumber,
          ...(Number.isInteger(sectionIndex) ? { sectionIndex } : {}),
          readAt: localDateKey(new Date())
        });
        saveReadingStats();
        renderReadingStatistics();
      }
    }
    readerPageActiveMs = 0;
  }

  function startReaderActivity() {
    const hasReadablePage = readerPages.length || (readerDisplayMode === "binary" && (readerPdfDocument || readerEpubRendition));
    if (document.getElementById("reader-screen").hidden || document.visibilityState === "hidden" || !hasReadablePage) return;
    if (readerActivityTimer) clearInterval(readerActivityTimer);
    if (!readerCurrentPageKey && selectedBook) {
      const pageNumber = readerDisplayMode === "binary" && readerBinaryFormat === "PDF"
        ? readerPdfPageIndex + 1
        : readerDisplayMode === "binary" && readerBinaryFormat === "EPUB"
          ? getEpubActivityPageNumber()
          : getReaderPageNumber(getReaderLocation(selectedBook.id).pageIndex);
      const sectionIndex = readerDisplayMode === "binary" && readerBinaryFormat === "EPUB"
        ? Number(readerEpubLocation?.start?.index) || 0
        : null;
      readerCurrentPageKey = sectionIndex === null
        ? `${selectedBook.id}:${pageNumber}`
        : `${selectedBook.id}:${pageNumber}:${sectionIndex}`;
      readerPageActiveMs = 0;
    }
    readerClockRunning = true;
    readerLastActivityAt = Date.now();
    readerActivityTimer = setInterval(flushReaderActivity, 10000);
  }

  function pauseReaderActivity() {
    flushReaderActivity();
    readerClockRunning = false;
    if (readerActivityTimer) clearInterval(readerActivityTimer);
    readerActivityTimer = null;
    finishReaderPage();
    readerCurrentPageKey = "";
  }

  function stopReaderActivity() {
    pauseReaderActivity();
  }

  function renderReader() {
    if (!selectedBook || (!readerPages.length && readerDisplayMode !== "binary")) return;
    if (readerDisplayMode === "binary") {
      if (readerBinaryFormat === "EPUB" && readerEpubRendition) renderEpubReaderState();
      else if (readerBinaryFormat === "PDF" && readerPdfDocument) {
        renderPdfReaderPage(readerPdfPageIndex).catch(error => {
          console.error("BOOKLY: не удалось отобразить страницу PDF.", error);
          showToast("Не удалось отобразить страницу PDF.");
        });
      }
      return;
    }
    document.getElementById("reader-paper").dataset.renderMode = "text";
    document.getElementById("reader-page-text").hidden = false;
    document.getElementById("reader-epub").hidden = true;
    document.getElementById("reader-pdf").hidden = true;
    const bookId = selectedBook.id;
    const location = getReaderLocation(bookId);
    const page = readerPages[location.pageIndex];
    const chapter = readerChapters[page.chapterIndex];
    const pageCount = getReaderPageCount();
    const pageNumber = getReaderPageNumber(location.pageIndex);
    const pageKey = `${bookId}:${pageNumber}`;
    if (readerCurrentPageKey !== pageKey) {
      if (readerCurrentPageKey) {
        flushReaderActivity();
        finishReaderPage();
      }
      readerCurrentPageKey = pageKey;
      readerPageActiveMs = 0;
    }
    const percent = Math.round(pageNumber / pageCount * 100);
    const bookmarks = Array.isArray(state.readerBookmarks[bookId]) ? state.readerBookmarks[bookId] : [];
    document.getElementById("reader-book-title").textContent = selectedBook.title;
    document.getElementById("reader-chapter-status").textContent = chapter?.title || "Полный текст книги";
    document.getElementById("reader-page-status").textContent = `из ${pageCount}`;
    document.getElementById("reader-page-input").value = pageNumber;
    document.getElementById("reader-page-input").max = pageCount;
    const chapterTitle = chapter?.title || "Полный текст";
    const firstParagraph = normalizeImportedText(page.text.split(/\n\n+/, 1)[0] || "").replace(/\s+/g, " ").toLocaleLowerCase("ru-RU");
    const chapterTitleElement = document.getElementById("reader-chapter-title");
    chapterTitleElement.textContent = chapterTitle;
    chapterTitleElement.hidden = firstParagraph === chapterTitle.replace(/\s+/g, " ").toLocaleLowerCase("ru-RU");
    document.getElementById("reader-page-text").innerHTML = page.text.split(/\n\n+/).map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("");
    document.getElementById("reader-source-note").textContent = readerDocument?.format
      ? `ИМПОРТИРОВАНО · ${readerDocument.format}`
      : "ПОЛНЫЙ ТЕКСТ КНИГИ";
    document.getElementById("reader-progress-fill").style.width = `${percent}%`;
    document.getElementById("reader-progress-label").textContent = `${percent}% прочитано`;
    document.getElementById("reader-prev").disabled = pageNumber === 1;
    document.getElementById("reader-next").disabled = pageNumber === pageCount;
    const bookmarkButton = document.getElementById("reader-bookmark");
    const isBookmarked = bookmarks.some(mark => mark && mark.offset === page.startOffset);
    bookmarkButton.textContent = isBookmarked ? "✓ Закладка добавлена" : "＋ Закладка";
    bookmarkButton.setAttribute("aria-pressed", String(isBookmarked));

    const chapterEntries = readerChapters.map((item, index) => ({
      item,
      index,
      pageIndex: readerPages.findIndex(readerPage => readerPage.chapterIndex === index)
    })).filter(entry => entry.pageIndex >= 0);
    document.getElementById("reader-chapter-list").innerHTML = chapterEntries
      .map(entry => `<button class="reader-toc-link ${entry.index === page.chapterIndex ? "active" : ""}" data-reader-chapter="${entry.index}"><span>${String(entry.index + 1).padStart(2, "0")}</span>${escapeHTML(entry.item.title)}</button>`)
      .join("");
    document.getElementById("reader-chapter-list").querySelectorAll("[data-reader-chapter]").forEach(button => button.addEventListener("click", () => {
      const chapterIndex = Number(button.dataset.readerChapter);
      const chapter = chapterEntries.find(entry => entry.index === chapterIndex);
      if (chapter) goToReaderPage(chapter.pageIndex);
    }));

    const pageBookmarks = bookmarks.map((mark, index) => ({
      index,
      pageIndex: Number.isInteger(mark?.offset) ? getReaderPageIndexForOffset(mark.offset) : -1
    })).filter(mark => mark.pageIndex >= 0);
    document.getElementById("reader-bookmark-list").innerHTML = pageBookmarks.length
      ? pageBookmarks.map(mark => `<button class="reader-bookmark-link" data-reader-bookmark="${mark.index}"><span>Страница ${mark.pageIndex + 1}</span><i>→</i></button>`).join("")
      : `<p class="reader-empty-note">Добавленные закладки появятся здесь.</p>`;
    document.getElementById("reader-bookmark-list").querySelectorAll("[data-reader-bookmark]").forEach(button => button.addEventListener("click", () => {
      const mark = bookmarks[Number(button.dataset.readerBookmark)];
      if (!Number.isInteger(mark?.offset)) return;
      goToReaderPage(getReaderPageIndexForOffset(mark.offset));
    }));
    document.getElementById("reader-paper").dataset.theme = state.readerSettings.theme;
    document.getElementById("reader-paper").style.setProperty("--reader-font-size", `${state.readerSettings.fontSize}px`);
    document.getElementById("reader-paper").style.setProperty("--reader-line-height", state.readerSettings.lineHeight);
    document.getElementById("reader-font-size").value = state.readerSettings.fontSize;
    document.getElementById("reader-font-label").textContent = `${state.readerSettings.fontSize} px`;
    document.getElementById("reader-line-height").value = String(state.readerSettings.lineHeight);
    document.querySelectorAll("[data-reader-theme]").forEach(button => button.classList.toggle("active", button.dataset.readerTheme === state.readerSettings.theme));
    updateAudioStatus();
  }

  function setReaderDisplayMode(mode) {
    if (mode === "text") {
      if (!readerPages.length) {
        showToast("В этом документе нет текстового слоя для озвучивания.");
        return;
      }
      readerDisplayMode = "text";
      document.getElementById("reader-paper").dataset.renderMode = "text";
      document.getElementById("reader-audio").classList.remove("hidden");
      document.getElementById("reader-mode-read").classList.remove("active");
      document.getElementById("reader-mode-listen").classList.add("active");
      renderReader();
      return;
    }

    stopSpeech();
    document.getElementById("reader-audio").classList.add("hidden");
    document.getElementById("reader-mode-read").classList.add("active");
    document.getElementById("reader-mode-listen").classList.remove("active");
    document.getElementById("reader-toc").hidden = true;
    document.getElementById("reader-settings").hidden = true;
    if (!readerBinaryFormat) {
      readerDisplayMode = "text";
      renderReader();
      return;
    }

    const saved = state.readerProgress[selectedBook.id] || {};
    if (readerBinaryFormat === "PDF") {
      const percent = readerText.length ? getReaderLocation(selectedBook.id).offset / readerText.length : 0;
      const pageIndex = readerPages.length
        ? Math.round(percent * Math.max(0, readerPdfDocument.numPages - 1))
        : readerPdfPageIndex;
      renderPdfReaderPage(pageIndex).catch(showReaderRenderError);
      return;
    }
    readerDisplayMode = "binary";
    document.getElementById("reader-paper").dataset.renderMode = "epub";
    const offset = getReaderLocation(selectedBook.id).offset;
    const percentage = readerText.length ? offset / readerText.length : 0;
    const cfi = readerEpubBook?.locations?.cfiFromPercentage?.(percentage) || saved.cfi;
    if (cfi) readerEpubRendition.display(cfi).catch(showReaderRenderError);
    else renderEpubReaderState();
  }

  function getEpubActivityPageNumber() {
    const location = readerEpubLocation?.start;
    if (!location) return 1;
    return Math.max(1, Number(location.displayed?.page) || 1);
  }

  function setReaderPageElements(pageNumber, pageCount, chapterLabel, percent) {
    const safePageCount = Math.max(1, Number(pageCount) || 1);
    const safePageNumber = Math.max(1, Math.min(Number(pageNumber) || 1, safePageCount));
    const boundedPercent = Math.max(0, Math.min(100, Number(percent) || 0));
    document.getElementById("reader-chapter-status").textContent = chapterLabel;
    document.getElementById("reader-page-input").value = safePageNumber;
    document.getElementById("reader-page-input").max = safePageCount;
    document.getElementById("reader-page-status").textContent = `из ${safePageCount}`;
    document.getElementById("reader-progress-fill").style.width = `${boundedPercent}%`;
    document.getElementById("reader-progress-label").textContent = `${Math.round(boundedPercent)}% прочитано`;
    document.getElementById("reader-prev").disabled = safePageNumber <= 1;
    document.getElementById("reader-next").disabled = safePageNumber >= safePageCount;
  }

  function renderEpubReaderState() {
    const location = readerEpubLocation;
    if (!location?.start) return;
    const start = location.start;
    const displayed = start.displayed || {};
    const pageNumber = Number(displayed.page) || 1;
    const pageCount = Number(displayed.total) || pageNumber;
    const cfi = start.cfi || "";
    const sectionCount = Math.max(1, Number(readerEpubBook?.spine?.length) || 1);
    const sectionProgress = (pageNumber - 0.5) / Math.max(1, pageCount);
    const sectionIndex = Math.max(0, Number(start.index) || 0);
    const percent = ((sectionIndex + sectionProgress) / sectionCount) * 100;
    const chapter = readerEpubNavigation.find(item => item.href && start.href && item.href.split("#")[0] === start.href.split("#")[0]);
    document.getElementById("reader-book-title").textContent = selectedBook.title;
    document.getElementById("reader-chapter-status").textContent = chapter?.label || `Раздел ${Number(start.index) + 1 || 1}`;
    document.getElementById("reader-page-input").value = pageNumber;
    document.getElementById("reader-page-input").max = pageCount;
    document.getElementById("reader-page-status").textContent = `из ${pageCount}`;
    document.getElementById("reader-progress-fill").style.width = `${Math.max(0, Math.min(100, percent))}%`;
    document.getElementById("reader-progress-label").textContent = `${Math.round(percent)}% прочитано`;
    document.getElementById("reader-prev").disabled = false;
    document.getElementById("reader-next").disabled = false;
    document.getElementById("reader-source-note").textContent = readerDocument?.format
      ? `ИМПОРТИРОВАНО · ${readerDocument.format}`
      : "ЭЛЕКТРОННАЯ КНИГА · EPUB";
    document.getElementById("reader-chapter-title").hidden = true;
    document.getElementById("reader-page-text").hidden = true;
    document.getElementById("reader-epub").hidden = false;
    document.getElementById("reader-pdf").hidden = true;
    const storedBookmarks = Array.isArray(state.readerBookmarks[selectedBook.id]) ? state.readerBookmarks[selectedBook.id] : [];
    const bookmarks = storedBookmarks.filter(mark => readerBinaryFormat === "PDF"
      ? Number.isInteger(mark?.pageIndex)
      : typeof mark?.cfi === "string");
    const bookmarkButton = document.getElementById("reader-bookmark");
    const isBookmarked = bookmarks.some(mark => mark && mark.cfi === cfi);
    bookmarkButton.textContent = isBookmarked ? "✓ Закладка добавлена" : "＋ Закладка";
    bookmarkButton.setAttribute("aria-pressed", String(isBookmarked));
    document.getElementById("reader-toc-toggle").disabled = !readerEpubNavigation.length;
    renderBinaryReaderNavigation();
    const pageNumberForActivity = getEpubActivityPageNumber();
    updateReaderActivityPage(pageNumberForActivity, Number(start.index) || 0);
    if (selectedBook && cfi) {
      state.readerProgress[selectedBook.id] = {
        ...(state.readerProgress[selectedBook.id] || {}),
        offset: Math.round(Math.max(0, Math.min(1, percent / 100)) * readerText.length),
        cfi,
        pageNumber,
        pageCount,
        percent: Math.round(percent),
        format: "EPUB"
      };
      saveState();
    }
  }

  function updateReaderActivityPage(pageNumber, sectionIndex = null) {
    if (!readerClockRunning || !selectedBook) return;
    const pageKey = sectionIndex === null
      ? `${selectedBook.id}:${pageNumber}`
      : `${selectedBook.id}:${pageNumber}:${sectionIndex}`;
    if (readerCurrentPageKey === pageKey) return;
    flushReaderActivity();
    finishReaderPage();
    readerCurrentPageKey = pageKey;
    readerPageActiveMs = 0;
  }

  function renderBinaryReaderNavigation() {
    const chapterList = document.getElementById("reader-chapter-list");
    const bookmarkList = document.getElementById("reader-bookmark-list");
    chapterList.replaceChildren();
    const entries = readerBinaryFormat === "PDF"
      ? (readerDocument?.pdfOutline || []).map(item => ({ ...item, pageIndex: item.pageIndex }))
      : readerEpubNavigation;
    entries.forEach((entry, index) => {
      const button = document.createElement("button");
      button.className = "reader-toc-link";
      button.type = "button";
      button.style.setProperty("--reader-toc-depth", String(Math.min(5, Number(entry.depth) || 0)));
      const number = document.createElement("span");
      number.textContent = String(index + 1).padStart(2, "0");
      const title = document.createElement("span");
      title.textContent = entry.label || entry.title;
      button.append(number, title);
      if (readerBinaryFormat === "PDF") {
        button.addEventListener("click", () => {
          renderPdfReaderPage(entry.pageIndex).catch(showReaderRenderError);
          document.getElementById("reader-toc").hidden = true;
        });
      } else {
        button.addEventListener("click", () => {
          readerEpubRendition.display(entry.href).catch(showReaderRenderError);
          document.getElementById("reader-toc").hidden = true;
        });
      }
      chapterList.append(button);
    });

    const storedBookmarks = Array.isArray(state.readerBookmarks[selectedBook.id]) ? state.readerBookmarks[selectedBook.id] : [];
    const bookmarks = storedBookmarks.filter(mark => readerBinaryFormat === "PDF"
      ? Number.isInteger(mark?.pageIndex)
      : typeof mark?.cfi === "string");
    bookmarkList.replaceChildren();
    bookmarks.forEach((mark, index) => {
      const button = document.createElement("button");
      button.className = "reader-bookmark-link";
      button.type = "button";
      const label = document.createElement("span");
      const pageNumber = readerBinaryFormat === "PDF" ? Number(mark.pageIndex) + 1 : Number(mark.pageNumber) || index + 1;
      label.textContent = `Страница ${pageNumber}`;
      const arrow = document.createElement("i");
      arrow.textContent = "→";
      button.append(label, arrow);
      button.addEventListener("click", () => {
        if (readerBinaryFormat === "PDF") renderPdfReaderPage(mark.pageIndex).catch(showReaderRenderError);
        else readerEpubRendition.display(mark.cfi).catch(showReaderRenderError);
      });
      bookmarkList.append(button);
    });
    if (!bookmarks.length) {
      const empty = document.createElement("p");
      empty.className = "reader-empty-note";
      empty.textContent = "Добавленные закладки появятся здесь.";
      bookmarkList.append(empty);
    }
  }

  function showReaderRenderError(error) {
    console.error("BOOKLY: ошибка отрисовки книги.", error);
    showToast(error instanceof Error ? error.message : "Не удалось отобразить страницу книги.");
  }

  function saveBinaryReaderProgress(progress) {
    if (!selectedBook) return;
    state.readerProgress[selectedBook.id] = {
      ...(state.readerProgress[selectedBook.id] || {}),
      ...progress
    };
    saveState();
  }

  async function renderPdfReaderPage(pageIndex) {
    if (!readerPdfDocument || !selectedBook || pageIndex < 0 || pageIndex >= readerPdfDocument.numPages) return;
    const renderToken = ++readerBinaryRenderToken;
    if (readerPdfRenderTask) readerPdfRenderTask.cancel();
    readerDisplayMode = "binary";
    document.getElementById("reader-paper").dataset.renderMode = "pdf";
    document.getElementById("reader-pdf").hidden = false;
    document.getElementById("reader-page-text").hidden = true;
    const page = await readerPdfDocument.getPage(pageIndex + 1);
    if (renderToken !== readerBinaryRenderToken) return;
    const container = document.getElementById("reader-pdf");
    const canvas = document.getElementById("reader-pdf-canvas");
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Браузер не смог создать холст для страницы PDF.");
    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(
      container.clientWidth / baseViewport.width,
      container.clientHeight / baseViewport.height
    );
    if (!Number.isFinite(scale) || scale <= 0) throw new Error("Не удалось определить размер страницы PDF.");
    const pixelRatio = window.devicePixelRatio || 1;
    const viewport = page.getViewport({ scale: scale * pixelRatio });
    const cssWidth = baseViewport.width * scale;
    const cssHeight = baseViewport.height * scale;
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;
    context.clearRect(0, 0, canvas.width, canvas.height);
    readerPdfPageIndex = pageIndex;
    const pageNumber = pageIndex + 1;
    const percent = pageNumber / readerPdfDocument.numPages * 100;
    document.getElementById("reader-book-title").textContent = selectedBook.title;
    document.getElementById("reader-source-note").textContent = readerDocument?.format
      ? `ИМПОРТИРОВАНО · ${readerDocument.format}`
      : "ЭЛЕКТРОННАЯ КНИГА · PDF";
    document.getElementById("reader-chapter-title").hidden = true;
    document.getElementById("reader-page-text").hidden = true;
    document.getElementById("reader-epub").hidden = true;
    document.getElementById("reader-pdf").hidden = false;
    document.getElementById("reader-toc-toggle").disabled = !(readerDocument?.pdfOutline?.length);
    setReaderPageElements(pageNumber, readerPdfDocument.numPages, "PDF · оригинальная страница", percent);
    const bookmarks = Array.isArray(state.readerBookmarks[selectedBook.id]) ? state.readerBookmarks[selectedBook.id] : [];
    const bookmarkButton = document.getElementById("reader-bookmark");
    const isBookmarked = bookmarks.some(mark => mark && mark.pageIndex === pageIndex);
    bookmarkButton.textContent = isBookmarked ? "✓ Закладка добавлена" : "＋ Закладка";
    bookmarkButton.setAttribute("aria-pressed", String(isBookmarked));
    renderBinaryReaderNavigation();
    updateReaderActivityPage(pageNumber);
    saveBinaryReaderProgress({
      offset: Math.round((pageIndex / Math.max(1, readerPdfDocument.numPages - 1)) * readerText.length),
      pageIndex,
      pageNumber,
      pageCount: readerPdfDocument.numPages,
      percent: Math.round(percent),
      format: "PDF"
    });
    readerPdfRenderTask = page.render({ canvasContext: context, viewport });
    try {
      await readerPdfRenderTask.promise;
    } catch (error) {
      if (error?.name !== "RenderingCancelledException") throw error;
    } finally {
      if (renderToken === readerBinaryRenderToken) readerPdfRenderTask = null;
    }
  }

  async function openPdfReader(documentRecord, loadToken) {
    const pdfjs = window.pdfjsLib;
    if (!pdfjs?.getDocument) throw new Error("Не загрузился локальный PDF.js-ридер.");
    const sourceData = documentRecord.sourceData;
    if (!(sourceData instanceof Uint8Array) || !sourceData.length) throw new Error("Для этой книги нет сохранённого PDF-файла.");
    const renderToken = ++readerBinaryRenderToken;
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("vendor/pdfjs/pdf.worker.min.js", document.baseURI).href;
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(sourceData), isEvalSupported: false });
    const pdfDocument = await loadingTask.promise;
    if (renderToken !== readerBinaryRenderToken || loadToken !== readerLoadToken) {
      await pdfDocument.destroy();
      return;
    }
    readerPdfDocument = pdfDocument;
    readerDisplayMode = "binary";
    readerBinaryFormat = "PDF";
    document.getElementById("reader-pdf").hidden = false;
    document.getElementById("reader-paper").dataset.renderMode = "pdf";
    const saved = state.readerProgress[selectedBook.id];
    const savedPercent = readerText.length ? getReaderLocation(selectedBook.id).offset / readerText.length : 0;
    const pageIndex = Number.isInteger(saved?.pageIndex)
      ? saved.pageIndex
      : Math.round(savedPercent * Math.max(0, pdfDocument.numPages - 1));
    readerPdfPageIndex = Math.max(0, Math.min(pageIndex, readerPdfDocument.numPages - 1));
    readerPages = readerText ? paginateReaderText(readerText) : [];
    await renderPdfReaderPage(readerPdfPageIndex);
  }

  function flattenEpubNavigation(items, depth = 0, entries = []) {
    (items || []).forEach(item => {
      if (item.href && (item.label || item.href)) {
        entries.push({ href: item.href, label: normalizeImportedText(item.label || item.href), depth });
      }
      flattenEpubNavigation(item.subitems, depth + 1, entries);
    });
    return entries;
  }

  function applyEpubReaderSettings() {
    const themes = readerEpubRendition?.themes;
    if (!themes) return;
    themes.fontSize(`${state.readerSettings.fontSize}px`);
    themes.override("line-height", String(state.readerSettings.lineHeight));
    const colors = state.readerSettings.theme === "dark"
      ? { color: "#e4e0d6", "background-color": "#242522" }
      : state.readerSettings.theme === "paper"
        ? { color: "#282821", "background-color": "#f1eadb" }
        : { color: "#282821", "background-color": "#fffefa" };
    Object.entries(colors).forEach(([property, value]) => themes.override(property, value));
  }

  async function openEpubReader(documentRecord, loadToken) {
    if (!window.ePub || !window.JSZip) throw new Error("Не загрузились локальные библиотеки для EPUB.");
    const sourceData = documentRecord.sourceData;
    if (!(sourceData instanceof Uint8Array) || !sourceData.length) throw new Error("Для этой книги нет сохранённого EPUB-файла.");
    const binary = sourceData.buffer.slice(sourceData.byteOffset, sourceData.byteOffset + sourceData.byteLength);
    const renderToken = ++readerBinaryRenderToken;
    const book = window.ePub(binary);
    readerEpubBook = book;
    await book.ready;
    const navigation = flattenEpubNavigation((await book.loaded.navigation).toc);
    if (renderToken !== readerBinaryRenderToken || loadToken !== readerLoadToken) {
      await book.destroy();
      return;
    }
    readerEpubNavigation = navigation;
    const container = document.getElementById("reader-epub");
    container.hidden = false;
    const rendition = book.renderTo(container, {
      width: "100%",
      height: "100%",
      flow: "paginated",
      spread: "none",
      allowScriptedContent: false,
      allowPopups: false
    });
    readerEpubRendition = rendition;
    readerDisplayMode = "binary";
    readerBinaryFormat = "EPUB";
    document.getElementById("reader-paper").dataset.renderMode = "epub";
    applyEpubReaderSettings();
    rendition.on("relocated", location => {
      if (renderToken !== readerBinaryRenderToken || !location?.start) return;
      readerEpubLocation = location;
      renderEpubReaderState();
    });
    const savedCfi = state.readerProgress[selectedBook.id]?.cfi;
    await rendition.display(typeof savedCfi === "string" ? savedCfi : undefined);
    if (renderToken !== readerBinaryRenderToken || loadToken !== readerLoadToken) {
      rendition.destroy();
      await book.destroy();
    }
  }

  async function jumpToEpubPage(pageNumber) {
    const location = readerEpubLocation;
    if (!location?.start || !readerEpubRendition) return;
    const sectionIndex = Number(location.start.index);
    const currentPage = Number(location.start.displayed?.page) || 1;
    const pageCount = Number(location.start.displayed?.total) || currentPage;
    if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > pageCount) {
      showToast(`Укажи страницу от 1 до ${pageCount}.`);
      return;
    }
    if (pageNumber < currentPage) {
      const section = readerEpubBook.spine.get(sectionIndex);
      await readerEpubRendition.display(section.href);
    }
    const startPage = pageNumber < currentPage ? 1 : currentPage;
    for (let page = startPage; page < pageNumber; page += 1) await readerEpubRendition.next();
  }

  function saveReaderLocation(pageIndex) {
    const page = readerPages[pageIndex];
    if (!page || !selectedBook) return;
    flushReaderActivity();
    finishReaderPage();
    readerCurrentPageKey = "";
    state.readerProgress[selectedBook.id] = {
      ...(state.readerProgress[selectedBook.id] || {}),
      ...createReaderProgress(pageIndex)
    };
    saveState();
  }

  function goToReaderPage(pageIndex) {
    if (readerDisplayMode === "binary" && readerBinaryFormat === "PDF") {
      renderPdfReaderPage(pageIndex).catch(showReaderRenderError);
      return;
    }
    if (!Number.isInteger(pageIndex) || pageIndex < 0 || pageIndex >= readerPages.length) return;
    stopSpeech();
    saveReaderLocation(pageIndex);
    renderReader();
  }

  function getBookReaderText(book) {
    const suppliedTexts = window.BOOKLY_READER_TEXTS;
    const suppliedText = suppliedTexts && typeof suppliedTexts === "object" ? suppliedTexts[book.id] : "";
    const source = typeof book.fullText === "string" ? book.fullText : typeof suppliedText === "string" ? suppliedText : "";
    return source.replace(/\r\n?/g, "\n");
  }

  function getReaderDocumentKey(bookId) {
    return `${readingStatsUserKey(activeAccount)}:${bookId}`;
  }

  function openReaderDatabase() {
    if (readerDatabasePromise) return readerDatabasePromise;
    if (!window.indexedDB) throw new Error("Это браузер не поддерживает локальную библиотеку IndexedDB.");
    const opening = new Promise((resolve, reject) => {
      const request = window.indexedDB.open(READER_DATABASE_NAME, READER_DATABASE_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(READER_DOCUMENT_STORE)) {
          database.createObjectStore(READER_DOCUMENT_STORE, { keyPath: "key" });
        }
      };
      request.onsuccess = () => {
        const database = request.result;
        database.onversionchange = () => database.close();
        resolve(database);
      };
      request.onerror = () => reject(request.error || new Error("Не удалось открыть локальную библиотеку."));
      request.onblocked = () => reject(new Error("Обновление локальной библиотеки заблокировано другой вкладкой BOOKLY."));
    });
    readerDatabasePromise = opening.catch(error => {
      readerDatabasePromise = null;
      throw error;
    });
    return readerDatabasePromise;
  }

  async function getStoredReaderDocument(bookId) {
    const database = await openReaderDatabase();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(READER_DOCUMENT_STORE, "readonly");
      const request = transaction.objectStore(READER_DOCUMENT_STORE).get(getReaderDocumentKey(bookId));
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("Не удалось прочитать книгу из локальной библиотеки."));
      transaction.onabort = () => reject(transaction.error || new Error("Чтение локальной библиотеки было прервано."));
    });
  }

  async function saveReaderDocument(documentRecord) {
    const database = await openReaderDatabase();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(READER_DOCUMENT_STORE, "readwrite");
      transaction.objectStore(READER_DOCUMENT_STORE).put(documentRecord);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error || new Error("Не удалось сохранить книгу в локальной библиотеке."));
      transaction.onabort = () => reject(transaction.error || new Error("Сохранение книги было прервано."));
    });
  }

  function normalizeImportedText(text) {
    return String(text).replace(/^\uFEFF/, "").replace(/\u0000/g, "").replace(/\r\n?/g, "\n").trim();
  }

  function splitRecognizedTextChapters(text, defaultTitle) {
    const source = normalizeImportedText(text);
    if (!source) return [];
    const matches = [...source.matchAll(/^[ \t]*(?:глава|chapter|часть|part)[ \t]+.+$/gim)];
    if (!matches.length) return [{ title: defaultTitle || "Полный текст", text: source }];

    const chapters = [];
    if (matches[0].index > 0) {
      const introduction = source.slice(0, matches[0].index).trim();
      if (introduction) chapters.push({ title: "Без заголовка", text: introduction });
    }
    matches.forEach((match, index) => {
      const end = matches[index + 1]?.index ?? source.length;
      const chapterText = source.slice(match.index, end).trim();
      if (chapterText) chapters.push({ title: match[0].trim(), text: chapterText });
    });
    return chapters.length ? chapters : [{ title: defaultTitle || "Полный текст", text: source }];
  }

  function createReaderDocument(book, sourceFile, format, chapters, sourceData, metadata = {}) {
    const sourceChapters = chapters
      .filter(chapter => chapter && typeof chapter.text === "string" && chapter.text.trim())
      .map(chapter => ({ title: String(chapter.title || "").trim() || "Без заголовка", text: normalizeImportedText(chapter.text) }));
    const sourceBytes = sourceData instanceof Uint8Array
      ? new Uint8Array(sourceData)
      : sourceData instanceof ArrayBuffer ? new Uint8Array(sourceData) : null;
    const canReadBinaryOnlyBook = ["EPUB", "PDF"].includes(metadata.sourceFormat) && sourceBytes?.length > 0;
    if (!sourceChapters.length && !canReadBinaryOnlyBook) throw new Error("В файле не найден читаемый текст.");

    let text = "";
    const indexedChapters = sourceChapters.map((chapter, index) => {
      const startOffset = text.length;
      text += chapter.text;
      if (index < sourceChapters.length - 1) text += "\n\n";
      return { title: chapter.title, startOffset, endOffset: text.length };
    });
    if (!text.trim() && !canReadBinaryOnlyBook) throw new Error("В файле не найден читаемый текст.");
    const ownerId = readingStatsUserKey(activeAccount);
    return {
      key: `${ownerId}:${book.id}`,
      ownerId,
      bookId: book.id,
      title: book.title,
      sourceFile,
      format,
      sourceFormat: metadata.sourceFormat || "",
      sourceData: sourceBytes,
      pdfPageCount: metadata.pdfPageCount || 0,
      pdfOutline: Array.isArray(metadata.pdfOutline) ? metadata.pdfOutline : [],
      importedAt: new Date().toISOString(),
      text,
      chapters: indexedChapters
    };
  }

  function validateReaderDocument(documentRecord, bookId) {
    if (!documentRecord) return null;
    const hasText = typeof documentRecord.text === "string";
    const sourceData = documentRecord.sourceData instanceof Uint8Array
      ? documentRecord.sourceData
      : documentRecord.sourceData instanceof ArrayBuffer ? new Uint8Array(documentRecord.sourceData) : null;
    const hasBinaryOnlyContent = ["EPUB", "PDF"].includes(documentRecord.sourceFormat) && sourceData?.length > 0;
    let expectedOffset = 0;
    const chaptersAreValid = hasText && Array.isArray(documentRecord.chapters) && documentRecord.chapters.every(chapter => {
      const valid = chapter &&
        typeof chapter.title === "string" &&
        Number.isInteger(chapter.startOffset) &&
        Number.isInteger(chapter.endOffset) &&
        chapter.startOffset === expectedOffset &&
        chapter.endOffset > chapter.startOffset &&
        chapter.endOffset <= documentRecord.text.length;
      if (valid) expectedOffset = chapter.endOffset;
      return valid;
    }) && (documentRecord.chapters.length > 0 || hasBinaryOnlyContent);
    if (
      documentRecord.bookId !== bookId ||
      documentRecord.ownerId !== readingStatsUserKey(activeAccount) ||
      !hasText ||
      !chaptersAreValid ||
      expectedOffset !== documentRecord.text.length
    ) {
      throw new Error("Сохранённая книга повреждена или принадлежит другому аккаунту.");
    }
    if (sourceData) documentRecord.sourceData = sourceData;
    return documentRecord;
  }

  function decodeUtf8(bytes, label) {
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch (error) {
      throw new Error(`${label}: текст имеет некорректную кодировку UTF-8.`);
    }
  }

  function decodeTextFile(bytes) {
    if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder("utf-16le", { fatal: true }).decode(bytes);
    if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder("utf-16be", { fatal: true }).decode(bytes);
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      try {
        return new TextDecoder("windows-1251").decode(bytes);
      } catch (error) {
        throw new Error("Не удалось определить кодировку TXT. Сохраните файл в UTF-8 и повторите импорт.");
      }
    }
  }

  function getEpubArchivePath(basePath, href) {
    if (!href) return "";
    const origin = "https://bookly-epub.invalid";
    const base = new URL(basePath || "/", `${origin}/`);
    const resolved = new URL(href, base);
    if (resolved.origin !== origin) return "";
    return decodeURIComponent(resolved.pathname).replace(/^\/+/, "");
  }

  function parseEpubXml(source, label) {
    const documentNode = new DOMParser().parseFromString(source, "application/xml");
    if (documentNode.querySelector("parsererror")) throw new Error(`EPUB: не удалось прочитать ${label}.`);
    return documentNode;
  }

  function validateEpubArchive(bytes) {
    if (bytes.length < 22) throw new Error("Файл не является корректным EPUB/ZIP-архивом.");
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const firstCandidate = Math.max(0, bytes.length - 22 - 0xffff);
    let endRecord = -1;
    for (let offset = bytes.length - 22; offset >= firstCandidate; offset -= 1) {
      if (view.getUint32(offset, true) === 0x06054b50) {
        endRecord = offset;
        break;
      }
    }
    if (endRecord < 0) throw new Error("EPUB: не найдена таблица ZIP-архива.");

    const diskNumber = view.getUint16(endRecord + 4, true);
    const directoryDisk = view.getUint16(endRecord + 6, true);
    const diskEntries = view.getUint16(endRecord + 8, true);
    const entryCount = view.getUint16(endRecord + 10, true);
    const directorySize = view.getUint32(endRecord + 12, true);
    const directoryOffset = view.getUint32(endRecord + 16, true);
    if (diskNumber || directoryDisk || diskEntries !== entryCount) {
      throw new Error("EPUB: многотомные ZIP-архивы не поддерживаются.");
    }
    if (entryCount === 0xffff || directorySize === 0xffffffff || directoryOffset === 0xffffffff) {
      throw new Error("EPUB: ZIP64-архивы больше 4 ГБ не поддерживаются.");
    }
    if (entryCount > 20000 || directoryOffset + directorySize > endRecord) {
      throw new Error("EPUB: структура ZIP-архива некорректна или слишком велика.");
    }

    let offset = directoryOffset;
    let expandedBytes = 0;
    for (let index = 0; index < entryCount; index += 1) {
      if (offset + 46 > bytes.length || view.getUint32(offset, true) !== 0x02014b50) {
        throw new Error("EPUB: повреждена таблица файлов ZIP-архива.");
      }
      const flags = view.getUint16(offset + 8, true);
      const compression = view.getUint16(offset + 10, true);
      const expandedSize = view.getUint32(offset + 24, true);
      const filenameLength = view.getUint16(offset + 28, true);
      const extraLength = view.getUint16(offset + 30, true);
      const commentLength = view.getUint16(offset + 32, true);
      if (flags & 1) throw new Error("EPUB зашифрован или защищён DRM; BOOKLY не обходит защиту.");
      if (compression !== 0 && compression !== 8) throw new Error("EPUB использует неподдерживаемый метод сжатия.");
      if (expandedSize === 0xffffffff) throw new Error("EPUB: ZIP64-архивы больше 4 ГБ не поддерживаются.");
      expandedBytes += expandedSize;
      if (expandedBytes > MAX_EPUB_EXPANDED_BYTES) {
        throw new Error("Распакованный EPUB превышает безопасный предел 250 МБ.");
      }
      offset += 46 + filenameLength + extraLength + commentLength;
    }
    if (offset > directoryOffset + directorySize) throw new Error("EPUB: таблица ZIP-архива повреждена.");
  }

  function epubNavigationTitles(archive, packagePath, manifest, spine) {
    const titles = {};
    const navItem = manifest.find(item => item.properties.split(/\s+/).includes("nav"));
    if (navItem) {
      const navPath = getEpubArchivePath(packagePath, navItem.href);
      const navBytes = archive[navPath];
      if (navBytes) {
        const navDocument = new DOMParser().parseFromString(decodeUtf8(navBytes, "EPUB navigation"), "text/html");
        navDocument.querySelectorAll("a[href]").forEach(link => {
          const path = getEpubArchivePath(navPath, link.getAttribute("href"));
          const title = normalizeImportedText(link.textContent || "");
          if (path && title && !titles[path]) titles[path] = title;
        });
      }
    }

    const tocId = spine.getAttribute("toc");
    const ncxItem = manifest.find(item => item.id === tocId) || manifest.find(item => item.mediaType === "application/x-dtbncx+xml");
    if (!ncxItem) return titles;
    const ncxPath = getEpubArchivePath(packagePath, ncxItem.href);
    const ncxBytes = archive[ncxPath];
    if (!ncxBytes) return titles;
    const ncx = parseEpubXml(decodeUtf8(ncxBytes, "EPUB navigation"), "оглавление NCX");
    Array.from(ncx.getElementsByTagNameNS("*", "navPoint")).forEach(point => {
      const source = point.getElementsByTagNameNS("*", "content")[0]?.getAttribute("src");
      const title = normalizeImportedText(point.getElementsByTagNameNS("*", "text")[0]?.textContent || "");
      const path = getEpubArchivePath(ncxPath, source);
      if (path && title && !titles[path]) titles[path] = title;
    });
    return titles;
  }

  function extractEpubChapter(source, label) {
    const documentNode = new DOMParser().parseFromString(source, "text/html");
    const body = documentNode.body;
    if (!body) throw new Error(`EPUB: пустая глава ${label}.`);
    body.querySelectorAll("script,style,noscript,template,nav").forEach(element => element.remove());
    const heading = normalizeImportedText(body.querySelector("h1,h2,h3,h4,h5,h6")?.textContent || "");
    const blockSelector = "h1,h2,h3,h4,h5,h6,p,blockquote,pre,li";
    const blocks = Array.from(body.querySelectorAll(blockSelector))
      .filter(element => !element.parentElement?.closest(blockSelector))
      .map(element => normalizeImportedText(element.textContent || ""))
      .filter(Boolean);
    const text = blocks.length ? blocks.join("\n\n") : normalizeImportedText(body.textContent || "");
    return { title: heading, text };
  }

  function parseEpubFile(bytes) {
    if (!window.fflate?.unzipSync) throw new Error("Не загрузился локальный EPUB-парсер.");
    validateEpubArchive(bytes);
    const archive = window.fflate.unzipSync(bytes);
    const containerBytes = archive["META-INF/container.xml"];
    if (!containerBytes) throw new Error("EPUB: отсутствует META-INF/container.xml.");
    const container = parseEpubXml(decodeUtf8(containerBytes, "EPUB container"), "контейнер");
    const rootfile = container.getElementsByTagNameNS("*", "rootfile")[0];
    const packagePath = getEpubArchivePath("", rootfile?.getAttribute("full-path") || "");
    if (!packagePath || !archive[packagePath]) throw new Error("EPUB: не найден основной OPF-файл.");
    const packageDocument = parseEpubXml(decodeUtf8(archive[packagePath], "EPUB package"), "OPF-файл");
    const manifest = Array.from(packageDocument.getElementsByTagNameNS("*", "item")).map(item => ({
      id: item.getAttribute("id") || "",
      href: item.getAttribute("href") || "",
      mediaType: item.getAttribute("media-type") || "",
      properties: item.getAttribute("properties") || ""
    }));
    const spine = packageDocument.getElementsByTagNameNS("*", "spine")[0];
    if (!spine) throw new Error("EPUB: в OPF-файле отсутствует порядок чтения spine.");

    const encryptionBytes = archive["META-INF/encryption.xml"];
    if (encryptionBytes) {
      const encryption = parseEpubXml(decodeUtf8(encryptionBytes, "EPUB encryption"), "описание шифрования");
      const algorithms = Array.from(encryption.getElementsByTagNameNS("*", "EncryptionMethod"))
        .map(method => method.getAttribute("Algorithm") || "");
      if (algorithms.some(algorithm => !/idpf\.org\/2008\/embedding|ns\.adobe\.com\/pdf\/enc#RC/i.test(algorithm))) {
        throw new Error("EPUB содержит DRM или зашифрованный текст; BOOKLY не обходит защиту.");
      }
    }

    const navigation = epubNavigationTitles(archive, packagePath, manifest, spine);
    const manifestById = new Map(manifest.map(item => [item.id, item]));
    const chapters = [];
    Array.from(spine.getElementsByTagNameNS("*", "itemref")).forEach((reference, index) => {
      const item = manifestById.get(reference.getAttribute("idref") || "");
      if (!item || item.properties.split(/\s+/).includes("nav")) return;
      if (!/application\/xhtml\+xml|text\/html/i.test(item.mediaType)) return;
      const chapterPath = getEpubArchivePath(packagePath, item.href);
      const chapterBytes = archive[chapterPath];
      if (!chapterBytes) throw new Error(`EPUB: не найден файл главы ${item.href}.`);
      const extracted = extractEpubChapter(decodeUtf8(chapterBytes, `глава ${index + 1}`), item.href);
      if (!extracted.text) return;
      const title = navigation[chapterPath] || extracted.title || "Без заголовка";
      const recognized = splitRecognizedTextChapters(extracted.text, title);
      chapters.push(...recognized);
    });
    return chapters;
  }

  async function parsePdfFile(bytes) {
    const pdfjs = window.pdfjsLib;
    if (!pdfjs?.getDocument) throw new Error("Не загрузился локальный PDF.js-парсер.");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("vendor/pdfjs/pdf.worker.min.js", document.baseURI).href;
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(bytes), isEvalSupported: false });
    let pdfDocument;
    try {
      pdfDocument = await loadingTask.promise;
      const pageTexts = [];
      for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber += 1) {
        const page = await pdfDocument.getPage(pageNumber);
        const content = await page.getTextContent();
        const lines = [];
        let line = "";
        content.items.forEach(item => {
          if (typeof item.str !== "string") return;
          line += item.str;
          if (item.hasEOL) {
            if (line.trim()) lines.push(line.trim());
            line = "";
          } else {
            line += " ";
          }
        });
        if (line.trim()) lines.push(line.trim());
        const pageText = lines.join("\n").trim();
        if (pageText) pageTexts.push(pageText);
      }
      const text = pageTexts.join("\n\n");
      let outline = [];
      try {
        outline = await getPdfOutline(pdfDocument);
      } catch (error) {
        console.warn("BOOKLY: не удалось прочитать содержание PDF.", error);
      }
      return {
        chapters: text.trim() ? splitRecognizedTextChapters(text, "Полный текст") : [],
        pageCount: pdfDocument.numPages,
        outline
      };
    } catch (error) {
      if (error?.name === "PasswordException") throw new Error("PDF защищён паролем; импорт защищённых файлов не поддерживается.");
      throw new Error(`Не удалось извлечь текст PDF: ${error instanceof Error ? error.message : "неизвестная ошибка"}`);
    } finally {
      if (pdfDocument) await pdfDocument.destroy();
      else await loadingTask.destroy();
    }
  }

  async function getPdfOutline(pdfDocument) {
    const outline = await pdfDocument.getOutline();
    const entries = [];
    async function addEntries(items, depth) {
      for (const item of items || []) {
        let destination = item.dest;
        if (typeof destination === "string") destination = await pdfDocument.getDestination(destination);
        let pageIndex = -1;
        if (Array.isArray(destination) && destination[0]) {
          pageIndex = Number.isInteger(destination[0])
            ? destination[0]
            : await pdfDocument.getPageIndex(destination[0]);
        }
        const title = normalizeImportedText(item.title || "");
        if (title && pageIndex >= 0 && pageIndex < pdfDocument.numPages) {
          entries.push({ title, pageIndex, depth });
        }
        await addEntries(item.items, depth + 1);
      }
    }
    await addEntries(outline, 0);
    return entries;
  }

  async function parseReaderUpload(file, book) {
    if (!file || !file.name) throw new Error("Не выбран файл книги.");
    if (!file.size) throw new Error("Выбранный файл пуст.");
    if (file.size > MAX_READER_UPLOAD_BYTES) throw new Error("Размер файла превышает 100 МБ.");
    const format = file.name.split(".").pop().toLocaleLowerCase("en-US");
    if (!["epub", "txt", "pdf"].includes(format)) throw new Error("Поддерживаются только файлы EPUB, TXT и PDF.");
    const bytes = new Uint8Array(await file.arrayBuffer());
    let chapters;
    let metadata = { sourceFormat: format.toUpperCase() };
    if (format === "txt") {
      chapters = splitRecognizedTextChapters(decodeTextFile(bytes), "Полный текст");
    } else if (format === "epub") {
      chapters = parseEpubFile(bytes);
    } else {
      const pdf = await parsePdfFile(bytes);
      chapters = pdf.chapters;
      metadata = { ...metadata, pdfPageCount: pdf.pageCount, pdfOutline: pdf.outline };
    }
    return createReaderDocument(book, file.name, format.toUpperCase(), chapters, bytes, metadata);
  }

  function repaginateReaderAtOffset(offset) {
    if (!selectedBook || !readerText) return;
    flushReaderActivity();
    finishReaderPage();
    readerPages = paginateReaderText(readerText);
    readerCurrentPageKey = "";
    readerPageActiveMs = 0;
    const pageIndex = getReaderPageIndexForOffset(offset);
    if (readerPages[pageIndex]) state.readerProgress[selectedBook.id] = createReaderProgress(pageIndex);
    saveState();
    renderReader();
  }

  function scheduleReaderRepagination() {
    if (!selectedBook || document.getElementById("reader-screen").hidden) return;
    if (readerDisplayMode === "binary") {
      if (readerBinaryFormat === "EPUB" && readerEpubRendition) {
        Promise.resolve(readerEpubRendition.resize()).catch(showReaderRenderError);
      } else if (readerBinaryFormat === "PDF" && readerPdfDocument) {
        renderPdfReaderPage(readerPdfPageIndex).catch(showReaderRenderError);
      }
      return;
    }
    if (!readerText) return;
    const bookId = selectedBook.id;
    const offset = getReaderLocation(selectedBook.id).offset;
    if (readerLayoutTimer) clearTimeout(readerLayoutTimer);
    readerLayoutTimer = setTimeout(() => {
      readerLayoutTimer = null;
      if (!document.getElementById("reader-screen").hidden && selectedBook?.id === bookId) repaginateReaderAtOffset(offset);
    }, 120);
  }

  async function openReader(bookId, mode) {
    const book = getBook(bookId);
    if (!book) return;
    if (readerSourceController) readerSourceController.abort();
    readerSourceController = null;
    if (gutenbergSearchController) gutenbergSearchController.abort();
    gutenbergSearchController = null;
    pendingGutenbergImport = null;
    gutenbergSearchItems = [];
    gutenbergVisibleCount = 0;
    gutenbergDetailsLoading = false;
    document.getElementById("gutenberg-results").innerHTML = "";
    document.getElementById("gutenberg-search-status").textContent = "";
    document.getElementById("gutenberg-more").hidden = true;
    const bookAliases = getGutenbergBookAliases(book);
    const publicSourceQuery = `${bookAliases.titles[0]} ${bookAliases.authors[0]}`.trim();
    document.getElementById("gutenberg-search-query").value = publicSourceQuery;
    stopReaderActivity();
    disposeReaderBinary();
    const loadToken = ++readerLoadToken;
    selectedBook = book;
    state.selectedBookId = book.id;
    saveState();
    document.getElementById("app-shell").hidden = true;
    document.querySelector(".mobile-nav").hidden = true;
    document.getElementById("reader-screen").hidden = false;
    document.body.classList.add("reader-open");
    readerText = "";
    readerPages = [];
    readerChapters = [];
    readerDocument = null;
    readerBinaryFormat = "";
    readerDisplayMode = "text";
    const paper = document.getElementById("reader-paper");
    paper.dataset.theme = state.readerSettings.theme;
    paper.dataset.renderMode = "text";
    paper.style.setProperty("--reader-font-size", `${state.readerSettings.fontSize}px`);
    paper.style.setProperty("--reader-line-height", state.readerSettings.lineHeight);
    document.getElementById("reader-page-text").hidden = false;
    document.getElementById("reader-epub").hidden = true;
    document.getElementById("reader-pdf").hidden = true;
    document.getElementById("reader-book-title").textContent = book.title;
    document.getElementById("reader-unavailable").hidden = false;
    document.getElementById("reader-main").hidden = true;
    document.querySelector(".reader-top-actions").hidden = true;
    document.getElementById("reader-unavailable-heading").textContent = "Проверяю локальную библиотеку";
    document.getElementById("reader-unavailable-message").textContent = "Ищу импортированный текст книги на этом устройстве.";
    document.getElementById("reader-import-status").textContent = "";
    document.getElementById("reader-public-search").href =
      `https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(publicSourceQuery)}`;
    document.getElementById("reader-audio").classList.toggle("hidden", mode !== "listen");
    document.getElementById("reader-mode-read").classList.toggle("active", mode !== "listen");
    document.getElementById("reader-mode-listen").classList.toggle("active", mode === "listen");
    document.getElementById("reader-toc").hidden = true;
    document.getElementById("reader-settings").hidden = true;
    window.scrollTo({ top: 0 });

    try {
      let documentRecord = validateReaderDocument(await getStoredReaderDocument(book.id), book.id);
      if (loadToken !== readerLoadToken) return;
      if (!documentRecord) {
        document.getElementById("reader-unavailable-heading").textContent = "Ищу легальный источник";
        document.getElementById("reader-unavailable-message").textContent =
          "Проверяю точное совпадение в каталоге Project Gutenberg и статус прав перед загрузкой.";
        const sourceController = new AbortController();
        readerSourceController = sourceController;
        let lookupTimedOut = false;
        const lookupTimeout = setTimeout(() => {
          lookupTimedOut = true;
          sourceController.abort();
        }, READER_SOURCE_LOOKUP_TIMEOUT_MS);
        try {
          documentRecord = await findPublicDomainReaderDocument(book, sourceController.signal);
          if (loadToken !== readerLoadToken) return;
          if (documentRecord) {
            try {
              await saveReaderDocument(documentRecord);
            } catch (error) {
              console.error("BOOKLY: текст источника загружен, но не сохранился в локальной библиотеке.", error);
              showToast("Текст открыт, но не удалось сохранить его для следующего раза.");
            }
          } else {
            document.getElementById("reader-import-status").textContent =
              "Точное совпадение с подтверждёнными открытыми правами не найдено. Загрузите свой EPUB, TXT или PDF.";
          }
        } catch (error) {
          if (loadToken !== readerLoadToken) return;
          console.warn("BOOKLY: автоматический поиск открытого текста не удался.", error);
          document.getElementById("reader-import-status").textContent = lookupTimedOut
            ? "Проверка источника заняла слишком много времени. Можно загрузить файл или повторить поиск вручную."
            : `Не удалось проверить открытые источники: ${error instanceof Error ? error.message : "ошибка сети"}`;
        } finally {
          clearTimeout(lookupTimeout);
          if (readerSourceController === sourceController) readerSourceController = null;
        }
        const suppliedText = getBookReaderText(book);
        if (!documentRecord && suppliedText.trim()) {
          documentRecord = createReaderDocument(
            book,
            "",
            "BOOKLY",
            splitRecognizedTextChapters(suppliedText, "Полный текст")
          );
        }
      }

      readerDocument = documentRecord;
      document.getElementById("reader-unavailable").hidden = true;
      document.getElementById("reader-main").hidden = false;
      readerText = documentRecord?.text || "";
      readerChapters = documentRecord?.chapters || [];
      readerPages = readerText.trim() ? paginateReaderText(readerText) : [];
      const hasText = readerPages.length > 0;
      const sourceFormat = documentRecord?.sourceFormat;
      const hasBinaryBook = documentRecord?.sourceData instanceof Uint8Array &&
        ["EPUB", "PDF"].includes(sourceFormat);
      if (hasBinaryBook && sourceFormat === "EPUB" && (!window.ePub || !window.JSZip)) {
        throw new Error("Не загрузились локальные библиотеки для отображения EPUB.");
      }
      if (hasBinaryBook && sourceFormat === "PDF" && !window.pdfjsLib?.getDocument) {
        throw new Error("Не загрузился локальный PDF.js-ридер.");
      }
      const hasReadableBook = hasText || hasBinaryBook;
      document.getElementById("reader-unavailable").hidden = hasReadableBook;
      document.getElementById("reader-main").hidden = !hasReadableBook;
      document.querySelector(".reader-top-actions").hidden = !hasReadableBook;
      document.getElementById("reader-mode-listen").disabled = !hasText;

      if (hasReadableBook) {
        if (hasBinaryBook) {
          readerBinaryFormat = sourceFormat;
          readerDisplayMode = "binary";
          document.getElementById("reader-paper").dataset.renderMode = sourceFormat.toLowerCase();
          if (sourceFormat === "PDF") await openPdfReader(documentRecord, loadToken);
          else await openEpubReader(documentRecord, loadToken);
          if (loadToken !== readerLoadToken) return;
          if (mode === "listen" && hasText) setReaderDisplayMode("text");
        } else {
          readerBinaryFormat = "";
          readerDisplayMode = "text";
          document.getElementById("reader-paper").dataset.renderMode = "text";
          const location = getReaderLocation(book.id);
          state.readerProgress[book.id] = createReaderProgress(location.pageIndex);
          saveState();
          renderReader();
        }
        if (mode === "listen" && hasText) {
          document.getElementById("reader-audio").classList.remove("hidden");
          document.getElementById("reader-mode-read").classList.remove("active");
          document.getElementById("reader-mode-listen").classList.add("active");
        } else {
          document.getElementById("reader-audio").classList.add("hidden");
          document.getElementById("reader-mode-read").classList.add("active");
          document.getElementById("reader-mode-listen").classList.remove("active");
        }
        startReaderActivity();
        if (document.fonts?.ready) {
          document.fonts.ready.then(() => {
            if (!document.getElementById("reader-screen").hidden && selectedBook?.id === book.id && readerDisplayMode === "text") {
              repaginateReaderAtOffset(getReaderLocation(book.id).offset);
            }
          });
        }
      } else {
        document.getElementById("reader-paper").dataset.renderMode = "text";
        document.getElementById("reader-mode-listen").disabled = true;
        document.getElementById("reader-unavailable-heading").textContent = "Полный текст недоступен";
        document.getElementById("reader-unavailable-message").textContent =
          "Для этой книги нет сохранённого полного текста. Загрузите EPUB, TXT или PDF, на который у вас есть права, либо проверьте общественно доступную версию.";
        document.getElementById("reader-import-status").textContent =
          document.getElementById("reader-import-status").textContent ||
          "Файл обрабатывается в браузере и хранится только на этом устройстве.";
        readerCurrentPageKey = "";
        updateAudioStatus();
      }
    } catch (error) {
      if (loadToken !== readerLoadToken) return;
      console.error("BOOKLY: не удалось открыть локальную книгу.", error);
      disposeReaderBinary();
      readerBinaryFormat = "";
      readerDisplayMode = "text";
      document.getElementById("reader-unavailable-heading").textContent = "Не удалось открыть книгу";
      document.getElementById("reader-unavailable-message").textContent =
        error instanceof Error ? error.message : "Ошибка локального хранилища.";
      document.getElementById("reader-import-status").textContent =
        "Проверьте доступность хранилища браузера и попробуйте ещё раз.";
      document.getElementById("reader-unavailable").hidden = false;
      document.getElementById("reader-main").hidden = true;
      document.querySelector(".reader-top-actions").hidden = true;
    }
  }

  function isGutenbergHostUrl(value) {
    try {
      const url = new URL(value, GUTENBERG_ORIGIN);
      return url.protocol === "https:" && url.hostname === "www.gutenberg.org";
    } catch {
      return false;
    }
  }

  function isGutenbergUrl(value) {
    try {
      return isGutenbergHostUrl(value) && new URL(value, GUTENBERG_ORIGIN).pathname.startsWith("/ebooks/");
    } catch {
      return false;
    }
  }

  function parseGutenbergXml(source, label) {
    const parsed = new DOMParser().parseFromString(source, "application/xml");
    if (parsed.querySelector("parsererror")) throw new Error(`Project Gutenberg вернул некорректный ${label}.`);
    return parsed;
  }

  function formatGutenbergAuthor(value) {
    const name = String(value).replace(/,\s*\d{3,4}(?:-\d{3,4})?\.?\s*$/, "").trim();
    const parts = name.split(",").map(part => part.trim()).filter(Boolean);
    return parts.length === 2 ? `${parts[1]} ${parts[0]}` : name;
  }

  function parseGutenbergSearchFeed(source) {
    const atom = "http://www.w3.org/2005/Atom";
    const openSearch = "http://a9.com/-/opensearch/1.1/";
    const feed = parseGutenbergXml(source, "каталог");
    const entries = Array.from(feed.getElementsByTagNameNS(atom, "entry")).map(entry => {
      const title = entry.getElementsByTagNameNS(atom, "title")[0]?.textContent.trim() || "";
      const authorText = entry.getElementsByTagNameNS(atom, "content")[0]?.textContent.trim() || "";
      const author = /^\d[\d,.\s]*downloads$/i.test(authorText) ? "" : formatGutenbergAuthor(authorText);
      const idLink = Array.from(entry.getElementsByTagNameNS(atom, "link"))
        .find(link => link.getAttribute("rel") === "subsection" && link.getAttribute("type") === "application/atom+xml;profile=opds-catalog");
      const idUrl = new URL(idLink?.getAttribute("href") || "", GUTENBERG_ORIGIN);
      const idMatch = idUrl.pathname.match(/^\/ebooks\/(\d+)\.opds$/);
      if (!title || !idMatch || !isGutenbergUrl(idUrl.href)) return null;
      return {
        gutenbergId: Number(idMatch[1]),
        id: getGutenbergBookId(idMatch[1]),
        title,
        author: author || "Автор не указан",
        opdsUrl: idUrl.href,
        pageUrl: `${GUTENBERG_ORIGIN}/ebooks/${idMatch[1]}`,
        details: null,
        detailError: ""
      };
    }).filter(Boolean);
    const total = Number(feed.getElementsByTagNameNS(openSearch, "totalResults")[0]?.textContent);
    return { entries, total: Number.isFinite(total) ? total : entries.length };
  }

  function parseGutenbergBookFeed(source, item) {
    const atom = "http://www.w3.org/2005/Atom";
    const dcterms = "http://purl.org/dc/terms/";
    const feed = parseGutenbergXml(source, "карточку книги");
    const entries = Array.from(feed.getElementsByTagNameNS(atom, "entry"));
    const entry = entries.find(candidate => {
      const id = candidate.getElementsByTagNameNS(atom, "id")[0]?.textContent || "";
      return new URL(id, GUTENBERG_ORIGIN).pathname === `/ebooks/${item.gutenbergId}.bibrec`;
    }) || entries[0];
    if (!entry) throw new Error("В карточке Project Gutenberg отсутствуют данные о книге.");
    const entryContent = entry.getElementsByTagNameNS(atom, "content")[0];
    const contentText = entryContent?.textContent || "";
    const authorText = Array.from(entryContent?.getElementsByTagNameNS("http://www.w3.org/1999/xhtml", "p") || [])
      .map(paragraph => paragraph.textContent.trim())
      .find(paragraph => /^Author:/i.test(paragraph))
      || contentText.match(/Author:\s*([\s\S]*?)(?=Contributor:|Illustrator:|Translator:|EBook No\.:|Published:|$)/i)?.[1];
    const rights = entry.getElementsByTagNameNS(atom, "rights")[0]?.textContent.trim() || "";
    const languages = [...new Set(Array.from(entry.getElementsByTagNameNS(dcterms, "language"))
      .map(node => node.textContent.trim()).filter(Boolean))];
    const links = Array.from(entry.getElementsByTagNameNS(atom, "link"));
    const pageLink = Array.from(feed.getElementsByTagNameNS(atom, "link"))
      .find(link => link.getAttribute("rel") === "alternate" && link.getAttribute("type") === "text/html");
    const pageUrl = pageLink ? new URL(pageLink.getAttribute("href"), GUTENBERG_ORIGIN).href : item.pageUrl;
    if (!isGutenbergUrl(pageUrl)) throw new Error("Project Gutenberg вернул некорректную ссылку на книгу.");
    const acquisitions = links
      .filter(link => (link.getAttribute("rel") || "").includes("opds-spec.org/acquisition"))
      .map(link => {
        const url = new URL(link.getAttribute("href") || "", GUTENBERG_ORIGIN);
        const type = (link.getAttribute("type") || "").split(";")[0].trim().toLocaleLowerCase("en-US");
        if (!isGutenbergHostUrl(url.href)) return null;
        const kind = type === "application/epub+zip" ? "epub" : type === "text/plain" ? "txt" : "";
        let label = type;
        if (kind === "epub") label = /\.epub\.noimages(?:$|\?)/i.test(url.href) ? "EPUB без изображений" : "EPUB";
        else if (kind === "txt") label = "TXT";
        else if (type === "application/x-mobipocket-ebook") label = "Kindle";
        else if (type === "text/html" || type === "application/xhtml+xml") label = "HTML";
        return { url: url.href, type, kind, label };
      }).filter(Boolean);
    const rightsConfirmed = /public domain in the usa/i.test(rights);
    const supportedFormats = acquisitions.filter(format => format.kind);
    const preferredFormat = supportedFormats.find(format => format.kind === "epub" && /\.epub\.noimages(?:$|\?)/i.test(format.url))
      || supportedFormats.find(format => format.kind === "epub")
      || supportedFormats.find(format => format.kind === "txt")
      || null;
    return {
      author: formatGutenbergAuthor(authorText?.replace(/^Author:\s*/i, "").replace(/\s+/g, " ") || ""),
      rights,
      rightsConfirmed,
      languages,
      acquisitions,
      preferredFormat,
      pageUrl
    };
  }

  function normalizeGutenbergMatch(value) {
    return String(value || "")
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .toLocaleLowerCase("en-US")
      .replace(/&/g, "and")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  }

  function getGutenbergBookAliases(book) {
    const mapped = GUTENBERG_CATALOG_ALIASES[book.id];
    return mapped || { titles: [book.title], authors: [book.author] };
  }

  function matchesGutenbergBook(item, details, aliases) {
    const title = normalizeGutenbergMatch(item.title);
    const authorWords = new Set(normalizeGutenbergMatch(details.author).split(/\s+/).filter(Boolean));
    return aliases.titles.some(candidate => normalizeGutenbergMatch(candidate) === title) &&
      aliases.authors.some(candidate => {
        const words = normalizeGutenbergMatch(candidate).split(/\s+/).filter(Boolean);
        return words.length > 1 && words.every(word => authorWords.has(word));
      });
  }

  async function fetchGutenbergText(book, format, languages, signal) {
    if (!format || !["epub", "txt"].includes(format.kind) || !isGutenbergHostUrl(format.url)) {
      throw new Error("Project Gutenberg вернул неподдерживаемый адрес текста.");
    }
    const response = await fetch(format.url, {
      signal,
      headers: { Accept: format.kind === "epub" ? "application/epub+zip" : "text/plain" }
    });
    if (!response.ok) throw new Error(`Не удалось загрузить текст книги: HTTP ${response.status}.`);
    if (!isGutenbergHostUrl(response.url)) throw new Error("Project Gutenberg перенаправил загрузку на неподтверждённый адрес.");
    const contentLength = Number(response.headers.get("content-length"));
    if (Number.isFinite(contentLength) && contentLength > MAX_READER_UPLOAD_BYTES) {
      throw new Error("Текст книги из Project Gutenberg превышает 100 МБ.");
    }
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.length > MAX_READER_UPLOAD_BYTES) throw new Error("Текст книги из Project Gutenberg превышает 100 МБ.");
    const chapters = format.kind === "epub"
      ? parseEpubFile(bytes)
      : splitRecognizedTextChapters(decodeTextFile(bytes), "Полный текст");
    const languageLabel = languages.length ? ` · ${languages.join(", ").toLocaleUpperCase("en-US")}` : "";
    return createReaderDocument(
      book,
      format.url,
      `PROJECT GUTENBERG · ${format.kind.toUpperCase()}${languageLabel}`,
      chapters,
      bytes,
      { sourceFormat: format.kind.toUpperCase() }
    );
  }

  async function findPublicDomainReaderDocument(book, signal) {
    const cacheKey = book.id;
    if (readerSourceLookupCache.has(cacheKey)) return null;
    const aliases = getGutenbergBookAliases(book);
    const queryTerms = [...new Set(aliases.titles.flatMap(title =>
      aliases.authors.map(author => `${title} ${author}`)
    ))];
    let foundLegalMatch = false;
    let lastSourceError = null;

    for (const query of queryTerms) {
      if (signal.aborted) throw new Error("Поиск текста отменён.");
      const searchUrl = new URL("/ebooks/search.opds/", GUTENBERG_ORIGIN);
      searchUrl.searchParams.set("query", query);
      const response = await fetch(searchUrl, {
        signal,
        headers: { Accept: "application/atom+xml" }
      });
      if (!response.ok) throw new Error(`Каталог Project Gutenberg вернул HTTP ${response.status}.`);
      const { entries } = parseGutenbergSearchFeed(await response.text());
      const titleMatches = entries.filter(item =>
        aliases.titles.some(title => normalizeGutenbergMatch(title) === normalizeGutenbergMatch(item.title))
      );

      for (const item of titleMatches) {
        if (signal.aborted) throw new Error("Поиск текста отменён.");
        const detailResponse = await fetch(item.opdsUrl, {
          signal,
          headers: { Accept: "application/atom+xml" }
        });
        if (!detailResponse.ok) throw new Error(`Не удалось проверить источник Project Gutenberg: HTTP ${detailResponse.status}.`);
        const details = parseGutenbergBookFeed(await detailResponse.text(), item);
        if (!matchesGutenbergBook(item, details, aliases) || !details.rightsConfirmed || !details.preferredFormat) continue;
        foundLegalMatch = true;

        const formats = [details.preferredFormat, ...details.acquisitions.filter(format => format.kind)]
          .filter((format, index, list) => list.findIndex(item => item.url === format.url) === index);
        let lastFormatError = null;
        for (const format of formats) {
          try {
            return await fetchGutenbergText(book, format, details.languages, signal);
          } catch (error) {
            if (signal.aborted) throw error;
            lastFormatError = error;
            console.warn("BOOKLY: не удалось прочитать один из форматов Project Gutenberg.", error);
          }
        }
        if (lastFormatError) lastSourceError = lastFormatError;
      }
    }
    if (lastSourceError) throw lastSourceError;
    if (!foundLegalMatch) readerSourceLookupCache.set(cacheKey, true);
    return null;
  }

  function renderGutenbergResults() {
    const visibleItems = gutenbergSearchItems.slice(0, gutenbergVisibleCount);
    const results = document.getElementById("gutenberg-results");
    results.innerHTML = visibleItems.map(item => {
      const metadata = item.details
        ? `<span>Язык: ${escapeHTML(item.details.languages.join(", ") || "не указан")}</span><span>Формат: ${escapeHTML(item.details.acquisitions.map(format => format.label).filter(Boolean).join(", ") || "не указан")}</span><span>${item.details.rightsConfirmed ? "Статус: общественное достояние в США" : escapeHTML(item.details.rights || "Статус прав не указан")}</span>`
        : `<span>${item.detailError ? escapeHTML(item.detailError) : "Проверяю язык, права и доступные форматы…"}</span>`;
      const savedBook = getBook(item.id);
      const canAdd = item.details?.rightsConfirmed && item.details.preferredFormat;
      let buttonLabel = "Проверяю данные…";
      if (item.detailError) buttonLabel = "Данные недоступны";
      else if (savedBook) buttonLabel = "Открыть в Reader";
      else if (canAdd) buttonLabel = "Открыть для загрузки";
      else if (item.details && !item.details.rightsConfirmed) buttonLabel = "Права не подтверждены";
      else if (item.details && !item.details.preferredFormat) buttonLabel = "Нет EPUB или TXT";
      return `<article class="gutenberg-result">
        <div class="gutenberg-cover-card" aria-label="Карточка BOOKLY, оригинальная обложка недоступна в каталоге">
          <span>BOOKLY · КАТАЛОГ</span>
          <strong>${escapeHTML(item.title)}</strong>
          <small>${escapeHTML(item.author)}</small>
          <span>PG #${item.gutenbergId}</span>
        </div>
        <div class="gutenberg-result-info">
          <h4>${escapeHTML(item.title)}</h4>
          <p class="gutenberg-result-author">${escapeHTML(item.author)}</p>
          <p class="gutenberg-result-meta">${metadata}</p>
          <div class="gutenberg-result-actions">
            <button class="button button-dark" type="button" data-gutenberg-add="${item.gutenbergId}" ${!savedBook && !canAdd ? "disabled" : ""}>${buttonLabel}</button>
            <a class="gutenberg-result-link" href="${escapeHTML(item.details?.pageUrl || item.pageUrl)}" target="_blank" rel="noopener noreferrer">Страница книги ↗</a>
          </div>
        </div>
      </article>`;
    }).join("");
    results.querySelectorAll("[data-gutenberg-add]").forEach(button => {
      button.addEventListener("click", () => startGutenbergManualImport(Number(button.dataset.gutenbergAdd)));
    });
    const moreButton = document.getElementById("gutenberg-more");
    const hasMoreResults = gutenbergVisibleCount < gutenbergSearchItems.length;
    moreButton.hidden = !hasMoreResults;
    moreButton.classList.toggle("hidden", !hasMoreResults);
    moreButton.disabled = gutenbergDetailsLoading;
  }

  async function loadGutenbergDetails(startIndex, endIndex, signal) {
    gutenbergDetailsLoading = true;
    document.getElementById("gutenberg-more").disabled = true;
    try {
      for (let index = startIndex; index < endIndex; index += 1) {
        if (signal.aborted) return;
        if (index > startIndex) {
          await new Promise(resolve => setTimeout(resolve, GUTENBERG_DETAIL_DELAY_MS));
          if (signal.aborted) return;
        }
        const item = gutenbergSearchItems[index];
        if (!item || item.details || item.detailError) continue;
        try {
          const response = await fetch(item.opdsUrl, { signal, headers: { Accept: "application/atom+xml" } });
          if (!response.ok) throw new Error(`Project Gutenberg вернул HTTP ${response.status}.`);
          item.details = parseGutenbergBookFeed(await response.text(), item);
          if (!item.author || item.author === "Автор не указан") item.author = item.details.author || item.author;
        } catch (error) {
          if (signal.aborted) return;
          item.detailError = error instanceof Error ? error.message : "Не удалось проверить карточку книги.";
          console.warn("BOOKLY: не удалось получить сведения OPDS о книге.", error);
        }
        renderGutenbergResults();
      }
    } finally {
      if (gutenbergSearchController?.signal === signal) {
        gutenbergDetailsLoading = false;
        renderGutenbergResults();
      }
    }
  }

  async function searchGutenbergBooks(query) {
    const searchText = query.trim().slice(0, 120);
    if (!searchText) {
      document.getElementById("gutenberg-search-status").textContent = "Укажи название книги или автора.";
      return;
    }
    if (gutenbergSearchController) gutenbergSearchController.abort();
    pendingGutenbergImport = null;
    const controller = new AbortController();
    gutenbergSearchController = controller;
    gutenbergSearchItems = [];
    gutenbergVisibleCount = 0;
    gutenbergDetailsLoading = false;
    document.getElementById("gutenberg-results").innerHTML = "";
    document.getElementById("gutenberg-more").hidden = true;
    document.getElementById("gutenberg-more").classList.add("hidden");
    const status = document.getElementById("gutenberg-search-status");
    status.textContent = "Ищу в официальном каталоге Project Gutenberg…";
    try {
      const url = new URL("/ebooks/search.opds/", GUTENBERG_ORIGIN);
      url.searchParams.set("query", searchText);
      const response = await fetch(url, { signal: controller.signal, headers: { Accept: "application/atom+xml" } });
      if (!response.ok) throw new Error(`Каталог Project Gutenberg вернул HTTP ${response.status}.`);
      const { entries, total } = parseGutenbergSearchFeed(await response.text());
      if (controller.signal.aborted) return;
      gutenbergSearchItems = entries;
      gutenbergVisibleCount = Math.min(GUTENBERG_INITIAL_RESULT_LIMIT, entries.length);
      if (!entries.length) {
        status.textContent = "В каталоге совпадений не найдено. Попробуй оригинальное название или имя автора латиницей.";
        return;
      }
      const more = total > gutenbergVisibleCount || entries.length > gutenbergVisibleCount
        ? ` Показаны первые ${gutenbergVisibleCount}; сузь запрос или открой следующие результаты.`
        : "";
      status.textContent = `Найдено записей: ${total}.${more}`;
      renderGutenbergResults();
      await loadGutenbergDetails(0, gutenbergVisibleCount, controller.signal);
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error("BOOKLY: поиск в Project Gutenberg не удался.", error);
      status.textContent = error instanceof Error ? error.message : "Не удалось выполнить поиск Project Gutenberg.";
    }
  }

  function startGutenbergManualImport(gutenbergId) {
    const item = gutenbergSearchItems.find(result => result.gutenbergId === gutenbergId);
    if (!item?.details) return;
    const existingBook = getBook(item.id);
    if (existingBook) {
      openReader(existingBook.id, "read");
      return;
    }
    if (!item.details.rightsConfirmed || !item.details.preferredFormat) return;
    pendingGutenbergImport = item;
    window.open(item.details.pageUrl, "_blank", "noopener,noreferrer");
    document.getElementById("gutenberg-search-status").textContent =
      `На странице Project Gutenberg скачай доступный ${item.details.preferredFormat.label}, затем вернись и нажми «Загрузить книгу».`;
    showToast("После скачивания выбери файл, чтобы сохранить его в BOOKLY.");
  }

  function closeReader() {
    readerLoadToken += 1;
    if (readerSourceController) readerSourceController.abort();
    readerSourceController = null;
    if (gutenbergSearchController) gutenbergSearchController.abort();
    gutenbergSearchController = null;
    pendingGutenbergImport = null;
    if (readerLayoutTimer) clearTimeout(readerLayoutTimer);
    stopReaderActivity();
    stopSpeech();
    disposeReaderBinary();
    document.getElementById("reader-screen").hidden = true;
    document.getElementById("app-shell").hidden = false;
    document.querySelector(".mobile-nav").hidden = false;
    document.body.classList.remove("reader-open");
    navigate("book");
  }

  function disposeReaderBinary() {
    readerBinaryRenderToken += 1;
    if (readerPdfRenderTask) readerPdfRenderTask.cancel();
    readerPdfRenderTask = null;
    if (readerPdfDocument) {
      Promise.resolve(readerPdfDocument.destroy()).catch(error => {
        console.warn("BOOKLY: не удалось закрыть PDF-документ.", error);
      });
    }
    if (readerEpubRendition) {
      Promise.resolve(readerEpubRendition.destroy()).catch(error => {
        console.warn("BOOKLY: не удалось закрыть EPUB-ридер.", error);
      });
    }
    if (readerEpubBook) {
      Promise.resolve(readerEpubBook.destroy()).catch(error => {
        console.warn("BOOKLY: не удалось закрыть EPUB-книгу.", error);
      });
    }
    readerPdfDocument = null;
    readerEpubBook = null;
    readerEpubRendition = null;
    readerEpubLocation = null;
    readerEpubNavigation = [];
    readerPdfPageIndex = 0;
    document.getElementById("reader-epub").replaceChildren();
    document.getElementById("reader-pdf-canvas").width = 0;
    document.getElementById("reader-pdf-canvas").height = 0;
    document.getElementById("reader-epub").hidden = true;
    document.getElementById("reader-pdf").hidden = true;
  }

  async function importReaderBook(file, bookId) {
    const book = getBook(bookId);
    if (!book) throw new Error("Книга каталога не найдена.");
    const documentRecord = await parseReaderUpload(file, book);
    await saveReaderDocument(documentRecord);
    return documentRecord;
  }

  function moveReaderPage(direction) {
    if (!selectedBook) return;
    if (readerDisplayMode === "binary" && readerBinaryFormat === "PDF") {
      renderPdfReaderPage(readerPdfPageIndex + direction).catch(showReaderRenderError);
      return;
    }
    if (readerDisplayMode === "binary" && readerBinaryFormat === "EPUB") {
      const move = direction < 0 ? readerEpubRendition?.prev() : readerEpubRendition?.next();
      if (move) move.catch(showReaderRenderError);
      return;
    }
    const location = getReaderLocation(selectedBook.id);
    goToReaderPage(location.pageIndex + direction);
  }

  function toggleReaderBookmark() {
    if (!selectedBook || (!readerPages.length && readerDisplayMode !== "binary")) return;
    if (readerDisplayMode === "binary" && readerBinaryFormat === "PDF") {
      const bookmarks = state.readerBookmarks[selectedBook.id] ||= [];
      const existing = bookmarks.findIndex(mark => mark && mark.pageIndex === readerPdfPageIndex);
      if (existing >= 0) bookmarks.splice(existing, 1);
      else bookmarks.push({ pageIndex: readerPdfPageIndex });
      saveState();
      renderPdfReaderPage(readerPdfPageIndex).catch(showReaderRenderError);
      return;
    }
    if (readerDisplayMode === "binary" && readerBinaryFormat === "EPUB") {
      const cfi = readerEpubLocation?.start?.cfi;
      if (!cfi) return;
      const bookmarks = state.readerBookmarks[selectedBook.id] ||= [];
      const existing = bookmarks.findIndex(mark => mark && mark.cfi === cfi);
      if (existing >= 0) bookmarks.splice(existing, 1);
      else bookmarks.push({ cfi, pageNumber: readerEpubLocation.start.displayed?.page || 1 });
      saveState();
      renderEpubReaderState();
      return;
    }
    const location = getReaderLocation(selectedBook.id);
    const page = readerPages[location.pageIndex];
    state.readerBookmarks[selectedBook.id] ||= [];
    const bookmarks = state.readerBookmarks[selectedBook.id];
    const existingIndex = bookmarks.findIndex(mark => mark && mark.offset === page.startOffset);
    if (existingIndex >= 0) {
      bookmarks.splice(existingIndex, 1);
      showToast("Закладка удалена.");
    } else {
      bookmarks.push({ offset: page.startOffset });
      showToast("Закладка сохранена.");
    }
    saveState();
    renderReader();
  }

  function updateAudioStatus() {
    const supported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    const toggle = document.getElementById("audio-toggle");
    toggle.textContent = audioIsPlaying ? "Ⅱ" : "▶";
    toggle.setAttribute("aria-label", audioIsPlaying ? "Приостановить озвучивание" : "Начать озвучивание");
    document.getElementById("audio-progress-label").textContent = supported
      ? (audioStatusMessage || (audioIsPlaying ? "Озвучивается текущая страница" : "Готово к воспроизведению"))
      : "В этом браузере нет поддержки SpeechSynthesis.";
    document.getElementById("audio-progress").style.width = `${audioProgressPercent}%`;
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    audioIsPlaying = false;
    audioProgressPercent = 0;
    audioStatusMessage = "";
    updateAudioStatus();
  }

  function getVoiceIdentifier(voice) {
    return voice.voiceURI || voice.name;
  }

  function getRussianVoices() {
    return audioVoiceList.filter(voice => /^ru(?:-|_|$)/i.test(voice.lang || ""));
  }

  function classifyVoiceGender(voice) {
    const name = `${voice.name} ${voice.voiceURI}`.toLocaleLowerCase("ru");
    if (/(female|woman|женск|анна|anna|ирина|irina|елена|elena|светлана|svetlana|милена|milena|дарья|darya|алёна|alena|алена|наталья|natalia|ольга|olga|вера|vera|катя|katya)/i.test(name)) return "female";
    if (/(male|man|мужск|alex|алекс|павел|pavel|дмитрий|dmitry|dmitri|иван|ivan|сергей|sergey|andrey|андрей|максим|maxim|николай|nikolai|юрий|yuri|владимир|vladimir)/i.test(name)) return "male";
    return "";
  }

  function getVoiceQuality(voice, gender = "") {
    const name = `${voice.name} ${voice.voiceURI}`.toLocaleLowerCase("ru");
    const language = (voice.lang || "").toLocaleLowerCase("ru").replace("_", "-");
    let score = language === "ru-ru" ? 30 : 10;
    if (/(natural|neural|online|premium)/i.test(name)) score += 60;
    if (/yandex|яндекс/i.test(name)) score += 35;
    if (/microsoft/i.test(name)) score += 25;
    if (/google/i.test(name)) score += 20;
    if (voice.default) score += 2;
    if (gender && classifyVoiceGender(voice) === gender) score += 25;
    return score;
  }

  function getBestRussianVoice(gender = state.aiSettings.voiceGender) {
    const voices = getRussianVoices();
    const matching = voices.filter(voice => classifyVoiceGender(voice) === gender);
    const candidates = matching.length ? matching : voices;
    return [...candidates].sort((first, second) => getVoiceQuality(second, gender) - getVoiceQuality(first, gender))[0] || null;
  }

  function getSelectedSpeechVoice() {
    const selected = getRussianVoices().find(voice => getVoiceIdentifier(voice) === state.aiSettings.voiceURI);
    return selected || getBestRussianVoice();
  }

  function updateAssistantControls() {
    const microphone = document.getElementById("ai-mic-button");
    microphone.classList.toggle("listening", assistantIsListening);
    microphone.setAttribute("aria-pressed", String(assistantIsListening));
    microphone.setAttribute("aria-label", assistantIsListening ? "Остановить голосовой ввод" : "Начать голосовой ввод");
    microphone.textContent = assistantIsListening ? "■" : "♩";
    const speechToggle = document.getElementById("ai-speak-toggle");
    speechToggle.setAttribute("aria-pressed", String(state.aiSettings.speakReplies));
    speechToggle.textContent = `◖ Озвучивать ответы: ${state.aiSettings.speakReplies ? "вкл." : "выкл."}`;
    document.getElementById("ai-typing").hidden = !assistantIsProcessing;
    document.getElementById("ai-send").disabled = assistantIsProcessing;
    document.getElementById("ai-interrupt").disabled = !assistantIsProcessing && !assistantIsListening && !assistantIsSpeaking;
    document.getElementById("ai-wave").classList.toggle("active", assistantIsListening || assistantIsSpeaking);
  }

  function setAssistantStatus(message) {
    document.getElementById("ai-status").textContent = message;
    updateAssistantControls();
  }

  function renderAssistantVoiceOptions() {
    const russianVoices = getRussianVoices();
    const matchingVoices = russianVoices.filter(voice => classifyVoiceGender(voice) === state.aiSettings.voiceGender);
    const availableVoices = matchingVoices.length ? matchingVoices : russianVoices;
    const voices = [...availableVoices].sort((first, second) => getVoiceQuality(second, state.aiSettings.voiceGender) - getVoiceQuality(first, state.aiSettings.voiceGender));
    const assistantSelect = document.getElementById("assistant-voice");
    const readerSelect = document.getElementById("audio-voice");
    const currentVoice = getSelectedSpeechVoice();
    const selectedId = currentVoice ? getVoiceIdentifier(currentVoice) : "";
    const options = voices.map(voice => `<option value="${escapeHTML(getVoiceIdentifier(voice))}">${escapeHTML(voice.name)} · ${escapeHTML(voice.lang)}</option>`).join("");
    assistantSelect.innerHTML = voices.length
      ? `<option value="">Рекомендуемый русский голос</option>${options}`
      : `<option value="">Русские голоса недоступны</option>`;
    readerSelect.innerHTML = voices.length
      ? `<option value="">Рекомендуемый русский голос</option>${options}`
      : `<option value="">Русские голоса недоступны</option>`;
    assistantSelect.value = selectedId;
    readerSelect.value = selectedId;
    assistantSelect.disabled = !voices.length;
    readerSelect.disabled = !voices.length;
    document.getElementById("ai-voice-test").disabled = !("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window);
    document.querySelectorAll("[data-ai-voice-gender]").forEach(button => {
      const active = button.dataset.aiVoiceGender === state.aiSettings.voiceGender;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const voiceNote = document.getElementById("ai-voice-note");
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      voiceNote.textContent = "Этот браузер не поддерживает синтез речи.";
    } else if (!russianVoices.length) {
      voiceNote.textContent = "Русские голоса не найдены. Установи русский голос в настройках устройства или браузера.";
    } else if (!matchingVoices.length) {
      voiceNote.textContent = "Пол браузерных голосов не указан. Показаны все доступные русские варианты — выбери подходящий вручную.";
    } else {
      voiceNote.textContent = `${matchingVoices.length} русских голос(а) с распознанным ${state.aiSettings.voiceGender === "female" ? "женским" : "мужским"} тембром.`;
    }
  }

  function populateSpeechVoices() {
    if (!("speechSynthesis" in window)) {
      audioVoiceList = [];
      updateAudioStatus();
      renderAssistantVoiceOptions();
      return;
    }
    audioVoiceList = window.speechSynthesis.getVoices();
    const selectedVoice = getRussianVoices().find(voice => getVoiceIdentifier(voice) === state.aiSettings.voiceURI);
    const hasGenderMatch = getRussianVoices().some(voice => classifyVoiceGender(voice) === state.aiSettings.voiceGender);
    if (audioVoiceList.length && (!selectedVoice || (hasGenderMatch && classifyVoiceGender(selectedVoice) !== state.aiSettings.voiceGender))) {
      const preferredVoice = getBestRussianVoice();
      if (preferredVoice) {
        state.aiSettings.voiceURI = getVoiceIdentifier(preferredVoice);
        saveState();
      }
    }
    renderAssistantVoiceOptions();
    updateAudioStatus();
  }

  function updateSpeechPreferences(voiceURI) {
    state.aiSettings.voiceURI = voiceURI;
    saveState();
    renderAssistantVoiceOptions();
  }

  function toggleSpeech() {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      showToast("Озвучивание не поддерживается этим браузером.");
      updateAudioStatus();
      return;
    }
    const synthesis = window.speechSynthesis;
    if (synthesis.speaking && !synthesis.paused) {
      synthesis.pause();
      audioIsPlaying = false;
      audioStatusMessage = "Озвучивание приостановлено";
      updateAudioStatus();
      return;
    }
    if (synthesis.paused) {
      synthesis.resume();
      audioIsPlaying = true;
      audioStatusMessage = "";
      updateAudioStatus();
      return;
    }
    const location = getReaderLocation(selectedBook.id);
    const text = readerPages[location.pageIndex]?.text.replace(/\n+/g, " ");
    if (!text) {
      audioStatusMessage = "Текст для озвучивания недоступен";
      updateAudioStatus();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = getSelectedSpeechVoice();
    utterance.lang = utterance.voice?.lang || "ru-RU";
    utterance.rate = Number(state.readerSettings.speechRate) || 1;
    utterance.pitch = state.aiSettings.pitch;
    audioProgressPercent = 0;
    audioStatusMessage = "";
    utterance.onstart = () => { audioIsPlaying = true; audioProgressPercent = 2; updateAudioStatus(); };
    utterance.onboundary = event => {
      if (text.length) {
        audioProgressPercent = Math.min(99, Math.round(event.charIndex / text.length * 100));
        document.getElementById("audio-progress").style.width = `${audioProgressPercent}%`;
      }
    };
    utterance.onend = () => {
      audioIsPlaying = false;
      audioProgressPercent = 100;
      audioStatusMessage = "Страница озвучена";
      updateAudioStatus();
    };
    utterance.onerror = event => {
      audioIsPlaying = false;
      if (event.error === "canceled" || event.error === "interrupted") return;
      audioStatusMessage = "Озвучивание прервано";
      updateAudioStatus();
      showToast("Не удалось запустить озвучивание. Проверь доступность голоса.");
    };
    synthesis.speak(utterance);
  }

  function createAssistantConversation(bookId = "") {
    const book = getBook(bookId);
    const id = `ai-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const conversation = {
      id,
      title: book ? `Обсудить «${book.title}»` : "Новый разговор",
      bookId: book ? book.id : "",
      messages: [],
      updatedAt: new Date().toISOString()
    };
    state.aiConversations.unshift(conversation);
    state.activeAIConversationId = id;
    assistantBookId = conversation.bookId;
    saveState();
    return conversation;
  }

  function getActiveAssistantConversation() {
    return state.aiConversations.find(conversation => conversation.id === state.activeAIConversationId) || null;
  }

  function populateAssistantBookOptions() {
    const select = document.getElementById("ai-context-book");
    select.innerHTML = `<option value="">Без книги</option>${books.map(book => `<option value="${book.id}">${escapeHTML(book.title)} — ${escapeHTML(book.author)}</option>`).join("")}`;
  }

  function renderAssistantHistory() {
    const container = document.getElementById("ai-conversation-list");
    const conversations = [...state.aiConversations].sort((first, second) => (second.updatedAt || "").localeCompare(first.updatedAt || ""));
    container.innerHTML = conversations.map(conversation => {
      const title = conversation.title || (getBook(conversation.bookId)?.title || "Новый разговор");
      const lastMessage = [...conversation.messages].reverse().find(message => message.role === "user") || conversation.messages[conversation.messages.length - 1];
      const preview = lastMessage ? lastMessage.text.replace(/\s+/g, " ").slice(0, 52) : "Новый разговор";
      const updatedAt = Date.parse(conversation.updatedAt);
      const date = Number.isFinite(updatedAt) ? new Date(updatedAt).toLocaleDateString("ru-RU", { day: "numeric", month: "short" }) : "";
      return `<button class="ai-conversation-item ${conversation.id === state.activeAIConversationId ? "active" : ""}" type="button" data-ai-conversation="${escapeHTML(conversation.id)}" title="${escapeHTML(title)}">
        <strong>${escapeHTML(title)}</strong><time>${escapeHTML(date)}</time><small>${escapeHTML(preview)}</small>
      </button>`;
    }).join("") || `<p class="ai-history-empty">Здесь появятся сохранённые разговоры.</p>`;
  }

  function renderAssistantSettings() {
    const genres = [...new Set(books.map(book => book.genre))].sort((first, second) => first.localeCompare(second, "ru"));
    document.getElementById("ai-preferred-genres").innerHTML = genres.map(genre => `<label class="ai-preference-item"><input type="checkbox" data-ai-genre="${escapeHTML(genre)}" ${state.aiSettings.preferredGenres.includes(genre) ? "checked" : ""}><span>${escapeHTML(genre)}</span></label>`).join("");
    document.getElementById("ai-preferred-authors").innerHTML = authors.map(author => `<label class="ai-preference-item"><input type="checkbox" data-ai-author="${author.id}" ${state.aiSettings.favoriteAuthors.includes(author.id) ? "checked" : ""}><span>${escapeHTML(author.name)}</span></label>`).join("");
    document.getElementById("ai-rate").value = state.aiSettings.speechRate;
    document.getElementById("ai-rate-value").textContent = `${state.aiSettings.speechRate.toFixed(2).replace(".", ",")}×`;
    document.getElementById("ai-pitch").value = state.aiSettings.pitch;
    document.getElementById("ai-pitch-value").textContent = state.aiSettings.pitch.toFixed(2).replace(".", ",");
    renderAssistantVoiceOptions();
  }

  function getRecommendationPlan(prompt, contextBook) {
    const question = prompt.toLocaleLowerCase("ru");
    const genres = [...new Set(books.map(book => book.genre))];
    const requestedGenres = genres.filter(genre => question.includes(genre.toLocaleLowerCase("ru")));
    const mentionedAuthors = authors.filter(author => question.includes(author.name.toLocaleLowerCase("ru")));
    const moodProfiles = [
      { label: "уютного настроения", pattern: /уют|спокой|добр|светл|поддерж|comfort/i, genres: ["Современная проза", "Романтика", "Классика"], keywords: /забот|сад|тих|светл|надежд|уют|радост/i },
      { label: "захватывающего чтения", pattern: /напряж|страш|жутк|хоррор|триллер|захватыва/i, genres: ["Детектив", "Фантастика", "Фэнтези"], keywords: /убийств|тайн|загад|расслед|опасн|страш/i },
      { label: "размышлений и открытий", pattern: /подумать|размыш|познават|узнать|истори|науч|интеллект/i, genres: ["Нон-фикшн", "Биография", "Мемуары", "Классика"], keywords: /философ|ответствен|смысл|размыш|истори|открыт/i },
      { label: "приключений", pattern: /приключ|путешеств|отвлечься|escape/i, genres: ["Приключения", "Фэнтези", "Фантастика"], keywords: /пут|приключ|пустын|океан|путешеств|мир/i },
      { label: "романтического настроения", pattern: /романт|любов|отношен/i, genres: ["Романтика", "Современная проза", "Классика"], keywords: /люб|отношен|роман|чувств/i }
    ];
    const mood = moodProfiles.find(profile => profile.pattern.test(question));
    const isBeginner = /начинающ|нович|перв(ую|ой) книг|начать читать/i.test(question);
    const isSimilar = /похож|напомина|в том же духе|ещ[её] что-то/i.test(question);
    const asksForBooks = /посовет|порекоменду|подбери|рекомендац|что почитать|ищу книг|книг[уаи]? для|подборк|покажи книг|хочу читать/i.test(question);
    const usesPreferences = /моим жанр|моим интерес|любим(ым|ые) жанр|предпочтен/i.test(question);
    if (!requestedGenres.length && !mentionedAuthors.length && !mood && !isBeginner && !isSimilar && !asksForBooks) return null;
    let targetGenres = requestedGenres.length ? requestedGenres : mood ? mood.genres : [];
    if (usesPreferences || (!targetGenres.length && !mentionedAuthors.length && !isSimilar)) {
      targetGenres = [...new Set([...state.aiSettings.preferredGenres, ...state.user.genres])];
    }
    return {
      targetGenres,
      mentionedAuthorIds: mentionedAuthors.map(author => author.id),
      moodLabel: mood?.label || "",
      isBeginner,
      contextBook,
      isSimilar,
      moodKeywords: mood?.keywords || null
    };
  }

  function getRecommendations(prompt, contextBook) {
    const plan = getRecommendationPlan(prompt, contextBook);
    if (!plan) return null;
    const queryAuthorIds = new Set([...plan.mentionedAuthorIds, ...state.aiSettings.favoriteAuthors]);
    let eligibleBooks = books.filter(book => !plan.contextBook || book.id !== plan.contextBook.id);
    const genreMatches = eligibleBooks.filter(book => plan.targetGenres.includes(book.genre));
    if (genreMatches.length) eligibleBooks = genreMatches;
    const moodMatches = plan.moodKeywords ? eligibleBooks.filter(book => plan.moodKeywords.test(`${book.title} ${book.description}`.toLocaleLowerCase("ru"))) : [];
    if (moodMatches.length) eligibleBooks = moodMatches;
    const authorMatches = eligibleBooks.filter(book => plan.mentionedAuthorIds.includes(book.authorId));
    if (authorMatches.length) eligibleBooks = authorMatches;
    const candidates = eligibleBooks.map(book => {
      let score = book.rating * 2;
      const genreMatch = plan.targetGenres.includes(book.genre);
      const authorMatch = queryAuthorIds.has(book.authorId);
      const sameSeries = Boolean(plan.contextBook?.seriesId && book.seriesId === plan.contextBook.seriesId);
      const sameAuthor = Boolean(plan.contextBook?.authorId && book.authorId === plan.contextBook.authorId);
      const sameGenre = Boolean(plan.contextBook?.genre && book.genre === plan.contextBook.genre);
      if (genreMatch) score += 8;
      if (authorMatch) score += 12;
      if (sameSeries) score += 14;
      else if (sameAuthor) score += 9;
      if (plan.isSimilar && sameGenre) score += 6;
      if (plan.isBeginner && ["Современная проза", "Фэнтези", "Романтика", "Детектив"].includes(book.genre)) score += 5;
      if (plan.isBeginner && !book.seriesId) score += 1;
      return { book, score, genreMatch, authorMatch, sameSeries, sameAuthor, sameGenre };
    }).sort((first, second) => second.score - first.score || second.book.rating - first.book.rating || first.book.title.localeCompare(second.book.title, "ru")).slice(0, 3);
    return {
      text: candidates.length
        ? "Подборка составлена по каталогу BOOKLY и сохранённым предпочтениям. API настоящей ИИ-модели пока не подключён."
        : "В каталоге не нашлось точного совпадения. Попробуй указать жанр, автора или настроение.",
      recommendations: candidates.map(({ book, genreMatch, authorMatch, sameSeries, sameAuthor, sameGenre }) => {
        let reason;
        if (plan.mentionedAuthorIds.includes(book.authorId)) reason = "Книги автора, которого ты указал.";
        else if (authorMatch) reason = "Автор из списка твоих предпочтений.";
        else if (sameSeries) reason = `Продолжает серию «${series.find(item => item.id === book.seriesId)?.name || "из каталога"}».`;
        else if (sameAuthor) reason = "Ещё одна книга автора из выбранного произведения.";
        else if (genreMatch) reason = `Совпадает с жанром «${book.genre}».`;
        else if (sameGenre) reason = `Похожа по жанру на «${plan.contextBook.title}».`;
        else if (plan.moodLabel) reason = `Подходит под запрос для ${plan.moodLabel}.`;
        else if (plan.isBeginner) reason = "Высокая оценка в каталоге и самостоятельная история — хороший вариант для начала.";
        else reason = `Рейтинг ${book.rating.toFixed(1)} в каталоге BOOKLY; может подойти по твоим интересам.`;
        return { bookId: book.id, reason };
      })
    };
  }

  function isSpoilerQuestion(prompt) {
    return /спойлер|концовк|финал|чем заканчива|развязк|кто погиб|кто умира|кто убил|убийц|предател|секрет геро/i.test(prompt.toLocaleLowerCase("ru"));
  }

  function buildBooklyDemoResponse(prompt, book, spoilersAllowed) {
    const question = prompt.toLocaleLowerCase("ru");
    const recommendation = getRecommendations(prompt, book);
    if (recommendation) return recommendation;
    if (isSpoilerQuestion(prompt) && !spoilersAllowed) {
      return {
        text: `Внимание: ответ может раскрыть важный сюжетный поворот в книге «${book?.title || "выбранном произведении"}». В демо-режиме у меня нет проверенного полного текста и подключённой ИИ-модели, поэтому я не буду выдумывать концовку. Выбери, продолжать ли обсуждение со спойлерами.`,
        requiresSpoilerConfirmation: true,
        spoilerPrompt: prompt
      };
    }
    if (isSpoilerQuestion(prompt) && spoilersAllowed) {
      return { text: "Ты подтвердил, что готов к спойлерам. Но демо-режим не содержит проверенного текста книги, поэтому я не стану придумывать детали финала. Подключи ИИ-провайдер с разрешённым источником текста, чтобы получить точный разбор." };
    }
    if (!book) {
      return { text: "Я работаю в демонстрационном режиме: могу подбирать реальные книги по каталогу и рассказывать о тех сведениях, которые в нём есть. Для объяснения персонажей, глав и сложных фрагментов выбери книгу и подключи ИИ-провайдер." };
    }
    const author = authorsById[book.authorId];
    if (/автор|кто написал|биограф/i.test(question)) {
      return { text: author ? `${author.name}. ${author.bio}` : `Автор книги — ${book.author}. Подробной биографии этого автора в каталоге пока нет.` };
    }
    if (/жанр|рейтинг|оцен|год|серия|цикл/i.test(question)) {
      const bookSeries = series.find(item => item.id === book.seriesId);
      return { text: `«${book.title}» — ${book.genre}, ${book.year} год; рейтинг каталога BOOKLY — ${book.rating.toFixed(1)} из 5.${bookSeries ? ` Книга входит в серию «${bookSeries.name}».` : ""}\n\nКраткое описание каталога: ${book.description}` };
    }
    if (/о ч[её]м|сюжет|описан|расскаж|кратк|перескаж/i.test(question)) {
      return { text: `Краткое описание из каталога BOOKLY: ${book.description}\n\nЭто не пересказ глав: полный текст книги в демонстрационную версию не включён.` };
    }
    if (/персонаж|геро|мотив|глав|фрагмент|цитат|смысл|объясн/i.test(question)) {
      return { text: `Для точного разбора персонажей, мотивов и отдельных фрагментов нужен текст «${book.title}» и подключённая ИИ-модель. В локальном демо доступны только описание, жанр, рейтинг и сведения об авторе; выдумывать детали я не буду.` };
    }
    return { text: `В каталоге BOOKLY указано: «${book.title}», ${book.genre}, автор ${book.author}. ${book.description}\n\nЭто ответ по данным каталога, не подключённая ИИ-модель.` };
  }

  // The optional provider is injected by the host; public pages must not contain API secrets.
  async function requestBooklyAssistant(prompt, conversation, spoilersAllowed, signal) {
    const provider = window.BOOKLY_AI_PROVIDER;
    if (typeof provider === "function") {
      const contextBook = getBook(conversation.bookId);
      const result = await provider({
        messages: conversation.messages.map(message => ({ role: message.role, text: message.text })),
        book: contextBook ? { id: contextBook.id, title: contextBook.title, author: contextBook.author, genre: contextBook.genre, description: contextBook.description } : null,
        catalog: books.map(book => ({ id: book.id, title: book.title, author: book.author, genre: book.genre, description: book.description, rating: book.rating })),
        spoilersAllowed,
        signal
      });
      if (typeof result === "string" && result.trim()) return { text: result.trim(), recommendations: [], source: "provider" };
      if (!result || typeof result.text !== "string" || !result.text.trim()) throw new Error("Провайдер вернул пустой или неверный ответ.");
      const recommendations = Array.isArray(result.recommendations) ? result.recommendations.map(item => {
        const bookId = typeof item === "string" ? item : item?.bookId;
        const catalogBook = getBook(bookId);
        return catalogBook ? { bookId: catalogBook.id, reason: String(item?.reason || "Выбрано из каталога BOOKLY.") } : null;
      }).filter(Boolean) : [];
      return { text: result.text.trim(), recommendations, source: "provider" };
    }
    return { ...buildBooklyDemoResponse(prompt, getBook(conversation.bookId), spoilersAllowed), source: "demo" };
  }

  function renderAssistantMessage(message) {
    const speakerLabel = message.source === "provider" ? "BOOKLY · AI-ПРОВАЙДЕР" : message.source === "system" ? "BOOKLY · СИСТЕМА" : "BOOKLY · ДЕМО";
    const recommendations = (message.recommendations || []).map(item => {
      const book = getBook(item.bookId);
      if (!book) return "";
      return `<article class="ai-recommendation-card">
        <img src="${escapeHTML(book.cover)}" alt="Обложка книги «${escapeHTML(book.title)}»" loading="lazy">
        <div><h3>${escapeHTML(book.title)}</h3><p>${escapeHTML(book.author)} · ${escapeHTML(book.genre)}</p><small>${escapeHTML(item.reason)}</small></div>
        <button type="button" data-ai-open-book="${book.id}">Открыть книгу</button>
      </article>`;
    }).join("");
    const spoilerActions = message.requiresSpoilerConfirmation
      ? `<div class="ai-spoiler-actions"><button type="button" data-ai-spoiler-safe>Без спойлеров</button><button type="button" data-ai-spoiler-confirm>Я готов(а) к спойлерам</button></div>`
      : "";
    return `<div class="ai-message ${message.role === "user" ? "from-user" : "from-assistant"}">
      <span>${message.role === "user" ? "ТЫ" : speakerLabel}</span>
      <p>${escapeHTML(message.text)}</p>
      ${recommendations ? `<div class="ai-recommendation-grid">${recommendations}</div>` : ""}
      ${spoilerActions}
    </div>`;
  }

  function renderBookAssistant() {
    const conversation = getActiveAssistantConversation();
    const book = getBook(conversation?.bookId);
    const providerConnected = typeof window.BOOKLY_AI_PROVIDER === "function";
    assistantBookId = book?.id || "";
    document.getElementById("ai-demo-status").textContent = providerConnected
      ? "Подключён внешний AI-провайдер. Ответы и рекомендации зависят от его конфигурации."
      : "Демо-режим: подключённого ИИ-сервиса нет. Рекомендации строятся только по каталогу BOOKLY.";
    document.querySelector(".ai-demo-banner").classList.toggle("provider-connected", providerConnected);
    document.getElementById("ai-book-title").textContent = book ? `Обсудим «${book.title}»` : "BOOKLY AI";
    document.getElementById("ai-context-label").textContent = book ? `${book.author} · ${book.genre}` : "Подбор по каталогу и справка о книгах";
    document.getElementById("ai-context-book").value = book?.id || "";
    const container = document.getElementById("ai-messages");
    container.innerHTML = conversation?.messages.length
      ? conversation.messages.map(renderAssistantMessage).join("")
      : `<div class="ai-welcome"><strong>О чём поговорим?</strong><p>${book ? `Можешь спросить об описании, авторе или жанре «${escapeHTML(book.title)}».` : "Попроси подобрать книгу по жанру, автору, настроению или твоим предпочтениям."} В демо-режиме я опираюсь только на каталог и не придумываю детали.</p></div>`;
    container.scrollTop = container.scrollHeight;
    renderAssistantHistory();
    updateAssistantControls();
  }

  function openBookAssistant(book) {
    assistantBookId = book.id;
    let conversation = [...state.aiConversations].filter(item => item.bookId === book.id).sort((first, second) => (second.updatedAt || "").localeCompare(first.updatedAt || ""))[0];
    if (!conversation) conversation = createAssistantConversation(book.id);
    state.activeAIConversationId = conversation.id;
    saveState();
    renderBookAssistant();
    document.getElementById("ai-settings-panel").hidden = true;
    document.querySelector(".bookly-ai-window").classList.remove("settings-open", "history-open");
    document.getElementById("ai-settings-toggle").setAttribute("aria-expanded", "false");
    document.getElementById("ai-history-toggle").setAttribute("aria-expanded", "false");
    const dialog = document.getElementById("book-ai-dialog");
    if (!dialog.open) dialog.showModal();
  }

  function openBooklyAssistant() {
    if (!getActiveAssistantConversation()) createAssistantConversation();
    renderBookAssistant();
    document.getElementById("ai-settings-panel").hidden = true;
    document.querySelector(".bookly-ai-window").classList.remove("settings-open", "history-open");
    document.getElementById("ai-settings-toggle").setAttribute("aria-expanded", "false");
    document.getElementById("ai-history-toggle").setAttribute("aria-expanded", "false");
    const dialog = document.getElementById("book-ai-dialog");
    if (!dialog.open) dialog.showModal();
    document.getElementById("ai-input").focus();
  }

  function submitAssistantPrompt(prompt, options = {}) {
    const text = String(prompt || "").trim();
    if (!text || assistantIsProcessing) return;
    let conversation = getActiveAssistantConversation();
    if (!conversation) conversation = createAssistantConversation(assistantBookId);
    if (options.addUser !== false) {
      conversation.messages.push({ role: "user", text });
      if (conversation.title === "Новый разговор") conversation.title = text.slice(0, 38);
    }
    conversation.updatedAt = new Date().toISOString();
    saveState();
    renderBookAssistant();
    const requestToken = ++assistantRequestToken;
    assistantAbortController = typeof AbortController === "function" ? new AbortController() : null;
    assistantIsProcessing = true;
    setAssistantStatus("Готовлю ответ по каталогу BOOKLY…");
    requestBooklyAssistant(text, conversation, Boolean(options.spoilersAllowed), assistantAbortController?.signal).then(response => {
      if (requestToken !== assistantRequestToken) return;
      conversation.messages.push({
        role: "assistant",
        text: response.text,
        source: response.source || "demo",
        recommendations: response.recommendations || [],
        requiresSpoilerConfirmation: Boolean(response.requiresSpoilerConfirmation),
        spoilerPrompt: response.spoilerPrompt || ""
      });
      conversation.updatedAt = new Date().toISOString();
      saveState();
      renderBookAssistant();
      setAssistantStatus("Готов к разговору");
      if (state.aiSettings.speakReplies) speakAssistantText(response.text);
    }).catch(error => {
      if (requestToken !== assistantRequestToken || error.name === "AbortError") return;
      console.error("BOOKLY AI: запрос не выполнен.", error);
      conversation.messages.push({ role: "assistant", text: "Не удалось получить ответ от подключённого провайдера. Проверь его настройки и попробуй ещё раз.", source: "system" });
      conversation.updatedAt = new Date().toISOString();
      saveState();
      renderBookAssistant();
      setAssistantStatus("Не удалось получить ответ");
      showToast("BOOKLY AI не смог получить ответ.");
    }).finally(() => {
      if (requestToken !== assistantRequestToken) return;
      assistantAbortController = null;
      assistantIsProcessing = false;
      updateAssistantControls();
    });
  }

  function getSpeechRecognitionConstructor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function startAssistantListening() {
    const Recognition = getSpeechRecognitionConstructor();
    if (!Recognition) {
      setAssistantStatus("Голосовой ввод не поддерживается этим браузером.");
      showToast("Распознавание речи недоступно. Можно написать вопрос.");
      return;
    }
    if (assistantIsListening || assistantRecognition) {
      assistantRecognition?.stop();
      return;
    }
    const recognition = new Recognition();
    let recognitionStatus = "";
    recognition.lang = "ru-RU";
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.onstart = () => {
      assistantIsListening = true;
      setAssistantStatus("Слушаю… говори по-русски");
    };
    recognition.onresult = event => {
      const transcript = Array.from(event.results).filter(result => result.isFinal).map(result => result[0].transcript).join(" ").trim();
      if (!transcript) {
        recognitionStatus = "Не удалось распознать речь. Попробуй ещё раз или напиши вопрос.";
        setAssistantStatus(recognitionStatus);
        return;
      }
      document.getElementById("ai-input").value = transcript;
      submitAssistantPrompt(transcript);
      document.getElementById("ai-input").value = "";
    };
    recognition.onerror = event => {
      assistantIsListening = false;
      assistantRecognition = null;
      if (event.error !== "aborted" && event.error !== "no-speech") {
        recognitionStatus = event.error === "not-allowed" ? "Нет разрешения на микрофон." : `Ошибка распознавания: ${event.error}.`;
        setAssistantStatus(recognitionStatus);
        showToast(event.error === "not-allowed" ? "Разреши доступ к микрофону в браузере." : "Не удалось распознать речь.");
      } else {
        recognitionStatus = "Голосовой ввод остановлен.";
        setAssistantStatus(recognitionStatus);
      }
      updateAssistantControls();
    };
    recognition.onend = () => {
      assistantIsListening = false;
      assistantRecognition = null;
      if (recognitionStatus) setAssistantStatus(recognitionStatus);
      else if (!assistantIsProcessing && !assistantIsSpeaking) setAssistantStatus("Готов к разговору");
      else updateAssistantControls();
    };
    assistantRecognition = recognition;
    try {
      recognition.start();
    } catch (error) {
      assistantRecognition = null;
      assistantIsListening = false;
      console.warn("BOOKLY AI: не удалось запустить распознавание речи.", error);
      setAssistantStatus("Не удалось запустить микрофон. Проверь разрешения браузера.");
      showToast("Не удалось запустить микрофон.");
    }
  }

  function stopAssistantSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    assistantIsSpeaking = false;
    updateAssistantControls();
  }

  function speakAssistantText(text) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setAssistantStatus("Озвучивание не поддерживается этим браузером.");
      showToast("Озвучивание не поддерживается этим браузером.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = getSelectedSpeechVoice();
    utterance.lang = utterance.voice?.lang || "ru-RU";
    utterance.rate = state.aiSettings.speechRate;
    utterance.pitch = state.aiSettings.pitch;
    utterance.onstart = () => {
      assistantIsSpeaking = true;
      setAssistantStatus(utterance.voice ? `Озвучиваю ответ голосом «${utterance.voice.name}».` : "Озвучиваю системным русским голосом.");
    };
    utterance.onend = () => {
      assistantIsSpeaking = false;
      setAssistantStatus("Ответ озвучен. Можешь продолжить разговор.");
    };
    utterance.onerror = event => {
      assistantIsSpeaking = false;
      if (event.error === "canceled" || event.error === "interrupted") return;
      setAssistantStatus("Не удалось запустить выбранный голос. Выбери другой в настройках.");
      showToast("Голос недоступен. Выбери другой вариант.");
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  function interruptAssistant() {
    assistantRequestToken += 1;
    assistantAbortController?.abort();
    assistantAbortController = null;
    assistantIsProcessing = false;
    if (assistantRecognition) assistantRecognition.stop();
    assistantRecognition = null;
    assistantIsListening = false;
    stopAssistantSpeech();
    setAssistantStatus("Текущий ответ прерван. Можешь продолжить разговор.");
  }

  function toggleAssistantSpeechOutput() {
    state.aiSettings.speakReplies = !state.aiSettings.speakReplies;
    saveState();
    updateAssistantControls();
    setAssistantStatus(state.aiSettings.speakReplies ? "Озвучивание новых ответов включено." : "Озвучивание новых ответов выключено.");
  }

  function toggleAssistantSettings(forceOpen) {
    const panel = document.getElementById("ai-settings-panel");
    const open = typeof forceOpen === "boolean" ? forceOpen : panel.hidden;
    const windowElement = document.querySelector(".bookly-ai-window");
    panel.hidden = !open;
    windowElement.classList.toggle("settings-open", open);
    document.getElementById("ai-settings-toggle").setAttribute("aria-expanded", String(open));
    if (open) {
      windowElement.classList.remove("history-open");
      document.getElementById("ai-history-toggle").setAttribute("aria-expanded", "false");
      renderAssistantSettings();
    }
  }

  function renderBookDetail() {
    const book = selectedBook || books[0];
    const custom = state.customReviews[book.id] || [];
    const reviews = custom.length ? custom : book.isGutenberg ? [] : [
      { name: "Полина Смирнова", initials: "П", text: `«${book.title}» — книга, в которой хочется задержаться. Я отметила столько красивых фраз, что скоро буду перечитывать заметки отдельно от самой книги.`, rating: book.rating, tone: "lilac" },
      { name: "Артём Лебедев", initials: "А", text: "Удивительно цельное впечатление. История остаётся с тобой и после последней страницы — именно за этим я и люблю чтение.", rating: 4.5, tone: "peach" }
    ];
    const ownerKey = readingStatsUserKey(activeAccount);
    const ownReview = custom.find(review => review.ownerKey === ownerKey);
    const bookRating = getBookRating(book);
    const comments = state.comments[book.id] || [];
    const activeShelf = shelfOf(book.id);
    const cover = book.cover
      ? `<img class="detail-cover" src="${escapeHTML(book.cover)}" alt="Обложка книги «${escapeHTML(book.title)}»">`
      : `<div class="detail-cover detail-cover-fallback" aria-label="Обложка не предоставлена"><span>BOOKLY READER</span><strong>${escapeHTML(book.title)}</strong><small>${escapeHTML(book.author)}</small></div>`;
    const rating = Number.isFinite(bookRating)
      ? `<div class="detail-rating"><span>${"★".repeat(Math.round(bookRating))}${"☆".repeat(5 - Math.round(bookRating))}</span><strong>${bookRating.toFixed(1)}</strong><small>на основе отзывов читателей</small></div>`
      : "";
    document.getElementById("book-detail").innerHTML = `
      <button class="back-link" id="back-catalog">← <span>${book.isGutenberg ? "Вернуться к моим полкам" : "Вернуться к каталогу"}</span></button>
      <div class="detail-hero">
        ${cover}
        <div class="detail-info"><span class="detail-genre">${escapeHTML(book.genre)}</span><h1>${escapeHTML(book.title)}</h1><p class="detail-author">автор <strong>${escapeHTML(book.author)}</strong>${book.year ? ` · ${book.year}` : ""}</p>
          ${rating}
          <p class="detail-description">${escapeHTML(book.description || (book.isGutenberg ? "Полный текст сохранён в локальной библиотеке BOOKLY. Оригинальная запись и сведения о правах доступны на странице Project Gutenberg." : ""))}</p>
        <div class="detail-actions"><select class="shelf-select" id="detail-shelf" aria-label="Переместить книгу на полку"><option value="" ${!activeShelf ? "selected" : ""}>＋ Добавить на полку</option><option value="reading" ${activeShelf === "reading" ? "selected" : ""}>Читаю</option><option value="want" ${activeShelf === "want" ? "selected" : ""}>Хочу прочитать</option><option value="read" ${activeShelf === "read" ? "selected" : ""}>Прочитано</option></select><button class="button button-outline" id="write-review">✦ Написать рецензию</button>
          ${book.authorId ? `<button class="plain-link detail-collection-link" id="detail-author-link">Коллекция автора ↗</button>` : ""}
          ${book.seriesId ? `<button class="plain-link detail-collection-link" id="detail-series-link">Серия: ${escapeHTML(series.find(item => item.id === book.seriesId)?.name || "")} ↗</button>` : ""}
        </div>
        <div class="book-experience-actions" aria-label="Возможности чтения">
          <button class="experience-action primary" data-book-action="read"><span>READ</span><small>Открыть текст</small></button>
          <button class="experience-action" data-book-action="listen"><span>LISTEN</span><small>Слушать страницу</small></button>
          <button class="experience-action" data-book-action="ask"><span>ASK AI</span><small>Обсудить книгу</small></button>
        </div>
        </div>
      </div>
      <div class="detail-discussion">
        <div class="detail-panel card"><h2>Читательские отзывы <span class="subtle">(${reviews.length})</span></h2>
          <form class="book-review-form" id="book-review-form">
            <label>Твоя оценка</label>
            <div class="book-review-stars" role="radiogroup" aria-label="Оценка от 1 до 5 звёзд">
              ${[1, 2, 3, 4, 5].map(value => `<button type="button" role="radio" data-review-rating="${value}" aria-checked="${Number(ownReview?.rating) === value}" aria-label="${value} ${pluralize(value, ["звезда", "звезды", "звёзд"])}" class="${Number(ownReview?.rating) >= value ? "selected" : ""}">★</button>`).join("")}
            </div>
            <textarea id="book-review-text" maxlength="280" rows="3" placeholder="Коротко расскажи, что думаешь о книге…" required>${escapeHTML(ownReview?.text || "")}</textarea>
            <div class="book-review-form-footer"><small>До 280 символов</small><button class="button button-dark" type="submit">${ownReview ? "Обновить отзыв" : "Сохранить отзыв"}</button></div>
          </form>
          ${reviews.map(review => {
            const score = Number(review.rating || bookRating);
            const stars = Number.isFinite(score) ? Math.max(0, Math.min(5, Math.round(score))) : 0;
            return `<div class="review-row"><div class="review-top"><span class="avatar ${review.tone ? `avatar-${review.tone}` : ""}">${escapeHTML(review.initials || "А")}</span><div><strong>${escapeHTML(review.name || state.user.name)}</strong><small>${stars ? `${"★".repeat(stars)}${"☆".repeat(5 - stars)} &nbsp; ${score.toFixed(1)}` : "Отзыв"}</small></div></div><p>${escapeHTML(review.text)}</p></div>`;
          }).join("") || `<p class="subtle">Пока нет отзывов об этой книге.</p>`}</div>
        <div class="detail-panel card"><h2>Обсуждение <span class="subtle">(${comments.length})</span></h2><div class="comment-list">${comments.map(comment => `<div class="comment-item"><strong>${escapeHTML(comment.name || "Читатель")}</strong><p>${escapeHTML(comment.text)}</p></div>`).join("") || `<p class="subtle">Начни разговор об этой книге.</p>`}</div><form class="comment-form" id="comment-form"><input id="comment-input" maxlength="240" placeholder="Написать комментарий..." required><button type="submit">Отправить</button></form></div>
      </div>`;
    document.getElementById("back-catalog").addEventListener("click", () => {
      if (book.isGutenberg) navigate("shelves", true);
      else navigate("catalog", true);
    });
    const authorLink = document.getElementById("detail-author-link");
    if (authorLink) authorLink.addEventListener("click", () => {
      catalogMode = "authors";
      catalogRoute = "author";
      selectedAuthorId = book.authorId;
      selectedSeriesId = "";
      navigate("catalog", true);
    });
    const seriesLink = document.getElementById("detail-series-link");
    if (seriesLink) seriesLink.addEventListener("click", () => {
      selectedAuthorId = book.authorId;
      selectedSeriesId = book.seriesId;
      catalogMode = "authors";
      catalogRoute = "series";
      navigate("catalog", true);
    });
    document.getElementById("detail-shelf").addEventListener("change", event => moveBook(book.id, event.target.value));
    document.querySelectorAll("[data-book-action]").forEach(button => button.addEventListener("click", () => {
      if (button.dataset.bookAction === "ask") openBookAssistant(book);
      else openReader(book.id, button.dataset.bookAction);
    }));
    document.getElementById("write-review").addEventListener("click", () => {
      populatePostBookOptions();
      document.getElementById("post-book").value = book.id;
      document.getElementById("post-type").value = "review";
      document.getElementById("post-text").value = "";
      document.getElementById("post-dialog").showModal();
      document.getElementById("post-text").focus();
    });
    let selectedRating = Number(ownReview?.rating) || 0;
    document.querySelectorAll("[data-review-rating]").forEach(button => button.addEventListener("click", () => {
      selectedRating = Number(button.dataset.reviewRating);
      document.querySelectorAll("[data-review-rating]").forEach(star => {
        const selected = Number(star.dataset.reviewRating) <= selectedRating;
        star.classList.toggle("selected", selected);
        star.setAttribute("aria-checked", String(Number(star.dataset.reviewRating) === selectedRating));
      });
    }));
    document.getElementById("book-review-form").addEventListener("submit", event => {
      event.preventDefault();
      const text = document.getElementById("book-review-text").value.trim();
      if (!selectedRating) return showToast("Поставь оценку от 1 до 5 звёзд.");
      if (!text) return showToast("Добавь короткий отзыв о книге.");
      state.customReviews[book.id] ||= [];
      const review = {
        ownerKey,
        name: state.user.name,
        initials: state.user.name.trim().charAt(0).toLocaleUpperCase("ru"),
        text,
        rating: selectedRating
      };
      const existingIndex = state.customReviews[book.id].findIndex(item => item.ownerKey === ownerKey);
      if (existingIndex >= 0) state.customReviews[book.id][existingIndex] = review;
      else state.customReviews[book.id].unshift(review);
      saveState();
      renderBookDetail();
      showToast("Оценка и отзыв сохранены.");
    });
    document.getElementById("comment-form").addEventListener("submit", event => {
      event.preventDefault();
      const input = document.getElementById("comment-input");
      const text = input.value.trim();
      if (!text) return;
      state.comments[book.id] ||= [];
      state.comments[book.id].push({ name: state.user.name.split(" ")[0], text });
      state.posts.forEach(post => { if (post.bookId === book.id) post.comments = (post.comments || 0) + 1; });
      saveState(); renderBookDetail(); showToast("Комментарий добавлен.");
    });
  }

  function pluralBooks(number) {
    return pluralize(number, ["книга", "книги", "книг"]);
  }

  function pluralize(number, forms) {
    const remainder = number % 10, lastTwo = number % 100;
    if (lastTwo >= 11 && lastTwo <= 14) return forms[2];
    if (remainder === 1) return forms[0];
    if (remainder >= 2 && remainder <= 4) return forms[1];
    return forms[2];
  }

  function localDateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function localMonthKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  }

  function formatReadingDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    if (hours) return `${hours} ч ${remainingMinutes} мин`;
    if (minutes) return `${minutes} мин`;
    return `${Math.max(0, Math.floor(seconds))} сек`;
  }

  function recordBookCompletion(bookId) {
    if (readingStats.completedBooks.some(item => item.bookId === bookId)) return;
    const completedAt = new Date();
    readingStats.completedBooks.push({
      bookId,
      date: localDateKey(completedAt),
      completedAt: completedAt.toISOString()
    });
    saveReadingStats();
  }

  function completedBooksForMonth(month) {
    return readingStats.completedBooks.filter(item => item.date.slice(0, 7) === month);
  }

  function completedBooksForYear(year) {
    return readingStats.completedBooks.filter(item => Number(item.date.slice(0, 4)) === year);
  }

  function secondsForDateRange(startDate, dayCount) {
    let total = 0;
    for (let offset = 0; offset < dayCount; offset += 1) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + offset);
      total += readingStats.readingSecondsByDay[localDateKey(date)] || 0;
    }
    return total;
  }

  function renderWeeklyActivity(today) {
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - 6);
    startDate.setHours(0, 0, 0, 0);
    const days = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + index);
      const key = localDateKey(date);
      return {
        date,
        key,
        seconds: readingStats.readingSecondsByDay[key] || 0,
        pages: readingStats.pagesRead.filter(page => page.readAt === key).length
      };
    });
    const maxSeconds = Math.max(1, ...days.map(day => day.seconds));
    document.getElementById("stats-week-total").textContent = formatReadingDuration(secondsForDateRange(startDate, 7));
    document.getElementById("stats-week-activity").innerHTML = days.map(day => {
      const height = day.seconds ? Math.max(5, Math.round(day.seconds / maxSeconds * 100)) : 0;
      const dayName = new Intl.DateTimeFormat("ru-RU", { weekday: "short" }).format(day.date);
      const title = `${day.date.toLocaleDateString("ru-RU")}: ${formatReadingDuration(day.seconds)}, ${day.pages} стр.`;
      return `<div class="weekly-day ${day.key === localDateKey(today) ? "active-day" : ""}" title="${escapeHTML(title)}">
        <div class="weekly-day-track"><span style="height:${height}%"></span></div><strong>${day.pages}</strong><span>${escapeHTML(dayName)}</span>
      </div>`;
    }).join("");
  }

  function renderReadingCalendar(today) {
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1);
    const dayCount = new Date(year, month + 1, 0).getDate();
    const mondayOffset = (firstDay.getDay() + 6) % 7;
    let activeDays = 0;
    let monthPages = 0;
    let monthSeconds = 0;
    document.getElementById("stats-calendar-heading").textContent = firstDay.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
    const cells = [];
    for (let index = 0; index < mondayOffset; index += 1) {
      cells.push(`<span class="reading-calendar-day outside-month" aria-hidden="true"></span>`);
    }
    for (let day = 1; day <= dayCount; day += 1) {
      const date = new Date(year, month, day);
      const key = localDateKey(date);
      const seconds = readingStats.readingSecondsByDay[key] || 0;
      const pages = readingStats.pagesRead.filter(page => page.readAt === key).length;
      const active = seconds > 0 || pages > 0;
      if (active) activeDays += 1;
      monthPages += pages;
      monthSeconds += seconds;
      const todayClass = key === localDateKey(today) ? "today" : "";
      const activity = active ? `, ${formatReadingDuration(seconds)}, ${pages} стр.` : ", активности нет";
      cells.push(`<span class="reading-calendar-day ${active ? "has-activity" : ""} ${todayClass}" role="listitem" aria-label="${day} ${escapeHTML(firstDay.toLocaleDateString("ru-RU", { month: "long" }))}${activity}" title="${day}: ${active ? `${formatReadingDuration(seconds)}, ${pages} стр.` : "нет активности"}">${day}</span>`);
    }
    document.getElementById("stats-month-summary").textContent = `${activeDays} ${pluralize(activeDays, ["активный день", "активных дня", "активных дней"])} · ${monthPages} стр. · ${formatReadingDuration(monthSeconds)}`;
    document.getElementById("stats-reading-calendar").innerHTML = cells.join("");
  }

  function renderReadingHistory() {
    const history = readingStats.completedBooks.map(item => ({
      book: getBook(item.bookId),
      date: item.date
    })).filter(item => item.book);
    history.sort((first, second) => second.date.localeCompare(first.date));
    document.getElementById("stats-reading-history").innerHTML = history.length
      ? history.map(item => `<div class="reading-history-item"><div><strong>${escapeHTML(item.book.title)}</strong><small>${escapeHTML(item.book.author)}</small></div><time>${new Date(`${item.date}T12:00:00`).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })}</time></div>`).join("")
      : `<p class="reading-history-empty">Здесь появятся книги, которые ты отметишь как прочитанные.</p>`;
  }

  function renderReadingStatistics() {
    const today = new Date();
    const month = localMonthKey(today);
    const monthCompletions = completedBooksForMonth(month).length;
    const monthlyGoal = readingStats.monthlyGoals[month] || 0;
    const goalPercent = monthlyGoal ? Math.min(100, Math.round(monthCompletions / monthlyGoal * 100)) : 0;
    const totalSeconds = Object.values(readingStats.readingSecondsByDay).reduce((sum, seconds) => sum + seconds, 0);
    document.getElementById("statistics-month-label").textContent = today.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
    document.getElementById("stats-read-books").textContent = readingStats.completedBooks.length;
    document.getElementById("stats-pages-read").textContent = readingStats.pagesRead.length;
    document.getElementById("stats-reading-time").textContent = formatReadingDuration(totalSeconds);
    document.getElementById("stats-month-books").textContent = monthCompletions;
    document.getElementById("monthly-goal-title").textContent = monthlyGoal ? `${monthlyGoal} ${pluralBooks(monthlyGoal)}` : "Цель не задана";
    document.getElementById("edit-month-goal").textContent = monthlyGoal ? "Изменить" : "Задать цель";
    document.getElementById("monthly-goal-progress").style.width = `${goalPercent}%`;
    document.getElementById("monthly-goal-percent").textContent = monthlyGoal
      ? `${goalPercent}% выполнено`
      : "Задай цель, чтобы отслеживать прогресс";
    document.getElementById("monthly-goal-count").textContent = monthlyGoal ? `${monthCompletions} / ${monthlyGoal}` : "";
    renderWeeklyActivity(today);
    renderReadingCalendar(today);
    renderReadingHistory();
  }

  function updateDashboard() {
    const read = readCount();
    const yearRead = completedBooksForYear(currentYear).length;
    const total = Object.values(state.shelves).reduce((sum, shelf) => sum + shelf.length, 0);
    const goal = Math.max(1, Number(state.goal) || 24);
    const percent = Math.min(100, Math.round(yearRead / goal * 100));
    document.getElementById("mini-read").textContent = yearRead;
    document.getElementById("mini-goal").textContent = goal;
    document.getElementById("mini-progress").style.width = `${percent}%`;
    document.getElementById("shelf-count").textContent = total;
    document.getElementById("marathon-read").textContent = yearRead;
    document.getElementById("marathon-goal").textContent = goal;
    document.getElementById("marathon-progress").style.width = `${percent}%`;
    document.getElementById("progress-percent").textContent = `${percent}% выполнено`;
    document.getElementById("books-left").textContent = yearRead >= goal ? "Цель достигнута — потрясающе!" : `Ещё ${goal - yearRead} ${pluralBooks(goal - yearRead)} — ты справишься!`;
    document.getElementById("year-read-count").textContent = yearRead;
    document.getElementById("year-left-count").textContent = Math.max(0, goal - yearRead);
    document.getElementById("year-goal-count").textContent = goal;
    document.getElementById("marathon-year").textContent = currentYear;
    document.getElementById("profile-read-count").textContent = read;
    document.getElementById("profile-shelf-count").textContent = total;
    document.getElementById("profile-review-count").textContent = state.posts.length;
    document.getElementById("sidebar-name").textContent = state.user.name.split(" ")[0];
    const isAdmin = Boolean(activeAccount && activeAccount.role === "admin");
    document.getElementById("admin-badge").hidden = !isAdmin;
    document.getElementById("member-label").textContent = isAdmin ? "АДМИНИСТРАТОР BOOKLY" : "ЧИТАТЕЛЬ BOOKLY · С ОКТЯБРЯ 2024";
    document.querySelectorAll(".profile-shortcut .avatar, .top-avatar, .composer .avatar, .avatar-large").forEach(avatar => { avatar.textContent = state.user.name.trim().charAt(0).toLocaleUpperCase("ru") || "А"; });
    renderChart(yearRead);
    renderReadingStatistics();
  }

  function renderChart(read) {
    const chart = document.getElementById("reading-chart");
    const now = new Date();
    const monthIndex = now.getMonth();
    const counts = Array.from({ length: 12 }, (_, index) =>
      readingStats.completedBooks.filter(item => Number(item.date.slice(0, 4)) === currentYear && Number(item.date.slice(5, 7)) === index + 1).length
    );
    const maxCount = Math.max(1, ...counts);
    const bars = counts.map((count, index) => {
      const height = count ? Math.max(8, Math.round(count / maxCount * 80)) : 4;
      return `<span class="${index === monthIndex ? "current" : ""}" style="height:${height}px" title="${monthNames[index]}: ${count} ${pluralBooks(count)}"></span>`;
    });
    chart.innerHTML = bars.join("");
    document.getElementById("profile-year-total").textContent = `${read} ${pluralBooks(read)} в ${currentYear}`;
  }

  function renderProfile() {
    document.getElementById("profile-name").textContent = state.user.name;
    document.getElementById("profile-bio").textContent = state.user.bio;
    document.getElementById("favorite-genres").innerHTML = state.user.genres.map(genre => `<span class="favorite-genre">${escapeHTML(genre)}<button data-remove-genre="${escapeHTML(genre)}" aria-label="Убрать жанр ${escapeHTML(genre)}">×</button></span>`).join("") || `<span class="subtle">Пока не выбраны</span>`;
    document.querySelectorAll("[data-remove-genre]").forEach(button => button.addEventListener("click", () => {
      state.user.genres = state.user.genres.filter(genre => genre !== button.dataset.removeGenre);
      saveState(); renderProfile();
    }));
    updateDashboard();
  }

  function populatePostBookOptions() {
    const availableBooks = [...books, ...getUserGutenbergBooks()];
    document.getElementById("post-book").innerHTML = availableBooks.map(book => `<option value="${book.id}">${escapeHTML(book.title)} — ${escapeHTML(book.author)}</option>`).join("");
  }

  function openPostDialog() {
    populatePostBookOptions();
    document.getElementById("post-dialog").showModal();
    document.getElementById("post-text").focus();
  }

  document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", event => {
    event.preventDefault();
    navigate(button.dataset.page);
  }));
  document.querySelectorAll("[data-catalog-mode]").forEach(button => button.addEventListener("click", () => openCatalogMode(button.dataset.catalogMode)));
  document.getElementById("book-search").addEventListener("input", renderCatalog);
  document.getElementById("reader-back").addEventListener("click", closeReader);
  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.appTheme = state.appTheme === "dark" ? "light" : "dark";
    applyAppTheme();
    saveState();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") pauseReaderActivity();
    else startReaderActivity();
    updateTimer();
  });
  window.addEventListener("pagehide", pauseReaderActivity);
  window.addEventListener("resize", scheduleReaderRepagination);
  document.getElementById("gutenberg-search-form").addEventListener("submit", event => {
    event.preventDefault();
    searchGutenbergBooks(document.getElementById("gutenberg-search-query").value);
  });
  document.getElementById("gutenberg-more").addEventListener("click", async () => {
    if (!gutenbergSearchController || gutenbergSearchController.signal.aborted) {
      gutenbergSearchController = new AbortController();
    }
    const startIndex = gutenbergVisibleCount;
    gutenbergVisibleCount = Math.min(gutenbergSearchItems.length, startIndex + GUTENBERG_INITIAL_RESULT_LIMIT);
    renderGutenbergResults();
    await loadGutenbergDetails(startIndex, gutenbergVisibleCount, gutenbergSearchController.signal);
  });
  document.querySelectorAll("[data-reader-upload]").forEach(button => button.addEventListener("click", () => {
    document.getElementById("reader-import-file").click();
  }));
  document.getElementById("reader-import-file").addEventListener("change", async event => {
    const fileInput = event.currentTarget;
    const file = fileInput.files?.[0];
    if (!file) return;
    const bookId = selectedBook?.id;
    const button = document.getElementById("reader-upload-button");
    const status = document.getElementById("reader-import-status");
    button.disabled = true;
    status.textContent = `Обрабатываю файл «${file.name}» в браузере…`;
    try {
      if (pendingGutenbergImport) {
        const extension = file.name.split(".").pop().toLocaleLowerCase("en-US");
        const supportedFormat = pendingGutenbergImport.details.acquisitions
          .some(format => format.kind === extension);
        if (!supportedFormat) throw new Error("Выбери EPUB или TXT в формате, доступном на странице этой книги.");
        const book = createGutenbergBookRecord(pendingGutenbergImport);
        const documentRecord = await parseReaderUpload(file, book);
        await saveReaderDocument(documentRecord);
        saveGutenbergBookToLibrary(book);
        pendingGutenbergImport = null;
        document.getElementById("gutenberg-search-status").textContent = "";
        showToast("Книга сохранена в библиотеку BOOKLY.");
        await openReader(book.id, "read");
      } else {
        await importReaderBook(file, bookId);
        showToast("Полный текст сохранён в локальной библиотеке.");
        if (bookId && !document.getElementById("reader-screen").hidden && selectedBook?.id === bookId) {
          await openReader(bookId, "read");
        }
      }
    } catch (error) {
      console.error("BOOKLY: импорт книги не удался.", error);
      const message = error instanceof Error ? error.message : "Не удалось импортировать книгу.";
      status.textContent = message;
      showToast(message);
    } finally {
      button.disabled = false;
      fileInput.value = "";
    }
  });
  document.getElementById("reader-page-jump").addEventListener("submit", event => {
    event.preventDefault();
    const pageNumber = Number(document.getElementById("reader-page-input").value);
    if (readerDisplayMode === "binary" && readerBinaryFormat === "PDF") {
      if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > readerPdfDocument.numPages) {
        showToast(`Укажи страницу от 1 до ${readerPdfDocument.numPages}.`);
        return;
      }
      renderPdfReaderPage(pageNumber - 1).catch(showReaderRenderError);
      return;
    }
    if (readerDisplayMode === "binary" && readerBinaryFormat === "EPUB") {
      jumpToEpubPage(pageNumber).catch(showReaderRenderError);
      return;
    }
    if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > readerPages.length) {
      showToast(`Укажи страницу от 1 до ${readerPages.length}.`);
      return;
    }
    goToReaderPage(pageNumber - 1);
  });
  document.getElementById("reader-mode-read").addEventListener("click", () => {
    setReaderDisplayMode("binary");
  });
  document.getElementById("reader-mode-listen").addEventListener("click", () => {
    document.getElementById("reader-toc").hidden = true;
    document.getElementById("reader-settings").hidden = true;
    setReaderDisplayMode("text");
    populateSpeechVoices();
  });
  document.getElementById("reader-toc-toggle").addEventListener("click", () => {
    const panel = document.getElementById("reader-toc");
    panel.hidden = !panel.hidden;
    if (!panel.hidden) document.getElementById("reader-settings").hidden = true;
  });
  document.getElementById("reader-settings-toggle").addEventListener("click", () => {
    const panel = document.getElementById("reader-settings");
    panel.hidden = !panel.hidden;
    if (!panel.hidden) document.getElementById("reader-toc").hidden = true;
  });
  document.getElementById("reader-prev").addEventListener("click", () => moveReaderPage(-1));
  document.getElementById("reader-next").addEventListener("click", () => moveReaderPage(1));
  document.getElementById("reader-bookmark").addEventListener("click", toggleReaderBookmark);
  document.getElementById("reader-font-size").addEventListener("input", event => {
    state.readerSettings.fontSize = Number(event.target.value);
    document.getElementById("reader-font-label").textContent = `${state.readerSettings.fontSize} px`;
    document.getElementById("reader-paper").style.setProperty("--reader-font-size", `${state.readerSettings.fontSize}px`);
    saveState();
    if (readerDisplayMode === "binary" && readerBinaryFormat === "EPUB") applyEpubReaderSettings();
    scheduleReaderRepagination();
  });
  document.getElementById("reader-line-height").addEventListener("change", event => {
    state.readerSettings.lineHeight = Number(event.target.value);
    document.getElementById("reader-paper").style.setProperty("--reader-line-height", state.readerSettings.lineHeight);
    saveState();
    if (readerDisplayMode === "binary" && readerBinaryFormat === "EPUB") applyEpubReaderSettings();
    scheduleReaderRepagination();
  });
  document.querySelectorAll("[data-reader-theme]").forEach(button => button.addEventListener("click", () => {
    state.readerSettings.theme = button.dataset.readerTheme;
    document.getElementById("reader-paper").dataset.theme = state.readerSettings.theme;
    document.querySelectorAll("[data-reader-theme]").forEach(choice => choice.classList.toggle("active", choice === button));
    saveState();
    if (readerDisplayMode === "binary" && readerBinaryFormat === "EPUB") applyEpubReaderSettings();
  }));
  document.getElementById("audio-toggle").addEventListener("click", toggleSpeech);
  document.getElementById("audio-stop").addEventListener("click", () => {
    stopSpeech();
    audioStatusMessage = "Озвучивание остановлено";
    updateAudioStatus();
  });
  document.getElementById("audio-rate").value = state.readerSettings.speechRate;
  document.getElementById("audio-rate-label").textContent = `${state.readerSettings.speechRate}×`;
  document.getElementById("audio-rate").addEventListener("input", event => {
    state.readerSettings.speechRate = Number(event.target.value);
    document.getElementById("audio-rate-label").textContent = `${state.readerSettings.speechRate}×`;
    saveState();
  });
  document.getElementById("audio-voice").addEventListener("change", event => {
    updateSpeechPreferences(event.target.value);
    if (window.speechSynthesis?.speaking) {
      stopSpeech();
      toggleSpeech();
    }
  });
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = populateSpeechVoices;
    populateSpeechVoices();
  } else {
    updateAudioStatus();
  }
  populateAssistantBookOptions();
  renderAssistantSettings();
  document.getElementById("bookly-ai-open").addEventListener("click", openBooklyAssistant);
  document.getElementById("ai-new-conversation").addEventListener("click", () => {
    createAssistantConversation(document.getElementById("ai-context-book").value);
    renderBookAssistant();
    document.querySelector(".bookly-ai-window").classList.remove("history-open");
    document.getElementById("ai-history-toggle").setAttribute("aria-expanded", "false");
    document.getElementById("ai-input").focus();
  });
  document.getElementById("ai-context-book").addEventListener("change", event => {
    let conversation = getActiveAssistantConversation();
    if (!conversation) conversation = createAssistantConversation();
    conversation.bookId = getBook(event.target.value)?.id || "";
    if (!conversation.messages.length) conversation.title = conversation.bookId ? `Обсудить «${getBook(conversation.bookId).title}»` : "Новый разговор";
    conversation.updatedAt = new Date().toISOString();
    assistantBookId = conversation.bookId;
    saveState();
    renderBookAssistant();
  });
  document.getElementById("ai-history-toggle").addEventListener("click", event => {
    const windowElement = document.querySelector(".bookly-ai-window");
    const open = !windowElement.classList.contains("history-open");
    if (open) toggleAssistantSettings(false);
    windowElement.classList.toggle("history-open", open);
    event.currentTarget.setAttribute("aria-expanded", String(open));
  });
  document.getElementById("ai-history-close").addEventListener("click", () => {
    document.querySelector(".bookly-ai-window").classList.remove("history-open");
    document.getElementById("ai-history-toggle").setAttribute("aria-expanded", "false");
  });
  document.getElementById("ai-settings-toggle").addEventListener("click", () => toggleAssistantSettings());
  document.getElementById("ai-settings-close").addEventListener("click", () => toggleAssistantSettings(false));
  document.getElementById("ai-conversation-list").addEventListener("click", event => {
    const button = event.target.closest("[data-ai-conversation]");
    if (!button) return;
    state.activeAIConversationId = button.dataset.aiConversation;
    assistantBookId = getActiveAssistantConversation()?.bookId || "";
    saveState();
    renderBookAssistant();
    document.querySelector(".bookly-ai-window").classList.remove("history-open");
    document.getElementById("ai-history-toggle").setAttribute("aria-expanded", "false");
  });
  document.getElementById("ai-settings-panel").addEventListener("change", event => {
    if (event.target.matches("[data-ai-genre]")) {
      const genre = event.target.dataset.aiGenre;
      state.aiSettings.preferredGenres = event.target.checked
        ? [...new Set([...state.aiSettings.preferredGenres, genre])]
        : state.aiSettings.preferredGenres.filter(item => item !== genre);
      saveState();
    } else if (event.target.matches("[data-ai-author]")) {
      const authorId = event.target.dataset.aiAuthor;
      state.aiSettings.favoriteAuthors = event.target.checked
        ? [...new Set([...state.aiSettings.favoriteAuthors, authorId])]
        : state.aiSettings.favoriteAuthors.filter(item => item !== authorId);
      saveState();
    }
  });
  document.getElementById("ai-messages").addEventListener("click", event => {
    const openButton = event.target.closest("[data-ai-open-book]");
    if (openButton) {
      const book = getBook(openButton.dataset.aiOpenBook);
      if (book) {
        document.getElementById("book-ai-dialog").close();
        openBook(book.id);
      }
      return;
    }
    const messageElement = event.target.closest(".ai-message");
    const messageIndex = messageElement ? Array.from(document.getElementById("ai-messages").children).indexOf(messageElement) : -1;
    const conversation = getActiveAssistantConversation();
    const message = conversation?.messages[messageIndex];
    if (!message?.requiresSpoilerConfirmation) return;
    if (event.target.closest("[data-ai-spoiler-confirm]")) {
      message.requiresSpoilerConfirmation = false;
      saveState();
      renderBookAssistant();
      submitAssistantPrompt(message.spoilerPrompt, { addUser: false, spoilersAllowed: true });
    } else if (event.target.closest("[data-ai-spoiler-safe]")) {
      message.requiresSpoilerConfirmation = false;
      conversation.messages.push({ role: "assistant", text: "Хорошо, без спойлеров. Могу обсудить жанр, описание или сведения об авторе из каталога.", source: "demo" });
      conversation.updatedAt = new Date().toISOString();
      saveState();
      renderBookAssistant();
    }
  });
  document.querySelectorAll("[data-ai-prompt]").forEach(button => button.addEventListener("click", () => submitAssistantPrompt(button.dataset.aiPrompt)));
  document.getElementById("ai-form").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("ai-input");
    if (!input.value.trim()) return;
    submitAssistantPrompt(input.value);
    input.value = "";
    input.focus();
  });
  document.getElementById("ai-mic-button").addEventListener("click", startAssistantListening);
  document.getElementById("ai-speak-toggle").addEventListener("click", toggleAssistantSpeechOutput);
  document.getElementById("ai-stop-speech").addEventListener("click", () => {
    stopAssistantSpeech();
    setAssistantStatus("Озвучивание остановлено.");
  });
  document.getElementById("ai-settings-stop-speech").addEventListener("click", () => {
    stopAssistantSpeech();
    setAssistantStatus("Озвучивание остановлено.");
  });
  document.getElementById("ai-interrupt").addEventListener("click", interruptAssistant);
  document.getElementById("ai-voice-test").addEventListener("click", () => speakAssistantText("Привет! Это голос BOOKLY. Надеюсь, тебе удобно слушать."));
  document.getElementById("assistant-voice").addEventListener("change", event => {
    updateSpeechPreferences(event.target.value);
    if (window.speechSynthesis?.speaking) stopAssistantSpeech();
  });
  document.querySelectorAll("[data-ai-voice-gender]").forEach(button => button.addEventListener("click", () => {
    state.aiSettings.voiceGender = button.dataset.aiVoiceGender;
    const preferredVoice = getBestRussianVoice(state.aiSettings.voiceGender);
    state.aiSettings.voiceURI = preferredVoice ? getVoiceIdentifier(preferredVoice) : "";
    saveState();
    renderAssistantVoiceOptions();
    if (window.speechSynthesis?.speaking) stopAssistantSpeech();
  }));
  document.getElementById("ai-rate").addEventListener("input", event => {
    state.aiSettings.speechRate = Number(event.target.value);
    document.getElementById("ai-rate-value").textContent = `${state.aiSettings.speechRate.toFixed(2).replace(".", ",")}×`;
    saveState();
  });
  document.getElementById("ai-pitch").addEventListener("input", event => {
    state.aiSettings.pitch = Number(event.target.value);
    document.getElementById("ai-pitch-value").textContent = state.aiSettings.pitch.toFixed(2).replace(".", ",");
    saveState();
  });
  document.getElementById("book-ai-dialog").addEventListener("close", () => {
    if (assistantRecognition) assistantRecognition.stop();
    assistantRecognition = null;
    assistantIsListening = false;
    stopAssistantSpeech();
    document.getElementById("ai-settings-panel").hidden = true;
    document.querySelector(".bookly-ai-window").classList.remove("settings-open", "history-open");
    document.getElementById("ai-settings-toggle").setAttribute("aria-expanded", "false");
    document.getElementById("ai-history-toggle").setAttribute("aria-expanded", "false");
  });
  document.getElementById("genre-filter").addEventListener("change", event => {
    currentGenre = event.target.value;
    document.querySelectorAll("[data-genre]").forEach(pill => pill.classList.toggle("active", pill.dataset.genre === currentGenre));
    renderCatalog();
  });
  document.getElementById("sort-books").addEventListener("change", renderCatalog);
  document.querySelectorAll("[data-feed-filter]").forEach(button => button.addEventListener("click", () => {
    feedFilter = button.dataset.feedFilter;
    document.querySelectorAll("[data-feed-filter]").forEach(tab => tab.classList.toggle("active", tab === button));
    renderFeed();
  }));
  document.getElementById("new-post-top").addEventListener("click", openPostDialog);
  document.getElementById("composer-open").addEventListener("click", openPostDialog);
  document.getElementById("composer-open-icon").addEventListener("click", openPostDialog);
  document.getElementById("post-form").addEventListener("submit", event => {
    event.preventDefault();
    const text = document.getElementById("post-text").value.trim();
    if (!text) return;
    const kind = document.getElementById("post-type").value;
    const bookId = document.getElementById("post-book").value;
    const newPost = { id: `p-${Date.now()}`, kind, bookId, author: state.user.name, initials: state.user.name.trim().charAt(0).toLocaleUpperCase("ru"), time: "только что", text, likes: 0, liked: false, comments: 0 };
    state.posts.unshift(newPost);
    if (kind === "review") {
      state.customReviews[bookId] ||= [];
      state.customReviews[bookId].unshift({ name: state.user.name, initials: newPost.initials, text, rating: getBook(bookId)?.rating || 5 });
    }
    saveState();
    document.getElementById("post-dialog").close();
    document.getElementById("post-form").reset();
    renderFeed();
    if (currentPage === "book") renderBookDetail();
    updateDashboard(); showToast("Публикация добавлена в ленту.");
  });
  document.getElementById("save-quote").addEventListener("click", event => {
    state.quoteSaved = !state.quoteSaved;
    event.currentTarget.classList.toggle("saved", state.quoteSaved);
    event.currentTarget.innerHTML = `${state.quoteSaved ? "♥" : "♡"} <span>${state.quoteSaved ? "Цитата сохранена" : "Сохранить цитату"}</span>`;
    saveState(); showToast(state.quoteSaved ? "Цитата сохранена." : "Цитата удалена из сохранённых.");
  });
  document.getElementById("refresh-people").addEventListener("click", () => showToast("Ты уже видишь читателей рядом."));
  document.querySelectorAll(".follow-button").forEach(button => button.addEventListener("click", () => {
    const name = button.dataset.follow;
    const following = state.following.includes(name);
    state.following = following ? state.following.filter(person => person !== name) : [...state.following, name];
    button.classList.toggle("following", !following);
    button.setAttribute("aria-pressed", String(!following));
    button.textContent = following ? "+" : "✓";
    saveState();
    showToast(following ? "Подписка отменена." : "Теперь вы читаете рядом.");
  }));
  document.querySelectorAll(".follow-button").forEach(button => {
    const following = state.following.includes(button.dataset.follow);
    button.classList.toggle("following", following);
    button.setAttribute("aria-pressed", String(following));
    button.textContent = following ? "✓" : "+";
  });
  document.getElementById("header-search").addEventListener("click", () => { navigate("catalog"); document.getElementById("book-search").focus(); });
  document.getElementById("notifications-button").addEventListener("click", () => showToast("Новых уведомлений пока нет."));
  document.querySelectorAll("[data-shelf]").forEach(button => button.addEventListener("click", () => { currentShelf = button.dataset.shelf; renderShelves(); }));
  document.getElementById("browse-books").addEventListener("click", () => navigate("catalog"));
  document.getElementById("empty-browse").addEventListener("click", () => navigate("catalog"));
  document.getElementById("edit-goal").addEventListener("click", () => {
    document.getElementById("goal-input").value = state.goal;
    document.getElementById("goal-dialog").showModal();
  });
  document.getElementById("goal-form").addEventListener("submit", event => {
    event.preventDefault();
    const goal = Number(document.getElementById("goal-input").value);
    if (!Number.isInteger(goal) || goal < 1 || goal > 365) return showToast("Цель должна быть от 1 до 365 книг.");
    state.goal = goal; saveState(); updateDashboard();
    document.getElementById("goal-dialog").close(); showToast("Цель марафона обновлена.");
  });
  document.getElementById("edit-month-goal").addEventListener("click", () => {
    const month = localMonthKey(new Date());
    document.getElementById("month-goal-dialog-month").textContent = new Date().toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
    document.getElementById("month-goal-input").value = readingStats.monthlyGoals[month] || "";
    document.getElementById("month-goal-dialog").showModal();
  });
  document.getElementById("month-goal-form").addEventListener("submit", event => {
    event.preventDefault();
    const goal = Number(document.getElementById("month-goal-input").value);
    if (!Number.isInteger(goal) || goal < 1 || goal > 100) return showToast("Месячная цель должна быть от 1 до 100 книг.");
    readingStats.monthlyGoals[localMonthKey(new Date())] = goal;
    saveReadingStats();
    updateDashboard();
    document.getElementById("month-goal-dialog").close();
    showToast("Цель на месяц сохранена.");
  });
  document.getElementById("edit-profile").addEventListener("click", () => {
    document.getElementById("name-input").value = state.user.name;
    document.getElementById("bio-input").value = state.user.bio;
    document.getElementById("profile-dialog").showModal();
  });
  document.getElementById("profile-form").addEventListener("submit", event => {
    event.preventDefault();
    state.user.name = document.getElementById("name-input").value.trim();
    state.user.bio = document.getElementById("bio-input").value.trim();
    if (!state.user.name) return showToast("Укажи имя профиля.");
    if (activeAccount) {
      activeAccount.name = state.user.name;
      const account = accounts.find(item => item.email === activeAccount.email);
      if (account) {
        account.name = state.user.name;
        try {
          saveAccounts();
        } catch (error) {
          console.error("BOOKLY: не удалось сохранить имя аккаунта.", error);
          showToast("Имя профиля сохранено, но имя аккаунта обновить не удалось.");
        }
      }
    }
    saveState(); updateDashboard(); renderProfile();
    document.getElementById("profile-dialog").close(); showToast("Профиль обновлён.");
  });
  document.getElementById("edit-genres").addEventListener("click", () => {
    const available = genres.filter(genre => !state.user.genres.includes(genre));
    if (!available.length) return showToast("Все жанры уже добавлены.");
    const select = document.getElementById("favorite-genre-input");
    select.innerHTML = available.map(genre => `<option value="${escapeHTML(genre)}">${escapeHTML(genre)}</option>`).join("");
    document.getElementById("genre-dialog").showModal();
  });
  document.getElementById("genre-form").addEventListener("submit", event => {
    event.preventDefault();
    const genre = document.getElementById("favorite-genre-input").value;
    if (genre && !state.user.genres.includes(genre)) state.user.genres.push(genre);
    saveState(); renderProfile(); document.getElementById("genre-dialog").close(); showToast("Любимый жанр добавлен.");
  });

  applyAppTheme();
  initializeTimer();
  renderGenreControls();
  renderCatalog();
  renderFeed();
  renderShelves();
  renderProfile();
  updateDashboard();
  document.getElementById("marathon-year").textContent = currentYear;
  document.getElementById("feed-date").textContent = new Intl.DateTimeFormat("ru-RU", { weekday: "long", day: "numeric", month: "long" }).format(new Date()).toLocaleUpperCase("ru");
  if (state.quoteSaved) {
    const savedButton = document.getElementById("save-quote");
    savedButton.classList.add("saved");
    savedButton.innerHTML = `♥ <span>Цитата сохранена</span>`;
  }
  navigate("feed");
  seedAdminAccount().then(() => {
    activeAccount = readActiveAccount(accounts);
    activateReadingStats(activeAccount);
    activateTimerData();
    if (activeAccount) state.user.name = activeAccount.name;
    updateDashboard();
    renderProfile();
    initializeAuthentication();
  }).catch(error => {
    console.error("BOOKLY: не удалось подготовить демонстрационный аккаунт администратора.", error);
    activeAccount = readActiveAccount(accounts);
    activateReadingStats(activeAccount);
    activateTimerData();
    initializeAuthentication();
    if (!activeAccount) setAuthError("register", "Не удалось подготовить аккаунт администратора в локальном хранилище.");
  });
})();
