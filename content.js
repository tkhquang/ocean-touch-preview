// All text, species and links for the touchscreen live in this one file.
// Edit the words between the quotes, save, and reload the screen.
// Positions are percentages of the screen: [left, top, width].

window.CONTENT = {
  defaultLang: "en",
  idleSeconds: 60,

  ui: {
    en: {
      hint: "Tap a sea creature to discover its story",
      home: "Home",
      close: "Close",
      sci: "Scientific name",
      photo: "Photo placeholder",
      sample: "Sample text. Your scientific content will replace it.",
      linkDemo: "In the final version, this opens the matching page on your website.",
      langSwitch: "العربية",
      full: "Full screen",
      badge: "Concept preview: placeholder art and sample text",
      logo: "Your logo"
    },
    ar: {
      hint: "المس أحد الكائنات البحرية لتكتشف قصته",
      home: "الرئيسية",
      close: "إغلاق",
      sci: "الاسم العلمي",
      photo: "مكان الصورة",
      sample: "نص تجريبي، سيُستبدل بمحتواكم العلمي.",
      linkDemo: "في النسخة النهائية، يفتح هذا الزر الصفحة المقابلة على موقعكم الإلكتروني.",
      langSwitch: "English",
      full: "ملء الشاشة",
      badge: "نموذج تجريبي: رسومات ونصوص مؤقتة",
      logo: "شعاركم"
    }
  },

  home: {
    logoSlots: 2,
    title: { en: "Discover Our Seas", ar: "اكتشف بحارنا" },
    subtitle: {
      en: "Touchscreen concept preview for the marine festival",
      ar: "نموذج تجريبي لشاشة اللمس في المهرجان البحري"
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

  species: [
    {
      id: "whaleshark", art: "whaleshark", motion: "cruise", halo: "26%",
      pos: { landscape: [60, 31, 36], portrait: [50, 27, 70] },
      name: { en: "Whale shark", ar: "قرش الحوت" },
      scientific: "Rhincodon typus",
      fact: {
        en: "The largest fish in the ocean. Despite its size, it feeds on tiny plankton by filtering seawater and is harmless to people.",
        ar: "أكبر سمكة في المحيط. ورغم حجمه الضخم، يتغذى على العوالق الدقيقة بتصفية مياه البحر، ولا يشكل خطراً على الإنسان."
      }
    },
    {
      id: "turtle", art: "turtle", motion: "glide",
      pos: { landscape: [22, 42, 17], portrait: [30, 44, 40] },
      name: { en: "Green sea turtle", ar: "السلحفاة الخضراء" },
      scientific: "Chelonia mydas",
      fact: {
        en: "Adults graze on seagrass and algae, which keeps seagrass meadows healthy. Females return to nest on the same beaches where they hatched.",
        ar: "تتغذى السلاحف البالغة على الأعشاب البحرية والطحالب، مما يحافظ على صحة مروج الأعشاب البحرية. وتعود الإناث لتضع بيضها على الشواطئ نفسها التي فقست فيها."
      }
    },
    {
      id: "jellyfish", art: "jellyfish", motion: "jelly", halo: "80%",
      pos: { landscape: [86, 47, 8], portrait: [80, 52, 17] },
      name: { en: "Moon jellyfish", ar: "قنديل البحر القمري" },
      scientific: "Aurelia aurita",
      fact: {
        en: "It has no brain, heart or bones, and its body is mostly water. It drifts with the currents, pulsing its bell to stay near the surface.",
        ar: "ليس له دماغ أو قلب أو عظام، ومعظم جسمه ماء. ينجرف مع التيارات وينبض بجرسه ليبقى قريباً من السطح."
      }
    },
    {
      id: "grouper", art: "grouper", motion: "glide",
      pos: { landscape: [60, 65, 16], portrait: [60, 64, 40] },
      name: { en: "Orange-spotted grouper (Hammour)", ar: "الهامور" },
      scientific: "Epinephelus coioides",
      fact: {
        en: "Known locally as hammour, it is one of the region's best-loved fish. Many groupers start life as females and later change into males.",
        ar: "يُعرف محلياً باسم الهامور، وهو من أشهر الأسماك في المنطقة. تبدأ كثير من أسماك الهامور حياتها إناثاً ثم تتحول إلى ذكور لاحقاً."
      }
    },
    {
      id: "clownfish", art: "clownfish", motion: "dart",
      pos: { landscape: [25, 75, 9], portrait: [27, 77, 22] },
      name: { en: "Clark's anemonefish", ar: "سمكة المهرج" },
      scientific: "Amphiprion clarkii",
      fact: {
        en: "It lives among the stinging tentacles of sea anemones, protected by a special layer of mucus on its skin. In return, it chases away fish that would eat the anemone.",
        ar: "تعيش بين لوامس شقائق النعمان البحرية اللاسعة، وتحميها طبقة مخاطية خاصة على جلدها. وفي المقابل، تطرد الأسماك التي تتغذى على شقائق النعمان."
      }
    }
  ],

  // Decoration that sits under the anemonefish.
  anemone: { landscape: [25, 85, 12], portrait: [27, 85, 30] }
};
