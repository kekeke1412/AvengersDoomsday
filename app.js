const actors = [
    {
        name: "Robert Downey Jr.",
        role: "Victor von Doom / Doctor Doom",
        group: "f4-doom",
        groupLabel: "Doom & Fantastic Four",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/RobertDowneyJr-byPhilipRomano7_%28cropped%29.jpg/500px-RobertDowneyJr-byPhilipRomano7_%28cropped%29.jpg",
        bio: "Trở lại MCU trong vai phản diện trung tâm từ Earth-828 — nhà khoa học thiên tài kiêm bậc thầy hắc ma pháp và là người trị vì Latveria, đối đầu các biệt đội siêu anh hùng giữa khủng hoảng đa vũ trụ."
    },
    {
        name: "Chris Evans",
        role: "Steve Rogers / Captain America",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Chris_Evans_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg/500px-Chris_Evans_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg",
        bio: "Sau lựa chọn sống bên Peggy Carter ở cuối Endgame, sự tồn tại của dòng thời gian rẽ nhánh khiến Steve Rogers buộc phải trở lại chiến tuyến để bảo vệ tương lai."
    },
    {
        name: "Chris Hemsworth",
        role: "Thor (Thần sấm)",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Chris_Hemsworth_-_Crime_101.jpg/500px-Chris_Hemsworth_-_Crime_101.jpg",
        bio: "Vị thần Asgard trở lại phong thái chiến binh quả cảm như thời Infinity War, kêu gọi các đội hình siêu anh hùng gạt bỏ bất đồng để đối mặt Doctor Doom."
    },
    {
        name: "Pedro Pascal",
        role: "Reed Richards / Mister Fantastic",
        group: "f4-doom",
        groupLabel: "Doom & Fantastic Four",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Pedro_Pascal_at_the_2026_New_York_Film_Festival-042.jpg/500px-Pedro_Pascal_at_the_2026_New_York_Film_Festival-042.jpg",
        bio: "Nhà khoa học lỗi lạc dẫn dắt Bộ Tứ Siêu Đẳng từ Earth-828, từng là bạn thân thời đại học của Victor von Doom trước khi hai người trở thành kỳ phùng địch thủ."
    },
    {
        name: "Vanessa Kirby",
        role: "Sue Storm / Invisible Woman",
        group: "f4-doom",
        groupLabel: "Doom & Fantastic Four",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Vanessa_Kirby_at_the_2024_Toronto_International_Film_Festival_08_%28Cropped%29.jpg/500px-Vanessa_Kirby_at_the_2024_Toronto_International_Film_Festival_08_%28Cropped%29.jpg",
        bio: "Thành viên trụ cột của Fantastic Four có khả năng tạo trường lực và tàng hình, luôn giữ sự cảnh giác cao độ trước những toan tính của Doctor Doom."
    },
    {
        name: "Joseph Quinn",
        role: "Johnny Storm / Human Torch",
        group: "f4-doom",
        groupLabel: "Doom & Fantastic Four",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Joseph_Quinn_by_Gage_Skidmore.jpg/500px-Joseph_Quinn_by_Gage_Skidmore.jpg",
        bio: "Em trai của Sue Storm trong đội hình Fantastic Four tại Earth-828, sở hữu năng lực điều khiển ngọn lửa và bay lượn với tốc độ cao."
    },
    {
        name: "Ebon Moss-Bachrach",
        role: "Ben Grimm / The Thing",
        group: "f4-doom",
        groupLabel: "Doom & Fantastic Four",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Ebon_Moss-Bachrach_at_the_2026_New_York_Film_Festival_%282%29_%28cropped%29.jpg/500px-Ebon_Moss-Bachrach_at_the_2026_New_York_Film_Festival_%282%29_%28cropped%29.jpg",
        bio: "Người bạn thân thiết của Reed Richards với lớp vỏ đá cam siêu bền và sức mạnh thể chất phi thường trong hàng ngũ Bộ Tứ Siêu Đẳng."
    },
    {
        name: "Anthony Mackie",
        role: "Sam Wilson / Captain America",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Anthony_Mackie_on_the_Green_Carpet_at_the_2025_Zurich_Film_Festival_03_%28cropped%29.jpg/500px-Anthony_Mackie_on_the_Green_Carpet_at_the_2025_Zurich_Film_Festival_03_%28cropped%29.jpg",
        bio: "Người kế thừa chiếc khiên Captain America, trực tiếp tập hợp và dẫn dắt đội hình Avengers mới của Earth-616 trước hiểm họa đa vũ trụ."
    },
    {
        name: "Paul Rudd",
        role: "Scott Lang / Ant-Man",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Paul_Rudd_at_a_presser_%28cropped%29.jpg/500px-Paul_Rudd_at_a_presser_%28cropped%29.jpg",
        bio: "Siêu anh hùng với công nghệ hạt Pym cho phép thu nhỏ hoặc phóng đại kích thước cơ thể, tiếp tục đóng vai trò quan trọng bên cạnh con gái Cassie."
    },
    {
        name: "Florence Pugh",
        role: "Yelena Belova / Black Widow",
        group: "new-avengers",
        groupLabel: "New Avengers",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Florence_Pugh_2026.jpg/500px-Florence_Pugh_2026.jpg",
        bio: "Thành viên chủ chốt đóng vai trò neo cảm xúc của nhóm New Avengers sau các sự kiện của Thunderbolts*, dẫn dắt đội hình hợp tác cùng các thực tại khác."
    },
    {
        name: "Sebastian Stan",
        role: "Bucky Barnes / Winter Soldier",
        group: "new-avengers",
        groupLabel: "New Avengers",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Sebastian_Stan-64526.jpg/500px-Sebastian_Stan-64526.jpg",
        bio: "Thủ lĩnh trên thực tế của nhóm New Avengers, tái ngộ người bạn cũ Steve Rogers trong cuộc đối đầu quy mô chưa từng có."
    },
    {
        name: "Wyatt Russell",
        role: "John Walker / U.S. Agent",
        group: "new-avengers",
        groupLabel: "New Avengers",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Wyatt_Russell_at_Comic_Con_Connections_26_19_%28cropped%29.jpg/500px-Wyatt_Russell_at_Comic_Con_Connections_26_19_%28cropped%29.jpg",
        bio: "Siêu chiến binh thuộc biệt đội New Avengers, đồng hành cùng Bucky Barnes và Yelena Belova bảo vệ Trái Đất-616."
    },
    {
        name: "David Harbour",
        role: "Alexei Shostakov / Red Guardian",
        group: "new-avengers",
        groupLabel: "New Avengers",
        img: "https://upload.wikimedia.org/wikipedia/commons/3/32/David_Harbour_2025.jpg",
        bio: "Siêu chiến binh Nga gắn bó như người cha tinh thần của Yelena Belova, sát cánh cùng New Avengers trong biến cố đa vũ trụ."
    },
    {
        name: "Hannah John-Kamen",
        role: "Ava Starr / Ghost",
        group: "new-avengers",
        groupLabel: "New Avengers",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Hannah_John-Kamen_Ant-Man_%26_The_Wasp_premiere.jpg/500px-Hannah_John-Kamen_Ant-Man_%26_The_Wasp_premiere.jpg",
        bio: "Thành viên New Avengers sở hữu khả năng xuyên thấu vật chất ở cấp độ lượng tử, tham chiến cùng đồng đội tại tháp Avengers."
    },
    {
        name: "Lewis Pullman",
        role: "Bob Reynolds / Sentry",
        group: "new-avengers",
        groupLabel: "New Avengers",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Lewis_Pullman_at_San_Diego_Comic_Con_2026-2.jpg/500px-Lewis_Pullman_at_San_Diego_Comic_Con_2026-2.jpg",
        bio: "Siêu nhân sở hữu nguồn năng lượng áp đảo thuộc New Avengers, đồng thời mang trong mình bản thể hắc ám đầy nguy hiểm mang tên Void."
    },
    {
        name: "Patrick Stewart",
        role: "Charles Xavier / Professor X",
        group: "xmen",
        groupLabel: "X-Men (Earth-10005)",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Patrick_Stewart_1999_%28retouch%29.jpg/500px-Patrick_Stewart_1999_%28retouch%29.jpg",
        bio: "Nhà ngoại cảm sáng lập biệt đội X-Men tại Earth-10005. Doomsday là lần xuất hiện cuối cùng trên màn ảnh rộng của cố nghệ sĩ Patrick Stewart."
    },
    {
        name: "Ian McKellen",
        role: "Erik Lehnsherr / Magneto",
        group: "xmen",
        groupLabel: "X-Men (Earth-10005)",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/SDCC13_-_Ian_McKellen.jpg/500px-SDCC13_-_Ian_McKellen.jpg",
        bio: "Dị nhân quyền năng bậc nhất với khả năng điều khiển từ trường, đứng cùng hàng ngũ Earth-10005 trước cuộc xâm thực hủy diệt."
    },
    {
        name: "James Marsden",
        role: "Scott Summers / Cyclops",
        group: "xmen",
        groupLabel: "X-Men (Earth-10005)",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/James_Marsden_by_Gage_Skidmore.jpg/500px-James_Marsden_by_Gage_Skidmore.jpg",
        bio: "Thủ lĩnh thực địa của nhóm X-Men trong trang phục xanh vàng chuẩn nguyên tác truyện tranh, dẫn đầu dị nhân chống lại binh đoàn Sentinel."
    },
    {
        name: "Kelsey Grammer",
        role: "Hank McCoy / Beast",
        group: "xmen",
        groupLabel: "X-Men (Earth-10005)",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Kelsey_Grammer_Young_Washington_Film_Screening_2026_%28cropped%29.jpg/500px-Kelsey_Grammer_Young_Washington_Film_Screening_2026_%28cropped%29.jpg",
        bio: "Nhà khoa học dị nhân uyên bác của X-Men với bộ lông xanh đặc trưng, phối hợp nghiên cứu giải pháp cho sự va chạm đa vũ trụ."
    },
    {
        name: "Alan Cumming",
        role: "Kurt Wagner / Nightcrawler",
        group: "xmen",
        groupLabel: "X-Men (Earth-10005)",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/FM_and_Alan_Cumming_in_NY-4_%28cropped%29.jpg/500px-FM_and_Alan_Cumming_in_NY-4_%28cropped%29.jpg",
        bio: "Dị nhân có khả năng dịch chuyển tức thời tức thì từ Earth-10005, trở lại màn ảnh rộng kể từ sau X2 (2003)."
    },
    {
        name: "Rebecca Romijn",
        role: "Raven Darkhölme / Mystique",
        group: "xmen",
        groupLabel: "X-Men (Earth-10005)",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Rebecca_Romijn_by_Gage_Skidmore_2.jpg/500px-Rebecca_Romijn_by_Gage_Skidmore_2.jpg",
        bio: "Nữ dị nhân biến hình tinh nhuệ võ thuật của vũ trụ X-Men, sát cánh chiến đấu bên cạnh các Avengers trước mối đe dọa chung."
    },
    {
        name: "Channing Tatum",
        role: "Remy LeBeau / Gambit",
        group: "xmen",
        groupLabel: "X-Men (Earth-10005)",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Channing_Tatum_at_the_2026_Berlin_International_Film_Festival-69843.jpg/500px-Channing_Tatum_at_the_2026_Berlin_International_Film_Festival-69843.jpg",
        bio: "Dị nhân nạp động năng vào những lá bài phát nổ, góp mặt với vai trò đầy chiều sâu và nghiêm túc hơn sau màn ra mắt trong Deadpool & Wolverine."
    },
    {
        name: "Hayley Atwell",
        role: "Peggy Carter",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Hayley_Atwell_2025_%28crop%29.jpg/500px-Hayley_Atwell_2025_%28crop%29.jpg",
        bio: "Người bạn đời của Steve Rogers trong dòng thời gian rẽ nhánh, nơi câu chuyện gia đình của họ trở thành trái tim cảm xúc của Doomsday."
    },
    {
        name: "Tom Hiddleston",
        role: "Loki (Thần của những Câu chuyện)",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Tom_Hiddleston_at_the_2024_Toronto_International_Film_Festival_%28cropped%29.jpg/500px-Tom_Hiddleston_at_the_2024_Toronto_International_Film_Festival_%28cropped%29.jpg",
        bio: "Sau cái kết của loạt phim Loki mùa 2, anh trở thành người canh giữ cây thời gian đa vũ trụ tại Điểm Tận Cùng Thời Gian."
    },
    {
        name: "Simu Liu",
        role: "Xu Shang-Chi",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Simu_Liu_by_Gage_Skidmore_2.jpg/500px-Simu_Liu_by_Gage_Skidmore_2.jpg",
        bio: "Bậc thầy võ thuật nắm giữ Thập Nhẫn huyền bí, xuất hiện trưởng thành và bản lĩnh hơn trong hàng ngũ Avengers đối phó hiểm họa đa vũ trụ."
    },
    {
        name: "Danny Ramirez",
        role: "Joaquin Torres / Falcon",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Guests_at_the_2026_Met_Gala_416_%28cropped_2%29.jpg",
        bio: "Trung úy Không quân Mỹ tiếp nhận đôi cánh Falcon, sát cánh cùng Captain America Sam Wilson trong đội hình Avengers mới."
    },
    {
        name: "Kathryn Newton",
        role: "Cassie Lang",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Kathryn_Newton_4DX_2023.jpg/500px-Kathryn_Newton_4DX_2023.jpg",
        bio: "Con gái của Scott Lang sở hữu bộ giáp Pym Particles thế hệ mới, góp mặt cùng thế hệ anh hùng trẻ trước hiểm họa Doom."
    },
    {
        name: "Hailee Steinfeld",
        role: "Kate Bishop / Hawkeye",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Hailee_Steinfeld_by_Gage_Skidmore.jpg/500px-Hailee_Steinfeld_by_Gage_Skidmore.jpg",
        bio: "Nữ cung thủ tài năng được Clint Barton dìu dắt, xuất hiện trong trailer cuối bên cạnh các đồng đội trẻ bảo vệ Trái Đất."
    },
    {
        name: "Letitia Wright",
        role: "Shuri / Black Panther",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Letitia_Wright_at_2025_SXSW_London_%28cropped%29.jpg/500px-Letitia_Wright_at_2025_SXSW_London_%28cropped%29.jpg",
        bio: "Thiên tài công nghệ và là Chiến binh Báo Đen đương nhiệm của Wakanda, giữ vai trò lãnh đạo quan trọng trong liên minh đa vũ trụ."
    },
    {
        name: "Winston Duke",
        role: "M'Baku",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Winston_duke_%2849562238976%29.jpg/500px-Winston_duke_%2849562238976%29.jpg",
        bio: "Quốc vương Wakanda và thủ lĩnh bộ tộc Jabari, huy động lực lượng chiến binh Wakanda hỗ trợ các siêu anh hùng toàn cầu."
    },
    {
        name: "Tenoch Huerta Mejía",
        role: "Namor",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Tenoch_Huerta_2024.jpg/500px-Tenoch_Huerta_2024.jpg",
        bio: "Quốc vương vương quốc ngầm Talokan, mang sức mạnh đột biến cả trên cạn lẫn dưới đại dương gia nhập mặt trận chống lại cuộc xâm thực."
    },
    {
        name: "Mabel Cadena",
        role: "Namora",
        group: "avengers",
        groupLabel: "Avengers & Wakanda",
        img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Actriz_Mabel_Cadena_2024_%28cropped%29.jpg/500px-Actriz_Mabel_Cadena_2024_%28cropped%29.jpg",
        bio: "Nữ chiến binh thiện chiến và là cánh tay phải của Namor đến từ Talokan, sát cánh cùng quân đoàn Wakanda bảo vệ Trái Đất-616."
    }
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
    const initials = name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0].toUpperCase())
        .join("");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#161d18"/>
                <stop offset="100%" stop-color="#090c0a"/>
            </linearGradient>
        </defs>
        <rect width="300" height="400" fill="url(#g)"/>
        <circle cx="150" cy="175" r="56" fill="#1d2720" stroke="#4ca972" stroke-width="2"/>
        <text x="150" y="191" font-family="sans-serif" font-size="38" font-weight="700" fill="#68c98e" text-anchor="middle">${initials}</text>
        <text x="150" y="285" font-family="sans-serif" font-size="14" fill="#a2ada4" text-anchor="middle">${name}</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
    const scrollProgress = document.getElementById("scroll-progress");
    const countdownReadout = document.getElementById("countdown-readout");

    const actorsContainer = document.getElementById("actors");
    const castSearch = document.getElementById("cast-search");
    const castSearchClear = document.getElementById("cast-search-clear");
    const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
    const castStatus = document.getElementById("cast-status");
    const castEmpty = document.getElementById("cast-empty");
    const castResetBtn = document.getElementById("cast-reset-btn");
    const castToggleAllBtn = document.getElementById("cast-toggle-all");

    const storyChaptersContainer = document.getElementById("movie-content");
    const storyChapters = Array.from(document.querySelectorAll(".story-chapter"));
    const chapterNav = document.getElementById("chapter-nav");
    const chapterPills = Array.from(document.querySelectorAll(".chapter-pill"));
    const chapterPager = document.getElementById("chapter-pager");
    const chapterPrev = document.getElementById("chapter-prev");
    const chapterNext = document.getElementById("chapter-next");
    const chapterIndicator = document.getElementById("chapter-indicator");
    const storyModeStepper = document.getElementById("story-mode-stepper");
    const storyModeFull = document.getElementById("story-mode-full");
    const spoilerToggle = document.getElementById("spoiler-toggle");

    const trailerTabs = Array.from(document.querySelectorAll(".trailer-tab"));
    const trailerIframe = document.getElementById("trailer-iframe");
    const trailerCaption = document.getElementById("trailer-caption");
    const trailerExternalLink = document.getElementById("trailer-external-link");

    const posterZoomBtn = document.getElementById("poster-zoom-btn");
    const backToTopBtn = document.getElementById("back-to-top");

    const modalBackdrop = document.getElementById("modal-backdrop");
    const modalBody = document.getElementById("modal-body");
    const modalClose = document.getElementById("modal-close");

    let activeGroup = "all";
    let searchQuery = "";
    let showAllDefault = false;
    let currentFilteredActors = actors.slice();
    let currentModalActorIdx = -1;
    let lastFocusedElement = null;

    let currentChapter = 0;
    let isFullStoryMode = false;
    let hideSpoilers = false;

    // 0. Live Release Countdown (December 18, 2026)
    function updateCountdown() {
        if (!countdownReadout) return;
        const releaseDate = new Date("2026-12-18T00:00:00");
        const now = new Date();
        const diffMs = releaseDate.getTime() - now.getTime();
        if (diffMs <= 0) {
            countdownReadout.textContent = "Đang công chiếu";
            return;
        }
        const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
        countdownReadout.textContent = `Còn ${days} ngày ${hours} giờ`;
    }
    updateCountdown();
    setInterval(updateCountdown, 60000);

    // 1. Mobile Navigation & Scroll Tracking
    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            const expanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", String(!expanded));
            navLinks.classList.toggle("is-open", !expanded);
        });

        navAnchors.forEach(anchor => {
            anchor.addEventListener("click", () => {
                navToggle.setAttribute("aria-expanded", "false");
                navLinks.classList.remove("is-open");
            });
        });
    }

    const sections = ["intro", "cast", "story", "reception", "trailers"]
        .map(id => document.getElementById(id))
        .filter(Boolean);

    function updateScrollUI() {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        if (scrollProgress) {
            scrollProgress.style.width = `${progress}%`;
        }

        const scrollOffset = window.scrollY + 130;
        let currentId = "";
        for (const sec of sections) {
            if (sec.offsetTop <= scrollOffset) {
                currentId = sec.id;
            }
        }
        navAnchors.forEach(a => {
            const isMatch = a.getAttribute("href") === `#${currentId}`;
            a.classList.toggle("is-active", isMatch);
        });
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 2. Cast Search, Filter, Expand & Modal
    function normalizeText(value) {
        return value
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    function renderActors() {
        const query = normalizeText(searchQuery.trim());
        currentFilteredActors = actors.filter(actor => {
            const groupOk = activeGroup === "all" || actor.group === activeGroup;
            if (!groupOk) return false;
            if (!query) return true;
            return (
                normalizeText(actor.name).includes(query) ||
                normalizeText(actor.role).includes(query)
            );
        });

        const shouldLimit = activeGroup === "all" && !query && !showAllDefault;
        const limitCount = 10;
        const visibleActors = shouldLimit
            ? currentFilteredActors.slice(0, limitCount)
            : currentFilteredActors;

        actorsContainer.innerHTML = "";

        if (currentFilteredActors.length === 0) {
            castEmpty.hidden = false;
            castToggleAllBtn.hidden = true;
            castStatus.textContent = "Không tìm thấy kết quả phù hợp.";
            return;
        }

        castEmpty.hidden = true;

        visibleActors.forEach(actor => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "actor-card";
            card.setAttribute("aria-label", `Xem chi tiết ${actor.name} vai ${actor.role}`);

            const media = document.createElement("div");
            media.className = "actor-media";

            const img = document.createElement("img");
            img.src = actor.img;
            img.alt = `${actor.name} — ${actor.role}`;
            img.loading = "lazy";
            img.addEventListener("error", () => {
                if (!img.dataset.fallbackApplied) {
                    img.dataset.fallbackApplied = "1";
                    img.src = createFallbackAvatar(actor.name);
                }
            });

            const badge = document.createElement("span");
            badge.className = "actor-badge";
            badge.textContent = actor.groupLabel;

            media.appendChild(img);
            media.appendChild(badge);

            const info = document.createElement("div");
            info.className = "actor-info";

            const h3 = document.createElement("h3");
            h3.textContent = actor.name;

            const p = document.createElement("p");
            p.textContent = actor.role;

            info.appendChild(h3);
            info.appendChild(p);

            card.appendChild(media);
            card.appendChild(info);

            card.addEventListener("click", () => {
                const idx = currentFilteredActors.indexOf(actor);
                openActorModal(idx);
            });

            actorsContainer.appendChild(card);
        });

        if (activeGroup === "all" && !query && currentFilteredActors.length > limitCount) {
            castToggleAllBtn.hidden = false;
            castToggleAllBtn.textContent = showAllDefault
                ? "Thu gọn danh sách"
                : `Xem đầy đủ ${currentFilteredActors.length} diễn viên`;
        } else {
            castToggleAllBtn.hidden = true;
        }

        castStatus.textContent = `Đang hiển thị ${visibleActors.length} / ${currentFilteredActors.length} diễn viên`;
    }

    filterTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            activeGroup = tab.dataset.filter || "all";
            filterTabs.forEach(btn => {
                const active = btn === tab;
                btn.classList.toggle("is-active", active);
                btn.setAttribute("aria-selected", String(active));
            });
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
        filterTabs.forEach(btn => {
            const active = btn.dataset.filter === "all";
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-selected", String(active));
        });
        renderActors();
    });

    castToggleAllBtn.addEventListener("click", () => {
        showAllDefault = !showAllDefault;
        renderActors();
    });

    renderActors();

    // 3. Modal (Actor Details + Poster Lightbox)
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

    function openActorModal(index) {
        if (index < 0 || index >= currentFilteredActors.length) return;
        currentModalActorIdx = index;
        const actor = currentFilteredActors[index];

        const wrapper = document.createElement("div");
        wrapper.className = "modal-actor-layout";

        const img = document.createElement("img");
        img.className = "modal-actor-img";
        img.src = actor.img;
        img.alt = actor.name;
        img.addEventListener("error", () => {
            img.src = createFallbackAvatar(actor.name);
        });

        const details = document.createElement("div");
        details.className = "modal-actor-details";

        const tag = document.createElement("span");
        tag.className = "modal-tag";
        tag.textContent = actor.groupLabel;

        const title = document.createElement("h3");
        title.id = "modal-title";
        title.textContent = actor.name;

        const role = document.createElement("p");
        role.className = "modal-role";
        role.textContent = actor.role;

        const note = document.createElement("p");
        note.className = "modal-note";
        note.textContent = actor.bio;

        const navWrap = document.createElement("div");
        navWrap.className = "modal-nav";

        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "btn btn-secondary btn-sm";
        prevBtn.textContent = "← Diễn viên trước";
        prevBtn.disabled = currentFilteredActors.length <= 1;
        prevBtn.addEventListener("click", () => {
            const prevIdx = (currentModalActorIdx - 1 + currentFilteredActors.length) % currentFilteredActors.length;
            openActorModal(prevIdx);
        });

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "btn btn-secondary btn-sm";
        nextBtn.textContent = "Diễn viên tiếp theo →";
        nextBtn.disabled = currentFilteredActors.length <= 1;
        nextBtn.addEventListener("click", () => {
            const nextIdx = (currentModalActorIdx + 1) % currentFilteredActors.length;
            openActorModal(nextIdx);
        });

        navWrap.appendChild(prevBtn);
        navWrap.appendChild(nextBtn);

        details.appendChild(tag);
        details.appendChild(title);
        details.appendChild(role);
        details.appendChild(note);
        details.appendChild(navWrap);

        wrapper.appendChild(img);
        wrapper.appendChild(details);

        openModal(wrapper);
    }

    if (posterZoomBtn) {
        posterZoomBtn.addEventListener("click", () => {
            const box = document.createElement("div");
            box.style.textAlign = "center";

            const heading = document.createElement("h3");
            heading.id = "modal-title";
            heading.textContent = "Poster chính thức — Avengers: Doomsday (2026)";
            heading.style.marginBottom = "16px";
            heading.style.fontSize = "1.1rem";

            const posterImg = document.createElement("img");
            posterImg.className = "modal-poster-img";
            posterImg.src = "https://cdn.marvel.com/content/2x/avengersdoomsday_lob_crd_03.jpg";
            posterImg.alt = "Poster chính thức Avengers: Doomsday";

            box.appendChild(heading);
            box.appendChild(posterImg);
            openModal(box);
        });
    }

    modalClose.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", event => {
        if (event.target === modalBackdrop) {
            closeModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !modalBackdrop.hidden) {
            closeModal();
        }
    });

    // 4. Story Stepper & Spoiler Guard
    function updateStoryUI() {
        storyChaptersContainer.classList.toggle("is-full-mode", isFullStoryMode);
        chapterNav.hidden = isFullStoryMode;
        chapterPager.hidden = isFullStoryMode;

        storyModeStepper.classList.toggle("is-active", !isFullStoryMode);
        storyModeStepper.setAttribute("aria-pressed", String(!isFullStoryMode));
        storyModeFull.classList.toggle("is-active", isFullStoryMode);
        storyModeFull.setAttribute("aria-pressed", String(isFullStoryMode));

        storyChapters.forEach((chapter, idx) => {
            chapter.classList.toggle("is-visible", idx === currentChapter);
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
            currentChapter = Number(pill.dataset.chapter || 0);
            updateStoryUI();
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

    storyModeStepper.addEventListener("click", () => {
        isFullStoryMode = false;
        updateStoryUI();
    });

    storyModeFull.addEventListener("click", () => {
        isFullStoryMode = true;
        updateStoryUI();
    });

    spoilerToggle.addEventListener("click", () => {
        hideSpoilers = !hideSpoilers;
        spoilerToggle.classList.toggle("is-active", hideSpoilers);
        spoilerToggle.setAttribute("aria-pressed", String(hideSpoilers));
        spoilerToggle.textContent = hideSpoilers
            ? "Đang che chi tiết Trailer cuối (Nhấn để tắt)"
            : "Che chi tiết Trailer cuối (Spoiler)";
        storyChaptersContainer.classList.toggle("hide-spoilers", hideSpoilers);

        if (!hideSpoilers) {
            document.querySelectorAll(".spoiler-sensitive").forEach(el => {
                el.classList.remove("spoiler-revealed");
            });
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

    // 5. Trailer Switcher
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
