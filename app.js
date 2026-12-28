// ==========================================
// SHAKTI PHARMA - APPLICATION CORE SCRIPT
// ==========================================

// --- Firebase Configuration & Fallback System ---
// Replace the values below with your client's actual keys from the Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyAbFF8xbqfl0I0-Bj__oPhg9xnSiYP_3tc",
  authDomain: "shakti-paharma.firebaseapp.com",
  projectId: "shakti-paharma",
  storageBucket: "shakti-paharma.firebasestorage.app",
  messagingSenderId: "111238240652",
  appId: "1:111238240652:web:be488b5127f6947f649ea9",
  measurementId: "G-HFVGWS7FWB"
};



// Global flags and DB reference
let isFirebaseActive = false;
let db = null;

try {
  // Check if firebase is loaded and keys are customized (not placeholders)
  if (typeof firebase !== 'undefined' && firebaseConfig.projectId && !firebaseConfig.projectId.includes('YOUR_')) {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    isFirebaseActive = true;
    console.log("🔥 Successfully connected to Firebase Cloud Database!");
  } else {
    console.warn("⚠️ Firebase is not configured. Falling back to local storage (Offline Mode).");
  }
} catch (error) {
  console.error("❌ Failed to initialize Firebase:", error);
}

// Vector generator removed

// --- Initial Seed Products Database ---
// --- Initial Seed Products Database ---
const defaultProducts = [
  {
    id: "p1",
    title: "Female Cordial",
    category: "Women's Health",
    price: 131,
    variants: [
      { size: "100ml", price: 75 },
      { size: "200ml", price: 131 },
      { size: "400ml", price: 227 }
    ],
    tagline: "A Boon For Ladies — Effective Tonic for Female Physiology",
    description: "A comprehensive formulation for menstrual disorders. Female Cordial has a potent pro-estrogenic agent Saraca indica which corrects estrogenic insufficiency and improves ovarian functions. It maintains nutritional balance and improves endometrial health, and restores emotional balance by relieving anxiety and tension with its mild tranquilizing agents like Withania somnifera and Emblica officinalis.",
    benefits: [
      "Acts directly on the uterine musculature and improves tone",
      "Stimulates normal functioning of ovaries and regulates hormonal balance",
      "Effective in Leucorrhea, Dysmenorrhea, and Menorrhagia",
      "Alleviates lower back pain, pelvic congestion, and fatigue",
      "Improves motor activity of the uterus and tones genito-urinary organs",
      "Corrects irregular menses and relieves premenstrual tension",
      "Completely safe for long-term administration without side effects"
    ],
    ingredients: "Ashok (Saraca indica), Shatawari (Asparagus racemosus), Ashwagandha (Withania somnifera), Lodhra (Symplocos racemosa), Yashtimadhu (Glycyrrhiza glabra), Amla (Emblica officinalis), Shunthi (Zingiber officinale), Daru-Haridra (Berberis aristata), Punarnava (Boerhavia diffusa)",
    image: "images/female cordial/39a0170c-2509-40ab-9900-507a166059bd.png",
    images: [
      "images/female cordial/39a0170c-2509-40ab-9900-507a166059bd.png",
      "images/female cordial/0ff0b639-769a-444c-8fd7-582de7097a18.png",
      "images/female cordial/3d0b9937-3ca1-4440-97f0-338736b5f386.png",
      "images/female cordial/f3cc1f97-9f28-4e8a-a6be-5b5f940b2d1b.png",
      "images/female cordial/fa8b5916-56a1-4629-a547-98e92e2eacd6.png"
    ],
    dosage: "7 ml (two teaspoonfuls) diluted with four teaspoonfuls of water, taken twice daily before meals.",
    active: true
  },
  {
    id: "p2",
    title: "Asmarin Syrup",
    category: "Respiratory Care",
    price: 83,
    variants: [
      { size: "50ml", price: 62 },
      { size: "100ml", price: 83 }
    ],
    tagline: "For Prompt and Prolonged Relief from Bronchial Asthma",
    description: "Reduces the frequency, severity, and duration of asthmatic attacks. It reduces the inflammation and constriction of the bronchi and thereby helps in easy breathing (exhalation) for asthma patients. It clears the airway by promoting expectoration of viscid sputum and thereby improves both inhalation and exhalation. Improves quality of life of asthmatics. Indicated in bronchial asthma, bronchitis, emphysema, and whooping cough.",
    benefits: [
      "Rational combination of indigenous herbs for respiratory comfort",
      "Soothes acute inflammation by stimulating protective mucosal secretions",
      "Possesses exceptional tranquilizing and anti-spasmodic properties",
      "Relaxes smooth muscles of the bronchi and dilates airway passages",
      "Aids in effective prophylaxis of Bronchial Asthma, Spasmodic Bronchitis & Whooping Cough"
    ],
    ingredients: "Devkusum (Syzygium aromaticum), Katuka (Picrorhiza kurroa), Bahera (Terminalia bellerica), Amrita (Tinospora cordifolia), Pippali (Piper longum), Shunthi (Zingiber officinale), Kali Mirch (Piper nigrum), Kantkari (Solanum xanthocarpus), Tulsi (Ocimum sanctum), Yashtimadhu (Glycyrrhiza glabra), Vasaka (Adhatoda vasica)",
    image: "images/asmarin 3/a7c5c0ec-663f-4f8a-9d98-b2d6c6d4aa08.png",
    images: [
      "images/asmarin 3/a7c5c0ec-663f-4f8a-9d98-b2d6c6d4aa08.png",
      "images/asmarin 3/a231b689-74ae-4ef8-aa2a-d7a6830f9f31.png",
      "images/asmarin 3/e3a3d89a-4144-4db5-abb8-0a19b51dbb12.png"
    ],
    dosage: "5 ml to 10 ml (1 to 2 teaspoonfuls) with warm water twice daily, or as directed by a physician.",
    active: true
  },
  {
    id: "p3",
    title: "Hemotone Tonic",
    category: "Restorative Tonics",
    price: 131,
    variants: [
      { size: "100ml", price: 75 },
      { size: "200ml", price: 131 }
    ],
    tagline: "Restorative Tonic for Rapid Recovery — Chocolate Flavoured",
    description: "Hemotone is a general and restorative tonic for rapid recovery. Restores appetite and accelerates recovery, fights fatigue & stress, maintains a healthy heart and body, and is necessary for growing children, pregnant & lactating women, and adults during convalescence & rundown conditions.",
    benefits: [
      "Restores appetite and accelerates recovery",
      "Fights fatigue & stress and maintains healthy heart and body",
      "Necessary for growing children, pregnant & lactating women and adults during convalescence & rundown conditions",
      "Rich natural source of herbal vitamins, bio-available iron, and minerals",
      "Pleasant and palatable chocolate flavour easily accepted by children"
    ],
    ingredients: "Amla (Emblica officinalis), Arjun (Terminalia arjuna), Ashwagandha (Withania somnifera), Bala (Sida cordifolia), Jatamansi (Nardostachys jatamansi), Shatawari (Asparagus racemosus), Vidharikanda (Pueraria tuberosa)",
    image: "images/hemotone/7e5bb579-7301-4f15-9f85-3780efe0c559.png",
    images: [
      "images/hemotone/7e5bb579-7301-4f15-9f85-3780efe0c559.png",
      "images/hemotone/62ba1671-5156-4950-ab60-92ce52e7f06d.png",
      "images/hemotone/7184e9d5-8ee8-4cac-bcf9-2f5888f2b8b1.png",
      "images/hemotone/a093fb1a-bf5c-4caa-8f9e-68010a9b8f5a.png",
      "images/hemotone/f1ec9b88-7b54-4f4f-a653-a121183dce66.png"
    ],
    dosage: "10 ml (two teaspoonfuls) twice daily after meals, preferably with water or milk.",
    active: true
  },
  {
    id: "p4",
    title: "Damarin Drops",
    category: "Pediatrics",
    price: 52,
    variants: [
      { size: "30ml", price: 52 }
    ],
    tagline: "When Little Ones Are Troubled with Cold & Cough",
    description: "Makes expectoration easy and smooth, decreases production of muco-purulent and foul-smelling sputum, highly effective in whooping cough, acute bronchitis and sore throat, promotes undisturbed sleep, and is completely safe for infants and children.",
    benefits: [
      "Makes expectoration easy and smooth",
      "Decreases production of muco-purulent and foul-smelling sputum",
      "Highly effective in WHOOPING COUGH, ACUTE BRONCHITIS and SORE THROAT",
      "Promotes undisturbed sleep",
      "Completely safe for infants and children"
    ],
    ingredients: "Mulethi (Glycyrrhiza glabra), Kakrashringi (Pistacia integerrima), Kantkari (Solanum xanthocarpus), Tulsi (Ocimum sanctum), Kali Mirch (Piper nigrum)",
    image: "images/damarin'/54af6678-96d4-4605-a218-f163be406469.png",
    images: [
      "images/damarin'/54af6678-96d4-4605-a218-f163be406469.png",
      "images/damarin'/1c19afd4-9565-4fef-9a3c-8003b314cd71.png",
      "images/damarin'/82666aa1-b4d4-4160-b954-1005817041ed.png",
      "images/damarin'/a58bf5bd-7856-47b3-a401-a7a12237538a.png"
    ],
    dosage: "5 to 10 drops diluted in a spoonful of lukewarm water, 3 to 4 times a day, or as directed by a pediatrician.",
    active: true
  },
  {
    id: "p5",
    title: "Livero Syrup",
    category: "Liver Care",
    price: 124,
    variants: [
      { size: "100ml", price: 65 },
      { size: "200ml", price: 124 }
    ],
    tagline: "Protect & Rejuvenate the LIVER — A Dependable Remedy for Liver Troubles",
    description: "Livero is the most effective liver formula, which ensures optimum liver function through the protection of the hepatic parenchyma, and by way of its potent antioxidant properties. Livero neutralizes all kinds of toxins and poisons from food, water, air and medications — all sources of detrimental effects on the liver — counteracting those hard-to-avoid poisons and protecting one of the body's most important organs. Alcohol users in particular find Livero helpful in maintaining a healthier liver.",
    benefits: [
      "Indicated in alcoholic, toxic, infective & viral hepatitis",
      "Protects liver parenchyma against toxins, chemicals, and alcohol damage",
      "Effective in non-obstructive jaundice and early stages of cirrhosis",
      "Corrects sluggish liver, indigestion, loss of appetite, and nausea",
      "Assists in healthy liver cell regeneration and enzymes revitalization",
      "Corrects mineral deficiency diseases and improves metabolic absorption",
      "Time-tested herbal hepato-protective formulation"
    ],
    ingredients: "Ajwain (Trachyspermum ammi), Amrita (Tinospora cordifolia), Kalmegh (Andrographis paniculata), Methi (Trigonella foenum-graecum), Punarnava (Boerhavia diffusa), Shunthi (Zingiber officinale), Khetpapra (Fumaria vaillantii)",
    image: "images/livero/235db2bc-95da-468b-9857-34234de0828f.png",
    images: [
      "images/livero/235db2bc-95da-468b-9857-34234de0828f.png",
      "images/livero/56aeba6c-4325-4134-ac1d-407ef5c14c6d.png",
      "images/livero/8d32c318-1f92-4514-9676-dc2faffbdea1.png",
      "images/livero/ce45453f-f1c4-46e6-8ad5-58876c061404.png",
      "images/livero/e00a863b-0b9f-4d1c-b516-8d1b4019322b.png"
    ],
    dosage: "Adults: 2 teaspoonfuls twice daily before meals. Children: 1 teaspoonful twice daily.",
    active: true
  },
  {
    id: "p7",
    title: "Bal Ghutti",
    category: "Pediatrics",
    price: 53,
    variants: [
      { size: "50ml", price: 53 }
    ],
    tagline: "An Effective, Safe and Essential Remedy for the Little Patient",
    description: "A healthy traditional option that ensures overall fitness for babies. Improves GI tract functions, corrects abdominal bloating & milk intolerance, promotes appetite & ensures healthy growth, ensures trouble-free teething, treats flatulence & colic, and improves general condition of marasmic infants & children.",
    benefits: [
      "Improves GI tract functions",
      "Corrects abdominal bloating & milk intolerance",
      "Promotes appetite & ensures healthy growth",
      "Ensures trouble free teething",
      "Treats flatulence & colic",
      "Improves general condition of marasmic infants & children"
    ],
    ingredients: "Aqueous ext. derived from: Hansraj (Adiantum lunulatum), Anjir (Ficus carica), Saunf (Foeniculum vulgare), Mulethi (Glycyrrhiza glabra), Ajwain (Trachyspermum ammi)",
    image: "images/bal ghutti/443847a6-b214-4c08-a7fa-45f083cc209f.png",
    images: [
      "images/bal ghutti/443847a6-b214-4c08-a7fa-45f083cc209f.png",
      "images/bal ghutti/075d2ffc-2b7d-40df-b864-7dda3157413c.png",
      "images/bal ghutti/0bd1bc81-d8ad-42e3-82f0-8b54fd41d1ed.png",
      "images/bal ghutti/44dc2b3f-4c2b-47b8-8690-8d67b82cf585.png",
      "images/bal ghutti/acf3692d-716c-4afb-bae3-c6ab04c85431.png"
    ],
    dosage: "Infants (up to 6 months): 5 drops; 6 months to 1 year: 10 drops, administered twice daily with milk or honey.",
    active: true
  },
  {
    id: "p8",
    title: "Kasol Cough Syrup",
    category: "Cough & Cold",
    price: 83,
    variants: [
      { size: "50ml", price: 58 },
      { size: "100ml", price: 83 }
    ],
    tagline: "An Outstanding Medicine for COUGH & COLD",
    description: "Kasol cough syrup is beneficial in both productive and dry cough. The peripheral antitussive action of Kasol cough syrup reduces bronchial mucosal irritation. Its anti-inflammatory activity reduces inflammation in the upper respiratory tract, especially in the pharynx and larynx. In addition, the anti-allergic, antimicrobial and immune resistance building properties provide relief from cough of varied etiology.",
    benefits: [
      "Subdues dry, irritating, and allergic cough promptly without sedation",
      "Loosens thick tenacious mucus in bronchial passages and eases expectoration",
      "Highly effective in Upper Respiratory Tract Infections (U.R.T.I.) & pharyngitis",
      "Acts as a natural bronchodilator and soothes inflamed throat tissues",
      "Contains active herbal principles that help inhibit Tubercle Bacillus",
      "Non-alcoholic, non-drowsy, well tolerated with a pleasant herbal taste",
      "Safe for individuals of all age groups from children to elders"
    ],
    ingredients: "Mulethi (Glycyrrhiza glabra), Adusa (Adhatoda vasica), Tulsi (Ocimum sanctum), Kateri (Solanum surattense), Bahera (Terminalia bellerica), Kali Mirch (Piper nigrum)",
    image: "images/kasol/6f280d5d-5422-4050-9678-49523bd41baa.png",
    images: [
      "images/kasol/6f280d5d-5422-4050-9678-49523bd41baa.png",
      "images/kasol/a74e37ce-a738-4c80-8c0f-bd9de3308c4c.png",
      "images/kasol/da406cb1-48af-4fb2-b454-a2eeecf87026.jpg",
      "images/kasol/f6c003e8-f5b2-4d25-88ef-9f8848de3ff2.jpg"
    ],
    dosage: "1 to 2 teaspoonfuls (5 to 10 ml) 3 times a day with warm water, or as directed by a physician.",
    active: true
  },
  {
    id: "p9",
    title: "Apitite Syrup",
    category: "Digestive Care",
    price: 127,
    variants: [
      { size: "200ml", price: 127 }
    ],
    tagline: "Enzyme & Digestive Tonic for Natural Appetite",
    description: "Effective Ayurvedic appetite stimulant and digestive tonic. Helps improve hunger, regulates bowel movements, and promotes overall digestive comfort.",
    benefits: [
      "Stimulates salivary and gastric digestive enzyme secretion naturally",
      "Eliminates anorexia, tastelessness, and chronic loss of appetite",
      "Regulates bowel movements, eliminates bloating, and improves nutrient absorption",
      "Improves digestion without causing acid rebound or gastric irritation"
    ],
    ingredients: "Each 10 ml contains: Sonth (Zingiber officinale) 200 mg, Saunf (Foeniculum vulgare) 25 mg, Podina (Mentha piperita) 100 mg, Ajmod (Carum roxburghianum) 100 mg, Harad (Terminalia chebula) 50 mg, Jeera (Cuminum cyminum) 100 mg, Nagkeshar (Mesua ferrea) 60 mg, Anardana (Punica granatum) 50 mg, Bhringraj (Eclipta alba) 50 mg, Kali Mirch (Piper nigrum) 30 mg, Piper (Piper longum) 30 mg, Gulab (Rosa alba) 25 mg, Nagarmotha (Cyperus scariosus) 25 mg, Elaichi Chhoti (Elettaria cardamomum) 25 mg, Vaividang (Embelia ribes) 50 mg, Saindhav Namak (Rock salt) 25 mg, Nausadar Sudh (Ammonium chloride) 25 mg, Kapoor (Cinnamomum camphora) 25 mg, Sugar 7 mg, Sodium benzoate 0.10 gm, Flavour pineapple 0.05 ml",
    image: "images/apitite/77aade59-660e-4743-99f8-e67826964051.png",
    images: [
      "images/apitite/77aade59-660e-4743-99f8-e67826964051.png",
      "images/apitite/0a890623-cd52-4ad4-a2d0-a9c8201e16b5.png",
      "images/apitite/7d518ff4-8901-4468-8852-6355161342d4.png",
      "images/apitite/a4fc8681-0064-432e-8ad6-6cafa1dbfd9d.png"
    ],
    dosage: "Adults: 2 teaspoonfuls (10ml) thrice daily half an hour before meals. Children: 1 teaspoonful thrice daily.",
    active: true
  },
  {
    id: "p10",
    title: "Ayush Kwath",
    category: "Immunity Boosters",
    price: 155,
    variants: [
      { size: "100gm", price: 155 }
    ],
    tagline: "Boost Your Immunity With Shakti Ayush Kwath (Kadha)",
    description: "Natural health protection powder recommended by the Ministry of AYUSH. Strengthens body defense mechanisms and supports general respiratory wellness. Composition (BPN, each 100 gm. contains): Sunthi (2 Part), Kali Mirch (1 Part), Tulsi (4 Part), Dalchini (2 Part).",
    benefits: [
      "Fortifies immune response against viral pathogens and seasonal infections",
      "Potent synergistic antioxidant blend of Tulsi, Dalchini, Sunthi & Kali Mirch",
      "Supports general respiratory wellness and relieves throat discomfort",
      "100% pure authentic formula as per official Ministry of AYUSH guidelines"
    ],
    ingredients: "Sunthi (Zingiber officinale) 2 Part, Kali Mirch (Piper nigrum) 1 Part, Tulsi (Ocimum sanctum) 4 Part, Dalchini (Cinnamomum zeylanicum) 2 Part",
    image: "images/ayush kwath 3/39c11c28-bded-44ee-90c3-75c4a6e7eab0.png",
    images: [
      "images/ayush kwath 3/39c11c28-bded-44ee-90c3-75c4a6e7eab0.png",
      "images/ayush kwath 3/ea3f6ad2-b534-4324-8f1d-5723385551ae.png",
      "images/ayush kwath 3/ff978da8-ec39-43a2-82a7-66fb8b7b2c7a.png"
    ],
    dosage: "Take 3g powder, boil with 150ml of water for 3-5 mins, filter and consume hot like tea once or twice daily. Add honey or lemon to taste.",
    active: true
  },
  {
    id: "p11",
    title: "M-28 Syrup",
    category: "Women's Health",
    price: 159,
    variants: [
      { size: "200ml", price: 159 },
      { size: "400ml", price: 281 }
    ],
    tagline: "A Tried and Tested Drug to Restore Women's Health",
    description: "M-28 is a rational combination of invaluable indigenous herbs proven for their action as a uterine relaxant and uterine tonic. M-28 is a comprehensive treatment to combat various menstrual disorders. Its composition is regarded as ideal for the treatment of leucorrhoea of varied etiology. Prevents excessive menstrual loss, relieves dysmenorrhoea, pelvic pain, backache, leg cramps, and restores the function of ovary and endometrium.",
    benefits: [
      "Multi-directional therapeutic action on the female reproductive system",
      "Re-establishes normal physiological rhythms and regularizes menstrual cycle",
      "Bestows absolute feminine vitality and relieves pelvic pain and distress",
      "Corrects hormonal and metabolic imbalances without side or after-effects",
      "Balanced formulation of Ashoka, Amla, Punarnava, Vridhdaruk, and Lodhra",
      "Completely safe for prolonged administration"
    ],
    ingredients: "Ashok (Saraca indica), Shatawari (Asparagus racemosus), Ashwagandha (Withania somnifera), Punarnava (Boerhavia diffusa), Lodhra (Symplocos racemosa), Yashtimadhu (Glycyrrhiza glabra), Amla (Emblica officinalis), Kinkirat (Acacia arabica), Shunthi (Zingiber officinale), Daru-Haridra (Berberis aristata), Vridhdaruk (Argyreia speciosa)",
    image: "images/m-28/15eb0dc6-8693-416e-8fa7-54ba94af1150.png",
    images: [
      "images/m-28/15eb0dc6-8693-416e-8fa7-54ba94af1150.png",
      "images/m-28/12300f6d-62e3-4758-a5a8-f41992d34ee7.png",
      "images/m-28/94cffd1c-4d6a-4f09-bbc9-458089bec503.png",
      "images/m-28/f45f3869-4289-42fb-947a-cbd98cbaec9d.png"
    ],
    dosage: "Adults: 10ml (2 teaspoonfuls) twice daily after meals, or as directed by a physician.",
    active: true
  },
  {
    id: "p12",
    title: "Mini Drops",
    category: "Pediatrics",
    price: 52,
    variants: [
      { size: "30ml", price: 52 }
    ],
    tagline: "Quick Relief from Discomfort — Herbal Digestant for Infants & Children",
    description: "Mini Drops is a herbal digestive tonic for infants & children. Treats indigestion, loss of appetite and dyspepsia, regulates peristalsis movement, acts as a carminative and bio-availability enhancer, and strengthens the digestive system of babies.",
    benefits: [
      "Herbal digestive tonic for infants & children",
      "Treats indigestion, loss of appetite and dyspepsia",
      "Regulates the peristalsis movement",
      "Carminative and bio-availability enhancer",
      "Strengthens the digestive system of babies"
    ],
    ingredients: "Ajwain (Trachyspermum ammi), Saunf (Foeniculum vulgare), Pippali (Piper longum)",
    image: "images/mini drops/2f1eab46-f1f2-4eb5-9b0a-df7e1bd8dd35.png",
    images: [
      "images/mini drops/2f1eab46-f1f2-4eb5-9b0a-df7e1bd8dd35.png",
      "images/mini drops/0213d271-fede-47ba-b3da-a198b01bdf47.png",
      "images/mini drops/50566d33-a343-44de-b35e-44bab70e3e02.png",
      "images/mini drops/7edea440-8d89-4c7b-b694-808802050371.png"
    ],
    dosage: "Infants (1-6 months): 5-10 drops; (6-12 months): 10-15 drops, 3 to 4 times a day before feeding.",
    active: true
  },
  {
    id: "p13",
    title: "Mobi Oil",
    category: "Pain Management",
    price: 124,
    variants: [
      { size: "25ml", price: 83 },
      { size: "50ml", price: 124 }
    ],
    tagline: "For Quick Joints Pain Relief & Muscular Aches",
    description: "Soothing pain relief liniment for joint pain, muscle strain, sprains, backache, and rheumatic disorders. Promotes fast warming actions.",
    benefits: [
      "Rapid penetrating deep-action liniment for severe joint and muscular pain",
      "Alleviates stiffness in arthritis, cervical spondylosis, lumbago, and sciatica",
      "Relieves sprains, sports strains, frozen shoulder, and muscular fatigue",
      "Fast warming effect increases local blood circulation to speed up recovery"
    ],
    ingredients: "Each 10 ml contains aqueous ext. derived from: Devdar (Cedrus deodara) 600 mg, Ashwagandha (Withania somnifera) 600 mg, Kuth (Saussurea lappa) 600 mg, Jatamansi (Nardostachys jatamansi) 600 mg, Sonth (Zingiber officinale) 600 mg, Van Haridra (Curcuma aromatica) 500 mg, Kayphal (Myrica esculenta) 300 mg, Dalchini (Cinnamomum zeylanicum) 200 mg, Kuchala (Strychnos nux-vomica) 100 mg, Rason (Allium sativum) 200 mg, Makoy (Solanum nigrum) 200 mg, Tamrapard (Nicotiana tabacum) 300 mg, Til Tel (Sesamum indicum) 5 mg, Eucalyptus Tel (Eucalyptus globulus) 5 mg",
    image: "images/mobi. oil/5d0a7e29-da49-404e-89cd-d8d9cae37bd8.png",
    images: [
      "images/mobi. oil/5d0a7e29-da49-404e-89cd-d8d9cae37bd8.png",
      "images/mobi. oil/3c7fd974-4516-4899-8aa4-018a8e71b81b.png",
      "images/mobi. oil/554db617-fd67-4330-8b1b-49649d13f80a.png",
      "images/mobi. oil/e2c57239-746c-412c-8b1b-2f7837337087.png",
      "images/mobi. oil/f34d175b-c90a-429f-a531-ff00f00594ab.png"
    ],
    dosage: "Apply 5 to 10 drops on the affected area and massage gently until absorbed. Apply 2-3 times daily. Do not apply on open wounds.",
    active: true
  },
  {
    id: "p14",
    title: "Rakto Purifier",
    category: "Blood Purifiers",
    price: 158,
    variants: [
      { size: "100ml", price: 85 },
      { size: "200ml", price: 158 }
    ],
    tagline: "Unique Blood Purifier for Clear, Glowing & Healthy Skin",
    description: "Very effective in treating problems like impurities in the blood, skin eruptions, pimples, boils, heat rashes, itching, nose bleeding, burning sensation while urination and general lassitude. Rakto is also useful as a diuretic and preventive for conditions arising during change of seasons. A unique remedy for better complexion and glow of skin.",
    benefits: [
      "Eliminates accumulated toxins and impurities from bloodstream and liver",
      "Checks pimples, persistent acne, blemishes, and dark spots",
      "Soothes and prevents recurrent boils, urticaria, eczema, and skin rashes",
      "Promotes clean blood circulation for a radiant, blemish-free complexion"
    ],
    ingredients: "Manjistha (Rubia cordifolia), Harad (Terminalia chebula), Bahera (Terminalia bellerica), Amla (Emblica officinalis), Guruchi (Tinospora cordifolia), Tulsi (Ocimum sanctum), Daru Haridra (Berberis aristata), Nimbachal (Azadirachta indica), Pippali (Piper longum), Haridra (Curcuma longa), Rakt Chandan (Pterocarpus santalinus), Salsar (Shorea robusta), Chiraita (Swertia chirayita)",
    image: "images/rakto 3/a4d410e5-5931-4073-9f70-3c1a25b79020.png",
    images: [
      "images/rakto 3/a4d410e5-5931-4073-9f70-3c1a25b79020.png",
      "images/rakto 3/1d09d7fb-2d12-41d2-9a16-e80b24b00b3c.png",
      "images/rakto 3/c818e1ec-2677-4124-bc24-45bcdebfb2b8.png"
    ],
    dosage: "Adults: 10ml (2 teaspoonfuls) daily in the morning with half a glass of warm water. Children: 5ml daily.",
    active: true
  },
  {
    id: "p15",
    title: "Vomitex Drops",
    category: "Pediatrics",
    price: 90,
    variants: [
      { size: "50ml", price: 54 },
      { size: "100ml", price: 90 }
    ],
    tagline: "When safety is your concern, and efficacy is your need",
    description: "The proven herbal Antinauseant and Antiemetic medicine. Highly effective, safe and gentle in all patients. Specially recommended in Hyperemesis gravidarum. With additional benefit of GINGER, a well known herbal antiemetic, which is as effective as Metoclopramide in the management of Nausea and Vomiting. Excellent safety profile, free from Drowsiness and extrapyramidal symptoms. Indicated in nausea & vomiting associated with any disease, Travel and Motion sickness. Also useful in Morning sickness, Nausea and Vomiting of pregnancy.",
    benefits: [
      "Highly effective, safe and gentle in all patients",
      "Specially recommended in Hyperemesis gravidarum",
      "With additional benefit of GINGER, a well known herbal antiemetic, which is as effective as Metoclopramide in the management of Nausea and Vomiting",
      "Excellent safety profile, free from Drowsiness and extrapyramidal symptoms",
      "Indicated in nausea & vomiting associated with any disease, Travel and Motion sickness",
      "Also useful in Morning sickness, Nausea and Vomiting of pregnancy"
    ],
    ingredients: "Each 5 ml contains aqueous ext. derived from: Jatiphall (Myristic) 20 mg, Lawang (Caryophyllum) 20 mg, Amlavet (Garcinia pedunculata) 50 mg, Badi Ilaichi (Amomum subulatum) 20 mg, Amla (Emblica officinalis) 50 mg, Yashtimadhu (Glycyrrhiza glabra) 50 mg, Flavoured Syrup qs",
    image: "images/vomitex/fca5280f-8a81-4343-b171-057f5ae84b09.png",
    images: [
      "images/vomitex/fca5280f-8a81-4343-b171-057f5ae84b09.png",
      "images/vomitex/a5e663ae-7cdf-440f-9bac-5d11775da764.png",
      "images/vomitex/eb27d15e-dff3-463c-9fc5-758529f0fcbe.png"
    ],
    dosage: "Infants: 5-10 drops; Children: 10-20 drops, administered with lukewarm water 3 to 4 times a day or when nausea occurs.",
    active: true
  },
  {
    id: "p16",
    title: "Brain Syrup",
    category: "Restorative Tonics",
    price: 160,
    variants: [
      { size: "200ml", price: 160 }
    ],
    tagline: "Herbal Memory Tonic for Cognitive Vitality & Focus",
    description: "Superb Ayurvedic cognitive brain tonic formulated to enhance memory retention, boost concentration, relieve mental stress, and support overall nervous system health.",
    benefits: [
      "Enhances cognitive recall, memory retention, concentration, and mental agility",
      "Calms cerebral stress, anxiety, mental fatigue, and promotes restful sleep",
      "Nourishes nervous tissues with Medhya Rasayanas like Brahmi and Shankhpushpi",
      "Ideal mental tonic for students during exams, working professionals, and seniors"
    ],
    ingredients: "Each 10 ml contains: Shankhpushpi (Convolvulus pluricaulis) 800 mg, Brahmi (Centella asiatica) 700 mg, Ashwagandha (Withania somnifera) 700 mg, Bhringraj (Eclipta alba) 700 mg, Shatavari (Asparagus racemosus) 700 mg, Dudhvach (Paris polyphylla) 700 mg, Malkangani (Celastrus paniculatus) 700 mg, Sugar 4 mg, Sodium benzoate 1%, Flavour khas 0.05 ml",
    image: "images/Brain syrup/cd54a287-434a-4bc5-b797-67e33f6107c9.png",
    images: [
      "images/Brain syrup/cd54a287-434a-4bc5-b797-67e33f6107c9.png",
      "images/Brain syrup/3eb9016d-0bfb-4cfd-9f16-bfb5b9f67d97.png",
      "images/Brain syrup/8ea9d929-9397-42df-a051-ed72e8dc9b43.png",
      "images/Brain syrup/2daa1278-5c80-49d7-9479-014b312177c7.png"
    ],
    dosage: "Adults: 2 teaspoonfuls twice daily with water. Children: 1 teaspoonful twice daily.",
    active: true
  },
  {
    id: "p17",
    title: "Livero Drops",
    category: "Pediatrics",
    price: 52,
    variants: [
      { size: "30ml", price: 52 }
    ],
    tagline: "Hepatoprotective and Hepatocorrective — Ideal Formula for Infants",
    description: "Livero is the most effective liver formula, which ensures optimum liver function through the protection of the hepatic parenchyma, and by way of its potent antioxidant properties. Livero neutralizes all kinds of toxins and poisons from food, water, air and medications — protecting one of the body's most important organs (available in 30 ml pediatric drops presentation).",
    benefits: [
      "Specially calibrated pediatric formula for infantile liver disorders",
      "Restores normal hepatic enzyme functions and liver metabolic capacity",
      "Valuable in viral, toxic, and infective neonatal hepatitis & jaundice",
      "Aids in pediatric liver cell defense and enhances digestive assimilation"
    ],
    ingredients: "Ajwain (Trachyspermum ammi), Amrita (Tinospora cordifolia), Kalmegh (Andrographis paniculata), Methi (Trigonella foenum-graecum), Punarnava (Boerhavia diffusa), Shunthi (Zingiber officinale), Khetpapra (Fumaria vaillantii)",
    image: "images/livero drops/bf4a698f-b089-415f-98bd-3031fde6f6cc.png",
    images: [
      "images/livero drops/bf4a698f-b089-415f-98bd-3031fde6f6cc.png",
      "images/livero drops/0cf9259d-3a79-41b7-9a48-bb40a60d66de.png",
      "images/livero drops/3d6fefc0-fb25-4d33-96f0-6b72964014dd.png",
      "images/livero drops/57b0f2d0-bca7-4a72-8a75-45831aa336b7.png",
      "images/livero drops/9e276607-8c1a-41b7-a682-ad7ca6be8b13.png"
    ],
    dosage: "Infants (up to 6 months): 5 drops twice daily. Children (6 months to 1 year): 10 drops twice daily, or as directed by a pediatrician.",
    active: true
  }
];

// --- Application State Controller ---
const Store = {
  products: [],
  users: [],
  currentUser: null,
  cart: [], // Stores items: { productId, qty }
  orders: [],

  init() {
    // 1. Load local cached database synchronously (instant rendering!)
    this.loadLocalProducts();
    this.loadLocalUsers();
    
    // 2. Load active user session
    const cachedUser = localStorage.getItem('shakti_current_user');
    this.currentUser = cachedUser ? JSON.parse(cachedUser) : null;

    // 3. Load local orders
    this.loadLocalOrders();

    // 4. Restore cart state
    this.syncCartLoad();

    // 5. Fetch fresh data from Firestore in the background
    if (isFirebaseActive) {
      this.syncFirebaseBackground();
    }
  },

  syncFirebaseBackground() {
    try {
      // 1. Real-time Products Sync across all devices
      db.collection('products').onSnapshot(productsSnap => {
        if (productsSnap.empty) {
          console.log("🌱 Firestore products collection is empty. Seeding default products...");
          for (const prod of this.products) {
            db.collection('products').doc(prod.id).set(prod).catch(err => console.error(err));
          }
        } else {
          const freshProducts = [];
          productsSnap.forEach(doc => {
            const data = doc.data();
            if (data && data.id && data.title) {
              freshProducts.push(data);
            } else {
              console.warn("Removing corrupt Firestore document:", doc.id);
              db.collection('products').doc(doc.id).delete().catch(err => console.error(err));
            }
          });
          
          // Apply fallback images/dosage/tagline/benefits from default catalog if unassigned
          freshProducts.forEach(p => {
            const match = defaultProducts.find(dp => dp.id === p.id);
            if (match) {
              const priceChanged = p.price !== match.price || !p.variants || JSON.stringify(p.variants) !== JSON.stringify(match.variants);
              const detailsChanged = !p.tagline || !p.benefits || JSON.stringify(p.benefits) !== JSON.stringify(match.benefits) || p.description !== match.description || p.ingredients !== match.ingredients;
              p.price = match.price;
              if (match.variants) p.variants = match.variants;
              p.tagline = match.tagline;
              p.benefits = match.benefits;
              if (!p.image) p.image = match.image;
              if (!p.images || p.images.length === 0) p.images = [...match.images];
              if (!p.dosage) p.dosage = match.dosage;
              if (match.description) p.description = match.description;
              if (match.ingredients) p.ingredients = match.ingredients;
              if ((priceChanged || detailsChanged) && isFirebaseActive && db) {
                db.collection('products').doc(p.id).set(p).catch(err => console.error("Firestore details sync error:", err));
              }
            }
          });
          
          this.products = freshProducts;
          localStorage.setItem('shakti_products', JSON.stringify(this.products));
          
          // Instantly refresh UI on all active devices
          if (typeof renderProductsStore === 'function') renderProductsStore();
          if (typeof renderAdminProductList === 'function') renderAdminProductList();
        }
      }, err => {
        console.warn("⚠️ Real-time Products sync warning:", err);
      });

      // 2. Real-time Users & Customer Database Sync
      db.collection('users').onSnapshot(usersSnap => {
        if (!usersSnap.empty) {
          this.users = [];
          usersSnap.forEach(doc => {
            this.users.push(doc.data());
          });
          localStorage.setItem('shakti_users', JSON.stringify(this.users));
          if (typeof renderAdminCustomersList === 'function') renderAdminCustomersList();
        } else {
          if (this.users.length > 0) {
            this.users.forEach(u => {
              const safeId = u.email.replace(/\./g, '_');
              db.collection('users').doc(safeId).set(u).catch(err => console.error(err));
            });
          }
        }
      }, err => {
        console.warn("⚠️ Real-time Users sync warning:", err);
      });

      // 3. Real-time Orders Sync across all devices
      db.collection('orders').onSnapshot(ordersSnap => {
        if (!ordersSnap.empty) {
          this.orders = [];
          ordersSnap.forEach(doc => {
            this.orders.push(doc.data());
          });
          localStorage.setItem('shakti_orders', JSON.stringify(this.orders));
          if (typeof renderAdminOrdersList === 'function') renderAdminOrdersList();
        } else {
          if (this.orders.length > 0) {
            this.orders.forEach(order => {
              db.collection('orders').doc(order.orderId).set(order).catch(err => console.error(err));
            });
          }
        }
      }, err => {
        console.warn("⚠️ Real-time Orders sync warning:", err);
      });

    } catch (err) {
      console.warn("⚠️ Firebase background real-time sync failed (using local data cache):", err);
    }
  },

  loadLocalProducts() {
    const cachedProducts = localStorage.getItem('shakti_products');
    let parsed = [];
    try {
      parsed = cachedProducts ? JSON.parse(cachedProducts) : [];
      parsed = parsed.filter(p => p && p.id && p.title);
    } catch (e) {
      parsed = [];
    }

    if (parsed.length === 0) {
      localStorage.setItem('shakti_products', JSON.stringify(defaultProducts));
      this.products = [...defaultProducts];
    } else {
      this.products = parsed;
      // Inject missing baseline products
      defaultProducts.forEach(dp => {
        if (!this.products.some(p => p.id === dp.id)) {
          this.products.push(dp);
        }
      });
    }

    this.products.forEach(p => {
      const match = defaultProducts.find(dp => dp.id === p.id);
      if (match) {
        p.price = match.price;
        if (match.variants) p.variants = match.variants;
        p.tagline = match.tagline;
        p.benefits = match.benefits;
        if (!p.image) p.image = match.image;
        if (!p.images || p.images.length === 0) p.images = [...match.images];
        if (!p.dosage) {
          p.dosage = match.dosage;
        }
        if (match.description) p.description = match.description;
        if (match.ingredients) p.ingredients = match.ingredients;
      } else {
        if (!p.dosage) {
          p.dosage = "Take 1 to 2 teaspoonfuls (5-10 ml) twice daily after meals, or as directed by a physician.";
        }
        if (!p.images || p.images.length === 0) {
          p.images = [p.image || ""];
        }
      }
    });
    this.saveProducts();
  },

  loadLocalUsers() {
    if (!localStorage.getItem('shakti_users')) {
      localStorage.setItem('shakti_users', JSON.stringify([]));
      this.users = [];
    } else {
      this.users = JSON.parse(localStorage.getItem('shakti_users'));
    }
  },

  loadLocalOrders() {
    if (!localStorage.getItem('shakti_orders')) {
      localStorage.setItem('shakti_orders', JSON.stringify([]));
      this.orders = [];
    } else {
      this.orders = JSON.parse(localStorage.getItem('shakti_orders'));
    }
  },

  saveProducts() {
    localStorage.setItem('shakti_products', JSON.stringify(this.products));
    if (isFirebaseActive) {
      this.products.forEach(async (prod) => {
        try {
          await db.collection('products').doc(prod.id).set(prod);
        } catch (err) {
          console.error(`Error saving product ${prod.id} to Firestore:`, err);
        }
      });
    }
  },

  saveUsers() {
    localStorage.setItem('shakti_users', JSON.stringify(this.users));
    if (isFirebaseActive) {
      this.users.forEach(async (u) => {
        try {
          const safeId = u.email.replace(/\./g, '_');
          await db.collection('users').doc(safeId).set(u);
        } catch (err) {
          console.error(`Error saving user ${u.email} to Firestore:`, err);
        }
      });
    }
  },

  saveCurrentUser() {
    if (this.currentUser) {
      localStorage.setItem('shakti_current_user', JSON.stringify(this.currentUser));
    } else {
      localStorage.removeItem('shakti_current_user');
    }
  },

  saveOrders() {
    localStorage.setItem('shakti_orders', JSON.stringify(this.orders));
    if (isFirebaseActive) {
      this.orders.forEach(async (order) => {
        try {
          await db.collection('orders').doc(order.orderId).set(order);
        } catch (err) {
          console.error(`Error saving order ${order.orderId} to Firestore:`, err);
        }
      });
    }
  },

  // Sync Cart depending on user auth state
  syncCartLoad() {
    if (this.currentUser) {
      // Restore customer-specific cart from state or localStorage
      const cartKey = `shakti_cart_${this.currentUser.email}`;
      const savedCart = localStorage.getItem(cartKey);
      this.cart = savedCart ? JSON.parse(savedCart) : [];
    } else {
      // Restore guest local cart
      const guestCart = localStorage.getItem('shakti_cart_guest');
      this.cart = guestCart ? JSON.parse(guestCart) : [];
    }
    this.updateCartCountUI();
  },

  saveCart() {
    if (this.currentUser) {
      const cartKey = `shakti_cart_${this.currentUser.email}`;
      localStorage.setItem(cartKey, JSON.stringify(this.cart));
    } else {
      localStorage.setItem('shakti_cart_guest', JSON.stringify(this.cart));
    }
    this.updateCartCountUI();
  },

  clearCart() {
    this.cart = [];
    this.saveCart();
    if (typeof renderCartStore === 'function') {
      renderCartStore();
    }
  },

  addToCart(productId, qty = 1, showNotification = true, selectedSize = null) {
    const product = this.products.find(p => p.id === productId);
    if (!product) return;

    // Default to first variant if size not specified but variants exist
    if (!selectedSize && product.variants && product.variants.length > 0) {
      selectedSize = product.variants[0].size;
    }

    const existing = this.cart.find(item => item.productId === productId && item.selectedSize === selectedSize);
    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({ productId, qty, selectedSize });
    }
    this.saveCart();
    if (showNotification) {
      showToast("Added item to shopping cart!");
    }
  },

  updateCartQty(productId, selectedSize, qtyChange) {
    const existingIndex = this.cart.findIndex(item => item.productId === productId && item.selectedSize === selectedSize);
    if (existingIndex !== -1) {
      this.cart[existingIndex].qty += qtyChange;
      if (this.cart[existingIndex].qty <= 0) {
        this.cart.splice(existingIndex, 1);
        showToast("Removed item from cart.", "error");
      }
      this.saveCart();
      renderCartView();
    }
  },

  updateCartCountUI() {
    const totalQty = this.cart.reduce((sum, item) => sum + item.qty, 0);
    const countBadge = document.getElementById('cart-count');
    if (countBadge) {
      countBadge.innerText = totalQty;
    }
  }
};

// --- Toast System UI ---
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const icon = type === 'success' ? '✓' : '✕';
  toast.innerHTML = `<span>${icon}</span> <p>${message}</p>`;
  
  container.appendChild(toast);
  
  // Slide out and remove toast after 3 seconds
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s reverse forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2700);
}

// --- Dynamic Route Manager ---
function initRouter() {
  const handleRouting = () => {
    let hash = window.location.hash || '#home';
    
    // Support sub-anchor navigation links like #home#timeline
    let sectionId = hash;
    let anchorId = '';
    if (hash.includes('#', 2)) {
      const parts = hash.split('#');
      sectionId = '#' + parts[1]; // e.g. #home
      anchorId = parts[2];       // e.g. timeline
    }

    const views = document.querySelectorAll('.view-section');
    let viewFound = false;

    views.forEach(view => {
      if ('#' + view.id.replace('view-', '') === sectionId) {
        view.classList.add('active-view');
        viewFound = true;
      } else {
        view.classList.remove('active-view');
      }
    });

    // If invalid route, fallback home
    if (!viewFound) {
      window.location.hash = '#home';
      return;
    }

    // Scroll to top or sub-anchor element if present
    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update active nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === sectionId || (anchorId && href === `${sectionId}#${anchorId}`)) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Route-specific screen renders
    if (sectionId === '#products') {
      renderProductsStore();
    } else if (sectionId === '#cart') {
      renderCartView();
    } else if (sectionId === '#profile') {
      if (!Store.currentUser || Store.currentUser.role === 'admin') {
        window.location.hash = '#login';
      } else {
        renderProfileView();
      }
    } else if (sectionId === '#admin') {
      if (!Store.currentUser || Store.currentUser.role !== 'admin') {
        window.location.hash = '#login';
      } else {
        renderAdminDashboard();
      }
    }
  };

  window.addEventListener('hashchange', handleRouting);
  window.addEventListener('load', handleRouting);
  
  // Header background shade on scroll
  window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 40) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });
}

// --- Auth UI & State Logic ---
function initAuth() {
  const loginForm = document.getElementById('customer-login-form');
  const registerForm = document.getElementById('customer-register-form');
  const authContainer = document.getElementById('auth-nav-container');
  const adminNavBtn = document.getElementById('nav-admin-btn');

  const updateHeaderAuthUI = () => {
    if (Store.currentUser) {
      if (Store.currentUser.role === 'admin') {
        authContainer.innerHTML = `
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <span style="font-size:0.85rem; font-weight:600; color:var(--accent);">Admin Mode</span>
            <a href="#admin" class="btn-primary" style="padding:0.4rem 0.9rem; font-size:0.85rem;">Control Panel</a>
          </div>
        `;
        adminNavBtn.style.display = 'inline-flex';
      } else {
        // Customer account state
        authContainer.innerHTML = `
          <div style="display:flex; align-items:center; gap:0.75rem;">
            <a href="#profile" class="btn-secondary" style="padding:0.45rem 1rem; display:flex; align-items:center; gap:0.4rem; font-size:0.9rem;">
              <span>👤</span> ${Store.currentUser.name.split(' ')[0]}
            </a>
          </div>
        `;
        adminNavBtn.style.display = 'none';
      }
    } else {
      authContainer.innerHTML = `<a href="#login" class="btn-secondary" id="nav-login-btn">Login</a>`;
      adminNavBtn.style.display = 'none';
    }
  };

  // Perform login action
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const pass = document.getElementById('login-password').value.trim();

      // Check admin account bypass
      if ((email.toLowerCase() === 'admin' || email.toLowerCase() === 'admin@shaktipharma.in' || email.toLowerCase() === 'shaktipharmaksj@gmail.com') && pass === 'admin123') {
        Store.currentUser = {
          role: 'admin',
          name: 'System Administrator',
          email: 'shaktipharmaksj@gmail.com'
        };
        Store.saveCurrentUser();
        Store.syncCartLoad();
        updateHeaderAuthUI();
        showToast("Logged in as Administrator.");
        loginForm.reset();
        window.location.hash = '#admin';
        return;
      }

      // Check standard customer account
      const matched = Store.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);
      if (matched) {
        Store.currentUser = {
          role: 'customer',
          name: matched.name,
          email: matched.email,
          phone: matched.phone || '',
          address: matched.address
        };
        Store.saveCurrentUser();
        Store.syncCartLoad();
        updateHeaderAuthUI();
        showToast(`Welcome back, ${matched.name}!`);
        loginForm.reset();
        window.location.hash = '#products';
      } else {
        showToast("Invalid credentials. Try again or check Admin details.", "error");
      }
    });
  }

  // Perform customer registration
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const pass = document.getElementById('reg-password').value.trim();
      const addr = document.getElementById('reg-address').value.trim();

      // Verify unique email
      if (Store.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        showToast("Email address already registered!", "error");
        return;
      }

      // Save customer record
      const newUser = { name, email, phone, password: pass, address: addr };
      Store.users.push(newUser);
      Store.saveUsers();

      // Set session automatically
      Store.currentUser = {
        role: 'customer',
        name: newUser.name,
        email: newUser.email,
        address: newUser.address
      };
      Store.saveCurrentUser();
      Store.syncCartLoad();
      updateHeaderAuthUI();

      showToast("Account created successfully!");
      registerForm.reset();
      window.location.hash = '#products';
    });
  }

  // Profile Logouts
  document.getElementById('profile-logout-btn').addEventListener('click', () => {
    Store.currentUser = null;
    Store.saveCurrentUser();
    Store.syncCartLoad();
    updateHeaderAuthUI();
    showToast("Logged out successfully.");
    window.location.hash = '#home';
  });

  document.getElementById('admin-logout-btn').addEventListener('click', () => {
    Store.currentUser = null;
    Store.saveCurrentUser();
    Store.syncCartLoad();
    updateHeaderAuthUI();
    showToast("Exited administrator mode.");
    window.location.hash = '#home';
  });

  // Profile Editor Bindings
  const editProfileBtn = document.getElementById('btn-edit-profile');
  const cancelProfileEditBtn = document.getElementById('btn-cancel-profile-edit');
  const profileEditForm = document.getElementById('profile-edit-form');
  const profileViewMode = document.getElementById('profile-view-mode');

  if (editProfileBtn) {
    editProfileBtn.addEventListener('click', () => {
      document.getElementById('edit-profile-name').value = Store.currentUser.name;
      document.getElementById('edit-profile-address').value = Store.currentUser.address;
      profileViewMode.style.display = 'none';
      profileEditForm.style.display = 'flex';
    });
  }

  if (cancelProfileEditBtn) {
    cancelProfileEditBtn.addEventListener('click', () => {
      profileViewMode.style.display = 'flex';
      profileEditForm.style.display = 'none';
    });
  }

  if (profileEditForm) {
    profileEditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const newName = document.getElementById('edit-profile-name').value.trim();
      const newAddr = document.getElementById('edit-profile-address').value.trim();

      if (!newName || !newAddr) {
        showToast("Fields cannot be empty!", "error");
        return;
      }

      // Update current user details
      Store.currentUser.name = newName;
      Store.currentUser.address = newAddr;
      Store.saveCurrentUser();

      // Update in users database matching by email
      const userIdx = Store.users.findIndex(u => u.email.toLowerCase() === Store.currentUser.email.toLowerCase());
      if (userIdx !== -1) {
        Store.users[userIdx].name = newName;
        Store.users[userIdx].address = newAddr;
        Store.saveUsers();
      }

      showToast("Profile details updated successfully!");
      profileViewMode.style.display = 'flex';
      profileEditForm.style.display = 'none';
      
      // Re-render views
      updateHeaderAuthUI();
      renderProfileView();
    });
  }

  // Call on init
  updateHeaderAuthUI();
}

// --- Customer Profile History View ---
function renderProfileView() {
  const profileName = document.getElementById('profile-title-name');
  const infoName = document.getElementById('profile-info-name');
  const infoEmail = document.getElementById('profile-info-email');
  const infoAddress = document.getElementById('profile-info-address');
  const listContainer = document.getElementById('profile-orders-list');

  // Reset edit form display states on navigating to profile
  const profileEditForm = document.getElementById('profile-edit-form');
  const profileViewMode = document.getElementById('profile-view-mode');
  if (profileEditForm && profileViewMode) {
    profileEditForm.style.display = 'none';
    profileViewMode.style.display = 'flex';
  }

  if (!Store.currentUser) return;

  profileName.innerText = `${Store.currentUser.name}'s Profile`;
  infoName.innerText = Store.currentUser.name;
  infoEmail.innerText = Store.currentUser.email;
  infoAddress.innerText = Store.currentUser.address;

  // Filter orders matching logged user
  const myOrders = Store.orders.filter(ord => ord.customerEmail.toLowerCase() === Store.currentUser.email.toLowerCase());
  
  if (myOrders.length === 0) {
    listContainer.innerHTML = `
      <div style="background:var(--white); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:3rem; text-align:center; box-shadow:var(--shadow-sm);">
        <p style="color:var(--text-light); font-size:0.95rem;">You haven't placed any orders yet. Explore our Store to make a purchase!</p>
        <a href="#products" class="btn-primary" style="margin-top:1.25rem;">Start Shopping</a>
      </div>
    `;
    return;
  }

  listContainer.innerHTML = myOrders.reverse().map(order => {
    const itemsListHtml = order.items.map(item => `
      <div style="display:flex; justify-content:space-between; font-size:0.85rem; padding:0.25rem 0;">
        <span>${item.title} (x${item.qty})</span>
        <strong>₹${item.price * item.qty}</strong>
      </div>
    `).join('');

    return `
      <div style="background:var(--white); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:1.5rem; margin-bottom:1.25rem; box-shadow:var(--shadow-sm);">
        <div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--sage-light); padding-bottom:0.75rem; margin-bottom:0.75rem; flex-wrap:wrap; gap:0.5rem;">
          <div>
            <span style="font-size:0.75rem; color:var(--text-light); text-transform:uppercase;">Order ID:</span>
            <code style="font-weight:600; color:var(--primary); font-size:0.9rem;">#${order.orderId}</code>
          </div>
          <div style="text-align:right;">
            <span style="font-size:0.75rem; color:var(--text-light); text-transform:uppercase;">Date:</span>
            <span style="font-size:0.85rem; font-weight:500; display:block;">${order.date}</span>
          </div>
        </div>
        
        <div style="margin-bottom:0.75rem;">
          ${itemsListHtml}
        </div>

        <div style="display:flex; justify-content:space-between; border-top:1.5px dashed var(--border-color); padding-top:0.75rem; font-weight:600; font-size:1rem; align-items:center;">
          <div>
            <span style="font-size:0.75rem; color:var(--text-light); font-weight:normal; text-transform:uppercase; display:block;">Method:</span>
            <span style="font-size:0.85rem; color:var(--accent); font-weight:600;">${order.paymentMethod}</span>
          </div>
          <div style="text-align:right;">
            <span style="font-size:0.75rem; color:var(--text-light); font-weight:normal; text-transform:uppercase; display:block;">Total Paid:</span>
            <strong style="color:var(--primary); font-size:1.1rem;">₹${order.totalPrice}</strong>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// --- Store Catalog View logic ---
let storeActiveCategory = 'All';

function renderProductsStore() {
  const categoryContainer = document.getElementById('category-filter-list');
  const productsContainer = document.getElementById('catalog-products-grid');
  
  if (!productsContainer || !categoryContainer) return;

  // 1. Gather all active categories from listed products
  const activeProducts = Store.products.filter(p => p.active);
  const categories = ['All', ...new Set(Store.products.map(p => p.category))];

  // 2. Populate Category Filter buttons
  categoryContainer.innerHTML = categories.map(cat => {
    // Count active items in this category
    const count = cat === 'All' 
      ? activeProducts.length 
      : activeProducts.filter(p => p.category === cat).length;
      
    const activeClass = storeActiveCategory === cat ? 'active-category' : '';
    return `
      <li>
        <button class="category-btn ${activeClass}" data-category="${cat}">
          <span>${cat}</span>
          <span style="font-size:0.75rem; opacity:0.6;">(${count})</span>
        </button>
      </li>
    `;
  }).join('');

  // Re-attach event listeners on category buttons
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      storeActiveCategory = btn.getAttribute('data-category');
      renderProductsStore();
      
      // Collapse sidebar on selection (mobile only)
      const sidebar = document.querySelector('.filter-sidebar');
      if (sidebar) {
        sidebar.classList.remove('expanded');
      }
    });
  });

  // 3. Filter products based on search inputs and categories
  const searchQuery = document.getElementById('search-product-input').value.toLowerCase().trim();
  const sortBy = document.getElementById('sort-product-select').value;

  let filtered = activeProducts;
  
  if (storeActiveCategory !== 'All') {
    filtered = filtered.filter(p => p.category === storeActiveCategory);
  }

  if (searchQuery) {
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(searchQuery) ||
      p.description.toLowerCase().includes(searchQuery) ||
      p.ingredients.toLowerCase().includes(searchQuery)
    );
  }

  // 4. Sort results
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'name-asc') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  // 5. Render product grid
  if (filtered.length === 0) {
    productsContainer.innerHTML = `
      <div style="grid-column: 1/-1; background:var(--white); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:4rem 2rem; text-align:center; box-shadow:var(--shadow-sm);">
        <span style="font-size:3rem; display:block; margin-bottom:1rem;">🍃</span>
        <h4 class="brand-font" style="font-size:1.4rem; color:var(--primary); margin-bottom:0.5rem;">No Ayurvedic Remedies Found</h4>
        <p style="color:var(--text-light); font-size:0.9rem;">We couldn't find matching formulations. Try adjusting your filters or search keywords.</p>
      </div>
    `;
    return;
  }

  productsContainer.innerHTML = filtered.map(prod => {
    const sizesBadge = prod.variants && prod.variants.length > 0
      ? `<div class="detail-trigger" data-id="${prod.id}" style="font-size:0.75rem; color:var(--primary); background:rgba(67, 104, 80, 0.08); padding:0.25rem 0.5rem; border-radius:4px; margin-top:0.35rem; font-weight:600; cursor:pointer;">📦 Available: ${prod.variants.map(v => `${v.size} (₹${v.price})`).join(' • ')}</div>`
      : '';
    const taglineHtml = prod.tagline
      ? `<p class="detail-trigger" data-id="${prod.id}" style="font-size:0.82rem; font-style:italic; color:var(--accent); margin:0.15rem 0 0.4rem 0; font-weight:600; line-height:1.35; cursor:pointer;">${prod.tagline}</p>`
      : '';
    let priceDisplay = `₹${prod.price}`;
    if (prod.variants && prod.variants.length > 1) {
      const minP = Math.min(...prod.variants.map(v => v.price));
      const maxP = Math.max(...prod.variants.map(v => v.price));
      priceDisplay = minP !== maxP ? `₹${minP} - ₹${maxP}` : `₹${minP}`;
    }

    return `
    <article class="product-card">
      <div class="product-img-wrapper detail-trigger" data-id="${prod.id}" style="cursor:pointer;">
        <img class="product-svg" src="${prod.image}" alt="${prod.title}">
        <span class="product-badge">${prod.category}</span>
      </div>
      <div class="product-info">
        <h3 class="product-title detail-trigger" data-id="${prod.id}" style="cursor:pointer; transition: var(--transition-fast);">${prod.title}</h3>
        ${taglineHtml}
        <p class="product-desc detail-trigger" data-id="${prod.id}" style="cursor:pointer;" title="${prod.description}">${prod.description}</p>
        <div class="product-ingredients-preview" style="font-size:0.75rem; color:var(--text-light); line-height:1.4;">
          <strong style="color:var(--primary);">Active Herbs:</strong> ${prod.ingredients}
        </div>
        ${sizesBadge}
        <div class="product-meta">
          <span class="product-price">${priceDisplay}</span>
          <button class="btn-primary btn-add-to-cart" data-id="${prod.id}" style="padding:0.45rem 1rem; font-size:0.85rem; z-index:5;">
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </article>
  `;
  }).join('');

  // Attach Add-to-Cart listeners
  document.querySelectorAll('.btn-add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const pid = btn.getAttribute('data-id');
      Store.addToCart(pid);
    });
  });

  // Attach Detail Modal click triggers
  document.querySelectorAll('.detail-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      const pid = trigger.getAttribute('data-id');
      openProductDetailModal(pid);
    });
  });
}

// Bind search and sorting elements
const searchField = document.getElementById('search-product-input');
const sortSelect = document.getElementById('sort-product-select');
if (searchField) searchField.addEventListener('input', renderProductsStore);
if (sortSelect) sortSelect.addEventListener('change', renderProductsStore);


// --- Shopping Cart Drawer Rendering logic ---
function renderCartView() {
  const container = document.getElementById('cart-content-wrapper');
  if (!container) return;

  if (Store.cart.length === 0) {
    container.innerHTML = `
      <div style="background:var(--white); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:5rem 2rem; text-align:center; box-shadow:var(--shadow-sm); max-width:600px; margin:0 auto;">
        <span style="font-size:4rem; display:block; margin-bottom:1.5rem;">🛒</span>
        <h3 class="brand-font" style="font-size:1.6rem; color:var(--primary); margin-bottom:0.75rem;">Your Shopping Cart is Empty</h3>
        <p style="color:var(--text-light); font-size:0.95rem; margin-bottom:1.75rem; max-width:400px; margin-left:auto; margin-right:auto;">
          Select from our authentic Ayurvedic patent medicines to promote holistic well-being.
        </p>
        <a href="#products" class="btn-primary">Browse Medicines</a>
      </div>
    `;
    return;
  }

  // Calculate costs
  let subtotal = 0;
  const itemsHtml = Store.cart.map(item => {
    const product = Store.products.find(p => p.id === item.productId);
    if (!product) return '';
    
    let activePrice = product.price;
    if (item.selectedSize && product.variants && product.variants.length > 0) {
      const match = product.variants.find(v => v.size === item.selectedSize);
      if (match) activePrice = match.price;
    }
    const cost = activePrice * item.qty;
    subtotal += cost;

    const sizeParam = item.selectedSize ? `'${item.selectedSize}'` : 'null';

    return `
      <div class="cart-item-card">
        <div class="cart-item-img">
          <img src="${product.image}" alt="${product.title}" style="height: 54px; width: auto;">
        </div>
        <div class="cart-item-details">
          <h4 class="cart-item-title">${product.title} ${item.selectedSize ? `<span style="font-size:0.8rem; color:var(--accent); font-weight:600; margin-left:0.4rem;">(${item.selectedSize})</span>` : ''}</h4>
          <span class="cart-item-price">₹${activePrice} each</span>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="Store.updateCartQty('${product.id}', ${sizeParam}, -1)">-</button>
          <span style="font-weight:600; min-width:18px; text-align:center; font-size:0.9rem;">${item.qty}</span>
          <button class="qty-btn" onclick="Store.updateCartQty('${product.id}', ${sizeParam}, 1)">+</button>
        </div>
        <div style="text-align:right; min-width:80px; font-weight:700; color:var(--primary);">
          ₹${cost}
        </div>
      </div>
    `;
  }).join('');

  const shipping = subtotal >= 500 ? 0 : 50;
  const grandTotal = subtotal + shipping;

  container.innerHTML = `
    <div class="cart-page-layout">
      <!-- Left: Cart items -->
      <div class="cart-items-list">
        ${itemsHtml}
      </div>

      <!-- Right: Summary Panel -->
      <div class="cart-summary-panel">
        <h3 class="brand-font" style="margin-bottom:1.5rem; font-size:1.4rem; border-bottom:2px solid var(--sage-light); padding-bottom:0.5rem;">Order Summary</h3>
        
        <div class="summary-row">
          <span>Items Subtotal</span>
          <strong>₹${subtotal}</strong>
        </div>

        <div class="summary-row">
          <span>Estimated Shipping</span>
          <span>${shipping === 0 ? '<strong style="color:var(--success);">FREE</strong>' : `₹${shipping}`}</span>
        </div>

        ${shipping > 0 ? `
          <div style="background:var(--sage-light); padding:0.6rem; border-radius:var(--radius-sm); font-size:0.75rem; color:var(--text-light); text-align:center; margin-bottom:1rem; border: 1px dashed var(--border-color);">
            Add <strong>₹${500 - subtotal}</strong> more to unlock <strong>FREE Shipping!</strong>
          </div>
        ` : `
          <div style="background:rgba(21, 128, 61, 0.08); padding:0.6rem; border-radius:var(--radius-sm); font-size:0.75rem; color:var(--success); text-align:center; margin-bottom:1rem; font-weight:600;">
            🎉 Congratulations! You unlocked free shipping.
          </div>
        `}

        <div class="summary-total">
          <span>Grand Total</span>
          <span>₹${grandTotal}</span>
        </div>

        <button class="btn-primary" id="btn-proceed-checkout" style="width: 100%; justify-content: center; padding:0.8rem; font-size:1.05rem;">
          Secure Checkout 🔒
        </button>
      </div>
    </div>
  `;

  // Attach Checkout flow trigger
  document.getElementById('btn-proceed-checkout').addEventListener('click', () => {
    if (!Store.currentUser) {
      showToast("Please login or create an account to complete checkout.", "error");
      window.location.hash = '#login';
      return;
    }
    
    // Open payment gateway simulation modal
    openPaymentModal(grandTotal);
  });
}

// --- Interactive Payment Gateway Modal Logic ---
let activePaymentAmount = 0;

function openPaymentModal(amount) {
  activePaymentAmount = amount;
  
  const overlay = document.getElementById('payment-modal-overlay');
  if (overlay) {
    overlay.classList.add('active-modal');
  }

  // Instantly finalize transaction so the custom success message and receipt render cleanly
  finalizeTransaction("Cash on Delivery (COD)");
}

function closePaymentModal() {
  const overlay = document.getElementById('payment-modal-overlay');
  overlay.classList.remove('active-modal');
}

// Initialize Modal Controllers
function initPaymentGateway() {
  const overlay = document.getElementById('payment-modal-overlay');
  const closeBtn = document.getElementById('close-payment-modal');

  if (closeBtn) {
    closeBtn.addEventListener('click', closePaymentModal);
  }
  
  // Dismiss on clicking background overlay
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closePaymentModal();
    });
  }

  // Back button on receipt
  const doneBtn = document.getElementById('btn-payment-done');
  if (doneBtn) {
    doneBtn.addEventListener('click', () => {
      closePaymentModal();
      window.location.hash = '#products';
    });
  }
}

// Finalize order writing to localStorage and update cart
function finalizeTransaction(paymentMethod) {
  try {
    const userName = Store.currentUser ? (Store.currentUser.name || 'Valued Customer') : 'Valued Customer';
    const userEmail = Store.currentUser ? (Store.currentUser.email || '') : '';
    const userAddress = Store.currentUser ? (Store.currentUser.address || 'Address on file') : 'Address on file';
    const userPhone = Store.currentUser ? (Store.currentUser.phone || '') : '';

    // Generate random order fields
    const transactionId = "TXN" + Math.floor(10000000 + Math.random() * 90000000);
    const orderId = "ORD" + Math.floor(10000 + Math.random() * 90000);
    const formattedDate = new Date().toLocaleDateString('en-IN', {
      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    // Safely calculate items purchased detail logs
    const orderItemsList = Store.cart.map(item => {
      const product = Store.products.find(p => p.id === item.productId);
      let activePrice = product ? product.price : 100;
      let title = product ? product.title : 'Ayurvedic Medicine';
      if (item.selectedSize && product && product.variants && product.variants.length > 0) {
        const match = product.variants.find(v => v.size === item.selectedSize);
        if (match) activePrice = match.price;
      }
      return {
        productId: item.productId,
        title: title + (item.selectedSize ? ` (${item.selectedSize})` : ''),
        price: activePrice,
        qty: item.qty || 1
      };
    });

    // Record Transaction
    const newOrder = {
      orderId,
      transactionId,
      customerName: userName,
      customerEmail: userEmail,
      shippingAddress: userAddress,
      date: formattedDate,
      items: orderItemsList,
      totalPrice: activePaymentAmount || 0,
      paymentMethod
    };

    Store.orders.push(newOrder);
    Store.saveOrders();

    // Clear customer's Cart database
    Store.clearCart();

    // Hide inputs & processing loaders
    const inputCont = document.getElementById('payment-input-container');
    const procCont = document.getElementById('payment-processing-container');
    const successSection = document.getElementById('payment-success-container');
    const receiptPanel = document.getElementById('receipt-details');

    if (inputCont) inputCont.style.display = 'none';
    if (procCont) procCont.style.display = 'none';

    if (receiptPanel) {
      receiptPanel.innerHTML = `
        <strong>Invoice:</strong> #${orderId}<br>
        <strong>Reference ID:</strong> ${transactionId}<br>
        <strong>Date & Time:</strong> ${formattedDate}<br>
        <strong>Payment Mode:</strong> ${paymentMethod}<br>
        <strong>Grand Total:</strong> ₹${activePaymentAmount || 0}.00<br>
        <strong>Shipping To:</strong> ${userName}, ${userAddress.substring(0, 45)}...
      `;
    }

    // Set up Send Invoice to WhatsApp button click handler
    const waReceiptBtn = document.getElementById('btn-send-whatsapp-receipt');
    if (waReceiptBtn) {
      waReceiptBtn.onclick = () => {
        const adminWhatsApp = "919368611463"; // Admin/Business phone number
        
        let text = `*NEW ORDER CONFIRMATION - SHAKTI PHARMA*\n\n`;
        text += `*Order ID:* #${orderId}\n`;
        text += `*Reference ID:* ${transactionId}\n`;
        text += `*Date:* ${formattedDate}\n`;
        text += `*Total Amount:* ₹${activePaymentAmount || 0}.00\n\n`;
        text += `*Items Ordered:*\n`;
        orderItemsList.forEach(item => {
          text += `- ${item.title} (x${item.qty}) - ₹${item.price} each\n`;
        });
        text += `\n*Deliver To:*\n`;
        text += `Name: ${userName}\n`;
        text += `Address: ${userAddress}\n`;
        if (userPhone) {
          text += `WhatsApp/Phone: ${userPhone}\n`;
        }
        
        const encodedText = encodeURIComponent(text);
        const url = `https://wa.me/${adminWhatsApp}?text=${encodedText}`;
        window.open(url, '_blank');
      };
    }

    if (successSection) {
      successSection.style.display = 'flex';
    }
    showToast("Order successful, we'll contact you soon on WhatsApp on the same number you have given.");

  } catch (error) {
    console.error("❌ Exception inside finalizeTransaction:", error);
    const inputCont = document.getElementById('payment-input-container');
    const procCont = document.getElementById('payment-processing-container');
    const successSection = document.getElementById('payment-success-container');
    if (inputCont) inputCont.style.display = 'none';
    if (procCont) procCont.style.display = 'none';
    if (successSection) successSection.style.display = 'flex';
    showToast("Order successful, we'll contact you soon on WhatsApp on the same number you have given.");
  }
}

// --- Interactive Product Detail Gallery Modal ---
let activeDetailQty = 1;
let activeDetailProductId = null;
let activeDetailSize = null;

window.openProductDetailModal = function(productId) {
  const prod = Store.products.find(p => p.id === productId);
  if (!prod) return;

  activeDetailProductId = productId;
  activeDetailQty = 1;
  activeDetailSize = null;

  // Open modal visual wrapper
  const overlay = document.getElementById('product-detail-modal-overlay');
  overlay.classList.add('active-modal');

  // Populate basic text properties
  document.getElementById('detail-title').innerText = prod.title;
  document.getElementById('detail-category').innerText = prod.category;
  document.getElementById('detail-desc').innerText = prod.description;
  document.getElementById('detail-ingredients').innerText = prod.ingredients;
  document.getElementById('detail-dosage').innerText = prod.dosage || "Take 1 to 2 teaspoonfuls (5-10 ml) twice daily after meals, or as directed by a physician.";
  document.getElementById('detail-qty-value').innerText = activeDetailQty;

  // Bind Tagline
  const taglineEl = document.getElementById('detail-tagline');
  if (taglineEl) {
    taglineEl.innerText = prod.tagline || '';
    taglineEl.style.display = prod.tagline ? 'block' : 'none';
  }

  // Bind Key Indications & Benefits list
  const benefitsWrapper = document.getElementById('detail-benefits-wrapper');
  const benefitsList = document.getElementById('detail-benefits-list');
  if (benefitsWrapper && benefitsList) {
    if (prod.benefits && prod.benefits.length > 0) {
      benefitsWrapper.style.display = 'block';
      benefitsList.innerHTML = prod.benefits.map(b => `<li style="margin-bottom:0.25rem;">${b}</li>`).join('');
    } else {
      benefitsWrapper.style.display = 'none';
      benefitsList.innerHTML = '';
    }
  }

  // Setup size variants selector
  const sizeOptionsWrapper = document.getElementById('detail-size-options-wrapper');
  const sizeButtonsContainer = document.getElementById('detail-size-buttons-container');

  if (prod.variants && prod.variants.length > 0) {
    sizeOptionsWrapper.style.display = 'block';
    activeDetailSize = prod.variants[0].size;
    const activeDetailPrice = prod.variants[0].price;
    document.getElementById('detail-price').innerText = `₹${activeDetailPrice}.00`;

    sizeButtonsContainer.innerHTML = prod.variants.map((v, idx) => {
      const activeClass = idx === 0 ? 'active-size' : '';
      return `
        <button type="button" class="btn-secondary size-option-btn ${activeClass}" data-size="${v.size}" data-price="${v.price}" style="padding:0.4rem 0.8rem; font-size:0.85rem; border-radius:var(--radius-sm);">
          ${v.size} (₹${v.price})
        </button>
      `;
    }).join('');

    // Attach click listeners to size option buttons
    document.querySelectorAll('.size-option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.size-option-btn').forEach(b => b.classList.remove('active-size'));
        btn.classList.add('active-size');
        activeDetailSize = btn.getAttribute('data-size');
        const selectedPrice = btn.getAttribute('data-price');
        document.getElementById('detail-price').innerText = `₹${selectedPrice}.00`;
      });
    });
  } else {
    sizeOptionsWrapper.style.display = 'none';
    activeDetailSize = null;
    document.getElementById('detail-price').innerText = `₹${prod.price}.00`;
  }

  // Setup gallery main image and thumbnails
  const mainImgEl = document.getElementById('detail-main-img');
  const thumbsContainer = document.getElementById('detail-thumbnails-strip');

  // Ensure prod.images array is filled
  const images = prod.images && prod.images.length > 0 ? prod.images : [prod.image];
  mainImgEl.src = images[0];

  // Render thumbnails
  thumbsContainer.innerHTML = images.map((imgSrc, idx) => {
    const activeBorderClass = idx === 0 ? 'border:2px solid var(--accent); opacity:1;' : 'border:2px solid transparent; opacity:0.65;';
    return `
      <img class="detail-thumb-img" data-idx="${idx}" src="${imgSrc}" alt="Thumbnail ${idx+1}" 
           style="height:54px; width:54px; border-radius:var(--radius-sm); object-fit:cover; background:var(--white); cursor:pointer; padding:0.15rem; transition:var(--transition-fast); box-shadow:var(--shadow-sm); ${activeBorderClass}">
    `;
  }).join('');

  // Thumbnail swap trigger click event
  document.querySelectorAll('.detail-thumb-img').forEach(thumb => {
    thumb.addEventListener('click', () => {
      // Deactivate other thumbnails
      document.querySelectorAll('.detail-thumb-img').forEach(t => {
        t.style.borderColor = 'transparent';
        t.style.opacity = '0.65';
      });
      // Activate this thumbnail
      thumb.style.borderColor = 'var(--accent)';
      thumb.style.opacity = '1';

      // Update main image source with transition fade
      const targetIdx = parseInt(thumb.getAttribute('data-idx'));
      mainImgEl.style.opacity = '0';
      setTimeout(() => {
        mainImgEl.src = images[targetIdx];
        mainImgEl.style.opacity = '1';
      }, 150);
    });
  });
};

window.closeProductDetailModal = function() {
  const overlay = document.getElementById('product-detail-modal-overlay');
  overlay.classList.remove('active-modal');
  activeDetailProductId = null;
};

function initProductDetailModalController() {
  const overlay = document.getElementById('product-detail-modal-overlay');
  const closeBtn = document.getElementById('close-detail-modal');
  const minusBtn = document.getElementById('detail-qty-minus');
  const plusBtn = document.getElementById('detail-qty-plus');
  const addCartBtn = document.getElementById('detail-btn-add-cart');

  if (closeBtn) closeBtn.addEventListener('click', closeProductDetailModal);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeProductDetailModal();
    });
  }

  // Quantity controllers
  if (minusBtn) {
    minusBtn.addEventListener('click', () => {
      if (activeDetailQty > 1) {
        activeDetailQty--;
        document.getElementById('detail-qty-value').innerText = activeDetailQty;
      }
    });
  }
  if (plusBtn) {
    plusBtn.addEventListener('click', () => {
      activeDetailQty++;
      document.getElementById('detail-qty-value').innerText = activeDetailQty;
    });
  }

  // Add to Cart custom handler
  if (addCartBtn) {
    addCartBtn.addEventListener('click', () => {
      if (activeDetailProductId) {
        // Add multiple quantities
        Store.addToCart(activeDetailProductId, activeDetailQty, true, activeDetailSize);
        closeProductDetailModal();
      }
    });
  }
}

// --- Admin Panel Dashboard Manager ---
let adminActiveSection = 'overview';

function renderAdminDashboard() {
  // Check admin session auth safeguard
  if (!Store.currentUser || Store.currentUser.role !== 'admin') {
    window.location.hash = '#login';
    return;
  }

  // Tab switching links
  const overviewBtn = document.getElementById('admin-tab-overview');
  const productsBtn = document.getElementById('admin-tab-products');
  const ordersBtn = document.getElementById('admin-tab-orders');
  const customersBtn = document.getElementById('admin-tab-customers');

  const panels = {
    overview: document.getElementById('admin-section-overview'),
    products: document.getElementById('admin-section-products'),
    orders: document.getElementById('admin-section-orders'),
    customers: document.getElementById('admin-section-customers')
  };

  const setTabActive = (tabName) => {
    adminActiveSection = tabName;
    
    // Toggle side nav active button CSS class
    [overviewBtn, productsBtn, ordersBtn, customersBtn].forEach(btn => {
      if (btn) btn.classList.remove('active-admin-nav');
    });
    const targetTabBtn = document.getElementById(`admin-tab-${tabName}`);
    if (targetTabBtn) targetTabBtn.classList.add('active-admin-nav');

    // Toggle viewport section panel
    for (let key in panels) {
      if (panels[key]) {
        if (key === tabName) {
          panels[key].classList.add('active-admin-section');
        } else {
          panels[key].classList.remove('active-admin-section');
        }
      }
    }

    // Refresh sub-views
    if (tabName === 'overview') {
      renderAdminOverview();
    } else if (tabName === 'products') {
      renderAdminProductList();
    } else if (tabName === 'orders') {
      renderAdminOrdersList();
    } else if (tabName === 'customers') {
      renderAdminCustomersList();
    }
  };

  if (overviewBtn) overviewBtn.onclick = () => setTabActive('overview');
  if (productsBtn) productsBtn.onclick = () => setTabActive('products');
  if (ordersBtn) ordersBtn.onclick = () => setTabActive('orders');
  if (customersBtn) customersBtn.onclick = () => setTabActive('customers');

  // Trigger default panel reload
  setTabActive(adminActiveSection);
}

// Sub-view A: Stats Overview counters
function renderAdminOverview() {
  const totalCount = Store.products.length;
  const listedCount = Store.products.filter(p => p.active).length;
  const unlistedCount = Store.products.filter(p => !p.active).length;
  const orderCount = Store.orders.length;

  document.getElementById('stat-total-products').innerText = totalCount;
  document.getElementById('stat-listed-products').innerText = listedCount;
  document.getElementById('stat-unlisted-products').innerText = unlistedCount;
  document.getElementById('stat-total-orders').innerText = orderCount;
}

// Sub-view B: Admin Products List Dashboard Table & form management
function renderAdminProductList() {
  const tableBody = document.getElementById('admin-product-table-body');
  if (!tableBody) return;

  tableBody.innerHTML = Store.products.map(prod => `
    <tr>
      <td>
        <div class="table-product-cell">
          <div class="table-product-img">
            <img src="${prod.image}" alt="" style="height:32px; width:auto;">
          </div>
          <div>
            <strong style="color:var(--primary); font-size:0.95rem;">${prod.title}</strong>
            <span style="display:block; font-size:0.75rem; color:var(--text-light);">ID: ${prod.id}</span>
          </div>
        </div>
      </td>
      <td><span style="font-weight:500; font-size:0.85rem;">${prod.category}</span></td>
      <td><strong>₹${prod.price}</strong></td>
      <td>
        <span class="badge-status ${prod.active ? 'badge-listed' : 'badge-unlisted'}">
          ${prod.active ? 'Listed' : 'Unlisted'}
        </span>
      </td>
      <td>
        <div class="btn-action-group">
          <!-- Toggle List/Unlist -->
          <button class="btn-table-action" onclick="toggleProductListing('${prod.id}')" title="${prod.active ? 'Unlist product' : 'List product'}">
            ${prod.active ? '👁️' : '🕶️'}
          </button>
          <!-- Edit details -->
          <button class="btn-table-action" onclick="openEditProductForm('${prod.id}')" title="Edit details">
            ✏️
          </button>
          <!-- Delete -->
          <button class="btn-table-action delete" onclick="deleteProductFromDB('${prod.id}')" title="Delete product">
            🗑️
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

// Toggle listed status
window.toggleProductListing = function(productId) {
  const prod = Store.products.find(p => p.id === productId);
  if (prod) {
    prod.active = !prod.active;
    Store.saveProducts();
    renderAdminProductList();
    showToast(`Product '${prod.title}' status updated.`);
  }
};

// Edit product: show and prepopulate form inputs
window.openEditProductForm = function(productId) {
  const prod = Store.products.find(p => p.id === productId);
  if (!prod) return;

  const formPanel = document.getElementById('admin-product-form-panel');
  formPanel.style.display = 'block';

  document.getElementById('admin-form-title').innerText = "Edit Product Details";
  document.getElementById('form-product-id').value = prod.id;
  document.getElementById('form-title').value = prod.title;
  document.getElementById('form-category').value = prod.category;
  document.getElementById('form-price').value = prod.price;
  document.getElementById('form-description').value = prod.description;
  document.getElementById('form-ingredients').value = prod.ingredients;
  document.getElementById('form-status').value = prod.active.toString();
  
  // Clear and load variants container
  const container = document.getElementById('form-variants-container');
  if (container) container.innerHTML = '';
  if (prod.variants && prod.variants.length > 0) {
    prod.variants.forEach(v => {
      addVariantRow(v.size, v.price);
    });
  }

  // Initialize temporary memory arrays for edit mode
  window.tempUploadedImages = [null, null, null, null, null];

  // Resolve images array
  const currentImages = prod.images && prod.images.length > 0 ? prod.images : [prod.image];

  // Populate photo inputs for all 5 slots
  for (let idx = 0; idx < 5; idx++) {
    const fileInput = document.getElementById(`form-image-file-${idx}`);
    const urlInput = document.getElementById(`form-image-url-${idx}`);
    
    if (fileInput) fileInput.value = '';
    if (urlInput) urlInput.value = '';

    const imgVal = currentImages[idx];
    if (imgVal) {
      if ((imgVal.startsWith('http') || imgVal.startsWith('images/')) && 
          !imgVal.includes('female_cordial.jpg') && !imgVal.includes('asmarin_syrup.jpg') && 
          !imgVal.includes('hemotone_tonic.jpg') && !imgVal.includes('damarin_drops.jpg') && 
          !imgVal.includes('livero_syrup.jpg') && !imgVal.includes('jaratone_tonic.jpg') && 
          !imgVal.includes('bal_ghutti.jpg') && !imgVal.includes('kasol_cough_syrup.jpg')) {
        // If it's a general URL pasted by admin
        urlInput.value = imgVal;
      } else {
        // If it's base64 or a seeded JPG path
        window.tempUploadedImages[idx] = imgVal;
      }
    }
  }
  
  formPanel.scrollIntoView({ behavior: 'smooth' });
};

// Delete product completely
window.deleteProductFromDB = function(productId) {
  if (confirm("Are you sure you want to permanently delete this product from the database?")) {
    const idx = Store.products.findIndex(p => p.id === productId);
    if (idx !== -1) {
      const title = Store.products[idx].title;
      Store.products.splice(idx, 1);
      Store.saveProducts();
      
      // Delete from Firestore
      if (isFirebaseActive) {
        db.collection('products').doc(productId).delete().catch(err => {
          console.error("Error deleting product from Firestore:", err);
        });
      }

      renderAdminProductList();
      showToast(`Deleted product '${title}' from system.`, "error");
    }
  }
};

window.addVariantRow = function(size = '', price = '') {
  const container = document.getElementById('form-variants-container');
  if (!container) return;

  const row = document.createElement('div');
  row.className = 'variant-row';
  row.style.display = 'flex';
  row.style.gap = '0.5rem';
  row.style.alignItems = 'center';
  row.style.marginBottom = '0.5rem';
  row.innerHTML = `
    <input type="text" placeholder="Size (e.g. 100ml)" class="form-control form-variant-size" value="${size}" style="flex:1; padding:0.4rem;" required>
    <span style="font-size:0.8rem; color:var(--text-light);">Price (₹):</span>
    <input type="number" placeholder="Price" class="form-control form-variant-price" value="${price}" style="flex:1; padding:0.4rem;" required min="1">
    <button type="button" class="btn-icon btn-remove-variant" style="padding:0.4rem; color:var(--error);" title="Remove Option">✕</button>
  `;

  row.querySelector('.btn-remove-variant').onclick = () => {
    row.remove();
  };

  container.appendChild(row);
};

// Form Add/Edit Submission
function initAdminFormController() {
  const openFormBtn = document.getElementById('admin-btn-new-product');
  const cancelFormBtn = document.getElementById('admin-form-cancel');
  const formPanel = document.getElementById('admin-product-form-panel');
  const formEl = document.getElementById('admin-product-form');

  window.tempUploadedImages = [null, null, null, null, null];

  // Set up file change listeners for all 5 input elements
  for (let idx = 0; idx < 5; idx++) {
    const fileInput = document.getElementById(`form-image-file-${idx}`);
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          if (file.size > 1500000) {
            showToast(`Photo ${idx+1} is too large! Please choose a file under 1.5MB.`, "error");
            fileInput.value = '';
            return;
          }
          
          const reader = new FileReader();
          reader.onload = (event) => {
            window.tempUploadedImages[idx] = event.target.result;
            showToast(`Photo ${idx+1} processed successfully!`);
          };
          reader.readAsDataURL(file);
        }
      });
    }
  }

  // Bind Add Variant Option button
  const addVariantBtn = document.getElementById('btn-add-variant-row');
  if (addVariantBtn) {
    addVariantBtn.onclick = () => {
      addVariantRow();
    };
  }

  openFormBtn.onclick = () => {
    formPanel.style.display = 'block';
    formEl.reset();
    document.getElementById('admin-form-title').innerText = "Add New Product";
    document.getElementById('form-product-id').value = '';
    
    // Clear variants
    const container = document.getElementById('form-variants-container');
    if (container) container.innerHTML = '';
    
    // Reset temporary files memory
    window.tempUploadedImages = [null, null, null, null, null];
    
    formPanel.scrollIntoView({ behavior: 'smooth' });
  };

  cancelFormBtn.onclick = () => {
    formPanel.style.display = 'none';
    formEl.reset();
    const container = document.getElementById('form-variants-container');
    if (container) container.innerHTML = '';
    window.tempUploadedImages = [null, null, null, null, null];
  };

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const pid = document.getElementById('form-product-id').value;
    const title = document.getElementById('form-title').value.trim();
    const category = document.getElementById('form-category').value;
    const price = parseInt(document.getElementById('form-price').value);
    const description = document.getElementById('form-description').value.trim();
    const ingredients = document.getElementById('form-ingredients').value.trim();
    const active = document.getElementById('form-status').value === 'true';

    // Retrieve active images from form inputs
    const resolvedImages = [];
    for (let idx = 0; idx < 5; idx++) {
      const urlVal = document.getElementById(`form-image-url-${idx}`).value.trim();
      const uploadedVal = window.tempUploadedImages[idx];
      const resultVal = urlVal || uploadedVal || null;
      if (resultVal) {
        resolvedImages.push(resultVal);
      }
    }

    // Default placeholder fallback
    const getFallbackImage = () => {
      return 'images/female cordial/39a0170c-2509-40ab-9900-507a166059bd.png';
    };

    // Collect and parse variant rows
    const variantRows = document.querySelectorAll('.variant-row');
    const variants = [];
    variantRows.forEach(row => {
      const sizeVal = row.querySelector('.form-variant-size').value.trim();
      const priceVal = parseInt(row.querySelector('.form-variant-price').value);
      if (sizeVal && priceVal) {
        variants.push({ size: sizeVal, price: priceVal });
      }
    });

    if (pid) {
      // Modify matching product in array
      const prod = Store.products.find(p => p.id === pid);
      if (prod) {
        prod.title = title;
        prod.category = category;
        prod.price = price;
        prod.description = description;
        prod.ingredients = ingredients;
        prod.active = active;
        prod.variants = variants;
        
        // Handle images array and fallback
        if (resolvedImages.length > 0) {
          prod.images = resolvedImages;
          prod.image = resolvedImages[0];
        } else {
          // If all inputs empty, preserve what was already there or fallback
          if (!prod.image) {
            const fallback = getFallbackImage();
            prod.image = fallback;
            prod.images = [fallback];
          } else {
            prod.images = prod.images && prod.images.length > 0 ? prod.images : [prod.image];
          }
        }

        Store.saveProducts();
        showToast("Product updated successfully!");
      }
    } else {
      // Create new product
      const newId = "p" + (Date.now());
      const firstImg = resolvedImages[0] || getFallbackImage();
      const newProd = {
        id: newId,
        title,
        category,
        price,
        description,
        ingredients,
        image: firstImg,
        images: resolvedImages.length > 0 ? resolvedImages : [firstImg],
        dosage: "Take 1 to 2 teaspoonfuls (5-10 ml) twice daily after meals, or as directed by a physician.",
        active,
        variants
      };
      
      Store.products.push(newProd);
      Store.saveProducts();
      showToast("Product created and listed successfully!");
    }

    formPanel.style.display = 'none';
    formEl.reset();
    window.tempUploadedImages = [null, null, null, null, null];
    renderAdminProductList();
  });
}

// Sub-view C: Admin customer orders viewer
function renderAdminOrdersList() {
  const tableBody = document.getElementById('admin-orders-table-body');
  if (!tableBody) return;

  if (Store.orders.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center; padding:3rem; color:var(--text-light);">
          No transaction history recorded yet.
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = Store.orders.slice().reverse().map(order => {
    const itemsHtml = order.items.map(item => `
      <div style="font-size:0.8rem; line-height:1.4;">
        • ${item.title} <span style="color:var(--text-light);">(x${item.qty})</span>
      </div>
    `).join('');

    return `
      <tr>
        <td>
          <code style="font-weight:700; color:var(--primary);">#${order.orderId}</code>
          <span style="display:block; font-size:0.75rem; color:var(--text-light);">${order.date}</span>
        </td>
        <td>
          <strong style="color:var(--primary); font-size:0.9rem;">${order.customerName}</strong>
          <span style="display:block; font-size:0.75rem; color:var(--text-light);">${order.customerEmail}</span>
          <span style="display:block; font-size:0.75rem; color:var(--text-light); font-style:italic; max-width:200px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${order.shippingAddress}
          </span>
        </td>
        <td>${itemsHtml}</td>
        <td><strong style="color:var(--primary);">₹${order.totalPrice}</strong></td>
        <td>
          <span class="badge-status" style="background:var(--sage-light); color:var(--primary); font-weight:600;">
            ${order.paymentMethod}
          </span>
          <span style="display:block; font-size:0.7rem; color:var(--text-light);">Ref: ${order.transactionId.substring(0,8)}...</span>
        </td>
      </tr>
    `;
  }).join('');
}

// Sub-view D: Admin registered customers viewer
function renderAdminCustomersList() {
  const tableBody = document.getElementById('admin-customers-table-body');
  const countBadge = document.getElementById('admin-customer-count');
  if (!tableBody) return;

  // Filter out admin users
  const customers = Store.users.filter(u => u.role !== 'admin');
  
  if (countBadge) {
    countBadge.innerText = `Total: ${customers.length}`;
  }

  if (customers.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align:center; padding:3rem; color:var(--text-light);">
          No registered customer accounts recorded yet.
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = customers.map(c => {
    const cleanPhone = c.phone ? c.phone.trim() : '';
    let waLink = '';
    if (cleanPhone) {
      let numericPhone = cleanPhone.replace(/\D/g, '');
      if (numericPhone.length === 10) {
        numericPhone = "91" + numericPhone; // India code default
      }
      waLink = `https://wa.me/${numericPhone}?text=Hello%20${encodeURIComponent(c.name || 'Customer')}%2C%20this%20is%20Shakti%20Pharma.%20`;
    }

    const waButton = waLink ? `
      <a href="${waLink}" target="_blank" class="btn-secondary" style="padding:0.35rem 0.65rem; font-size:0.75rem; background:#25d366; color:white; border-color:#25d366; display:inline-flex; align-items:center; gap:0.25rem; font-weight:600; border-radius:var(--radius-sm);">
        💬 Chat
      </a>
    ` : '<span style="color:var(--text-light); font-size:0.8rem;">No WhatsApp</span>';

    return `
      <tr style="border-bottom: 1px solid var(--border-color);">
        <td style="padding:1rem;">
          <strong style="color:var(--primary);">${c.name || 'Anonymous User'}</strong>
        </td>
        <td style="padding:1rem;">
          <code style="display:block; font-size:0.8rem; margin-bottom:0.15rem;">${c.email}</code>
          ${c.phone ? `<span style="font-size:0.8rem; color:var(--accent); font-weight:600;">📞 ${c.phone}</span>` : '<span style="font-size:0.75rem; color:var(--text-light);">No number</span>'}
        </td>
        <td style="padding:1rem; color:var(--text-light); max-width:250px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${c.address || ''}">
          ${c.address || '—'}
        </td>
        <td style="padding:1rem;">
          ${waButton}
        </td>
      </tr>
    `;
  }).join('');
}

// Global Customer Database Export to CSV (Excel / Google Sheets compatible)
window.exportCustomersToCSV = function() {
  const customers = Store.users.filter(u => u.role !== 'admin');
  if (customers.length === 0) {
    showToast("No registered customers to export.", "error");
    return;
  }

  let csvContent = "\uFEFF"; // UTF-8 BOM for correct Excel encoding
  csvContent += "Full Name,Email Address,WhatsApp Number,Shipping Address\r\n";

  customers.forEach(c => {
    const name = (c.name || 'Anonymous User').replace(/"/g, '""');
    const email = (c.email || '').replace(/"/g, '""');
    const phone = (c.phone || '').replace(/"/g, '""');
    const address = (c.address || '').replace(/"/g, '""');
    csvContent += `"${name}","${email}","${phone}","${address}"\r\n`;
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `shakti_pharma_customers_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast("CSV Database exported successfully!");
};


// Auto-slide animation for Hero section Legacy Banners
function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length === 0) return;
  
  let currentSlideIndex = 0;
  setInterval(() => {
    slides[currentSlideIndex].classList.remove('active-slide');
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    slides[currentSlideIndex].classList.add('active-slide');
  }, 4500);
}


// --- MAIN APP INITIALIZER ---
document.addEventListener('DOMContentLoaded', () => {
  Store.init();
  initRouter();
  initAuth();
  initPaymentGateway();
  initAdminFormController();
  initProductDetailModalController();
  
  // Connect categories on startup
  renderProductsStore();

  // Initialize slider auto-rotator
  initHeroSlideshow();

  // Mobile Navigation toggle controller
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navElement = document.querySelector('nav');
  if (mobileToggle && navElement) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navElement.classList.toggle('active-nav');
    });
    // Close menu when navigation link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navElement.classList.remove('active-nav');
      });
    });
    // Close menu on clicks outside the header
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#main-header')) {
        navElement.classList.remove('active-nav');
      }
    });
  }

  // Toggle category sidebar on mobile
  const sidebar = document.querySelector('.filter-sidebar');
  if (sidebar) {
    sidebar.addEventListener('click', (e) => {
      // Toggle only on mobile viewports when clicking outside the actual category buttons
      if (window.innerWidth <= 768 && !e.target.closest('.category-list')) {
        sidebar.classList.toggle('expanded');
      }
    });
  }
});
