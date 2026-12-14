// All text, species, photos and links for the touchscreen live in this one file.
// Edit the words between the quotes, save, and reload the screen.
// Positions are percentages of the screen: [left, top, width].

window.CONTENT = {
  defaultLang: "en",
  idleSeconds: 60,
  finalSpeciesCount: 9,

  ui: {
    en: {
      hint: "Tap a sea creature to learn about it",
      progress: "{n} of {total} sample species explored. The final version has {final}.",
      home: "Home",
      close: "Close",
      sci: "Scientific name",
      photo: "Sample photo",
      drawing: "Illustration",
      length: "Size",
      diet: "Diet",
      habitat: "Habitat",
      prev: "Previous",
      next: "Next",
      linkDemo: "This will link to the centre’s website in the final version.",
      langSwitch: "العربية",
      full: "Full screen",
      exitFull: "Exit full screen",
      badge: "Concept preview · Sample content",
      logos: ["Centre logo", "Partner logo"]
    },
    ar: {
      hint: "اضغط على أحد الكائنات البحرية لتتعرّف عليه",
      progress: "تم استكشاف {n} من {total} كائنات تجريبية. تضم النسخة النهائية {final} كائنات.",
      home: "الرئيسية",
      close: "إغلاق",
      sci: "الاسم العلمي",
      photo: "صورة توضيحية",
      drawing: "رسم توضيحي",
      length: "الحجم",
      diet: "الغذاء",
      habitat: "الموطن",
      prev: "السابق",
      next: "التالي",
      linkDemo: "سينقلك هذا الزر إلى موقع المركز في النسخة النهائية.",
      langSwitch: "English",
      full: "ملء الشاشة",
      exitFull: "إنهاء ملء الشاشة",
      badge: "نموذج تجريبي · محتوى توضيحي",
      logos: ["شعار المركز", "شعار الشريك"]
    }
  },

  home: {
    logoSlots: 2,
    title: { en: "Discover Our Seas", ar: "اكتشف بحارنا" },
    subtitle: {
      en: "Tap the fish icon to start exploring",
      ar: "اضغط على رمز السمكة لبدء الاستكشاف"
    },
    icons: [
      { size: "main", icon: "fish", page: "bio", featured: true,
        label: { en: "Marine Biodiversity", ar: "التنوع البيولوجي البحري" } },
      { size: "main", icon: "lab", link: "",
        label: { en: "Stories from Our Lab", ar: "قصص من مختبرنا" } },
      { size: "main", icon: "coral", link: "",
        label: { en: "Coral Story", ar: "قصة المرجان" } },
      { size: "small", icon: "info", link: "",
        label: { en: "About the Centre", ar: "عن المركز" } },
      { size: "small", icon: "survey", link: "",
        label: { en: "Survey", ar: "الاستبيان" } }
    ]
  },

  bio: {
    title: { en: "Marine Biodiversity", ar: "التنوع البيولوجي البحري" }
  },

  // Sample photos are CC0 (public domain) from Wikimedia Commons. See CREDITS.md.
  species: [
    {
      id: "whaleshark", art: "whaleshark", motion: "cruise",
      photo: "photos/whaleshark.jpg", photoPos: "12% 30%",
      pos: { landscape: [58, 38, 33], portrait: [50, 31, 66] },
      name: { en: "Whale shark", ar: "قرش الحوت" },
      scientific: "Rhincodon typus",
      stats: {
        length: { en: "Up to 18 m", ar: "حتى 18 متراً" },
        diet: { en: "Plankton", ar: "العوالق" },
        habitat: { en: "Open sea", ar: "البحر المفتوح" }
      },
      fact: {
        en: "The whale shark is the world’s largest fish. Researchers can tell individual sharks apart by the pattern of white spots behind their gills.",
        ar: "قرش الحوت أكبر سمكة في العالم. ويستطيع الباحثون تمييز كل قرش عن غيره من خلال نمط البقع البيضاء خلف خياشيمه."
      }
    },
    {
      id: "turtle", art: "turtle", motion: "glide",
      photo: "photos/turtle.jpg", photoPos: "55% 45%",
      pos: { landscape: [22, 44, 17], portrait: [28, 47, 40] },
      name: { en: "Green sea turtle", ar: "السلحفاة الخضراء" },
      scientific: "Chelonia mydas",
      stats: {
        length: { en: "Up to 1.2 m", ar: "حتى 1.2 متر" },
        diet: { en: "Seagrass and algae", ar: "الأعشاب البحرية والطحالب" },
        habitat: { en: "Seagrass meadows", ar: "مروج الأعشاب البحرية" }
      },
      fact: {
        en: "Adults feed mainly on seagrass and algae. Females usually return to the area where they hatched to lay their eggs.",
        ar: "تتغذّى السلاحف البالغة أساسًا على الأعشاب البحرية والطحالب. وعادةً ما تعود الإناث إلى المنطقة التي فقست فيها لتضع بيضها."
      }
    },
    {
      id: "jellyfish", art: "jellyfish", motion: "jelly",
      photo: "photos/jellyfish.jpg", photoPos: "35% 40%",
      pos: { landscape: [86, 47, 8], portrait: [82, 49, 16] },
      name: { en: "Moon jellyfish", ar: "قنديل البحر القمري" },
      scientific: "Aurelia aurita",
      stats: {
        length: { en: "Up to 40 cm wide", ar: "حتى 40 سم عرضاً" },
        diet: { en: "Plankton", ar: "العوالق" },
        habitat: { en: "Coastal waters", ar: "المياه الساحلية" }
      },
      fact: {
        en: "Look for the horseshoe shapes inside its translucent bell. Short tentacles around the edge help it catch food.",
        ar: "هل ترى الأشكال التي تشبه حدوة الحصان داخل مظلته الشفافة؟ تساعده اللوامس القصيرة على حافتها في التقاط غذائه."
      }
    },
    {
      id: "grouper", art: "grouper", motion: "glide",
      photo: "photos/grouper.jpg", photoPos: "16% 50%",
      pos: { landscape: [60, 66, 16], portrait: [54, 67, 40] },
      name: { en: "Orange-spotted grouper (Hammour)", ar: "الهامور" },
      scientific: "Epinephelus coioides",
      stats: {
        length: { en: "Up to 1.2 m", ar: "حتى 1.2 متر" },
        diet: { en: "Fish and crustaceans", ar: "الأسماك والقشريات" },
        habitat: { en: "Coastal reefs", ar: "الشعاب الساحلية" }
      },
      fact: {
        en: "Known locally as hammour, it is one of the region’s most popular fish. These fish mature as females, and some later become males.",
        ar: "يُعد الهامور من أشهر الأسماك في المنطقة. تنضج أسماك هذا النوع إناثًا، ثم يتحوّل بعضها إلى ذكور لاحقًا."
      }
    },
    {
      id: "clownfish", art: "clownfish", motion: "dart",
      photo: "photos/clownfish.jpg", photoPos: "50% 35%",
      pos: { landscape: [25, 75, 9], portrait: [27, 77, 22] },
      name: { en: "Clark's anemonefish", ar: "سمكة مهرج كلارك" },
      scientific: "Amphiprion clarkii",
      stats: {
        length: { en: "Up to 15 cm", ar: "حتى 15 سم" },
        diet: { en: "Algae and plankton", ar: "الطحالب والعوالق" },
        habitat: { en: "Sea anemones", ar: "شقائق النعمان" }
      },
      fact: {
        en: "A layer of mucus helps protect this fish from the anemone’s stings. In return, the fish helps defend its host from predators.",
        ar: "تحمي طبقة مخاطية جلد هذه السمكة من لسعات شقائق النعمان البحرية. وفي المقابل، تُبعد السمكة المفترسات عن شقائق النعمان."
      }
    }
  ],

  // Decoration that sits under the anemonefish.
  anemone: { landscape: [25, 85, 12], portrait: [27, 85, 30] }
};
