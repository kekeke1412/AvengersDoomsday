const officialGallery = [
    {
        src: "./assets/images/title_card.webp",
        title: "Title Card chính thức — Avengers: Doomsday",
        label: "Title Card"
    },
    {
        src: "./assets/images/poster_official_disney.webp",
        title: "Poster cận cảnh mặt nạ Doctor Doom (Disney)",
        label: "Mặt nạ Doom"
    },
    {
        src: "./assets/images/poster_d23.webp",
        title: "Poster D23 2026 — Bóng dáng Victor von Doom",
        label: "Poster D23"
    },
    {
        src: "./assets/images/poster_doomsday_alt.jpg",
        title: "Poster Teaser — Biểu tượng chữ A Latveria",
        label: "Poster Teaser"
    },
    {
        src: "./assets/images/loki_doomsday.webp",
        title: "Loki — Thần của những Câu chuyện (Doomsday)",
        label: "Loki"
    },
    {
        src: "./assets/images/scene_assemble.webp",
        title: "Cảnh Avengers & X-Men tập hợp đối đầu Sentinels",
        label: "Cảnh tập hợp"
    },
    {
        src: "./assets/images/thor_doomsday.webp",
        title: "Thor mang Odinforce đối đầu Doctor Doom",
        label: "Thor"
    }
];

const groupMeta = [
    { id: "all", label: "Tất cả" },
    { id: "doom-latveria", label: "Doom & Latveria" },
    { id: "f4-rogers", label: "F4 & Nhà Rogers" },
    { id: "avengers", label: "Avengers & Wakanda" },
    { id: "new-avengers", label: "New Avengers" },
    { id: "xmen", label: "X-Men (10005)" },
    { id: "cameo-vault", label: "Cameo, TVA & Vault" }
];

const actors = [
    // 1. Doom & Latveria (7)
    {
        name: "Robert Downey Jr.",
        role: "Victor von Doom / Doctor Doom",
        group: "doom-latveria",
        groupLabel: "Doom & Latveria",
        fate: "alive",
        fateLabel: "Sống • God Emperor",
        img: "./assets/images/rdj.jpg",
        bio: "Phản diện trung tâm từ Earth-828, lãnh chúa Latveria kiêm bậc thầy khoa học và hắc ma pháp. Vì mất vợ con trong vụ nổ thí nghiệm do gia đình Steve/Peggy dịch chuyển tới, Doom giết Loki, phá TVA, tống các anh hùng vào hầm đóng băng Vault và hiến tế James Rogers để kiến tạo Battleworld."
    },
    {
        name: "Sandra Hüller",
        role: "Valeria von Doom",
        group: "doom-latveria",
        groupLabel: "Doom & Latveria",
        fate: "dead",
        fateLabel: "Đã chết (Flashback)",
        img: "./assets/images/sandra_huller.jpg",
        bio: "Người vợ quá cố của Victor von Doom (xuất hiện trên bức tranh tường trong lâu đài Doom và trong cảnh hồi tưởng vụ nổ phòng thí nghiệm tại Earth-828)."
    },
    {
        name: "Jax James",
        role: "Malachi von Doom",
        group: "doom-latveria",
        groupLabel: "Doom & Latveria",
        fate: "dead",
        fateLabel: "Đã chết (Flashback)",
        img: null,
        bio: "Cậu con trai quá cố của Victor và Valeria von Doom. Cái chết của Malachi trong vụ nổ thí nghiệm trên Earth-828 là động cơ khiến Doom hận thù toàn bộ đa vũ trụ."
    },
    {
        name: "Katya Hazel Boirand",
        role: "Haazareth Amethyst (Phù thủy Latveria #1)",
        group: "doom-latveria",
        groupLabel: "Doom & Latveria",
        fate: "dead",
        fateLabel: "Đã chết",
        img: null,
        bio: "Một trong bộ ba phù thủy đeo mặt nạ (Haazareth Three) phục vụ Doctor Doom. Ả cải trang thành Mobius tại TVA (Owen Wilson đóng phân đoạn giả dạng) trước khi bị lộ và tiêu diệt."
    },
    {
        name: "Kendal Olivia Barrett",
        role: "Haazareth Heliodor (Phù thủy Latveria #2)",
        group: "doom-latveria",
        groupLabel: "Doom & Latveria",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: null,
        bio: "Thành viên thứ hai của hội phù thủy hắc ám đeo mặt nạ bảo vệ pháo đài Doomstadt và hỗ trợ khóa phép thuật lên Sue Storm."
    },
    {
        name: "Josie Pocock",
        role: "Phù thủy Latveria #3 (giả dạng mẹ Bob)",
        group: "doom-latveria",
        groupLabel: "Doom & Latveria",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: null,
        bio: "Thành viên thứ ba của Haazareth Three. Ả giả dạng Annie Reynolds (mẹ của Sentry) để tập kích nhà mẹ Bob, đâm gục Yelena Belova & Gambit và tấn công xuyên qua liên kết tâm trí của Giáo sư X."
    },
    {
        name: "Nicola Wright",
        role: "Annie Reynolds (Mẹ ruột Bob / Sentry)",
        group: "doom-latveria",
        groupLabel: "Doom & Latveria",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: null,
        bio: "Mẹ của Bob Reynolds; ngôi nhà của bà là nơi Yelena, Gambit và Giáo sư X ẩn náu trước khi bị phù thủy Latveria cải trang đột kích."
    },

    // 2. Fantastic Four & Nhà Rogers (9)
    {
        name: "Pedro Pascal",
        role: "Reed Richards / Mister Fantastic",
        group: "f4-rogers",
        groupLabel: "F4 & Nhà Rogers",
        fate: "alive",
        fateLabel: "Sống (Battleworld)",
        img: "./assets/images/pedro_pascal.jpg",
        bio: "Thủ lĩnh F4 từ Earth-828, bạn học cũ MIT của Doom và là người khởi xướng kế hoạch 3 khẩu đại bác plasma. Bị bắt vào hầm Vault rồi tái sinh trên Battleworld với ký ức bị tẩy sạch, đứng đọc 'sáng thế ký' ca tụng God Emperor Doom."
    },
    {
        name: "Vanessa Kirby",
        role: "Sue Storm / Invisible Woman",
        group: "f4-rogers",
        groupLabel: "F4 & Nhà Rogers",
        fate: "alive",
        fateLabel: "Sống (Battleworld)",
        img: "./assets/images/vanessa_kirby.jpg",
        bio: "Người duy nhất cảnh giác Doom ngay từ đầu. Cô cùng Namor phá hủy khẩu pháo Earth-616, lẻn vào hầm Vault phát hiện hàng loạt siêu anh hùng bị đóng băng, suýt giết được Doom trước khi bị phù thủy khống chế."
    },
    {
        name: "Joseph Quinn",
        role: "Johnny Storm / Human Torch",
        group: "f4-rogers",
        groupLabel: "F4 & Nhà Rogers",
        fate: "alive",
        fateLabel: "Sống (Battleworld)",
        img: "./assets/images/joseph_quinn.jpg",
        bio: "Phối hợp cùng Scott Lang và Red Guardian tại khẩu đại bác Earth-828. Cuối phim xuất hiện bị biến đổi và phục tùng bên ngai vàng của Doom trên Battleworld."
    },
    {
        name: "Ebon Moss-Bachrach",
        role: "Ben Grimm / The Thing",
        group: "f4-rogers",
        groupLabel: "F4 & Nhà Rogers",
        fate: "alive",
        fateLabel: "Sống (Battleworld)",
        img: "./assets/images/ebon_moss.jpg",
        bio: "Tham gia mũi đột kích trực diện vào Doomstadt cùng Sam Wilson và Bucky Barnes. Trên Battleworld, Ben xuất hiện với cơ thể bị Doom biến đổi thành đá đen đứng hầu cạnh ngai vàng."
    },
    {
        name: "Freddie Morrison",
        role: "Franklin Richards",
        group: "f4-rogers",
        groupLabel: "F4 & Nhà Rogers",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: null,
        bio: "Con trai mang siêu năng lực to lớn của Reed Richards và Sue Storm. Cậu bé bị Doctor Doom bắt giữ và giam trong hầm đóng băng Vault cùng các siêu anh hùng đa vũ trụ."
    },
    {
        name: "Matthew Wood",
        role: "H.E.R.B.I.E. (Lồng tiếng)",
        group: "f4-rogers",
        groupLabel: "F4 & Nhà Rogers",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: "./assets/images/matthew_wood.jpg",
        bio: "Robot đồng hành quen thuộc của nhóm Fantastic Four tại tòa nhà Baxter trên Earth-828 (do nghệ sĩ rối Jack thao tác trên phim trường)."
    },
    {
        name: "Chris Evans",
        role: "Steve Rogers / Nomad",
        group: "f4-rogers",
        groupLabel: "F4 & Nhà Rogers",
        fate: "alive",
        fateLabel: "Sống (Đấu sĩ)",
        img: "./assets/images/chris_evans.jpg",
        bio: "Được Loki đưa sang Earth-828 cùng Peggy và con trai James. Anh làm cầu nối các phe, cùng Thor tới TVA, bất ngờ không nhấc được Mjolnir trước Doom, bị đổ lỗi gây ra thảm kịch gia đình Doom và cuối phim trở thành đấu sĩ giác đấu Nomad trên Battleworld."
    },
    {
        name: "Hayley Atwell",
        role: "Peggy Carter",
        group: "f4-rogers",
        groupLabel: "F4 & Nhà Rogers",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/hayley_atwell.jpg",
        bio: "Vợ của Steve Rogers sống ẩn dật tại Earth-828. Sau khi Earth-10005 sụp đổ, Peggy bị Doom bắt cóc cùng con trai James về pháo đài Latveria và đưa vào hầm đóng băng."
    },
    {
        name: "Pacino Khan • Austin Rich • Wesley Holloway",
        role: "James Rogers (4t • 7t • 12t)",
        group: "f4-rogers",
        groupLabel: "F4 & Nhà Rogers",
        fate: "dead",
        fateLabel: "Đã chết (Hiến tế)",
        img: null,
        bio: "Cậu con trai của Steve Rogers và Peggy Carter (Wesley Holloway đóng bản 12 tuổi). Vì nghi lễ lập Battleworld đòi hỏi một linh hồn thuần khiết, Doom đã tước linh hồn James kết hợp với World Heart của Loki để trả thù Steve."
    },

    // 3. Avengers, Wakanda, Talokan & Trẻ (15)
    {
        name: "Chris Hemsworth",
        role: "Thor Odinson",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "dead",
        fateLabel: "Đã chết",
        img: "./assets/images/chris_hemsworth.jpg",
        bio: "Cùng Steve tới TVA phát hiện cái chết của Loki. Trong trận cuối, Thor được Odin ban Odinforce, đánh vỡ mặt nạ Doom nhưng chết lặng khi thấy mặt giống Tony Stark. Doom bắn tia phép xuyên ngực giết chết Thor bên cạnh Stormbreaker."
    },
    {
        name: "Anthony Mackie",
        role: "Sam Wilson / Captain America",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/anthony_mackie.jpg",
        bio: "Thủ lĩnh biệt đội Avengers của Earth-616, hòa giải tạm thời với New Avengers. Sam chỉ huy mũi tấn công trực diện Doomstadt rồi bị Doom dịch chuyển bắt vào hầm đóng băng."
    },
    {
        name: "Paul Rudd",
        role: "Scott Lang / Ant-Man",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "dead",
        fateLabel: "Đã chết (Hy sinh)",
        img: "./assets/images/paul_rudd.jpg",
        bio: "Tạo nên khoảnh khắc xúc động nhất phim: thu nhỏ chui vào lõi khẩu đại bác plasma Earth-828 kích hoạt tự hủy để cứu X-Men, gọi điện chia tay con gái Cassie Lang (nối tiếp công thức bánh bông lan đầu phim)."
    },
    {
        name: "Simu Liu",
        role: "Xu Shang-Chi",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: "./assets/images/simu_liu.jpg",
        bio: "Sử dụng Thập Nhẫn (được Magneto sạc năng lượng từ tầng điện ly) hợp lực với Namor và Sentry gồng mình ngăn hai Trái Đất va chạm trước khi thực tại sụp đổ."
    },
    {
        name: "Danny Ramirez",
        role: "Joaquin Torres / Falcon",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/danny_ramirez.jpg",
        bio: "Đồng hành cùng Sam Wilson đột kích Doomstadt và là anh hùng đầu tiên bị Doctor Doom dùng cổng dịch chuyển tống vào trạng thái đóng băng trong Vault."
    },
    {
        name: "Letitia Wright",
        role: "Shuri / Black Panther",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/letitia_wright.jpg",
        bio: "Đại diện Wakanda tham gia chiến dịch 3 đại bác và đột kích Doomstadt trước khi bị giam trong Vault (Letitia Wright xác nhận nhiều cảnh chiến đấu của cô đã bị cắt khỏi bản rạp)."
    },
    {
        name: "Winston Duke",
        role: "M'Baku",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/winston_duke.jpg",
        bio: "Quốc vương Wakanda sát cánh cùng Shuri và các siêu anh hùng Earth-616 chống lại Doom trước khi bị đưa vào trạng thái đóng băng."
    },
    {
        name: "Tenoch Huerta Mejía",
        role: "Namor",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: "./assets/images/tenoch_huerta.jpg",
        bio: "Quốc vương Talokan cùng Sue Storm phá hủy khẩu pháo plasma Earth-616, sau đó hợp sức cùng Shang-Chi và Magneto giữ hai Trái Đất khỏi vụ va chạm cuối cùng."
    },
    {
        name: "Mabel Cadena",
        role: "Namora",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: "./assets/images/mabel_cadena.jpg",
        bio: "Nữ chiến binh Talokanil thân cận của Namor sát cánh trong liên minh Earth-616 bảo vệ khẩu đại bác plasma."
    },
    {
        name: "Alex Livinalli",
        role: "Attuma",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: null,
        bio: "Tướng quân Talokanil đồng hành cùng Namor và Namora trên mặt trận Earth-616."
    },
    {
        name: "Kathryn Newton",
        role: "Cassie Lang / Stature",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: "./assets/images/kathryn_newton.jpg",
        bio: "Nghe cuộc gọi chia tay cuối đời từ cha (Scott Lang / Ant-Man) khi ông phá pháo Earth-828, sau đó được Kate Bishop và Kamala Khan an ủi trong căn hộ của Kate."
    },
    {
        name: "Hailee Steinfeld",
        role: "Kate Bishop / Hawkeye",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: "./assets/images/hailee_steinfeld.jpg",
        bio: "Căn hộ của cô là nơi tụ họp nhóm anh hùng trẻ (cùng Cassie Lang và Ms. Marvel); số phận chưa rõ khi hai Trái Đất va chạm (nhiều cảnh Young Avengers được tin là bị cắt)."
    },
    {
        name: "Iman Vellani",
        role: "Kamala Khan / Ms. Marvel",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: "./assets/images/iman_vellani.webp",
        bio: "Xuất hiện cameo ngắn cùng Kate Bishop và Cassie Lang khi cuộc xâm thực cuối cùng ập tới Earth-616."
    },
    {
        name: "India Rose Hemsworth",
        role: "Love (Con gái nuôi Thor)",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: null,
        bio: "Xuất hiện ngắn làm điểm tựa tinh thần cho Thor; trước khi trút hơi thở cuối cùng, Thor vẫn thì thầm lời hứa sẽ trở về với cô bé."
    },
    {
        name: "Anthony Hopkins",
        role: "Odin (Cameo giọng nói)",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        fate: "dead",
        fateLabel: "Tinh linh Valhalla",
        img: "./assets/images/anthony_hopkins.jpg",
        bio: "Trở lại bất ngờ sau gần một thập kỷ kể từ Thor: Ragnarok qua giọng nói khi Thor cầu nguyện, ban tặng lại sức mạnh tối thượng Odinforce."
    },

    // 4. New Avengers (6)
    {
        name: "Florence Pugh",
        role: "Yelena Belova / Black Widow",
        group: "new-avengers",
        groupLabel: "New Avengers",
        fate: "unknown",
        fateLabel: "Chưa rõ (Bị đâm)",
        img: "./assets/images/florence_pugh.jpg",
        bio: "Trụ cột cảm xúc của New Avengers (và có 1 cảnh diễn Mystique cải trang thành Yelena). Cùng Gambit bảo vệ Bob & Giáo sư X ở nhà mẹ Bob trước khi bị phù thủy Latveria đâm trọng thương."
    },
    {
        name: "Sebastian Stan",
        role: "Bucky Barnes / Winter Soldier",
        group: "new-avengers",
        groupLabel: "New Avengers",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/sebastian_stan.jpg",
        bio: "Thủ lĩnh thực tế của New Avengers, tạm gác hiềm khích với đội của Sam Wilson để cùng đột kích Doomstadt trước khi bị Doom bắt vào hầm đóng băng."
    },
    {
        name: "Wyatt Russell",
        role: "John Walker / U.S. Agent",
        group: "new-avengers",
        groupLabel: "New Avengers",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/wyatt_russell.jpg",
        bio: "Thành viên New Avengers tham gia chiến dịch chống lại Doctor Doom và kết thúc trong trạng thái đóng băng ở tháp Doomstadt."
    },
    {
        name: "David Harbour",
        role: "Alexei Shostakov / Red Guardian",
        group: "new-avengers",
        groupLabel: "New Avengers",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/david_harbour.jpg",
        bio: "Hỗ trợ Scott Lang và Johnny Storm ở khẩu đại bác plasma trên Earth-828 rồi bị bắt giam trong Vault cùng các thành viên New Avengers."
    },
    {
        name: "Hannah John-Kamen",
        role: "Ava Starr / Ghost",
        group: "new-avengers",
        groupLabel: "New Avengers",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/hannah_john_kamen.jpg",
        bio: "Sát cánh cùng Bucky và John Walker trong cuộc đối đầu với lực lượng của Doom trước khi bị tống vào hầm đóng băng."
    },
    {
        name: "Lewis Pullman",
        role: "Bob Reynolds / Sentry (Void)",
        group: "new-avengers",
        groupLabel: "New Avengers",
        fate: "unknown",
        fateLabel: "Chưa rõ (Void?)",
        img: "./assets/images/lewis_pullman.jpg",
        bio: "Được Giáo sư X kết nối tâm trí thuyết phục bay ra ngăn hai Trái Đất va chạm. Khi phù thủy Latveria đánh xuyên qua sóng não Giáo sư X, Sentry mất kiểm soát (một số bản chiếu ghi nhận Void trỗi dậy) và biến mất không rõ tung tích."
    },

    // 5. X-Men Earth-10005 (10)
    {
        name: "Patrick Stewart",
        role: "Charles Xavier / Professor X",
        group: "xmen",
        groupLabel: "X-Men (10005)",
        fate: "dead",
        fateLabel: "Nghi chết • Vai cuối",
        img: "./assets/images/patrick_stewart.jpg",
        bio: "Đóng vai trò 'lương tâm' của bộ phim; kết nối tâm trí hỗ trợ Bob / Sentry nhưng bị phù thủy Latveria tấn công xuyên sóng não. Đây là màn trình diễn cuối cùng của cố nghệ sĩ Patrick Stewart (mất 28/10/2026)."
    },
    {
        name: "Ian McKellen",
        role: "Erik Lehnsherr / Magneto",
        group: "xmen",
        groupLabel: "X-Men (10005)",
        fate: "unknown",
        fateLabel: "Chưa rõ",
        img: "./assets/images/ian_mckellen.jpg",
        bio: "Cướp kíp nổ bom phản vật chất xóa sổ vũ trụ Tobey Maguire ở mở màn. Sau đó thất bại khi cố giật mặt nạ phép thuật của Doom; cuối phim sạc tầng điện ly tiếp sức cho Shang-Chi giữ hai Trái Đất."
    },
    {
        name: "James Marsden",
        role: "Scott Summers / Cyclops",
        group: "xmen",
        groupLabel: "X-Men (10005)",
        fate: "dead",
        fateLabel: "Đã chết (Hy sinh)",
        img: "./assets/images/james_marsden.jpg",
        bio: "Cuối cùng cũng tỏa sáng đúng chất thủ lĩnh X-Men trong bộ giáp xanh–vàng chuẩn truyện tranh. Ông hô vang 'To me, my X-Men!' rồi hy sinh tung chưởng optic blast cản Sentinels cho cả đội rút lui."
    },
    {
        name: "Kelsey Grammer",
        role: "Hank McCoy / Beast",
        group: "xmen",
        groupLabel: "X-Men (10005)",
        fate: "dead",
        fateLabel: "Đã chết",
        img: "./assets/images/kelsey_grammer.jpg",
        bio: "Phối hợp với Reed Richards vận hành khẩu đại bác plasma trên Earth-10005; bị Doctor Doom dùng ma thuật bẻ gãy cổ tàn nhẫn ngay tại X-Mansion."
    },
    {
        name: "Alan Cumming",
        role: "Kurt Wagner / Nightcrawler",
        group: "xmen",
        groupLabel: "X-Men (10005)",
        fate: "dead",
        fateLabel: "Đã chết",
        img: "./assets/images/alan_cumming.jpg",
        bio: "Trở lại sau hơn 20 năm kể từ X2 (2003); bị thương nặng ở bụng khi quay lại tìm Mystique và gắng đưa đồng đội lên X-Jet trước khi qua đời trên khoang bay."
    },
    {
        name: "Rebecca Romijn",
        role: "Raven Darkhölme / Mystique",
        group: "xmen",
        groupLabel: "X-Men (10005)",
        fate: "unknown",
        fateLabel: "Mất tích (nghi chết)",
        img: "./assets/images/rebecca_romijn.jpg",
        bio: "Chiến đấu võ thuật cận chiến (từng cải trang thành Yelena và một cô bé) nhưng mất tích giữa đống đổ nát khi Earth-10005 phát nổ — không hề tìm thấy thi thể."
    },
    {
        name: "Matilda Firth",
        role: "Cô bé (Mystique cải trang)",
        group: "xmen",
        groupLabel: "X-Men (10005)",
        fate: "unknown",
        fateLabel: "Vai cải trang",
        img: null,
        bio: "Nữ diễn viên nhí được ghi danh là 'Young Girl / Little Girl' — thực chất là hình dạng cải trang của Mystique trong phim."
    },
    {
        name: "Channing Tatum",
        role: "Remy LeBeau / Gambit",
        group: "xmen",
        groupLabel: "X-Men (10005)",
        fate: "unknown",
        fateLabel: "Chưa rõ (Bị đâm)",
        img: "./assets/images/channing_tatum.jpg",
        bio: "Điểm sáng bất ngờ với tông nghiêm túc hơn Deadpool & Wolverine. Ở lại bảo vệ Yelena, Bob và Giáo sư X tại nhà mẹ Bob rồi bị phù thủy Latveria đâm bị thương."
    },
    {
        name: "Hugh Jackman",
        role: "Logan / Wolverine",
        group: "xmen",
        groupLabel: "X-Men (10005)",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/hugh_jackman.webp",
        bio: "Cameo mở đầu cùng Deadpool lái X-Jet đặt bom phản vật chất lên vũ trụ Tobey Maguire. Tưởng đã chết khi hành tinh nổ nhưng thực tế được Doom bí mật bắt giữ đưa vào hầm Vault cho Battleworld."
    },
    {
        name: "Ryan Reynolds",
        role: "Wade Wilson / Deadpool",
        group: "xmen",
        groupLabel: "X-Men (10005)",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/deadpool_doomsday.webp",
        bio: "Tương tác hài hước gọi Spider-Man (Tobey) là thần tượng khi đấu tay đôi đầu phim. Bị Doom bắt đưa vào Vault (cảnh Wade thoát ra đánh Reed Richards ở X-Mansion đã bị cắt)."
    },

    // 6. Cameo, TVA & Hầm đóng băng Vault (14)
    {
        name: "Tobey Maguire",
        role: "Peter Parker / Spider-Man (Biến thể)",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "dead",
        fateLabel: "Đã chết",
        img: "./assets/images/tobey_maguire.jpg",
        bio: "Cái chết lớn đầu tiên: đại diện một vũ trụ đối đầu X-Men (tờ Weekly Bugle, giáp mới, gọi điện cho 'Doc'). Bị Magneto hất rơi thiệt mạng khi bom phản vật chất hủy diệt cả hành tinh."
    },
    {
        name: "Robert Downey Jr.",
        role: "Tony Stark / Iron Man (Biến thể)",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "alive",
        fateLabel: "Sống (Twist cuối)",
        img: "./assets/images/rdj.jpg",
        bio: "Cú twist pre-credits trên nền nhạc AC/DC 'Back in Black': chính là người thoát khỏi vụ xâm thực đầu phim trên tàu Stark Solutions và rơi xuống Battleworld với mái tóc dài và bộ giáp đỏ-vàng/sci-fi."
    },
    {
        name: "Tom Hiddleston",
        role: "Loki (Thần của những Câu chuyện)",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "dead",
        fateLabel: "Đã chết (ngoài hình)",
        img: "./assets/images/loki_doomsday.webp",
        bio: "Cứu Steve & Peggy khỏi TVA bằng cách đưa sang Earth-828, nhưng lại vô tình châm ngòi thảm kịch của Doom. Bị Doom giết ngoài màn hình tại Yggdrasil để móc lấy World Heart."
    },
    {
        name: "Owen Wilson",
        role: "Mobius M. Mobius",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "dead",
        fateLabel: "Đã chết (TVA nổ)",
        img: "./assets/images/owen_wilson.jpg",
        bio: "Được cho là đã chết ngoài màn hình khi Doom san phẳng TVA. 'Mobius' mà Thor và Steve trò chuyện thực chất chỉ là phù thủy Latveria Haazareth Amethyst giả dạng."
    },
    {
        name: "Elizabeth Olsen",
        role: "Wanda Maximoff / Scarlet Witch",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/elizabeth_olsen.jpg",
        bio: "Được Doom hồi sinh sau sự kiện Multiverse of Madness; chính Doom thừa nhận Wanda là đối thủ khó khuất phục nhất trước khi rút phép thuật và nhốt cô trong hầm đóng băng."
    },
    {
        name: "Mark Ruffalo",
        role: "Bruce Banner / Hulk",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/mark_ruffalo.jpg",
        bio: "Nối tiếp post-credits của Spider-Man: Brand New Day, Banner đã bị Doom bắt giữ và nằm trong hàng dài siêu anh hùng đóng băng dưới pháo đài Latveria."
    },
    {
        name: "Tom Holland",
        role: "Peter Parker / Spider-Man (MCU)",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/tom_holland.jpg",
        bio: "Yelena trách anh 'bùng kèo' hội quân, thực chất Peter đã bị Doom bí mật bắt giữ và xuất hiện chớp nhoáng (~1 giây) trong hầm đóng băng Vault — sẵn sàng cho vai trò lớn ở Secret Wars."
    },
    {
        name: "Benedict Cumberbatch",
        role: "Stephen Strange / Doctor Strange",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/benedict_cumberbatch.jpg",
        bio: "Bị giam trong trạng thái đóng băng ở hầm Vault của Doom (từng được hé lộ trong cảnh bổ sung của Endgame: Encore)."
    },
    {
        name: "Benedict Wong",
        role: "Wong (Phù thủy tối thượng)",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/benedict_wong.jpg",
        bio: "Xuất hiện cameo trong trạng thái đóng băng bên cạnh Doctor Strange dưới hầm Vault của pháo đài Doomstadt."
    },
    {
        name: "Brie Larson",
        role: "Carol Danvers / Captain Marvel",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/brie_larson.jpg",
        bio: "Bị Doom bắt cóc rút năng lượng vũ trụ và giam giữ trong Vault để chờ tái sinh trên Battleworld."
    },
    {
        name: "Teyonah Parris",
        role: "Monica Rambeau",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "vault",
        fateLabel: "Bị bắt (Vault)",
        img: "./assets/images/teyonah_parris.jpg",
        bio: "Xuất hiện bị đóng băng ngay cạnh Carol Danvers trong hầm chứa của Doom sau thời gian lạc sang thực tại khác."
    },
    {
        name: "Wendell Pierce",
        role: "Nghị sĩ Gary",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "unknown",
        fateLabel: "Cameo màn hình",
        img: "./assets/images/wendell_pierce.jpg",
        bio: "Nhân vật từng xuất hiện ở Thunderbolts*, có cameo thoáng qua trên màn hình theo dõi tại trụ sở TVA."
    },
    {
        name: "Joseph Culp",
        role: "Trợ lý Quốc hội (Easter egg 1994)",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "unknown",
        fateLabel: "Cameo tri ân",
        img: "./assets/images/joseph_culp.jpg",
        bio: "Tri ân đặc biệt: Joseph Culp chính là nam diễn viên đầu tiên từng đóng Doctor Doom bản live-action trong bộ phim The Fantastic Four (1994) chưa từng phát hành."
    },
    {
        name: "Dàn Red Hulks (Savage Land)",
        role: "Kỵ sĩ cưỡi T-Rex (Post-credits)",
        group: "cameo-vault",
        groupLabel: "Cameo & Vault",
        fate: "alive",
        fateLabel: "Sống (Battleworld)",
        img: "./assets/images/harrison_ford.jpg",
        bio: "Cảnh post-credits ĐỘC QUYỀN rạp Infinity Vision: dàn Red Hulks để tóc mohawk cưỡi khủng long T-Rex (gợi nhắc Devil Dinosaur & Planet Hulk). Chưa xác nhận liệu Thunderbolt Ross của Harrison Ford có xuất hiện trong nhóm này hay không."
    }
];

const leaksData = [
    {
        status: "confirmed",
        verdict: "ĐÚNG 100%",
        source: "Leak Nga (Qewbite / Telegram, 07/2026)",
        title: "Bức tranh tường sau lưng Doctor Doom là vợ và con đã chết",
        detail: "Nhiều người đoán đó là mẹ Victor và Doom lúc nhỏ, nhưng leak nói đúng đó là Valeria & Malachi von Doom bị chết trong vụ nổ thí nghiệm."
    },
    {
        status: "confirmed",
        verdict: "ĐÚNG 100%",
        source: "MyTimeToShineH (01/2026)",
        title: "Tai nạn gia đình Doom liên quan tới Steve Rogers du hành thời gian",
        detail: "Đúng hoàn toàn: việc Steve và Peggy trốn sang Earth-828 đã làm lệch thí nghiệm năng lượng của Doom, giết vợ con anh và biến Steve thành mục tiêu trả thù."
    },
    {
        status: "confirmed",
        verdict: "ĐÚNG 100%",
        source: "Leak Nga & John Campea (07/2026)",
        title: "Thor tái đấu tay đôi với Doctor Doom (tái hiện Infinity War)",
        detail: "Chính xác — thậm chí còn kèm twist chấn động: Thor giật vỡ mặt nạ Doom, thấy mặt Tony Stark rồi bị bắn xuyên ngực thiệt mạng."
    },
    {
        status: "confirmed",
        verdict: "ĐÚNG 100%",
        source: "DanielRPK vs. Qewbite (07/2026)",
        title: "Trang phục Spider-Man của Tobey Maguire được nâng cấp (không phải Iron Spider)",
        detail: "DanielRPK phản bác tin đồn Iron Spider là đúng; Tobey mặc giáp nâng cấp riêng với vết sẹo mới và có cuộc gọi cầu cứu 'Doc'."
    },
    {
        status: "confirmed",
        verdict: "ĐÚNG 100%",
        source: "Leak Nga / VisionQuest (11/2026)",
        title: "Doom hồi sinh và hút sức mạnh Chaos Magic của Scarlet Witch",
        detail: "Wanda xuất hiện bị giam trong hầm đóng băng Vault; Doom thừa nhận cô là đối thủ khó bắt nhất."
    },
    {
        status: "confirmed",
        verdict: "ĐÚNG 100%",
        source: "Endgame: Encore & Brand New Day",
        title: "Hulk, Doctor Strange, Wong, Captain Marvel & Monica bị bắt giữ",
        detail: "Tất cả đều góp mặt trong hầm đóng băng 'Ark / Vault' dưới pháo đài Latveria cùng Spider-Man (Tom Holland)."
    },
    {
        status: "confirmed",
        verdict: "ĐÚNG (cắt ngắn)",
        source: "Leak Nga (11/2026)",
        title: "Kate Bishop, Cassie Lang & Ms. Marvel có mặt trong phim",
        detail: "Cả ba xuất hiện đúng nhưng chỉ còn một phân đoạn ngắn an ủi nhau ở căn hộ của Kate sau khi Scott Lang hy sinh."
    },
    {
        status: "confirmed",
        verdict: "ĐÚNG (độc quyền)",
        source: "Cryptic HD Quality / Disney (12/2026)",
        title: "Cảnh post-credits Savage Land chỉ chiếu rạp Infinity Vision",
        detail: "Được Disney xác nhận ngày 15/12: bản rạp thường có pre-credits Tony Stark & tri ân Patrick Stewart; cảnh Red Hulks cưỡi T-Rex chỉ có ở rạp Infinity Vision."
    },
    {
        status: "cut",
        verdict: "BỊ CẮT BỎ",
        source: "Ảnh hậu trường & VFX leak",
        title: "Nhân vật Boris (pháp sư đeo mặt nạ dịch chuyển cho Doom)",
        detail: "Đã quay và có ảnh trang phục/VFX rò rỉ (từng bị đồn là Doctor Strange đội lốt), nhưng Boris bị gạt hoàn toàn khỏi bản chiếu rạp."
    },
    {
        status: "cut",
        verdict: "BỊ CẮT BỎ",
        source: "Ảnh rò rỉ trường quay",
        title: "Deadpool sống sót và giao chiến với Mister Fantastic ở X-Mansion",
        detail: "Kịch bản ban đầu cho Wade thoát cảnh mở màn và đánh Reed Richards trước khi dẫn đồng đội quay lại trận cuối; bản phim đổi thành Doom bắt Deadpool ngay sau mở màn."
    },
    {
        status: "cut",
        verdict: "BỊ CẮT BỎ",
        source: "Concept art & ảnh leak",
        title: "Thanh đại kiếm khổng lồ của Doctor Doom (nghi chém đứt tay Thor)",
        detail: "Đã bị loại khỏi bản dựng cuối; ở bản rạp, Doom dùng tia năng lượng bắn xuyên ngực Thor."
    },
    {
        status: "cut",
        verdict: "BỊ CẮT BỎ",
        source: "Leak hậu kỳ",
        title: "Cảnh Loki & Mobius gặp Giáo sư X tại trụ sở TVA",
        detail: "Bị cắt hoàn toàn khi phim thu gọn xuống còn 150 phút."
    },
    {
        status: "cut",
        verdict: "BỊ CẮT BỎ",
        source: "Leak phim trường & phỏng vấn diễn viên",
        title: "Magneto bị Sentinel tóm gọn, cảnh Doom gặp Sue/Franklin ở Baxter & cảnh Shuri",
        detail: "Chính Letitia Wright xác nhận nhiều cảnh đánh nhau đã bị cắt. Trận cuối trong lâu đài Doom cũng được tinh giản mạnh."
    },
    {
        status: "false",
        verdict: "SAI",
        source: "Tin đồn mạng xã hội",
        title: "Danh tính thật của bộ ba Phù thủy Latveria là Clea, Sylvie hoặc Wanda",
        detail: "Hoàn toàn sai: cả ba giữ nguyên mặt nạ suốt phim và không được tiết lộ là nhân vật quen thuộc nào."
    },
    {
        status: "false",
        verdict: "SAI",
        source: "Thuyết fan sau D23 (08/2026)",
        title: "Có 2 Doctor Doom — Cillian Murphy mới là Doom thật",
        detail: "Bị đạo diễn Joe Russo bác bỏ và thực tế phim chỉ có duy nhất Doctor Doom do RDJ thủ vai."
    },
    {
        status: "false",
        verdict: "SAI",
        source: "Thuyết fan Reddit (07/2026)",
        title: "RDJ chỉ là mồi nhử, Pedro Pascal mới là Doctor Doom thật",
        detail: "Sai 100%; Pedro Pascal chỉ đóng Reed Richards / Mister Fantastic."
    },
    {
        status: "false",
        verdict: "SAI",
        source: "Leak chưa kiểm chứng trước công chiếu",
        title: "White Vision, Billy & Tommy Maximoff xuất hiện giải cứu Wanda",
        detail: "Không có bất kỳ ai trong ba nhân vật này góp mặt trong Avengers: Doomsday."
    },
    {
        status: "false",
        verdict: "CHƯA GIẢI THÍCH",
        source: "Phát biểu của Kevin Feige",
        title: "Doctor Doom 'không phải biến thể Tony Stark'",
        detail: "Dù Feige phủ nhận trước khi ra mắt, phim lại lộ khuôn mặt Doom giống hệt Tony Stark và Doom thú nhận đã giết 'hàng ngàn' Stark — để ngỏ lời giải cho Secret Wars."
    },
    {
        status: "ai",
        verdict: "GIẢ (AI SLOP)",
        source: "X / Telegram (07–12/2026)",
        title: "Ảnh Magneto băng tay ngồi cùng Gambit (có Mjolnir) & clip 'Thor hồi sinh Iron Man'",
        detail: "Hàng loạt ảnh dựng bằng AI và clip cắt ghép giả mạo lan truyền trước buổi premiere đều không có thật trong phim."
    }
];

const deathTimeline = [
    { order: 1, title: "Spider-Man (Tobey Maguire) & cả vũ trụ của anh", desc: "Bị Magneto hất rơi thiệt mạng ngay trước khi quả bom phản vật chất xóa sổ toàn bộ hành tinh.", note: "Mở màn phim" },
    { order: 2, title: "Valeria & Malachi von Doom", desc: "Vợ và con trai Victor von Doom tử nạn trong vụ nổ thí nghiệm năng lượng ở Earth-828 khi gia đình Steve/Peggy dịch chuyển tới.", note: "Hồi tưởng / Flashback" },
    { order: 3, title: "Loki (Thần của những Câu chuyện)", desc: "Bị Doom giết ngoài màn hình tại Yggdrasil và móc Trái Tim Thế Giới (World Heart) khỏi lồng ngực.", note: "Lần thứ 5 Loki 'chết'" },
    { order: 4, title: "Mobius M. Mobius & toàn bộ TVA", desc: "TVA bị Doom san phẳng ngoài màn hình; kẻ Thor & Steve gặp thực chất là phù thủy Latveria giả dạng.", note: "Chết ngoài màn hình" },
    { order: 5, title: "Haazareth Amethyst (Phù thủy Latveria #1)", desc: "Bị phát hiện giả dạng Mobius tại TVA và bị tiêu diệt.", note: "Hồi 2" },
    { order: 6, title: "Scott Lang / Ant-Man", desc: "Thu nhỏ chui vào lõi đại bác plasma Earth-828 tự hủy để cứu X-Men; gọi điện chia tay xúc động với con gái Cassie.", note: "Hy sinh anh dũng" },
    { order: 7, title: "Hank McCoy / Beast", desc: "Bị Doctor Doom dùng ma thuật bẻ gãy cổ khi đang hỗ trợ Reed tại Earth-10005.", note: "Hồi 3" },
    { order: 8, title: "Raven Darkhölme / Mystique", desc: "Mất tích giữa đống đổ nát X-Mansion khi Earth-10005 nổ tung — không tìm thấy thi thể.", note: "Chưa thấy xác" },
    { order: 9, title: "Scott Summers / Cyclops", desc: "Ở lại tung chưởng optic blast cuối cùng cầm chân binh đoàn Sentinels rồi hy sinh cùng toàn bộ Earth-10005.", note: "Hy sinh anh dũng" },
    { order: 10, title: "Kurt Wagner / Nightcrawler", desc: "Trúng vết thương chí mạng ở bụng khi cố cứu đồng đội và tìm Mystique; qua đời trên khoang X-Jet.", note: "Hồi 3" },
    { order: 11, title: "Thor Odinson", desc: "Dù sở hữu Odinforce, Thor chần chừ khi thấy mặt giống Tony Stark dưới mặt nạ Doom và bị bắn tia phép xuyên ngực.", note: "Cái chết sốc nhất" },
    { order: 12, title: "Charles Xavier / Professor X", desc: "Bị phù thủy Latveria tấn công xuyên sóng não khi đang kết nối tâm trí với Sentry (một số bài review ghi nhận chưa rõ, nhưng chắc chắn là vai cuối của Patrick Stewart).", note: "Nghi đã chết / Tri ân" },
    { order: 13, title: "James Rogers (Con Steve & Peggy)", desc: "Bị Doom hiến tế linh hồn thuần khiết kết hợp cùng World Heart của Loki để khai sinh Battleworld.", note: "Hồi kết" },
    { order: 14, title: "“Hàng ngàn” biến thể Tony Stark", desc: "Do chính Doctor Doom tự nhận đã tiêu diệt ngoài màn hình khắp đa vũ trụ trước khi biến thể Stark Solutions rơi xuống Battleworld.", note: "Ngoài màn hình" }
];

const trailers = [
    {
        id: "Wb8Tq_HD4E8",
        title: "Avengers: Doomsday | Final Trailer",
        caption: "Final Trailer — Hé lộ cuộc xâm thực ba thực tại, màn hội tụ của Avengers, Fantastic Four và X-Men cùng lời hiệu triệu \"To me, my X-Men\" của Cyclops.",
        watchUrl: "https://www.youtube.com/watch?v=Wb8Tq_HD4E8"
    },
    {
        id: "irVNGjRFZGk",
        title: "Avengers: Doomsday | Official Trailer",
        caption: "Official Trailer — Giới thiệu bối cảnh sụp đổ đa vũ trụ và sự xuất hiện đầy ám ảnh của Victor von Doom.",
        watchUrl: "https://www.youtube.com/watch?v=irVNGjRFZGk"
    },
    {
        id: "X1aFkAkFASk",
        title: "Avengers: Doomsday | Special Look",
        caption: "Special Look — Đoạn trích đặc biệt ra mắt tại SDCC & D23 2026 tập trung vào động cơ và quyền năng của Doctor Doom.",
        watchUrl: "https://www.youtube.com/watch?v=X1aFkAkFASk"
    },
    {
        id: "Fg0jyss_YnU",
        title: "Avengers: Doomsday | The Return",
        caption: "The Return — Khẳng định sự trở lại của những biểu tượng huyền thoại trước giờ khắc định mệnh ngày 18/12/2026.",
        watchUrl: "https://www.youtube.com/watch?v=Fg0jyss_YnU"
    }
];

function createFallbackAvatar(name) {
    const clean = name.replace(/[•()]/g, " ").trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    const initials = parts.slice(0, 2).map(p => p[0].toUpperCase()).join("") || "M";
    const safeLabel = name.length > 22 ? `${name.slice(0, 20)}…` : name;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#19231c"/>
                <stop offset="100%" stop-color="#090c0a"/>
            </linearGradient>
        </defs>
        <rect width="300" height="400" fill="url(#g)"/>
        <circle cx="150" cy="170" r="56" fill="#1e2a22" stroke="#4ca972" stroke-width="2"/>
        <text x="150" y="186" font-family="sans-serif" font-size="38" font-weight="700" fill="#68c98e" text-anchor="middle">${initials}</text>
        <text x="150" y="278" font-family="sans-serif" font-size="14" font-weight="600" fill="#a4afa6" text-anchor="middle">${safeLabel.replace(/&/g, "&amp;")}</text>
        <text x="150" y="302" font-family="sans-serif" font-size="11" fill="#768278" text-anchor="middle">Chưa có ảnh mở</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
    const scrollProgress = document.getElementById("scroll-progress");
    const countdownReadout = document.getElementById("countdown-readout");
    const heroCastCount = document.getElementById("hero-cast-count");

    const officialGalleryEl = document.getElementById("official-gallery");

    const actorsContainer = document.getElementById("actors");
    const castGroupTabsEl = document.getElementById("cast-group-tabs");
    const castSearch = document.getElementById("cast-search");
    const castSearchClear = document.getElementById("cast-search-clear");
    const fateChips = Array.from(document.querySelectorAll(".fate-chip"));
    const castStatus = document.getElementById("cast-status");
    const castEmpty = document.getElementById("cast-empty");
    const castResetBtn = document.getElementById("cast-reset-btn");

    const storyChaptersContainer = document.getElementById("movie-content");
    const storyChapters = Array.from(document.querySelectorAll(".story-chapter"));
    const chapterPills = Array.from(document.querySelectorAll(".chapter-pill"));
    const chapterPager = document.getElementById("chapter-pager");
    const chapterPrev = document.getElementById("chapter-prev");
    const chapterNext = document.getElementById("chapter-next");
    const chapterIndicator = document.getElementById("chapter-indicator");
    const storyModeStepper = document.getElementById("story-mode-stepper");
    const storyModeFull = document.getElementById("story-mode-full");
    const spoilerToggle = document.getElementById("spoiler-toggle");

    const leaksListEl = document.getElementById("leaks-list");
    const leakCountAll = document.getElementById("leak-count-all");
    const leakFilterBtns = Array.from(document.querySelectorAll("#leak-filter-tabs .filter-tab"));

    const fateSummaryEl = document.getElementById("fate-summary");
    const deathTimelineEl = document.getElementById("death-timeline");

    const trailerTabs = Array.from(document.querySelectorAll(".trailer-tab"));
    const trailerIframe = document.getElementById("trailer-iframe");
    const trailerCaption = document.getElementById("trailer-caption");
    const trailerExternalLink = document.getElementById("trailer-external-link");

    const backToTopBtn = document.getElementById("back-to-top");

    const modalBackdrop = document.getElementById("modal-backdrop");
    const modalBody = document.getElementById("modal-body");
    const modalClose = document.getElementById("modal-close");

    let activeGroup = "all";
    let activeFate = "all";
    let searchQuery = "";
    let currentFilteredActors = actors.slice();
    let currentModalActorIdx = -1;
    let lastFocusedElement = null;

    let currentChapter = 0;
    let isFullStoryMode = true;
    let hideSpoilers = false;
    let activeLeakFilter = "all";

    if (heroCastCount) {
        heroCastCount.textContent = String(actors.length);
    }

    // 0. Secret Wars countdown (Dec 17, 2027)
    function updateCountdown() {
        if (!countdownReadout) return;
        const target = new Date("2027-12-17T00:00:00");
        const now = new Date();
        const diffMs = target.getTime() - now.getTime();
        if (diffMs <= 0) {
            countdownReadout.textContent = "Đã công chiếu";
            return;
        }
        const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        countdownReadout.textContent = `Còn ${days} ngày`;
    }
    updateCountdown();

    // 1. Mobile Navigation & Scroll Spy
    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            const expanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", String(!expanded));
            navLinks.classList.toggle("is-open", !expanded);
        });
        navAnchors.forEach(a => {
            a.addEventListener("click", () => {
                navToggle.setAttribute("aria-expanded", "false");
                navLinks.classList.remove("is-open");
            });
        });
    }

    const sections = ["intro", "story", "cast", "leaks", "deaths", "reception", "trailers"]
        .map(id => document.getElementById(id))
        .filter(Boolean);

    function updateScrollUI() {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        if (scrollProgress) scrollProgress.style.width = `${progress}%`;

        const scrollOffset = window.scrollY + 130;
        let currentId = "";
        for (const sec of sections) {
            if (sec.offsetTop <= scrollOffset) currentId = sec.id;
        }
        navAnchors.forEach(a => {
            a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
        });
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 2. Official Gallery & Poster Lightbox
    function openModal(contentNode) {
        lastFocusedElement = document.activeElement;
        modalBody.innerHTML = "";
        modalBody.appendChild(contentNode);
        modalBackdrop.hidden = false;
        document.body.style.overflow = "hidden";
        modalClose.focus();
    }

    function closeModal() {
        modalBackdrop.hidden = true;
        document.body.style.overflow = "";
        currentModalActorIdx = -1;
        if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
            lastFocusedElement.focus();
        }
    }

    function openImageModal(src, titleText) {
        const box = document.createElement("div");
        box.style.textAlign = "center";

        const heading = document.createElement("h3");
        heading.id = "modal-title";
        heading.textContent = titleText;
        heading.style.marginBottom = "16px";
        heading.style.fontSize = "1.05rem";

        const img = document.createElement("img");
        img.className = "modal-poster-img";
        img.src = src;
        img.alt = titleText;

        box.appendChild(heading);
        box.appendChild(img);
        openModal(box);
    }

    if (officialGalleryEl) {
        officialGallery.forEach(item => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "gallery-card";
            btn.setAttribute("aria-label", `Phóng to: ${item.title}`);

            const img = document.createElement("img");
            img.src = item.src;
            img.alt = item.title;
            img.loading = "lazy";

            const span = document.createElement("span");
            span.textContent = item.label;

            btn.appendChild(img);
            btn.appendChild(span);
            btn.addEventListener("click", () => openImageModal(item.src, item.title));
            officialGalleryEl.appendChild(btn);
        });
    }

    document.querySelectorAll(".gallery-trigger").forEach(btn => {
        btn.addEventListener("click", () => {
            openImageModal(btn.dataset.img, btn.dataset.title || "Poster Avengers: Doomsday");
        });
    });

    // 3. Cast Directory (All 61 entries + Search + Group Filter + Fate Filter)
    function normalizeText(value) {
        return value
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    function buildGroupTabs() {
        if (!castGroupTabsEl) return;
        castGroupTabsEl.innerHTML = "";
        groupMeta.forEach(g => {
            const count = g.id === "all"
                ? actors.length
                : actors.filter(a => a.group === g.id).length;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `filter-tab${g.id === activeGroup ? " is-active" : ""}`;
            btn.dataset.filter = g.id;
            btn.setAttribute("role", "tab");
            btn.setAttribute("aria-selected", String(g.id === activeGroup));
            btn.textContent = `${g.label} (${count})`;
            btn.addEventListener("click", () => {
                activeGroup = g.id;
                Array.from(castGroupTabsEl.querySelectorAll(".filter-tab")).forEach(el => {
                    const active = el === btn;
                    el.classList.toggle("is-active", active);
                    el.setAttribute("aria-selected", String(active));
                });
                renderActors();
            });
            castGroupTabsEl.appendChild(btn);
        });
    }

    function renderActors() {
        const query = normalizeText(searchQuery.trim());
        currentFilteredActors = actors.filter(actor => {
            if (activeGroup !== "all" && actor.group !== activeGroup) return false;
            if (activeFate !== "all" && actor.fate !== activeFate) return false;
            if (!query) return true;
            return (
                normalizeText(actor.name).includes(query) ||
                normalizeText(actor.role).includes(query) ||
                normalizeText(actor.bio).includes(query) ||
                normalizeText(actor.fateLabel).includes(query)
            );
        });

        actorsContainer.innerHTML = "";

        if (currentFilteredActors.length === 0) {
            castEmpty.hidden = false;
            castStatus.textContent = "Không tìm thấy kết quả phù hợp.";
            return;
        }

        castEmpty.hidden = true;

        currentFilteredActors.forEach((actor, idx) => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "actor-card";
            card.setAttribute("aria-label", `Xem chi tiết ${actor.name} — ${actor.role}`);

            const media = document.createElement("div");
            media.className = "actor-media";

            const img = document.createElement("img");
            img.src = actor.img || createFallbackAvatar(actor.name);
            img.alt = `${actor.name} — ${actor.role}`;
            img.loading = "lazy";
            img.addEventListener("error", () => {
                if (!img.dataset.fallbackApplied) {
                    img.dataset.fallbackApplied = "1";
                    img.src = createFallbackAvatar(actor.name);
                }
            });

            const pill = document.createElement("span");
            pill.className = `fate-pill fate-pill--${actor.fate}`;
            pill.textContent = actor.fateLabel;

            media.appendChild(img);
            media.appendChild(pill);

            const info = document.createElement("div");
            info.className = "actor-info";

            const micro = document.createElement("span");
            micro.className = "actor-group-micro";
            micro.textContent = actor.groupLabel;

            const h3 = document.createElement("h3");
            h3.textContent = actor.role;

            const p = document.createElement("p");
            p.className = "actor-role-line";
            p.textContent = actor.name;

            info.appendChild(micro);
            info.appendChild(h3);
            info.appendChild(p);

            card.appendChild(media);
            card.appendChild(info);
            card.addEventListener("click", () => openActorModal(idx));
            actorsContainer.appendChild(card);
        });

        castStatus.textContent = `Đang hiển thị ${currentFilteredActors.length} / ${actors.length} nhân vật & cameo`;
    }

    function openActorModal(index) {
        if (index < 0 || index >= currentFilteredActors.length) return;
        currentModalActorIdx = index;
        const actor = currentFilteredActors[index];

        const wrapper = document.createElement("div");
        wrapper.className = "modal-actor-layout";

        const img = document.createElement("img");
        img.className = "modal-actor-img";
        img.src = actor.img || createFallbackAvatar(actor.name);
        img.alt = actor.name;
        img.addEventListener("error", () => {
            if (!img.dataset.fallbackApplied) {
                img.dataset.fallbackApplied = "1";
                img.src = createFallbackAvatar(actor.name);
            }
        });

        const details = document.createElement("div");
        details.className = "modal-actor-details";

        const tagsRow = document.createElement("div");
        tagsRow.className = "modal-tags-row";

        const tag = document.createElement("span");
        tag.className = "modal-tag";
        tag.textContent = actor.groupLabel;

        const fateBadge = document.createElement("span");
        fateBadge.className = `inline-fate inline-fate--${actor.fate}`;
        fateBadge.textContent = actor.fateLabel;

        tagsRow.appendChild(tag);
        tagsRow.appendChild(fateBadge);

        const title = document.createElement("h3");
        title.id = "modal-title";
        title.textContent = actor.role;

        const role = document.createElement("p");
        role.className = "modal-role";
        role.textContent = actor.name;

        const note = document.createElement("p");
        note.className = "modal-note";
        note.textContent = actor.bio;

        const navWrap = document.createElement("div");
        navWrap.className = "modal-nav";

        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "btn btn-secondary btn-sm";
        prevBtn.textContent = "← Nhân vật trước";
        prevBtn.disabled = currentFilteredActors.length <= 1;
        prevBtn.addEventListener("click", () => {
            openActorModal((currentModalActorIdx - 1 + currentFilteredActors.length) % currentFilteredActors.length);
        });

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "btn btn-secondary btn-sm";
        nextBtn.textContent = "Nhân vật tiếp theo →";
        nextBtn.disabled = currentFilteredActors.length <= 1;
        nextBtn.addEventListener("click", () => {
            openActorModal((currentModalActorIdx + 1) % currentFilteredActors.length);
        });

        navWrap.appendChild(prevBtn);
        navWrap.appendChild(nextBtn);

        details.appendChild(tagsRow);
        details.appendChild(title);
        details.appendChild(role);
        details.appendChild(note);
        details.appendChild(navWrap);

        wrapper.appendChild(img);
        wrapper.appendChild(details);
        openModal(wrapper);
    }

    buildGroupTabs();
    renderActors();

    fateChips.forEach(chip => {
        chip.addEventListener("click", () => {
            activeFate = chip.dataset.fate || "all";
            fateChips.forEach(c => c.classList.toggle("is-active", c === chip));
            renderActors();
        });
    });

    castSearch.addEventListener("input", () => {
        searchQuery = castSearch.value;
        castSearchClear.hidden = searchQuery.length === 0;
        renderActors();
    });

    castSearchClear.addEventListener("click", () => {
        castSearch.value = "";
        searchQuery = "";
        castSearchClear.hidden = true;
        castSearch.focus();
        renderActors();
    });

    castResetBtn.addEventListener("click", () => {
        castSearch.value = "";
        searchQuery = "";
        castSearchClear.hidden = true;
        activeGroup = "all";
        activeFate = "all";
        fateChips.forEach(c => c.classList.toggle("is-active", c.dataset.fate === "all"));
        buildGroupTabs();
        renderActors();
    });

    modalClose.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", e => {
        if (e.target === modalBackdrop) closeModal();
    });

    document.addEventListener("keydown", e => {
        if (modalBackdrop.hidden) return;
        if (e.key === "Escape") {
            closeModal();
        } else if (currentModalActorIdx >= 0 && currentFilteredActors.length > 1) {
            if (e.key === "ArrowRight") {
                openActorModal((currentModalActorIdx + 1) % currentFilteredActors.length);
            } else if (e.key === "ArrowLeft") {
                openActorModal((currentModalActorIdx - 1 + currentFilteredActors.length) % currentFilteredActors.length);
            }
        }
    });

    // 4. Story Full/Stepper & Spoiler Shield
    function updateStoryUI() {
        storyChaptersContainer.classList.toggle("is-full-mode", isFullStoryMode);
        chapterPager.hidden = isFullStoryMode;

        storyModeFull.classList.toggle("is-active", isFullStoryMode);
        storyModeFull.setAttribute("aria-pressed", String(isFullStoryMode));
        storyModeStepper.classList.toggle("is-active", !isFullStoryMode);
        storyModeStepper.setAttribute("aria-pressed", String(!isFullStoryMode));

        storyChapters.forEach((ch, idx) => {
            ch.classList.toggle("is-visible", idx === currentChapter);
        });
        chapterPills.forEach((pill, idx) => {
            pill.classList.toggle("is-active", idx === currentChapter);
        });

        chapterPrev.disabled = currentChapter === 0;
        chapterNext.disabled = currentChapter === storyChapters.length - 1;
        chapterIndicator.textContent = `Phần ${currentChapter + 1} / ${storyChapters.length}`;
    }

    chapterPills.forEach(pill => {
        pill.addEventListener("click", () => {
            const idx = Number(pill.dataset.chapter || 0);
            currentChapter = idx;
            updateStoryUI();
            if (isFullStoryMode && storyChapters[idx]) {
                storyChapters[idx].scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    chapterPrev.addEventListener("click", () => {
        if (currentChapter > 0) {
            currentChapter -= 1;
            updateStoryUI();
        }
    });

    chapterNext.addEventListener("click", () => {
        if (currentChapter < storyChapters.length - 1) {
            currentChapter += 1;
            updateStoryUI();
        }
    });

    storyModeFull.addEventListener("click", () => {
        isFullStoryMode = true;
        updateStoryUI();
    });

    storyModeStepper.addEventListener("click", () => {
        isFullStoryMode = false;
        updateStoryUI();
    });

    spoilerToggle.addEventListener("click", () => {
        hideSpoilers = !hideSpoilers;
        spoilerToggle.classList.toggle("is-active", hideSpoilers);
        spoilerToggle.setAttribute("aria-pressed", String(hideSpoilers));
        spoilerToggle.textContent = hideSpoilers
            ? "Đang che hồi kết (Nhấn để hiện)"
            : "Che nội dung hồi kết";
        storyChaptersContainer.classList.toggle("hide-spoilers", hideSpoilers);
        if (!hideSpoilers) {
            document.querySelectorAll(".spoiler-sensitive").forEach(el => el.classList.remove("spoiler-revealed"));
        }
    });

    document.querySelectorAll(".spoiler-sensitive .spoiler-content").forEach(box => {
        box.addEventListener("click", () => {
            if (hideSpoilers) {
                box.closest(".spoiler-sensitive").classList.add("spoiler-revealed");
            }
        });
    });

    updateStoryUI();

    // 5. Leaks Comparison
    if (leakCountAll) {
        leakCountAll.textContent = String(leaksData.length);
    }

    function renderLeaks() {
        if (!leaksListEl) return;
        const filtered = activeLeakFilter === "all"
            ? leaksData
            : leaksData.filter(item => item.status === activeLeakFilter);
        leaksListEl.innerHTML = "";
        filtered.forEach(item => {
            const card = document.createElement("article");
            card.className = "leak-card";

            const head = document.createElement("div");
            head.className = "leak-head";

            const src = document.createElement("span");
            src.className = "leak-source";
            src.textContent = item.source;

            const verdict = document.createElement("span");
            verdict.className = `leak-verdict leak-verdict--${item.status}`;
            verdict.textContent = item.verdict;

            head.appendChild(src);
            head.appendChild(verdict);

            const h3 = document.createElement("h3");
            h3.textContent = item.title;

            const p = document.createElement("p");
            p.textContent = item.detail;

            card.appendChild(head);
            card.appendChild(h3);
            card.appendChild(p);
            leaksListEl.appendChild(card);
        });
    }

    leakFilterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            activeLeakFilter = btn.dataset.leak || "all";
            leakFilterBtns.forEach(b => {
                const active = b === btn;
                b.classList.toggle("is-active", active);
                b.setAttribute("aria-selected", String(active));
            });
            renderLeaks();
        });
    });

    renderLeaks();

    // 6. Fate Summary & Death Timeline
    if (fateSummaryEl) {
        const stats = [
            { key: "alive", label: "Sống / Battleworld", note: "Doom, F4, Steve, biến thể Stark, Red Hulks", cls: "", barCls: "" },
            { key: "vault", label: "Bị bắt trong Vault", note: "Chờ giải cứu ở Secret Wars (Wanda, Hulk, Strange, Spidey…)", cls: "metric-value--vault", barCls: "bar-vault" },
            { key: "dead", label: "Đã chết / Hy sinh", note: "Thor, Ant-Man, Loki, Cyclops, Beast, Tobey, James…", cls: "metric-value--warn", barCls: "bar-warn" },
            { key: "unknown", label: "Chưa rõ / Mất tích", note: "Yelena, Gambit, Sentry, Magneto, Shang-Chi, Young Avengers…", cls: "metric-value--unknown", barCls: "bar-unknown" }
        ];
        fateSummaryEl.innerHTML = "";
        stats.forEach(st => {
            const count = actors.filter(a => a.fate === st.key).length;
            const pct = Math.round((count / actors.length) * 100);
            const item = document.createElement("div");
            item.className = "metric-item";
            item.innerHTML = `
                <div class="metric-value ${st.cls}">${count}<span>/${actors.length}</span></div>
                <div class="metric-label">${st.label}</div>
                <div class="metric-note">${st.note}</div>
                <div class="metric-bar"><span class="${st.barCls}" style="width:${pct}%"></span></div>
            `;
            fateSummaryEl.appendChild(item);
        });
    }

    if (deathTimelineEl) {
        deathTimelineEl.innerHTML = "";
        deathTimeline.forEach(d => {
            const row = document.createElement("article");
            row.className = "death-item";
            row.innerHTML = `
                <span class="death-order">${d.order}</span>
                <div>
                    <h3>${d.title}</h3>
                    <p>${d.desc}</p>
                    <span class="death-note">${d.note}</span>
                </div>
            `;
            deathTimelineEl.appendChild(row);
        });
    }

    // 7. Trailer Switcher
    trailerTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const idx = Number(tab.dataset.trailer || 0);
            const selected = trailers[idx];
            if (!selected) return;

            trailerTabs.forEach(btn => {
                const isSelected = btn === tab;
                btn.classList.toggle("is-active", isSelected);
                btn.setAttribute("aria-selected", String(isSelected));
            });

            trailerIframe.src = `https://www.youtube.com/embed/${selected.id}`;
            trailerIframe.title = selected.title;
            trailerCaption.textContent = selected.caption;
            trailerExternalLink.href = selected.watchUrl;
        });
    });
});
