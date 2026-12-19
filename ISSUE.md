# Development Issue — Image Change, Folder Rename, Phone Fix & Members Table

**Project:** Grampanchayat Kaldev Nimbala (कलदेव निंबाळा)  
**Folder:** `grampanchyat-kaldev-nimbala`  
**Status:** Completed  
**Date:** १९ डिसेंबर २०२६

---

## १. बदललेली गोष्टी (Changes Made)

### अ) छायाचित्र/लोगो बदलले (Image Change)
जुना `bhusani_logo.png` (Bhusani चा लोगो) बदलून नवीन लोगो लावला:

- **नवीन फाइल:** `assets/images/kaldev_nimbala_logo.png`
- **स्रोत:** `कलदेव निंबाळा कृषी ग्रामचिन्ह.png` (पारदर्शक पार्श्वभूमी, 1536×1024)
- **वेब आकार:** 512×341 px (240 KB) — गुणोत्तर टिकून, पूर्ण लोगो दिसतो
- **जागा जिथे बदलले:**
  - Navbar (हेडर) — `src="assets/images/kaldev_nimbala_logo.png"`
  - Footer — `footer-brand img` src `kaldev_nimbala_logo.png`
- **CSS बदल (`css/style.css`):**
  - `.brand img` व `.footer-brand img`: `width: auto; height: 58px; object-fit: contain`
  - जुना गोल क्रॉप (`border-radius: 50%`, `object-fit: cover`) काढून टाकला
  - गुणोत्तर टिकवून घेण्यासाठी `drop-shadow` ठेवला
  - मोबाइल breakpoints (980/560/400px) मध्ये फक्त उंची (`height`) ठेवली, रुंदी `auto`

### ब) फोल्डर नाव बदलले (Folder Rename)
- **जुना नाव:** `Grampanchyat kaldev Nimbala`
- **नवीन नाव:** `grampanchyat-kaldev-nimbala`
- **स्थान:** `/Users/rohitrajaramkhandekar/computer languages/grampanchyat-kaldev-nimbala/` (सुधारित: `/Users/rohitrajaramkhandekar/computer languages/grampanchyat-kaldev-nimbala/`)

### उ) खोली/नकाशी साफीकरण (Cleanup)
- प्रोजेक्ट फोल्डर आत एक साटे duplicate folder (`Grampanchyat kaldev Nimbala/`) आहे — **काढले**.
- parent डिरेक्टरीती एक stray folder (`Grampanchyat kaldev Nimbala/`, फक्त index.html) — **काढले**.
- Zip पुन्हा बनवली: `grampanchyat-kaldev-nimbala.zip` — आत `grampanchyat-kaldev-nimbala/` अधिकारीखाली येतो (60 entries, `.DS_Store`/`__MACOSX` जमा केले नाही).

### ई) संपर्क नंबर दुरुस्त (Phone Number Fix)
- **फाइल:** `index.html` (contact विभाग)
- **बदल:** `tel:+918975070289` → `tel:+918999404303`
- **दाखला:** `८९७५०७०२८९` → `८९९४०४३०३` (१० अंक — साइटची पूर्ववरंपरा: `91` पुढे टाकून १० अंक दाखवली जातात)
- **लेबल:** `ग्रामपंचायत अधिकारी` → `अधिकारी`

### उ) के.बी. भांगे छायाचित्र दुरुस्त (Bhange Image Fix)
- **फाइल:** `index.html` (official cards)
- **बदल:** `src="assets/images/शkb_bhange.png"` → `src="assets/images/kb_bhange.png"` (खरा फाइल नाव)
- **तपासणी:** image आता load होते (136×136)

### ऊ) नवीन शासन योजना टिप (New Scheme Card Added)
- **फाइल:** `index.html` (schemes विभाग)
- **कार्षक:** कलदेव निंबाळा १६ खेडी प्रादेशिक पाणीपुरवठा योजना
- **पद्धती:** ठिकाणी मागितल्या जाणाऱ्या `scheme-card` पॅटर्नमध्ये जोडला (h3 = पूर्ण योजना नाव, p = विवरण).
- **Link:** `https://lokshakti.co.in/?p=9873&utm_source=chatgpt.com` (उपलब्ध; “अधिकृत संकेतस्थळ ↗” suffix सह)

### उ) पदाधिकारी व सदस्य टेबल (Members Table Added)
- **फाइल:** `index.html`
- **स्थान:** `#members` (पदाधिकारी व सदस्य) section मधील — सर्व image कार्डनंतर (staff-grid नंतर)
- **रूप:** `.member-table-wrap` CSS वापरून (CSS आधीचा असूनच वापरला जातो)
- **कॉलम:** `अ. क्र.` | `सदस्याचे नाव` | `पद` (मोबाईल क्रमांक कॉलममध्ये नाही)
- **१४ ओळी** — सरपंच, उपसरपंच, ८× सदस्य, ग्रामसेवक, सिपाई, पाणीपुरवठा कर्मचारी, संगणक परिचालक

---

## २. तपासणी (Verification)

| तपासणी | निकाल |
|---|---|
| संकलित नाव `Grampanchyat kaldev Nimbala` कोणत्याही फाईलमध्ये उरले नाही | ✅ शून्य संदर्भ |
| स्थानिक सर्व्हर (localhost:8766) | ✅ HTTP 200 |
| लोगो फाइल लोड होते | ✅ HTTP 200 (240 KB) |
| लोकल छायाचित्र/टेबलची सर्व image srcs exist | ✅ none missing |
| schemes विभागतील scheme-card संख्या | ५ |
| टेबल (member-table-wrap) १४ ओळी, members section मध्ये staff-grid नंतर | ✅ |
| डेस्कटॉप (1440px) व मोबाइल (390px) | ✅ डिसप्ले योग्य, overflow 0 |
| 320 → 1920 px सर्व रुंद्या | ✅ horizontal overflow शून्य |
| गिट रिपॉजिटरी | ❌ नाही (फक्त फाइल/फोल्डर संदर्भ तपासले) |

---

## ३. विकास टीमसाठी टीप (Notes for Dev Team)

- प्रोजेक्टमध्ये **कोणताही गिट रेपो नाही** — त्यामुळे ब्रँच/commit काळजीची गरज नाही.
- कोणत्याही फाइलमध्ये जुना फोल्डरनाव (`Grampanchyat kaldev Nimbala`) वापरलेला नाही, त्यामुळे रिलेटिव लिंक/Tuta तुटले नाहीत.
- जुन्या लोगो `assets/images/bhusani_logo.png` फाइलमध्ये आहे, पण आता कुठेही वापरला जात नाही.
- सार्वजनिक लिंक तात्पुरती (Cloudflare Quick Tunnel) आहे — सर्व्हर बंद होताच लिंक बंद होईल.

---

## ४. पुढील शिफारसी (Next Steps)

1. लेबलचे डेटा (मोबाईल क्रमांक/नंबर) दिला असल्यास तो टेबलमध्ये जोडता येईल.
2. सार्वजनिक लिंक स्थायी (GitHub Pages / custom domain) करा.
