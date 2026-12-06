export type Language = 'gu' | 'hi' | 'en';

export type LocalizedText = Record<Language, string>;

export type CeremonyAnimationType =
  | 'ganesh'
  | 'mehendi'
  | 'haldi'
  | 'mandap'
  | 'sangeet'
  | 'vivah'
  | 'reception';

export interface WeddingEvent {
  id: string;
  animationType: CeremonyAnimationType;
  image: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  date: LocalizedText;
  time: LocalizedText;
  venue: LocalizedText;
  attire: LocalizedText;
  dressSwatches: string[];
  ritualMeaning: LocalizedText;
  description: LocalizedText;
}

export interface PersonProfile {
  fullName: LocalizedText;
  firstName: LocalizedText;
  photo: string;
  fatherName: LocalizedText;
  motherName: LocalizedText;
  grandparents: LocalizedText;
  hometown: LocalizedText;
  bio: LocalizedText;
}

export interface StoryMilestone {
  year: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
}

export interface WeddingConfig {
  defaultLanguage: Language;
  sanskritInvocation: string;
  ganeshaInvocation: LocalizedText;
  weddingDateISO: string;
  weddingEndISO: string;
  weddingDateDisplay: LocalizedText;
  muhuratTime: LocalizedText;
  vikramSamvat: LocalizedText;
  tithi: LocalizedText;
  kankotriLetter: {
    heading: LocalizedText;
    body: LocalizedText;
    closingBlessing: LocalizedText;
  };
  audio: {
    customAudioUrl: string;
    trackTitle: LocalizedText;
  };
  images: {
    waxSealBackdrop: string;
    royalMandapHero: string;
    venueCourtyard: string;
    mehendiShowcase: string;
    haldiShowcase: string;
    sangeetShowcase: string;
  };
  bride: PersonProfile;
  groom: PersonProfile;
  familyElders: {
    paternalElders: LocalizedText;
    maternalMosal: LocalizedText;
    warmHosts: LocalizedText;
  };
  storyMilestones: StoryMilestone[];
  gallery: GalleryItem[];
  venue: {
    name: LocalizedText;
    addressLine1: LocalizedText;
    addressLine2: LocalizedText;
    cityStatePin: LocalizedText;
    landmark: LocalizedText;
    googleMapsUrl: string;
    coordinatesLabel: string;
    hospitalityNote: LocalizedText;
    airportDistance: LocalizedText;
    railwayDistance: LocalizedText;
    stayHotel: LocalizedText;
  };
  contact: {
    familyHostName: LocalizedText;
    phone: string;
    email: string;
  };
  events: WeddingEvent[];
}

export const weddingData: WeddingConfig = {
  defaultLanguage: 'gu',
  sanskritInvocation: '|| श्री सीतारामाय नमः ||',
  ganeshaInvocation: {
    gu: '|| શ્રી ગણેશાય નમઃ · શ્રી સીતારામાય નમः ||',
    hi: '|| श्री गणेशाय नमः · श्री सीतारामाय नमः ||',
    en: '|| Shri Ganeshaya Namah · Shri Sitaramaya Namah ||',
  },
  weddingDateISO: '2027-02-18T10:45:00+05:30',
  weddingEndISO: '2027-02-18T22:30:00+05:30',
  weddingDateDisplay: {
    gu: 'ગુરુવાર, ૧૮ ફેબ્રુઆરી ૨૦૨૭',
    hi: 'गुरुवार, 18 फरवरी 2027',
    en: 'Thursday, 18 February 2027',
  },
  muhuratTime: {
    gu: 'શુભ હસ્તમેળાપ: સવારે ૧૦:૪૫ કલાકે',
    hi: 'शुभ पाणिग्रहण मुहूर्त: प्रातः 10:45 बजे',
    en: 'Shubh Hastmelap Muhurat: 10:45 AM IST',
  },
  vikramSamvat: {
    gu: 'વિક્રમ સંવત ૨૦૮૩',
    hi: 'विक्रम संवत् 2083',
    en: 'Vikram Samvat 2083',
  },
  tithi: {
    gu: 'માઘ સુદ એકાદશી (અભિજિત મુહૂર્ત)',
    hi: 'माघ शुक्ल एकादशी (अभिजित मुहूर्त)',
    en: 'Magh Shukla Ekadashi (Abhijit Muhurat)',
  },
  kankotriLetter: {
    heading: {
      gu: 'સસ્નેહ શુભ કંકોત્રી નિમંત્રણ',
      hi: 'सस्नेह मांगलिक पत्रिका निमंत्रण',
      en: 'Auspicious Royal Kankotri Letter',
    },
    body: {
      gu: 'પરમ કૃપાળુ પ્રભુ શ્રી રામચંદ્રજી અને માતા સીતાજીની અસીમ કૃપાથી અમારા પરિવારના આંગણે મંગળ શહનાઈ ગુંજી રહી છે. આપશ્રીની સ્નેહભરી ઉપસ્થિતિ અને શુભાશિષ આ પાવન લગ્નોત્સવની શોભા અનેકગણી વધારશે. અયોધ્યા ધામના પાવન પ્રાંગણમાં સહપરિવાર પધારવા અમારું હાર્દિક નિમંત્રણ સ્વીકારશો જી.',
      hi: 'परम कृपालु प्रभु श्री रामचंद्रजी एवं माता जानकी के असीम आशीर्वाद से हमारे परिवार में मांगलिक शहनाई गूंज रही है। आपकी स्नेहपूर्ण उपस्थिति एवं शुभाशीष इस पावन विवाहोत्सव की शोभा को द्विगुणित करेंगे। अयोध्या धाम के दिव्य प्रांगण में सपरिवार पधारने का हमारा हार्दिक आमंत्रण स्वीकार करें।',
      en: 'By the boundless grace of Lord Shri Ram and Goddess Sita, the sacred shehnai resonates through our home. Your warm presence and heartfelt blessings will multiply the radiance of this joyous celebration. We warmly invite you and your family to join us in sacred Ayodhya Dham as two loving families become one.',
    },
    closingBlessing: {
      gu: 'દર્શનાભિલાષી: પટેલ અને મહેતા પરિવાર',
      hi: 'दर्शनाभिलाषी: पटेल एवं मेहता परिवार',
      en: 'With Warmth & Reverence, The Patel & Mehta Families',
    },
  },
  audio: {
    customAudioUrl: '/src/assets/music/nastelbom-wedding-638573.mp3',
    trackTitle: {
      gu: 'મંગલ શહનાઈ અને બાંસુરી રાગ',
      hi: 'मंगल शहनाई एवं बाँसुरी राग',
      en: 'Mangal Bansuri & Tanpura Raga',
    },
  },
  images: {
    waxSealBackdrop: '/src/assets/images/kankotri_wax_seal_gate_1796538750446.jpg',
    royalMandapHero: '/src/assets/images/royal_golden_mandap_1796538750947.jpg',
    venueCourtyard: '/src/assets/images/royal_amber_venue_1796538754283.jpg',
    mehendiShowcase: '/src/assets/images/mehendi_henna_showcase_1796538751558.jpg',
    haldiShowcase: '/src/assets/images/haldi_pithi_marigold_1796538751790.jpg',
    sangeetShowcase: '/src/assets/images/garba_sangeet_lanterns_1796538752300.jpg',
  },
  bride: {
    firstName: {
      gu: 'વૈદેહી',
      hi: 'वैदेही',
      en: 'Vaidehi',
    },
    fullName: {
      gu: 'ચિ. વૈદેહી અરવિંદભાઈ પટેલ',
      hi: 'आयु. वैदेही अरविंदभाई पटेल',
      en: 'Vaidehi Arvindbhai Patel',
    },
    photo: '/src/assets/images/bride_portrait_1796537539378.jpg',
    fatherName: {
      gu: 'શ્રી અરવિંદભાઈ પ્રભુદાસ પટેલ',
      hi: 'श्री अरविंदभाई प्रभुदास पटेल',
      en: 'Shri Arvindbhai Prabhudas Patel',
    },
    motherName: {
      gu: 'શ્રીમતી દેવિકાબેન અરવિંદભાઈ પટેલ',
      hi: 'श्रीमती देविकाबेन अरविंदभाई पटेल',
      en: 'Smt. Devikaben Arvindbhai Patel',
    },
    grandparents: {
      gu: 'સ્વ. પ્રભુદાસભાઈ તથા શ્રીમતી કાન્તાબેન પટેલના આશીર્વાદ',
      hi: 'स्व. प्रभुदासभाई एवं श्रीमती कांताबेन पटेल का आशीर्वाद',
      en: 'Blessings of Late Shri Prabhudasbhai & Smt. Kantaben Patel',
    },
    hometown: {
      gu: 'અમદાવાદ, ગુજરાત',
      hi: 'अहमदाबाद, गुजरात',
      en: 'Ahmedabad, Gujarat',
    },
    bio: {
      gu: 'શાસ્ત્રીય સંગીત, ભારતીય સ્થાપત્ય અને પરિવારની પરંપરાઓ પ્રત્યે અપાર પ્રેમ ધરાવતી સુશીલ અને સંસ્કારી પુત્રી.',
      hi: 'शास्त्रीय संगीत, भारतीय वास्तुकला और पारिवारिक परंपराओं के प्रति गहन अनुराग रखने वाली सुशील एवं संस्कारवान पुत्री।',
      en: 'An architect with a deep love for classical ragas, sacred heritage craft, and timeless family traditions.',
    },
  },
  groom: {
    firstName: {
      gu: 'રાઘવ',
      hi: 'राघव',
      en: 'Raghav',
    },
    fullName: {
      gu: 'ચિ. રાઘવ મહેન્દ્રભાઈ મહેતા',
      hi: 'आयु. राघव महेंद्रभाई मेहता',
      en: 'Raghav Mahendrabhai Mehta',
    },
    photo: '/src/assets/images/groom_portrait_1796537539870.jpg',
    fatherName: {
      gu: 'શ્રી મહેન્દ્રભાઈ નરોત્તમદાસ મહેતા',
      hi: 'श्री महेंद्रभाई नरोत्तमदास मेहता',
      en: 'Shri Mahendrabhai Narottamdas Mehta',
    },
    motherName: {
      gu: 'શ્રીમતી સુનંદાબેન મહેન્દ્રભાઈ મહેતા',
      hi: 'श्रीमती सुनंदाबेन महेंद्रभाई मेहता',
      en: 'Smt. Sunandaben Mahendrabhai Mehta',
    },
    grandparents: {
      gu: 'શ્રી નરોત્તમદાસ તથા શ્રીમતી શારદાબેન મહેતાના આશીર્વાદ',
      hi: 'श्री नरोत्तमदास एवं श्रीमती शारदाबेन मेहता का आशीर्वाद',
      en: 'Blessings of Shri Narottamdas & Smt. Shardaben Mehta',
    },
    hometown: {
      gu: 'સુરત, ગુજરાત',
      hi: 'सूरत, गुजरात',
      en: 'Surat, Gujarat',
    },
    bio: {
      gu: 'સત્યનિષ્ઠા, સરળ સ્વભાવ અને રામાયણના આદર્શ મૂલ્યોને જીવનમાં ઉતારનાર વિનમ્ર અને ઉદ્યોગશીલ પુત્ર.',
      hi: 'सत्यनिष्ठा, सरल स्वभाव और रामायण के आदर्श मूल्यों को जीवन में धारण करने वाले विनम्र एवं उद्यमशील पुत्र।',
      en: 'A thoughtful technologist rooted in quiet grace, family devotion, and the timeless ideals of Maryada.',
    },
  },
  familyElders: {
    paternalElders: {
      gu: 'શ્રી નરોત્તમદાસ મહેતા · શ્રીમતી શારદાબેન મહેતા · શ્રીમતી કાન્તાબેન પટેલ',
      hi: 'श्री नरोत्तमदास मेहता · श्रीमती शारदाबेन मेहता · श्रीमती कांताबेन पटेल',
      en: 'Shri Narottamdas & Smt. Shardaben Mehta · Smt. Kantaben Patel',
    },
    maternalMosal: {
      gu: 'મોસાળ પક્ષ: શ્રી જયેશભાઈ તથા શ્રીમતી ભારતીબેન દવે (રાજકોટ) · શ્રી હરેશભાઈ શાહ (વડોદરા)',
      hi: 'मामा पक्ष (मोसाळ): श्री जयेशभाई एवं श्रीमती भारतीबेन दवे · श्री हरेशभाई शाह',
      en: 'Maternal Mosal: Shri Jayeshbhai & Smt. Bhartiben Dave (Rajkot) · Shri Hareshbhai Shah',
    },
    warmHosts: {
      gu: 'નિમંત્રક: કાકા-કાકી, મામા-મામી, ફઈ-ફુઆ તથા સમસ્ત પટેલ-મહેતા પરિવાર',
      hi: 'आमंत्रक: समस्त पटेल एवं मेहता परिवार, स्नेहीजन एवं मित्रगण',
      en: 'Warmly Invited By: Uncles, Aunts, Cousins & Extended Patel-Mehta Kin',
    },
  },
  storyMilestones: [
    {
      year: '2024',
      title: {
        gu: 'પ્રથમ પરિચય',
        hi: 'प्रथम परिचय',
        en: 'First Serendipity',
      },
      description: {
        gu: 'અમદાવાદના એક હેરિટેજ સ્થાપત્ય પ્રદર્શનમાં પ્રથમ મુલાકાત અને સહજ મિત્રતા.',
        hi: 'अहमदाबाद की एक सांस्कृतिक प्रदर्शनी में प्रथम भेंट और सहज आत्मीयता।',
        en: 'Met at a heritage architecture exhibition in Ahmedabad over shared love for classical arts.',
      },
    },
    {
      year: '2025',
      title: {
        gu: 'ગોળ-ધાણા અને સગાઈ',
        hi: 'सगाई एवं गोळ-धाणा',
        en: 'Gol-Dhana & Betrothal',
      },
      description: {
        gu: 'વડીલોના આશીર્વાદ સાથે પરંપરાગત ગુજરાતી ગોળ-ધાણા અને ચુંદડી વિધિ સંપન્ન.',
        hi: 'वरिष्ठों के आशीर्वाद सहित पारंपरिक गोळ-धाणा एवं सगाई उत्सव सम्पन्न।',
        en: 'Families gathered in Surat for traditional Gol-Dhana sweets and elders’ blessings.',
      },
    },
    {
      year: '2027',
      title: {
        gu: 'અયોધ્યામાં શુભ વિવાહ',
        hi: 'अयोध्या में पावन विवाह',
        en: 'Sacred Ayodhya Vivah',
      },
      description: {
        gu: 'સરયૂ તટે શ્રી રામ-સીતાના આદર્શ સમાન સાત ફેરાના અતૂટ બંધનની શરૂઆત.',
        hi: 'सरयू तट पर प्रभु श्रीराम-सीता के आदर्श रूप सप्तपदी के पावन बंधन का शुभारंभ।',
        en: 'Beginning eternity beneath a golden mandap along the sacred Saryu riverbanks.',
      },
    },
  ],
  gallery: [
    {
      id: 'gal-mandap',
      src: '/src/assets/images/royal_golden_mandap_1796538750947.jpg',
      title: {
        gu: 'સુવર્ણ લગ્ન મંડપ',
        hi: 'स्वर्ण विवाह मंडप',
        en: 'The Swarna Mandap',
      },
      caption: {
        gu: 'ગલગોટા અને મોગરાના તોરણોથી સજ્જ પવિત્ર અગ્નિમંડપ',
        hi: 'गेंदे और मोगरे की बंदनवार से सुसज्जित पावन यज्ञवेदी',
        en: 'Hand-woven marigold and crimson velvet sanctuary for the sacred pheras',
      },
    },
    {
      id: 'gal-bride',
      src: '/src/assets/images/bride_portrait_1796537539378.jpg',
      title: {
        gu: 'વધૂનો શાહી શણગાર',
        hi: 'वधू का राजसी शृंगार',
        en: 'Vaidehi in Panetar',
      },
      caption: {
        gu: 'ગુજરાતી પનેતર અને કુંદન આભૂષણોમાં સજ્જ વૈદેહી',
        hi: 'पारंपरिक पानेतर एवं कुंदन आभूषणों में सुशोभित वैदेही',
        en: 'Traditional Gujarati maroon-ivory silk panetar with heritage kundan',
      },
    },
    {
      id: 'gal-groom',
      src: '/src/assets/images/groom_portrait_1796537539870.jpg',
      title: {
        gu: 'વરરાજાનો રાજવી પોશાક',
        hi: 'वर का शाही परिधान',
        en: 'Raghav in Safa & Sherwani',
      },
      caption: {
        gu: 'જરી વર્કની શેરવાની અને સાફામાં રાઘવ',
        hi: 'जरी की शेरवानी और पारंपरिक साफे में राघव',
        en: 'Ivory raw-silk sherwani paired with royal maroon stole and gold safa',
      },
    },
    {
      id: 'gal-mehendi',
      src: '/src/assets/images/mehendi_henna_showcase_1796538751558.jpg',
      title: {
        gu: 'મહેંદી કલાકારી',
        hi: 'मेहंदी कला एवं शृंगार',
        en: 'Mithila Bridal Mehendi',
      },
      caption: {
        gu: 'સૌભાગ્યના પ્રતીક સમી પારંપરિક મહેંદી ભાત',
        hi: 'सौभाग्य के प्रतीक रूप पारंपरिक मेहंदी अलंकरण',
        en: 'Intricate paisley henna artistry accompanied by fresh rose & jasmine',
      },
    },
    {
      id: 'gal-haldi',
      src: '/src/assets/images/haldi_pithi_marigold_1796538751790.jpg',
      title: {
        gu: 'હલ્દી અને ગલગોટા',
        hi: 'हल्दी एवं गेंदा पुष्प',
        en: 'Golden Haldi Courtyard',
      },
      caption: {
        gu: 'કાંસાના ઉરલી પાત્રમાં હળદર અને ફૂલોની પાંખડીઓ',
        hi: 'पीतल के पात्र में मंगल हल्दी एवं केसरिया पुष्प वर्षा',
        en: 'Hammered brass urli brimming with turmeric, sandalwood, and marigolds',
      },
    },
    {
      id: 'gal-sangeet',
      src: '/src/assets/images/garba_sangeet_lanterns_1796538752300.jpg',
      title: {
        gu: 'સંગીત અને રાસ-ગરબા',
        hi: 'संगीत एवं रास-गरबा संध्या',
        en: 'Garba & Lantern Night',
      },
      caption: {
        gu: 'દીપમાળા અને દાંડિયાના તાલે આનંદની સંધ્યા',
        hi: 'दीपमालिका और डांडिया के ताल पर उल्लासमयी संध्या',
        en: 'Warm brass lanterns illuminating joyful folk dances in the courtyard',
      },
    },
  ],
  venue: {
    name: {
      gu: 'સરયૂ રાજમહેલ હેરિટેજ મંડપ, અયોધ્યા ધામ',
      hi: 'सरयू राजमहल हेरिटेज मंडप, अयोध्या धाम',
      en: 'Saryu Rajmahal Heritage Courtyard, Ayodhya Dham',
    },
    addressLine1: {
      gu: 'રામકથા માર્ગ, સરયૂ તટ પાસે',
      hi: 'रामकथा मार्ग, सरयू तट के समीप',
      en: 'Ramkatha Marg, Near Saryu Ghat Promenade',
    },
    addressLine2: {
      gu: 'નવ્ય અયોધ્યા રાજપરિસર, સેક્ટર ૪',
      hi: 'नव्य अयोध्या राजपरिसर, सेक्टर 4',
      en: 'Navya Ayodhya Royal Enclave, Sector 4',
    },
    cityStatePin: {
      gu: 'અયોધ્યા, ઉત્તર પ્રદેશ - ૨૨૪૧૨૩',
      hi: 'अयोध्या, उत्तर प्रदेश - 224123',
      en: 'Ayodhya, Uttar Pradesh 224123',
    },
    landmark: {
      gu: 'રામ કી પૈડીથી ૧૦ મિનિટના અંતરે',
      hi: 'राम की पैड़ी से 10 मिनट की दूरी पर',
      en: '10 minutes from Ram Ki Paidi',
    },
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ram+Ki+Paidi+Ayodhya+Uttar+Pradesh',
    coordinatesLabel: '26.8091° N · 82.2036° E',
    hospitalityNote: {
      gu: 'તમામ મહેમાનો માટે અયોધ્યા એરપોર્ટ તથા રેલવે સ્ટેશનથી રાજસી વાહન વ્યવસ્થા ઉપલબ્ધ રહેશે.',
      hi: 'सभी अतिथियों के लिए अयोध्या विमानतल एवं रेलवे स्टेशन से स्वागत वाहन व्यवस्था उपलब्ध रहेगी।',
      en: 'Chauffeured palace shuttles greet guests at Ayodhya Airport and Ayodhya Dham Junction.',
    },
    airportDistance: {
      gu: 'મહર્ષિ વાલ્મીકિ એરપોર્ટ (AYJ) · ૨૦ મિનિટ (૧૧ કિમી)',
      hi: 'महर्षि वाल्मीकि विमानतल (AYJ) · 20 मिनट (11 किमी)',
      en: 'Maharishi Valmiki Airport (AYJ) · 20 mins (11 km)',
    },
    railwayDistance: {
      gu: 'અયોધ્યા ધામ જંક્શન · ૧૨ મિનિટ (૫ કિમી)',
      hi: 'अयोध्या धाम जंक्शन · 12 मिनट (5 किमी)',
      en: 'Ayodhya Dham Junction · 12 mins (5 km)',
    },
    stayHotel: {
      gu: 'અતિથિ નિવાસ: રાજમહેલ હેરિટેજ સ્યુટ્સ અને અવધ વિલા',
      hi: 'अतिथि आवास: राजमहल हेरिटेज सूट्स एवं अवध विला',
      en: 'Guest Stay: Rajmahal Heritage Suites & Awadh Courtyard Villas',
    },
  },
  contact: {
    familyHostName: {
      gu: 'પટેલ અને મહેતા પરિવાર',
      hi: 'पटेल एवं मेहता परिवार',
      en: 'The Patel & Mehta Families',
    },
    phone: '+91 98250 10808',
    email: 'vivah@raghavvaidehi.in',
  },
  events: [
    {
      id: 'ganesh',
      animationType: 'ganesh',
      image: '/src/assets/images/royal_amber_venue_1796538754283.jpg',
      title: {
        gu: 'ગણેશ સ્થાપના',
        hi: 'गणेश स्थापना',
        en: 'Ganesh Sthapana',
      },
      subtitle: {
        gu: 'મંગલ પ્રારંભ',
        hi: 'मांगलिक शुभारंभ',
        en: 'Auspicious Invocation',
      },
      date: {
        gu: 'મંગળવાર, ૧૬ ફેબ્રુઆરી',
        hi: 'मंगलवार, 16 फरवरी',
        en: 'Tue, 16 Feb 2027',
      },
      time: {
        gu: 'સવારે ૦૮:૩૦ કલાકે',
        hi: 'प्रातः 08:30 बजे',
        en: '08:30 AM',
      },
      venue: {
        gu: 'તુલસી આંગણ મંડપ',
        hi: 'तुलसी आंगन मंडप',
        en: 'Tulsi Courtyard Pavilion',
      },
      attire: {
        gu: 'કેસરી કે લાલ પરંપરાગત પોશાક',
        hi: 'केसरिया अथवा लाल पारंपरिक परिधान',
        en: 'Saffron, Ivory & Kumkum',
      },
      dressSwatches: ['#C86D1F', '#FBF4E4', '#8C1D24'],
      ritualMeaning: {
        gu: 'દરેક શુભ કાર્ય પહેલાં વિઘ્નહર્તા ગણેશજીનું આહ્વાન કરી નિર્વિઘ્ન ઉત્સવના આશીર્વાદ માંગવામાં આવે છે.',
        hi: 'किसी भी शुभ कार्य से पूर्व विघ्नहर्ता श्री गणेश का आह्वान कर निर्विघ्न संपन्नता की प्रार्थना की जाती है।',
        en: 'Invoking Lord Ganesha first removes all obstacles and sanctifies the household before marriage rites begin.',
      },
      description: {
        gu: 'વિઘ્નહર્તા શ્રી ગણેશજીની પૂજા, કળશ સ્થાપના અને શુભ કંકોત્રી લેખન સાથે લગ્નોત્સવનો પાવન પ્રારંભ.',
        hi: 'विघ्नहर्ता श्री गणेश जी की आराधना, कलश स्थापना और मंगल मंत्रोच्चार के साथ विवाहोत्सव का पावन शुभारंभ।',
        en: 'Sacred invocation of Lord Ganesha with Kalash Puja, conch resonance, and traditional Vedic chants.',
      },
    },
    {
      id: 'mehendi',
      animationType: 'mehendi',
      image: '/src/assets/images/mehendi_henna_showcase_1796538751558.jpg',
      title: {
        gu: 'મહેંદી રસમ',
        hi: 'मेहंदी रस्म',
        en: 'Mehendi Ceremony',
      },
      subtitle: {
        gu: 'પ્રેમનો શણગાર',
        hi: 'सौभाग्य का शृंगार',
        en: 'Henna & Folk Melodies',
      },
      date: {
        gu: 'મંગળવાર, ૧૬ ફેબ્રુઆરી',
        hi: 'मंगलवार, 16 फरवरी',
        en: 'Tue, 16 Feb 2027',
      },
      time: {
        gu: 'બપોરે ૦૩:૩૦ કલાકે',
        hi: 'दोपहर 03:30 बजे',
        en: '03:30 PM',
      },
      venue: {
        gu: 'અશોક વાટિકા બગીચો',
        hi: 'अशोक वाटिका उद्यान',
        en: 'Ashok Vatika Gardens',
      },
      attire: {
        gu: 'લીલો અથવા ગુલાબી ભારતીય પોશાક',
        hi: 'हरा अथवा गुलाबी पारंपरिक परिधान',
        en: 'Mehendi Emerald & Rose Gold',
      },
      dressSwatches: ['#1D5B44', '#9F1239', '#D4AF37'],
      ritualMeaning: {
        gu: 'મહેંદીનો ઘેરો રંગ નવદંપતી વચ્ચેના અતૂટ પ્રેમ અને સૌભાગ્યનું પ્રતીક માનવામાં આવે છે.',
        hi: 'मेहंदी का गहरा रंग नवदंपति के मध्य अटूट प्रेम, स्नेह एवं सौभाग्य का प्रतीक माना जाता है।',
        en: 'Deep henna color symbolizes enduring affection, prosperity, and soothing blessings for the bride.',
      },
      description: {
        gu: 'રામ-સીતા પ્રસંગોથી સજેલી મહેંદી, ઢોલકના તાલે લોકગીતો અને પારંપરિક ગુજરાતી નાસ્તાની મહેફિલ.',
        hi: 'राम-सीता के प्रसंगों से सजी मेहंदी, ढोलक की थाप पर मंगल गीत और पारंपरिक स्वागत जलपान।',
        en: 'Intricate bridal henna inspired by Mithila motifs, accompanied by traditional folk songs and sunlit refreshments.',
      },
    },
    {
      id: 'haldi',
      animationType: 'haldi',
      image: '/src/assets/images/haldi_pithi_marigold_1796538751790.jpg',
      title: {
        gu: 'હલ્દી સમારોહ (પીઠી)',
        hi: 'हल्दी उत्सव',
        en: 'Haldi & Pithi',
      },
      subtitle: {
        gu: 'સોનેરી આશીર્વાદ',
        hi: 'स्वर्णिम आशीर्वाद',
        en: 'Golden Turmeric Blessing',
      },
      date: {
        gu: 'બુધવાર, ૧૭ ફેબ્રુઆરી',
        hi: 'बुधवार, 17 फरवरी',
        en: 'Wed, 17 Feb 2027',
      },
      time: {
        gu: 'સવારે ૦૯:૩૦ કલાકે',
        hi: 'प्रातः 09:30 बजे',
        en: '09:30 AM',
      },
      venue: {
        gu: 'કનક કુંડ ચોક',
        hi: 'कनक कुंड चौक',
        en: 'Kanak Kund Courtyard',
      },
      attire: {
        gu: 'હળવો પીળો કે સફેદ સુતરાઉ પોશાક',
        hi: 'पीला या श्वेत सूती परिधान',
        en: 'Marigold Yellow & Ivory',
      },
      dressSwatches: ['#EAB308', '#D97706', '#FBF4E4'],
      ritualMeaning: {
        gu: 'હળદર અને ચંદનનો લેપ નકારાત્મકતા દૂર કરી વર-વધૂને નવજીવનની સુવર્ણ કાંતિ પ્રદાન કરે છે.',
        hi: 'हल्दी और चंदन का पवित्र लेप मंगल शुद्धता तथा वर-वधू को नयी आभा प्रदान करता है।',
        en: 'Sacred turmeric and sandalwood purify, protect from negativity, and bestow a golden auspicious glow.',
      },
      description: {
        gu: 'ગલગોટાના ફૂલોની વર્ષા અને હળદર-ચંદનના લેપ સાથે સૌભાગ્ય અને શુભતાની પ્રાર્થના.',
        hi: 'गेंदे के पुष्पों की वर्षा और चंदन-हल्दी के मंगल लेप के साथ सुख-समृद्धि की कामना।',
        en: 'A radiant morning of turmeric, sandalwood, rosewater, and showers of marigold petals under the winter sun.',
      },
    },
    {
      id: 'mandap',
      animationType: 'mandap',
      image: '/src/assets/images/royal_amber_venue_1796538754283.jpg',
      title: {
        gu: 'મંડપ મુહૂર્ત',
        hi: 'मंडप मुहूर्त',
        en: 'Mandap Muhurat',
      },
      subtitle: {
        gu: 'સપ્તપદીની સ્થાપના',
        hi: 'पवित्र स्तंभ पूजन',
        en: 'Sacred Canopy Consecration',
      },
      date: {
        gu: 'બુધવાર, ૧૭ ફેબ્રુઆરી',
        hi: 'बुधवार, 17 फरवरी',
        en: 'Wed, 17 Feb 2027',
      },
      time: {
        gu: 'બપોરે ૦૪:૦૦ કલાકે',
        hi: 'सायं 04:00 बजे',
        en: '04:00 PM',
      },
      venue: {
        gu: 'સરયૂ રાજમહેલ મુખ્ય ચોક',
        hi: 'सरयू राजमहल मुख्य प्रांगण',
        en: 'Saryu Palace Main Atrium',
      },
      attire: {
        gu: 'ગુજરાતી બાંધણી અથવા પટોળા',
        hi: 'पारंपरिक रेशमी परिधान',
        en: 'Heritage Bandhani or Patola',
      },
      dressSwatches: ['#8C1D24', '#C6932F', '#1D5B44'],
      ritualMeaning: {
        gu: 'ચતુર્દિશાની સાક્ષીએ માણેક સ્તંભ રોપીને લગ્ન મંડપને ધર્મ, અર્થ, કામ અને મોક્ષનું કેન્દ્ર બનાવાય છે.',
        hi: 'माणिक स्तंभ पूजन द्वारा चारों दिशाओं के देवताओं को विवाह मंडप में साक्षी रूप में आमंत्रित किया जाता है।',
        en: 'Planting the Manek Stambh invokes cosmic witnesses across the four pillars of Dharma, Artha, Kama, and Moksha.',
      },
      description: {
        gu: 'તોરણ, મોગરાની માળાઓ અને માણેક સ્તંભ પૂજન દ્વારા પાવન લગ્ન મંડપની વિધિવત સ્થાપના.',
        hi: 'मोगरे की बंदनवार और माणिक स्तंभ पूजन के साथ दिव्य विवाह मंडप की विधिवत प्रतिष्ठा।',
        en: 'Consecration of the four-pillared wedding canopy adorned with mango leaves and jasmine garlands.',
      },
    },
    {
      id: 'sangeet',
      animationType: 'sangeet',
      image: '/src/assets/images/garba_sangeet_lanterns_1796538752300.jpg',
      title: {
        gu: 'સંગીત સંધ્યા',
        hi: 'संगीत संध्या',
        en: 'Sangeet Sandhya',
      },
      subtitle: {
        gu: 'રાસ-ગરબા અને સૂર',
        hi: 'रास-नृत्य एवं सुरमयी संध्या',
        en: 'Rhythms of Ayodhya',
      },
      date: {
        gu: 'બુધવાર, ૧૭ ફેબ્રુઆરી',
        hi: 'बुधवार, 17 फरवरी',
        en: 'Wed, 17 Feb 2027',
      },
      time: {
        gu: 'સાંજે ૦૭:૩૦ કલાકે',
        hi: 'रात्रि 07:30 बजे',
        en: '07:30 PM',
      },
      venue: {
        gu: 'ચંદ્રમણી દરબાર હોલ',
        hi: 'चंद्रमणि दरबार हॉल',
        en: 'Chandramani Darbar Hall',
      },
      attire: {
        gu: 'રજવાડી ચણિયાચોળી કે ઈન્ડો-વેસ્ટર્ન',
        hi: 'शाही पारंपरिक अथवा इंडो-वेस्टर्न',
        en: 'Royal Maroon & Gold Festive',
      },
      dressSwatches: ['#5C1420', '#D4AF37', '#C86D1F'],
      ritualMeaning: {
        gu: 'સંગીત અને નૃત્ય દ્વારા બંને પરિવારોના હૃદય એક તાલે ગુંજી ઊઠે છે અને ઉત્સવમાં ઉમંગ ભરાય છે.',
        hi: 'संगीत और नृत्य के माध्यम से दोनों परिवारों के हृदयों में आनंद और आत्मीयता का संगम होता है।',
        en: 'Joyous music and Garba unite both extended families in celebration before the sacred wedding morning.',
      },
      description: {
        gu: 'દીપમાળાના અજવાળે બંને પરિવારોના નૃત્ય, સિતાર વાદન અને રામ-સીતા સ્વયંવરની સંગીતમય પ્રસ્તુતિ.',
        hi: 'दीपमालिका के प्रकाश में दोनों परिवारों का नृत्य, सितार वादन और भक्तिमय सांस्कृतिक संध्या।',
        en: 'An evening illuminated by brass lanterns featuring family dances, classical sitar fusion, and joyous Garba.',
      },
    },
    {
      id: 'vivah',
      animationType: 'vivah',
      image: '/src/assets/images/royal_golden_mandap_1796538750947.jpg',
      title: {
        gu: 'શુભ વિવાહ (લગ્ન)',
        hi: 'शुभ विवाह समारोह',
        en: 'Shubh Vivah',
      },
      subtitle: {
        gu: 'વરમાળા અને હસ્તમેળાપ',
        hi: 'वरमाला एवं पाणिग्रहण संस्कार',
        en: 'The Sacred Union',
      },
      date: {
        gu: 'ગુરુવાર, ૧૮ ફેબ્રુઆરી',
        hi: 'गुरुवार, 18 फरवरी',
        en: 'Thu, 18 Feb 2027',
      },
      time: {
        gu: 'જાન આગમન ૦૯:૩૦ · હસ્તમેળાપ ૧૦:૪૫',
        hi: 'बारात स्वागत 09:30 · पाणिग्रहण 10:45',
        en: 'Baraat 09:30 AM · Pheras 10:45 AM',
      },
      venue: {
        gu: 'સુવર્ણ મંડપ, સરયૂ તટ પરિસર',
        hi: 'स्वर्ण मंडप, सरयू तट परिसर',
        en: 'Swarna Mandap Courtyard',
      },
      attire: {
        gu: 'ભારતીય શાહી લગ્ન પરિધાન',
        hi: 'शाही मांगलिक परिधान',
        en: 'Royal Traditional Silk Attire',
      },
      dressSwatches: ['#8C1D24', '#C6932F', '#FBF4E4'],
      ritualMeaning: {
        gu: 'પવિત્ર અગ્નિની સાક્ષીએ હસ્તમેળાપ અને સપ્તપદીના સાત વચનો દ્વારા આત્મીય એકતા સ્થપાય છે.',
        hi: 'पावन अग्नि की साक्षी में पाणिग्रहण एवं सप्तपदी के सात वचनों द्वारा जीवन भर का बंधन स्थापित होता है।',
        en: 'Around the sacred Vedic fire, Hastmelap and seven Saptapadi vows bind two souls in lifelong companionship.',
      },
      description: {
        gu: 'શ્રી રામ અને માતા સીતાના દિવ્ય આશીર્વાદ હેઠળ વૈદિક મંત્રોચ્ચાર, વરમાળા અને સાત ફેરાનું મંગલ મિલન.',
        hi: 'प्रभु श्रीराम एवं माता जानकी के दिव्य आशीष तले वैदिक मंत्रों, जयमाला और सप्तपदी का पावन मिलन।',
        en: 'Witness the Varmala exchange, Hastmelap, and seven sacred vows around the holy fire in Ayodhya.',
      },
    },
    {
      id: 'reception',
      animationType: 'reception',
      image: '/src/assets/images/royal_amber_venue_1796538754283.jpg',
      title: {
        gu: 'સત્કાર સમારોહ (રિસેપ્શન)',
        hi: 'आशीर्वाद एवं प्रीतिभोज',
        en: 'Royal Reception',
      },
      subtitle: {
        gu: 'શુભેચ્છા અને સ્નેહભોજન',
        hi: 'शुभाशीष एवं भोज',
        en: 'Grand Banquet & Blessings',
      },
      date: {
        gu: 'ગુરુવાર, ૧૮ ફેબ્રુઆરી',
        hi: 'गुरुवार, 18 फरवरी',
        en: 'Thu, 18 Feb 2027',
      },
      time: {
        gu: 'સાંજે ૦૭:૦૦ કલાકે',
        hi: 'सायं 07:00 बजे',
        en: '07:00 PM',
      },
      venue: {
        gu: 'રાજ્યાભિષેક લૉન, સરયૂ રાજમહેલ',
        hi: 'राज्याभिषेक उद्यान, सरयू राजमहल',
        en: 'Rajyabhishek Lawn, Saryu Rajmahal',
      },
      attire: {
        gu: 'ભવ્ય સાંજનો પરંપરાગત પોશાક',
        hi: 'भव्य सायंकालीन परिधान',
        en: 'Regal Evening Silk & Velvet',
      },
      dressSwatches: ['#3B0B13', '#B68938', '#C86D1F'],
      ritualMeaning: {
        gu: 'વડીલો અને સ્નેહીજનોના શુભાશીર્વાદ અને સ્નેહભોજન સાથે નવદંપતીના નવા જીવનનું સ્વાગત.',
        hi: 'वरिष्ठों एवं प्रियजनों के शुभाशीष तथा स्नेहभोज के साथ नवदंपति के नवजीवन का अभिनंदन।',
        en: 'Welcoming the newlyweds into community warmth with elders’ blessings and a celebratory royal feast.',
      },
      description: {
        gu: 'દીપોત્સવની રોશની અને અયોધ્યાની શાહી મહેમાનગતિ વચ્ચે નવદંપતીને શુભાશિષ અને મહાપ્રસાદ ભોજન.',
        hi: 'दीपोत्सव की आभा और अयोध्या के शाही आतिथ्य के मध्य नवदंपति को शुभाशीष एवं प्रीतिभोज।',
        en: 'Celebrate the newlyweds beneath glowing palace lamps with classical music and an Awadhi-Gujarati banquet.',
      },
    },
  ],
};
