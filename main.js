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
  requestStatus.textContent = "جارٍ إرسال الطلب...";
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
    requestStatus.textContent = "وصل طلبك. هتواصل معاك على واتساب أو البريد قريبًا.";
  } catch (err) {
    console.error(err);
    requestStatus.classList.add("err");
    requestStatus.textContent = "تعذر الإرسال. جرّب تاني، أو كلمني على واتساب مباشرة.";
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
  reviewStatus.textContent = "جارٍ إرسال التقييم...";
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
    reviewStatus.textContent = "وصل تقييمك، وهينشر بعد المراجعة. شكرًا ليك!";
  } catch (err) {
    console.error(err);
    reviewStatus.classList.add("err");
    reviewStatus.textContent = "حصلت مشكلة في الإرسال. جرّب تاني بعد شوية.";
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
      empty.textContent = "لسه مفيش تقييمات منشورة.";
      holder.append(empty);
    }
    snapshot.forEach((item) => {
      const value = item.data();
      const card = document.createElement("article");
      card.className = "public-review";
      const name = document.createElement("b");
      name.textContent = value.reviewer || "عميل";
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
  adminStatus.textContent = "جارٍ تسجيل الدخول...";
  try {
    const { auth, authMod } = await firebase();
    await authMod.signInWithEmailAndPassword(auth, email, password);
    adminStatus.textContent = "";
  } catch (err) {
    console.error(err);
    adminStatus.classList.add("err");
    adminStatus.textContent = "تعذر تسجيل الدخول. راجع البريد وكلمة المرور.";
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
      adminStatus.textContent = "هذا الحساب غير مصرح له بدخول لوحة التحكم.";
    }
    if (isAdmin) loadAdminData();
  });
}

async function loadAdminData() {
  const reqBox = document.getElementById("adminRequests");
  const revBox = document.getElementById("adminReviews");
  dashboardStatus.textContent = "";
  reqBox.textContent = "جارٍ تحميل الطلبات...";
  revBox.textContent = "جارٍ تحميل التقييمات...";
  try {
    const { db, dbMod } = await firebase();
    const [reqSnap, revSnap] = await Promise.all([
      dbMod.getDocs(dbMod.query(dbMod.collection(db, "requests"), dbMod.orderBy("createdAt", "desc"))),
      dbMod.getDocs(dbMod.query(dbMod.collection(db, "reviews"), dbMod.orderBy("createdAt", "desc")))
    ]);
    reqBox.replaceChildren();
    revBox.replaceChildren();
    if (reqSnap.empty) reqBox.textContent = "لا توجد طلبات حتى الآن.";
    reqSnap.forEach((item) => {
      const value = item.data();
      const box = document.createElement("div");
      box.className = "admin-item";
      const title = document.createElement("b");
      title.textContent = `${value.name || "بدون اسم"} | ${value.type || "طلب"}`;
      const details = document.createElement("p");
      details.textContent = `${value.email || "بدون بريد"} — ${value.details || ""}`;
      const state = document.createElement("small");
      state.textContent = `الحالة: ${value.status || "new"}`;
      box.append(title, details, state);
      const done = document.createElement("button");
      done.textContent = "تم التواصل";
      done.onclick = async () => {
        await dbMod.updateDoc(dbMod.doc(db, "requests", item.id), { status: "contacted" });
        loadAdminData();
      };
      const del = document.createElement("button");
      del.textContent = "حذف";
      del.onclick = async () => {
        if (confirm("حذف الطلب نهائيًا؟")) {
          await dbMod.deleteDoc(dbMod.doc(db, "requests", item.id));
          loadAdminData();
        }
      };
      box.append(done, del);
      reqBox.append(box);
    });
    if (revSnap.empty) revBox.textContent = "لا توجد تقييمات حتى الآن.";
    revSnap.forEach((item) => {
      const value = item.data();
      const box = document.createElement("div");
      box.className = "admin-item";
      const title = document.createElement("b");
      title.textContent = `${value.reviewer || "عميل"} | ${value.rating || 0}/5`;
      const comment = document.createElement("p");
      comment.textContent = value.comment || "";
      const state = document.createElement("small");
      state.textContent = `الحالة: ${value.status || "pending"}`;
      box.append(title, comment, state);
      if (value.status !== "approved") {
        const approve = document.createElement("button");
        approve.textContent = "موافقة ونشر";
        approve.onclick = async () => {
          await dbMod.updateDoc(dbMod.doc(db, "reviews", item.id), { status: "approved" });
          loadAdminData();
          loadPublicReviews();
        };
        box.append(approve);
      }
      const del = document.createElement("button");
      del.textContent = "حذف";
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
    dashboardStatus.textContent = "تعذر تحميل البيانات. تأكد من قواعد Firestore.";
  }
}
