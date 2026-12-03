/**
 * Default editable copy. Seeded into the ContentBlock table and used as a fallback when a key
 * is missing. Every line is written from verified facts only: the restaurant's name (English, and the
 * Arabic name on its logo), its district (Al Badiah, Riyadh, from its Google Maps listing) and what the
 * website lets visitors do. No cuisine, history, awards, ratings or superlatives, because none are
 * published. The restaurant replaces these with its own words in Admin > Website text.
 */
export type ContentDefault = {
  key: string;
  group: string;
  label: string;
  en: string;
  ar: string;
  multiline?: boolean;
};

export const contentDefaults: ContentDefault[] = [
  // Home: hero
  { key: "home.hero.eyebrow", group: "Home: hero", label: "Small line above the title", en: "Bell\u00a0Pepper Restaurant · Al Badiah, Riyadh", ar: "مطعم أبراج المدينة · البديعة، الرياض" },
  {
    key: "home.hero.intro", group: "Home: hero", label: "Introduction", multiline: true,
    en: "From appam and dosa at breakfast to biryani, kothu porotta and fried rice. Send your order on WhatsApp, or visit us in Al Badiah.",
    ar: "من الأبام والدوسا على الفطور إلى البرياني وكوتو بوروتا والأرز المقلي. أرسل طلبك عبر واتساب، أو زورنا في حي البديعة.",
  },
  {
    key: "home.hero.title", group: "Home: hero", label: "Main headline",
    en: "Porotta, biryani & curries, one message away",
    ar: "بوروتا وبرياني وكاري، على بُعد رسالة واحدة",
  },
  {
    key: "home.intro.text", group: "Home: hero", label: "Large line in the white band under the hero", multiline: true,
    en: "Bell Pepper Restaurant is in Al Badiah, Riyadh. See the full menu online, then come and visit us.",
    ar: "مطعم أبراج المدينة لتقديم الوجبات في حي البديعة بالرياض. تصفّح القائمة كاملة على الموقع، ثم تفضّل بزيارتنا.",
  },
  { key: "home.hero.scrollLine", group: "Home: hero", label: "Line beside the round photo (links to About)", en: "Get to know Bell Pepper Restaurant.", ar: "تعرّف على مطعم أبراج المدينة." },

  // Home: how to order (photo section with three numbered notes)
  { key: "home.story.eyebrow", group: "Home: how to order", label: "Section label", en: "How to order", ar: "كيف تطلب" },
  { key: "home.story.title", group: "Home: how to order", label: "Section title", en: "Your order in three steps", ar: "طلبك في ثلاث خطوات" },
  { key: "home.story.1.title", group: "Home: how to order", label: "Step 1 title", en: "Browse the menu", ar: "تصفّح القائمة" },
  {
    key: "home.story.1.text", group: "Home: how to order", label: "Step 1 text", multiline: true,
    en: "Every dish and price in one place, in English and Arabic.",
    ar: "كل الأطباق والأسعار في مكان واحد، بالعربية والإنجليزية.",
  },
  { key: "home.story.2.title", group: "Home: how to order", label: "Step 2 title", en: "Build your order", ar: "جهّز طلبك" },
  {
    key: "home.story.2.text", group: "Home: how to order", label: "Step 2 text", multiline: true,
    en: "Choose sizes and quantities, and add any special instructions for the kitchen.",
    ar: "اختر الأحجام والكميات، وأضف أي تعليمات خاصة للمطبخ.",
  },
  { key: "home.story.3.title", group: "Home: how to order", label: "Step 3 title", en: "Send it on WhatsApp", ar: "أرسله عبر واتساب" },
  {
    key: "home.story.3.text", group: "Home: how to order", label: "Step 3 text", multiline: true,
    en: "Your order reaches the restaurant in one message, and we confirm it with you there.",
    ar: "يصل طلبك إلى المطعم في رسالة واحدة، ونؤكده معك هناك.",
  },

  // Home: sections
  { key: "home.featured.eyebrow", group: "Home: sections", label: "Featured dishes label", en: "Featured dishes", ar: "أطباق مميزة" },
  { key: "home.categories.eyebrow", group: "Home: sections", label: "Menu categories label", en: "Explore the menu", ar: "استكشف القائمة" },
  { key: "home.gallery.eyebrow", group: "Home: sections", label: "Gallery label", en: "Gallery", ar: "معرض الصور" },
  { key: "home.reviews.eyebrow", group: "Home: sections", label: "Reviews label", en: "Reviews", ar: "آراء الضيوف" },
  { key: "home.featured.title", group: "Home: sections", label: "Featured dishes title", en: "From our kitchen", ar: "من مطبخنا" },
  { key: "home.featured.text", group: "Home: sections", label: "Featured dishes text", en: "A few dishes to begin with. The full menu has many more.", ar: "بعض الأطباق لتبدأ بها، وفي القائمة الكاملة المزيد." },
  { key: "home.categories.title", group: "Home: sections", label: "Menu categories title", en: "The Menu", ar: "قائمة الطعام" },
  { key: "home.categories.text", group: "Home: sections", label: "Menu categories text", en: "Straight from the board in the restaurant: breakfast, biriyani, curries, fried rice, kothu porotta and snacks.", ar: "مباشرة من لوحة القائمة في المطعم: الفطور والبرياني والكاري والأرز المقلي وكوتو بوروتا والوجبات الخفيفة." },
  { key: "home.gallery.title", group: "Home: sections", label: "Gallery title", en: "A splash of colour", ar: "لمسة من الألوان" },
  { key: "home.reviews.title", group: "Home: sections", label: "Reviews title", en: "Guests' words", ar: "كلمات ضيوفنا" },
  { key: "home.reviews.empty", group: "Home: sections", label: "Text when no reviews are added", en: "See what guests say about us on Google Maps.", ar: "اطّلع على آراء ضيوفنا في خرائط جوجل." },
  { key: "home.visit.title", group: "Home: sections", label: "Visit section title", en: "Visit us", ar: "زورونا" },
  { key: "home.visit.text", group: "Home: sections", label: "Visit section text", en: "Find us in Al Badiah, Riyadh. Get Directions opens the way in Google Maps.", ar: "تجدنا في حي البديعة بالرياض. زر الاتجاهات يفتح الطريق في خرائط جوجل." },

  // Catering (hidden until switched on in Admin > Restaurant details)
  { key: "catering.cta.title", group: "Catering", label: "Main call to action", en: "Planning a Large Event? Let Us Handle the Food.", ar: "تخطط لمناسبة كبيرة؟ دع الطعام علينا." },
  {
    key: "catering.cta.text", group: "Catering", label: "Call to action text", multiline: true,
    en: "Tell us the date, the guest count and the dishes you love. We will come back to you with a menu and a quote.",
    ar: "أخبرنا بالتاريخ وعدد الضيوف والأطباق التي تحبها، وسنعود إليك بقائمة وعرض سعر.",
  },
  { key: "catering.hero.eyebrow", group: "Catering", label: "Page label", en: "Catering and large orders", ar: "الضيافة والطلبات الكبيرة" },
  { key: "catering.hero.title", group: "Catering", label: "Page title", en: "Food for every gathering", ar: "طعام لكل تجمّع" },
  {
    key: "catering.hero.text", group: "Catering", label: "Page introduction", multiline: true,
    en: "From an office lunch to a family celebration, we prepare dishes from our menu in the quantities you need.",
    ar: "من غداء في المكتب إلى احتفال عائلي، نحضّر أطباقاً من قائمتنا بالكميات التي تحتاجها.",
  },
  { key: "catering.services.title", group: "Catering", label: "Services title", en: "What we cater for", ar: "المناسبات التي نخدمها" },
  { key: "catering.service.1.title", group: "Catering", label: "Service 1 title", en: "Corporate events", ar: "فعاليات الشركات" },
  { key: "catering.service.1.text", group: "Catering", label: "Service 1 text", en: "Meetings, office lunches and company gatherings.", ar: "الاجتماعات وغداء المكاتب وتجمعات الشركات." },
  { key: "catering.service.2.title", group: "Catering", label: "Service 2 title", en: "Family gatherings", ar: "التجمعات العائلية" },
  { key: "catering.service.2.text", group: "Catering", label: "Service 2 text", en: "Weekend lunches and evenings with the whole family.", ar: "غداء نهاية الأسبوع وأمسيات العائلة." },
  { key: "catering.service.3.title", group: "Catering", label: "Service 3 title", en: "Celebrations and special occasions", ar: "الاحتفالات والمناسبات الخاصة" },
  { key: "catering.service.3.text", group: "Catering", label: "Service 3 text", en: "Birthdays, Eid gatherings, engagements and milestones.", ar: "أعياد الميلاد وتجمعات العيد والخطوبة والمناسبات المميزة." },
  { key: "catering.service.4.title", group: "Catering", label: "Service 4 title", en: "Large group orders", ar: "طلبات المجموعات الكبيرة" },
  { key: "catering.service.4.text", group: "Catering", label: "Service 4 text", en: "Trays and platters from our menu for a crowd.", ar: "صوانٍ وأطباق من قائمتنا لعدد كبير من الضيوف." },
  { key: "catering.service.5.title", group: "Catering", label: "Service 5 title", en: "Private functions", ar: "الحفلات الخاصة" },
  { key: "catering.service.5.text", group: "Catering", label: "Service 5 text", en: "A menu planned around your guests and your schedule.", ar: "قائمة مصممة حسب ضيوفك وجدولك." },
  { key: "catering.custom.title", group: "Catering", label: "Custom menus title", en: "Your menu, your way", ar: "قائمتك كما تريدها" },
  {
    key: "catering.custom.text", group: "Catering", label: "Custom menus text", multiline: true,
    en: "Choose any dishes from our menu and tell us the quantities. We will advise on portions for your guest count.",
    ar: "اختر ما تشاء من أطباق قائمتنا وحدد الكميات، وسننصحك بالحصص المناسبة لعدد ضيوفك.",
  },
  { key: "catering.form.title", group: "Catering", label: "Form title", en: "Request a catering quote", ar: "اطلب عرض سعر للضيافة" },
  { key: "catering.packages.title", group: "Catering", label: "Packages title", en: "Packages", ar: "الباقات" },

  // Meeting (shown with catering)
  { key: "meeting.title", group: "Book a meeting", label: "Page title", en: "Book a catering consultation", ar: "احجز استشارة ضيافة" },
  {
    key: "meeting.text", group: "Book a meeting", label: "Page introduction", multiline: true,
    en: "Planning something large? Ask for a meeting at the restaurant or a call, and we will talk through the menu, quantities and timing.",
    ar: "تخطط لمناسبة كبيرة؟ اطلب اجتماعاً في المطعم أو مكالمة، وسنناقش معك القائمة والكميات والتوقيت.",
  },

  // About
  { key: "about.eyebrow", group: "About", label: "Page label", en: "About us", ar: "من نحن" },
  { key: "about.title", group: "About", label: "Page title", en: "Welcome to Bell Pepper", ar: "مرحباً بكم في مطعم أبراج المدينة" },
  {
    key: "about.intro", group: "About", label: "Introduction", multiline: true,
    en: "Bell Pepper Restaurant is in Al Badiah, Riyadh.",
    ar: "مطعم أبراج المدينة لتقديم الوجبات (Bell Pepper Restaurant) في حي البديعة بالرياض.",
  },
  { key: "about.menu.title", group: "About", label: "Block 1 title", en: "Our name", ar: "اسمنا" },
  {
    key: "about.menu.text", group: "About", label: "Block 1 text", multiline: true,
    en: "You will find us as Bell Pepper Restaurant. On our sign, our Arabic name reads مطعم أبراج المدينة لتقديم الوجبات.",
    ar: "تجدنا باسم Bell Pepper Restaurant، واسمنا العربي على لوحتنا هو مطعم أبراج المدينة لتقديم الوجبات.",
  },
  { key: "about.dining.title", group: "About", label: "Block 2 title", en: "The menu", ar: "القائمة" },
  {
    key: "about.dining.text", group: "About", label: "Block 2 text", multiline: true,
    en: "Every dish, size and price is on our online menu, kept up to date by the restaurant.",
    ar: "كل الأطباق والأحجام والأسعار في قائمتنا على الموقع، ويحدّثها المطعم باستمرار.",
  },
  { key: "about.gather.title", group: "About", label: "Block 3 title", en: "Find us", ar: "موقعنا" },
  {
    key: "about.gather.text", group: "About", label: "Block 3 text", multiline: true,
    en: "We are in Al Badiah, Riyadh. Use Get Directions below to open the way in Google Maps.",
    ar: "نحن في حي البديعة بالرياض. استخدم زر الاتجاهات أدناه لفتح الطريق في خرائط جوجل.",
  },

  // Contact
  { key: "contact.title", group: "Contact", label: "Page title", en: "Contact us", ar: "تواصل معنا" },
  {
    key: "contact.text", group: "Contact", label: "Page introduction", multiline: true,
    en: "Visit us in Al Badiah, Riyadh, or send us a message.",
    ar: "زورنا في حي البديعة بالرياض، أو أرسل لنا رسالة.",
  },
  { key: "contact.form.title", group: "Contact", label: "Form title", en: "Send us a message", ar: "أرسل لنا رسالة" },

  // Menu page
  { key: "menu.title", group: "Menu page", label: "Page title", en: "Our Menu", ar: "قائمتنا" },
  { key: "menu.text", group: "Menu page", label: "Page introduction", en: "Choose your dishes, add them to your order and send it on WhatsApp.", ar: "اختر أطباقك وأضفها إلى طلبك ثم أرسله عبر واتساب." },
  { key: "menu.note", group: "Menu page", label: "Note under the menu (e.g. whether prices include VAT)", en: "", ar: "" },

  // Buffet: hidden until switched on in Admin > Restaurant details. Fill in the details first.
  { key: "buffet.eyebrow", group: "Buffet", label: "Small label", en: "", ar: "" },
  { key: "buffet.title", group: "Buffet", label: "Title", en: "Lunch Buffet", ar: "بوفيه الغداء" },
  { key: "buffet.schedule", group: "Buffet", label: "Days and time", en: "", ar: "" },
  { key: "buffet.adultPrice", group: "Buffet", label: "Adult price", en: "", ar: "" },
  { key: "buffet.kidsPrice", group: "Buffet", label: "Kids price", en: "", ar: "" },
  { key: "buffet.adultRegular", group: "Buffet", label: "Adult regular price (shown crossed out; leave empty to hide)", en: "", ar: "" },
  { key: "buffet.kidsRegular", group: "Buffet", label: "Kids regular price (shown crossed out; leave empty to hide)", en: "", ar: "" },
  { key: "buffet.kidsAge", group: "Buffet", label: "Kids age note", en: "", ar: "" },
  { key: "buffet.note", group: "Buffet", label: "Small print", en: "", ar: "" },
  { key: "buffet.salad", group: "Buffet", label: "Salad bar (one per line)", multiline: true, en: "", ar: "" },
  { key: "buffet.starters", group: "Buffet", label: "Starters (one per line)", multiline: true, en: "", ar: "" },
  { key: "buffet.bbq", group: "Buffet", label: "B.B.Q (one per line)", multiline: true, en: "", ar: "" },
  { key: "buffet.main", group: "Buffet", label: "Main course (one per line)", multiline: true, en: "", ar: "" },
  { key: "buffet.desserts", group: "Buffet", label: "Desserts (one per line)", multiline: true, en: "", ar: "" },

  // SEO
  { key: "seo.home.title", group: "SEO", label: "Home page title", en: "Bell Pepper Restaurant | Al Badiah, Riyadh", ar: "مطعم أبراج المدينة لتقديم الوجبات | Bell Pepper، البديعة، الرياض" },
  {
    key: "seo.home.description", group: "SEO", label: "Home page description", multiline: true,
    en: "Bell Pepper Restaurant in Al Badiah, Riyadh. See the menu, plan your order and get directions.",
    ar: "مطعم أبراج المدينة لتقديم الوجبات (Bell Pepper Restaurant) في حي البديعة بالرياض. تصفّح القائمة وجهّز طلبك واحصل على الاتجاهات.",
  },
];
