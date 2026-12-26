// 회원 로그인과 회원별 풀이 기록 — 우리집 학습플래너와 같은 Firebase 프로젝트(splan-5512)
// 기록 위치: planner/{uid}/apps/hanneunggeom  (기존 보안 규칙: 본인과 연결된 부모만 읽고 쓰기)
(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyD9lZX32VYmHKBJjyovm84Df7B-25953V4",
    authDomain: "splan-5512.firebaseapp.com",
    projectId: "splan-5512",
    storageBucket: "splan-5512.firebasestorage.app",
    messagingSenderId: "161378084495",
    appId: "1:161378084495:web:3bf34e83ced6461488b2fa"
  };
  const HK = window.HK;
  if (!HK || !window.firebase) return;

  // 두 기록 합치기: 문항마다 더 많이 푼 쪽을 쓰고, 오답 노트는 마지막에 틀린 문항만 남김
  function merge(a, b) {
    const res = Object.assign({}, (a && a.res) || {});
    for (const [id, r] of Object.entries((b && b.res) || {})) {
      if (!res[id] || (r.n || 0) > (res[id].n || 0)) res[id] = r;
    }
    const wrong = [...new Set([...((a && a.wrong) || []), ...((b && b.wrong) || [])])]
      .filter(id => res[id] && res[id].ok === false);
    const card = Object.assign({}, (a && a.card) || {}, (b && b.card) || {});
    const mock = Object.assign({}, (a && a.mock) || {});
    for (const [k, m] of Object.entries((b && b.mock) || {})) if (!mock[k] || (m.best || 0) > (mock[k].best || 0)) mock[k] = m;
    // 게임 기록: 경험치가 많은 쪽을 쓰고, 공부한 날과 배지는 합침
    const ga = (a && a.g) || {}, gb = (b && b.g) || {};
    const g = Object.assign({}, (ga.xp || 0) >= (gb.xp || 0) ? ga : gb);
    g.days = Object.assign({}, gb.days || {}, ga.days || {});
    for (const [k, v] of Object.entries(gb.days || {})) g.days[k] = Math.max(v, (ga.days || {})[k] || 0);
    g.badges = Object.assign({}, gb.badges || {}, ga.badges || {});
    g.best = Math.max(ga.best || 0, gb.best || 0);
    return { res, wrong, card, mock, g };
  }

  try { firebase.initializeApp(firebaseConfig); } catch (e) { console.warn(e); return; }
  const auth = firebase.auth(), db = firebase.firestore();
  auth.languageCode = "ko";
  let ref = null, timer = null;

  HK.login = async () => {
    const p = new firebase.auth.GoogleAuthProvider();
    p.setCustomParameters({ prompt: "select_account" });
    try { await auth.signInWithPopup(p); }
    catch (e) {
      if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment" || e.code === "auth/cancelled-popup-request") {
        try { await auth.signInWithRedirect(p); } catch (e2) { HK.toast("로그인하지 못했어요"); }
      } else if (e.code !== "auth/popup-closed-by-user") { console.warn(e); HK.toast("로그인하지 못했어요"); }
    }
  };
  HK.logout = () => auth.signOut().then(() => HK.toast("로그아웃했어요"));
  HK.rerender();

  HK.onSave = st => {
    if (!ref) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const vals = Object.values(st.res);
      ref.set({
        res: st.res, wrong: st.wrong, card: st.card || {}, mock: st.mock || {}, g: st.g || {},
        summary: { solved: vals.length, correct: vals.filter(r => r.ok).length, wrong: st.wrong.length },
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true }).catch(e => console.warn("저장 실패", e));
    }, 800);
  };

  auth.onAuthStateChanged(async user => {
    if (!user) { ref = null; HK.user = null; HK.rerender(); return; }
    HK.user = { name: user.displayName || (user.email || "").split("@")[0] || "나", photo: user.photoURL || "" };
    ref = db.doc(`planner/${user.uid}/apps/hanneunggeom`);
    try {
      const snap = await ref.get();
      const merged = merge(snap.exists ? snap.data() : null, HK.get());
      HK.set(merged);
      HK.onSave(merged);
    } catch (e) { console.warn("불러오기 실패", e); HK.rerender(); }
  });
})();
