/* Omar Moataz — site behaviour. Firebase is loaded only when a form or the admin panel needs it. */
const firebaseConfig = {
  apiKey: "AIzaSyBsJX7BWC-NVoWTUKbSejUFIY600M7EfKE",
  authDomain: "omar-moataz-portfolio.firebaseapp.com",
  projectId: "omar-moataz-portfolio",
  storageBucket: "omar-moataz-portfolio.firebasestorage.app",
  messagingSenderId: "224255629034",
  appId: "1:224255629034:web:6910e4894fc79eb0362993"
};
const ADMIN_UID = "9YhegNdQw6V0NQOUjdTe6MuJzSn1";
const SDK = "https://www.gstatic.com/firebasejs/13.3.0/";

/* ---------- language ---------- */
const I18N = {
  "عمر معتز | مصمم ومطور مواقع": "Omar Moataz | Web Designer & Developer",
  "تخطي إلى المحتوى": "Skip to content",
  "التنقل الرئيسي": "Main navigation",
  "عمر معتز — الصفحة الرئيسية": "Omar Moataz — home page",
  "عمر معتز": "Omar Moataz",
  "مصمم ومطور مواقع": "Web Designer & Developer",
  "نبذة عني": "About",
  "خدماتي": "Services",
  "آراء العملاء": "Reviews",
  "تواصل معي": "Contact",
  "واتساب": "WhatsApp",
  "فتح القائمة": "Open menu",
  "إغلاق القائمة": "Close menu",
  "مصمم ومطور مواقع · القاهرة": "Web Designer & Developer · Cairo",
  "مصمم": "Web",
  "ومطور مواقع": "designer & developer",
  "بصمم وبطور مواقع إلكترونية سريعة وسهلة الاستخدام — مواقع شخصية، متاجر، ومنصات تعليمية. من أول التصميم لحد ما الموقع يشتغل على كل الأجهزة.": "I design and build fast, easy-to-use websites: personal sites, stores and learning platforms. From the first design through to working on every device.",
  "ابدأ مشروعك": "Start your project",
  "اعرف خدماتي": "See my services",
  "أفكار إبداعية": "Creative ideas",
  "جودة عالية": "High quality",
  "دعم مستمر": "Ongoing support",
  "التزام بالمواعيد": "On-time delivery",
  "صورة عمر معتز": "Omar Moataz",
  "مين أنا؟": "Who am I?",
  "مطور مواقع من القاهرة، بحوّل الفكرة لموقع شغال.": "A web developer from Cairo who turns an idea into a working site.",
  "أنا عمر معتز، مصمم ومطور مواقع. بشتغل على المشروع من أوله لآخره: تخطيط الصفحات، التصميم، والبرمجة، لحد ما الموقع ينزل ويشتغل على الموبايل والكمبيوتر.": "I'm Omar Moataz, a web designer and developer. I take a project from start to finish: page planning, design and code, until the site is live on phones and desktop.",
  "بحب الموقع يكون سريع وبسيط في نفس الوقت — الزائر يوصل للي هو عايزه في أقل خطوات، وصاحب الموقع يقدر يعدّل فيه بسهولة. بستخدم HTML وCSS وJavaScript، وFirebase لما المشروع يحتاج تسجيل دخول أو قاعدة بيانات، وبنشر المواقع على GitHub Pages.": "I like sites that are fast and simple at the same time: visitors reach what they want in the fewest steps, and owners can edit easily. I work with HTML, CSS and JavaScript, Firebase when a project needs sign-in or a database, and I publish sites on GitHub Pages.",
  "التقنيات": "Technologies",
  "إيه اللي بقدمه؟": "What I offer",
  "خدمات تصميم وتطوير مواقع، من الصفحة الواحدة للمنصة الكاملة.": "Web design and development, from a single page to a full platform.",
  "تصميم المواقع": "Web design",
  "مواقع شخصية وتجارية، منصات تعليمية، وتصميم متوافق مع الموبايل للأفراد والشركات.": "Personal and business sites, learning platforms, and mobile-friendly design for individuals and companies.",
  "البرمجة": "Development",
  "برمجة الصفحات والوظائف، تسجيل دخول وقواعد بيانات، وتعديل وتطوير مواقع موجودة.": "Building pages and features, sign-in and databases, and improving sites that already exist.",
  "الاختبارات والمراجعات": "Testing & review",
  "تجربة الموقع على الموبايل والكمبيوتر، مراجعة الأخطاء، ودعم فني بعد التسليم.": "Testing on phone and desktop, bug checks, and support after delivery.",
  "إيه رأي اللي اشتغلت معاهم؟": "What people I worked with say",
  "الآراء بتنشر بعد المراجعة والموافقة. لو اشتغلت معايا، يسعدني تقييمك.": "Reviews are published after approval. If we worked together, I'd be glad to have your feedback.",
  "قيّم تجربتك": "Rate your experience",
  "التقييم بيوصلني أول وأنا بنشره بعد كده.": "Your review comes to me first, and I publish it afterwards.",
  "اسمك أو اسم النشاط": "Your name or business",
  "مثال: أحمد محمد": "e.g. Ahmed Mohamed",
  "التقييم": "Rating",
  "اختار تقييمك": "Choose your rating",
  "★★★★★ ممتاز": "★★★★★ Excellent",
  "★★★★ جيد جدًا": "★★★★ Very good",
  "★★★ جيد": "★★★ Good",
  "★★ يحتاج تحسين": "★★ Needs work",
  "★ ضعيف": "★ Poor",
  "رأيك": "Your review",
  "اكتب رأيك في التعامل أو المشروع": "Tell me about working together or the project",
  "إرسال التقييم": "Send review",
  "عندك فكرة؟ خلينا نتكلم": "Have an idea? Let's talk",
  "اختار الطريقة اللي تريحك — واتساب أسرع حاجة.": "Pick whatever suits you. WhatsApp is the fastest.",
  "بريد إلكتروني": "Email",
  "فيسبوك": "Facebook",
  "صفحتي على فيسبوك": "My Facebook page",
  "اطلب موقعك": "Request your site",
  "اسمك": "Your name",
  "بريدك الإلكتروني (اختياري)": "Your email (optional)",
  "نوع الموقع المطلوب": "Type of site",
  "اختار النوع": "Choose a type",
  "موقع شخصي": "Personal site",
  "موقع تجاري": "Business site",
  "منصة تعليمية": "Learning platform",
  "صفحة هبوط": "Landing page",
  "تعديل موقع موجود": "Improve an existing site",
  "نوع آخر": "Something else",
  "تفاصيل المشروع": "Project details",
  "عايز موقع إيه، ولكام صفحة، وعندك تصميم جاهز؟": "What do you need, how many pages, and do you have a design ready?",
  "إرسال الطلب": "Send request",
  "لوحة تحكم الموقع": "Site dashboard",
  "تسجيل دخول صاحب الموقع فقط": "Owner sign-in only",
  "البريد الإلكتروني": "Email",
  "كلمة المرور": "Password",
  "تسجيل الدخول": "Sign in",
  "إدارة الطلبات والتقييمات": "Manage requests and reviews",
  "تسجيل الخروج": "Sign out",
  "طلبات العملاء": "Client requests",
  "جارٍ التحميل...": "Loading...",
  "التقييمات": "Reviews",
  "معاً نحو عالم أفضل": "Together toward a better world",
  "عمر معتز — جميع الحقوق محفوظة": "Omar Moataz — All rights reserved",
  "دخول الأدمن": "Admin sign-in",
  "تواصل على واتساب": "Contact on WhatsApp",
  "تحميل التطبيق": "Get the app",
  "جارٍ إرسال الطلب...": "Sending your request...",
  "وصل طلبك. هتواصل معاك على واتساب أو البريد قريبًا.": "Got your request. I'll get back to you on WhatsApp or email soon.",
  "تعذر الإرسال. جرّب تاني، أو كلمني على واتساب مباشرة.": "Couldn't send it. Try again, or message me on WhatsApp.",
  "جارٍ إرسال التقييم...": "Sending your review...",
  "وصل تقييمك، وهينشر بعد المراجعة. شكرًا ليك!": "Got your review. It goes live after approval. Thank you!",
  "حصلت مشكلة في الإرسال. جرّب تاني بعد شوية.": "Something went wrong. Try again in a little while.",
  "لسه مفيش تقييمات منشورة.": "No reviews published yet.",
  "عميل": "Client",
  "جارٍ تسجيل الدخول...": "Signing in...",
  "تعذر تسجيل الدخول. راجع البريد وكلمة المرور.": "Couldn't sign in. Check your email and password.",
  "هذا الحساب غير مصرح له بدخول لوحة التحكم.": "This account isn't allowed into the dashboard.",
  "جارٍ تحميل الطلبات...": "Loading requests...",
  "جارٍ تحميل التقييمات...": "Loading reviews...",
  "لا توجد طلبات حتى الآن.": "No requests yet.",
  "لا توجد تقييمات حتى الآن.": "No reviews yet.",
  "بدون اسم": "No name",
  "طلب": "Request",
  "بدون بريد": "No email",
  "الحالة:": "Status:",
  "تم التواصل": "Contacted",
  "حذف": "Delete",
  "موافقة": "Approve",
  "رفض": "Reject",
  "أعمالي": "Work",
  "مشاريع اشتغلت عليها": "Projects I have built",
  "مشاريع من تصميمي وبرمجتي، من أول الفكرة لحد ما تنزل للناس.": "Projects I designed and built, from the first idea through to launch.",
  "موقع + تطبيق أندرويد": "Website + Android app",
  "صيد مصر — دليل الصيد والأسماك": "Sid Masr — Egypt Fishing Guide",
  "دليل عربي للصيد في مصر: العدة والعقد، طرق الصيد المصرية، الترخيص والقانون، أسعار سوق العبور، وأماكن الصيد — ومعاه أداة تعرف بيها نوع السمكة من صورة.": "An Arabic guide to fishing in Egypt: tackle and knots, Egyptian fishing methods, licensing and the law, Obour market fish prices and where to fish, plus a tool that identifies a fish from a photo.",
  "زيارة الموقع": "Visit the site",
  "الباقات": "Packages",
  "الباقات والأسعار": "Packages & pricing",
  "أسعار واضحة من الأول، تختار الباقة وتكلمني على واتساب.": "Clear prices from the start. Pick a package and message me on WhatsApp.",
  "صفحة تعريفية": "Landing page",
  "موقع كامل — 5 صفحات": "Full website — 5 pages",
  "موقع + تطبيق": "Website + app",
  "جنيه": "EGP",
  "صفحة واحدة: مين أنت، خدماتك، وصور شغلك": "One page: who you are, your services and photos of your work",
  "زر واتساب مباشر + لينكات السوشيال": "A direct WhatsApp button plus your social links",
  "متوافقة مع الموبايل وسريعة": "Mobile-friendly and fast",
  "اطلب الباقة": "Order this package",
  "لحد 5 صفحات: خدماتك، أعمالك، عنك، وتواصل": "Up to 5 pages: services, work, about and contact",
  "جاهز للظهور في جوجل (sitemap و robots)": "Ready to show up on Google (sitemap and robots)",
  "سريع ومتوافق مع كل الشاشات": "Fast and fits every screen",
  "كل اللي في الباقة اللي قبلها": "Everything in the package above",
  "تطبيق أندرويد (APK) + صفحة تحميل": "Android app (APK) plus a download page",
  "الأبلكيشن بيفتح الموقع، وأي تعديل بيوصله لوحده": "The app opens the site, and any change reaches it on its own",
  "منصة تعليمية": "Learning platform",
  "زيارة المنصة": "Visit the platform",
  "علوم — إعدادي": "Science — prep school",
  "لغة عربية — إعدادي": "Arabic — prep school",
  "تكنولوجيا — إعدادي": "Technology — prep school",
  "منصة امتحانات إلكترونية لمادة العلوم للمرحلة الإعدادية: الطالب بيدخل بكود تفعيل، يمتحن، ويشوف نتيجته في الحظة، والمستر بيدير الأسئلة والنتايج من لوحة تحكم. ومعاها تطبيق أندرويد.": "An online exam platform for science at prep school: a student signs in with an activation code, takes the exam and sees the result instantly, and the teacher manages questions and results from a dashboard. It comes with an Android app.",
  "منصة امتحانات إلكترونية لمادة اللغة العربية للمرحلة الإعدادية: الطالب بيدخل بكود تفعيل، يمتحن، ويشوف نتيجته في الحظة، والمستر بيدير الأسئلة والنتايج من لوحة تحكم. ومعاها تطبيق أندرويد.": "An online exam platform for Arabic at prep school: a student signs in with an activation code, takes the exam and sees the result instantly, and the teacher manages questions and results from a dashboard. It comes with an Android app.",
  "منصة امتحانات إلكترونية لمادة التكنولوجيا للمرحلة الإعدادية: الطالب بيدخل بكود تفعيل، يمتحن، ويشوف نتيجته في الحظة، والمستر بيدير الأسئلة والنتايج من لوحة تحكم. ومعاها تطبيق أندرويد.": "An online exam platform for technology at prep school: a student signs in with an activation code, takes the exam and sees the result instantly, and the teacher manages questions and results from a dashboard. It comes with an Android app."
};
const LANG_KEY = "lang";
let lang = "ar";
try { lang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar"; } catch (e) {}
const t = (ar) => (lang === "en" ? (I18N[ar] || ar) : ar);

const i18nNodes = [];
function collectI18n() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const key = (node.nodeValue || "").trim();
    if (key && I18N[key]) i18nNodes.push({ node, raw: node.nodeValue, key });
  }
  document.querySelectorAll("[placeholder],[aria-label],[title],[alt]").forEach((el) => {
    ["placeholder", "aria-label", "title", "alt"].forEach((attr) => {
      const value = el.getAttribute(attr);
      if (value && I18N[value.trim()]) i18nNodes.push({ el, attr, raw: value, key: value.trim() });
    });
  });
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
  i18nNodes.forEach((item) => {
    const value = lang === "en" ? item.raw.replace(item.key, I18N[item.key]) : item.raw;
    if (item.node) item.node.nodeValue = value;
    else item.el.setAttribute(item.attr, value);
  });
  document.title = t("عمر معتز | مصمم ومطور مواقع");
  const btn = document.getElementById("langBtn");
  if (btn) {
    btn.textContent = lang === "en" ? "ع" : "EN";
    btn.setAttribute("aria-label", lang === "en" ? "التبديل إلى العربية" : "Switch to English");
  }
}

collectI18n();
applyLang();

document.getElementById("langBtn")?.addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  applyLang();
  if (typeof loadPublicReviews === "function") loadPublicReviews();
  const dash = document.getElementById("adminDashboard");
  if (dash && !dash.hidden && typeof loadAdminData === "function") loadAdminData();
});


let firebasePromise = null;
function firebase() {
  if (!firebasePromise) {
    firebasePromise = (async () => {
      const [{ initializeApp }, authMod, dbMod] = await Promise.all([
        import(SDK + "firebase-app.js"),
        import(SDK + "firebase-auth.js"),
        import(SDK + "firebase-firestore.js")
      ]);
      const app = initializeApp(firebaseConfig);
      return { auth: authMod.getAuth(app), db: dbMod.getFirestore(app), authMod, dbMod };
    })().catch((err) => { firebasePromise = null; throw err; });
  }
  return firebasePromise;
}

/* ---------- chrome: header, menu, reveal, year ---------- */
const header = document.getElementById("siteHeader");
const onScroll = () => header && header.classList.toggle("stuck", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn?.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
});
mobileMenu?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealables = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealables.forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  revealables.forEach((el) => io.observe(el));
}

const navLinks = document.querySelectorAll("#navLinks a");
if ("IntersectionObserver" in window && navLinks.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["about", "services", "reviews", "contact"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

/* ---------- request form ---------- */
const requestForm = document.getElementById("requestForm");
const requestStatus = document.getElementById("requestStatus");
requestForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = requestForm.querySelector("button[type=submit]");
  const data = new FormData(requestForm);
  button.disabled = true;
  requestStatus.classList.remove("err");
  requestStatus.textContent = t("جارٍ إرسال الطلب...");
  try {
    const { db, dbMod } = await firebase();
    await dbMod.addDoc(dbMod.collection(db, "requests"), {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      type: String(data.get("type") || ""),
      details: String(data.get("details") || "").trim(),
      status: "new",
      createdAt: dbMod.serverTimestamp()
    });
    requestForm.reset();
    requestStatus.textContent = t("وصل طلبك. هتواصل معاك على واتساب أو البريد قريبًا.");
  } catch (err) {
    console.error(err);
    requestStatus.classList.add("err");
    requestStatus.textContent = t("تعذر الإرسال. جرّب تاني، أو كلمني على واتساب مباشرة.");
  } finally {
    button.disabled = false;
  }
});

/* ---------- reviews ---------- */
const reviewForm = document.getElementById("reviewForm");
const reviewStatus = document.getElementById("reviewStatus");
reviewForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = reviewForm.querySelector("button[type=submit]");
  const data = new FormData(reviewForm);
  button.disabled = true;
  reviewStatus.classList.remove("err");
  reviewStatus.textContent = t("جارٍ إرسال التقييم...");
  try {
    const { db, dbMod } = await firebase();
    await dbMod.addDoc(dbMod.collection(db, "reviews"), {
      reviewer: String(data.get("reviewer") || "").trim(),
      rating: Number(data.get("rating")),
      comment: String(data.get("comment") || "").trim(),
      status: "pending",
      createdAt: dbMod.serverTimestamp()
    });
    reviewForm.reset();
    reviewStatus.textContent = t("وصل تقييمك، وهينشر بعد المراجعة. شكرًا ليك!");
  } catch (err) {
    console.error(err);
    reviewStatus.classList.add("err");
    reviewStatus.textContent = t("حصلت مشكلة في الإرسال. جرّب تاني بعد شوية.");
  } finally {
    button.disabled = false;
  }
});

async function loadPublicReviews() {
  const holder = document.getElementById("publishedReviews");
  if (!holder) return;
  try {
    const { db, dbMod } = await firebase();
    const snapshot = await dbMod.getDocs(
      dbMod.query(dbMod.collection(db, "reviews"), dbMod.where("status", "==", "approved"))
    );
    holder.replaceChildren();
    if (snapshot.empty) {
      const empty = document.createElement("p");
      empty.className = "status";
      empty.textContent = t("لسه مفيش تقييمات منشورة.");
      holder.append(empty);
    }
    snapshot.forEach((item) => {
      const value = item.data();
      const card = document.createElement("article");
      card.className = "public-review";
      const name = document.createElement("b");
      name.textContent = value.reviewer || t("عميل");
      const stars = document.createElement("div");
      stars.className = "stars";
      stars.textContent = "★".repeat(Math.max(1, Math.min(5, Number(value.rating) || 5)));
      const comment = document.createElement("p");
      comment.textContent = value.comment || "";
      card.append(name, stars, comment);
      holder.append(card);
    });
  } catch (err) {
    console.warn("Reviews are not available right now.", err);
  }
}
/* ---------- featured testimonials ----------
   A real quote goes in here as one line and it shows above the form:
   { quote: "…", name: "أ/ …", role: "مدرس علوم — إعدادي", rating: 5 }
   Leave it empty until a client gives you a line in their own words. */
const FEATURED_REVIEWS = [];

function renderFeaturedReviews() {
  const holder = document.getElementById("featuredReviews");
  if (!holder || !FEATURED_REVIEWS.length) return;
  holder.replaceChildren();
  FEATURED_REVIEWS.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card featured-review";
    const stars = document.createElement("div");
    stars.className = "stars";
    stars.textContent = "\u2605".repeat(Math.max(1, Math.min(5, Number(item.rating) || 5)));
    const quote = document.createElement("p");
    quote.className = "quote";
    quote.textContent = "\u201c" + (item.quote || "") + "\u201d";
    const who = document.createElement("b");
    who.textContent = item.name || "";
    const role = document.createElement("small");
    role.textContent = item.role || "";
    card.append(stars, quote, who, role);
    holder.append(card);
  });
  holder.hidden = false;
}
renderFeaturedReviews();

// Load published reviews only once the section is near the viewport.
const reviewsSection = document.getElementById("reviews");
if (reviewsSection && "IntersectionObserver" in window) {
  const once = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        once.disconnect();
        loadPublicReviews();
      }
    },
    { rootMargin: "200px" }
  );
  once.observe(reviewsSection);
}

/* ---------- admin panel ---------- */
const panel = document.getElementById("adminPanel");
const loginBox = document.getElementById("adminLoginBox");
const dashboard = document.getElementById("adminDashboard");
const adminStatus = document.getElementById("adminStatus");
const dashboardStatus = document.getElementById("dashboardStatus");

let adminWatching = false;
document.getElementById("openAdminBtn")?.addEventListener("click", () => {
  panel.classList.toggle("open");
  if (!panel.classList.contains("open")) return;
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
  if (!adminWatching) {
    adminWatching = true;
    watchAdmin();
  }
});

document.getElementById("adminPassword")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") { e.preventDefault(); document.getElementById("adminLoginBtn")?.click(); }
});

document.getElementById("adminLoginBtn")?.addEventListener("click", async () => {
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;
  adminStatus.classList.remove("err");
  adminStatus.textContent = t("جارٍ تسجيل الدخول...");
  try {
    const { auth, authMod } = await firebase();
    await authMod.signInWithEmailAndPassword(auth, email, password);
    adminStatus.textContent = "";
  } catch (err) {
    console.error(err);
    adminStatus.classList.add("err");
    adminStatus.textContent = t("تعذر تسجيل الدخول. راجع البريد وكلمة المرور.");
  }
});

document.getElementById("adminLogoutBtn")?.addEventListener("click", async () => {
  const { auth, authMod } = await firebase();
  authMod.signOut(auth);
});

async function watchAdmin() {
  const { auth, authMod } = await firebase();
  authMod.onAuthStateChanged(auth, (user) => {
    const isAdmin = !!user && user.uid === ADMIN_UID;
    loginBox.hidden = isAdmin;
    dashboard.hidden = !isAdmin;
    if (user && !isAdmin) {
      authMod.signOut(auth);
      adminStatus.textContent = t("هذا الحساب غير مصرح له بدخول لوحة التحكم.");
    }
    if (isAdmin) loadAdminData();
  });
}

async function loadAdminData() {
  const reqBox = document.getElementById("adminRequests");
  const revBox = document.getElementById("adminReviews");
  dashboardStatus.textContent = "";
  reqBox.textContent = t("جارٍ تحميل الطلبات...");
  revBox.textContent = t("جارٍ تحميل التقييمات...");
  try {
    const { db, dbMod } = await firebase();
    const [reqSnap, revSnap] = await Promise.all([
      dbMod.getDocs(dbMod.query(dbMod.collection(db, "requests"), dbMod.orderBy("createdAt", "desc"))),
      dbMod.getDocs(dbMod.query(dbMod.collection(db, "reviews"), dbMod.orderBy("createdAt", "desc")))
    ]);
    reqBox.replaceChildren();
    revBox.replaceChildren();
    if (reqSnap.empty) reqBox.textContent = t("لا توجد طلبات حتى الآن.");
    reqSnap.forEach((item) => {
      const value = item.data();
      const box = document.createElement("div");
      box.className = "admin-item";
      const title = document.createElement("b");
      title.textContent = `${value.name || t("بدون اسم")} | ${value.type || t("طلب")}`;
      const details = document.createElement("p");
      details.textContent = `${value.email || t("بدون بريد")} — ${value.details || ""}`;
      const state = document.createElement("small");
      state.textContent = `${t("الحالة:")} ${value.status || "new"}`;
      box.append(title, details, state);
      const done = document.createElement("button");
      done.textContent = t("تم التواصل");
      done.onclick = async () => {
        await dbMod.updateDoc(dbMod.doc(db, "requests", item.id), { status: "contacted" });
        loadAdminData();
      };
      const del = document.createElement("button");
      del.textContent = t("حذف");
      del.onclick = async () => {
        if (confirm("حذف الطلب نهائيًا؟")) {
          await dbMod.deleteDoc(dbMod.doc(db, "requests", item.id));
          loadAdminData();
        }
      };
      box.append(done, del);
      reqBox.append(box);
    });
    if (revSnap.empty) revBox.textContent = t("لا توجد تقييمات حتى الآن.");
    revSnap.forEach((item) => {
      const value = item.data();
      const box = document.createElement("div");
      box.className = "admin-item";
      const title = document.createElement("b");
      title.textContent = `${value.reviewer || t("عميل")} | ${value.rating || 0}/5`;
      const comment = document.createElement("p");
      comment.textContent = value.comment || "";
      const state = document.createElement("small");
      state.textContent = `الحالة: ${value.status || "pending"}`;
      box.append(title, comment, state);
      if (value.status !== "approved") {
        const approve = document.createElement("button");
        approve.textContent = t("موافقة ونشر");
        approve.onclick = async () => {
          await dbMod.updateDoc(dbMod.doc(db, "reviews", item.id), { status: "approved" });
          loadAdminData();
          loadPublicReviews();
        };
        box.append(approve);
      }
      const del = document.createElement("button");
      del.textContent = t("حذف");
      del.onclick = async () => {
        if (confirm("حذف التقييم نهائيًا؟")) {
          await dbMod.deleteDoc(dbMod.doc(db, "reviews", item.id));
          loadAdminData();
          loadPublicReviews();
        }
      };
      box.append(del);
      revBox.append(box);
    });
  } catch (err) {
    console.error(err);
    dashboardStatus.classList.add("err");
    dashboardStatus.textContent = t("تعذر تحميل البيانات. تأكد من قواعد Firestore.");
  }
}

