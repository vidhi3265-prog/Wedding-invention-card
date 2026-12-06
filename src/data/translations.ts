import { Language } from './weddingData';

export interface TranslationDictionary {
  brandTitle: string;
  navLabels: [string, string, string, string, string, string, string];
  languageNames: Record<Language, string>;
  musicOn: string;
  musicOff: string;
  opening: {
    eyebrow: string;
    shlokaLine: string;
    shlokaMeaning: string;
    greetingPrefix: string;
    defaultTitle: string;
    subtitle: string;
    sealCaption: string;
    openButton: string;
    audioHint: string;
  };
  hero: {
    blessingLine: string;
    personalizedWelcome: string;
    parentsPrefixBride: string;
    parentsPrefixGroom: string;
    wedsWord: string;
    muhuratCardTitle: string;
    countdownTitle: string;
    countdownUnits: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    ceremonyStarted: string;
    exploreButton: string;
    addCalendarButton: string;
  };
  couple: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    brideRole: string;
    groomRole: string;
    daughterOf: string;
    sonOf: string;
    hometownLabel: string;
    storyHeading: string;
    eldersHeading: string;
    galleryHeading: string;
  };
  events: {
    sectionEyebrow: string;
    sectionTitle: string;
    dateLabel: string;
    timeLabel: string;
    venueLabel: string;
    attireLabel: string;
    ritualLabel: string;
    previousCeremony: string;
    nextCeremony: string;
    stageView: string;
    scheduleView: string;
  };
  venue: {
    sectionEyebrow: string;
    sectionTitle: string;
    addressHeading: string;
    muhuratHeading: string;
    travelHeading: string;
    hospitalityHeading: string;
    getDirections: string;
    copyAddress: string;
    addressCopied: string;
    addCalendar: string;
    coordinatesCaption: string;
    palaceView: string;
    mapView: string;
    airLabel: string;
    railLabel: string;
    stayLabel: string;
    callConcierge: string;
  };
  rsvp: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    organizerButton: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      mobileLabel: string;
      mobilePlaceholder: string;
      guestsLabel: string;
      attendanceLabel: string;
      attendingYes: string;
      attendingNo: string;
      eventsLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      duplicateError: string;
      validationError: string;
    };
    confirmation: {
      title: string;
      subtitleConfirmed: string;
      subtitleDeclined: string;
      guestBadge: string;
      eventsCount: string;
      addAnother: string;
    };
    dashboard: {
      title: string;
      subtitle: string;
      close: string;
      totalResponses: string;
      confirmedGuests: string;
      declinedResponses: string;
      searchPlaceholder: string;
      filterAll: string;
      filterConfirmed: string;
      filterDeclined: string;
      exportCsv: string;
      clearDemo: string;
      emptyState: string;
      columns: {
        guest: string;
        mobile: string;
        status: string;
        headcount: string;
        ceremonies: string;
        message: string;
      };
    };
  };
  blessings: {
    eyebrow: string;
    sanskritVerse: string;
    verseTranslation: string;
    closingMessage: string;
    presenceQuote: string;
    hostedBy: string;
    shareTitle: string;
    sharePlaceholder: string;
    copyInviteLink: string;
    copiedInviteLink: string;
    whatsappShare: string;
    pushpanjaliButton: string;
    pushpanjaliCountLabel: string;
    wishesHeading: string;
    replayGate: string;
    rsvpShortcut: string;
  };
  controls: {
    previous: string;
    next: string;
    slideCounter: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  gu: {
    brandTitle: 'રાઘવ · વૈદેહી',
    navLabels: ['કંકોત્રી દ્વાર', 'શુભ પત્રિકા', 'પરિવાર', 'પ્રસંગો', 'સ્થળ', 'ઉપસ્થિતિ', 'આશીર્વાદ'],
    languageNames: {
      gu: 'ગુજરાતી',
      hi: 'हिन्दी',
      en: 'English',
    },
    musicOn: 'સંગીત ચાલુ',
    musicOff: 'સંગીત બંધ',
    opening: {
      eyebrow: 'શ્રી અયોધ્યા ધામ · રાજસી કંકોત્રી',
      shlokaLine: 'મંગલમ્ ભગવાન વિષ્ણુ, મંગલમ્ ગરુડધ્વજઃ',
      shlokaMeaning: 'પ્રભુ શ્રી રામ અને માતા સીતાના દિવ્ય વિવાહના આદર્શ સમાન પાવન પ્રસંગ',
      greetingPrefix: 'સ્નેહી શ્રી',
      defaultTitle: 'શુભ વિવાહ કંકોત્રી',
      subtitle: 'પટેલ અને મહેતા પરિવાર તરફથી આપને સહપરિવાર ભાવભર્યું આમંત્રણ',
      sealCaption: 'રાજમુદ્રા તોડી કંકોત્રી ખોલો',
      openButton: 'શુભ નિમંત્રણ ખોલો',
      audioHint: 'દ્વાર ખોલતાં મંગલ શહનાઈ અને બાંસુરીની સુરાવલિ શરૂ થશે',
    },
    hero: {
      blessingLine: 'પ્રભુ શ્રી રામ અને માતા સીતાના અસીમ આશીર્વાદ સહ',
      personalizedWelcome: 'વિશેષ ભાવભર્યું આમંત્રણ:',
      parentsPrefixBride: 'સૌ. દેવિકાબેન તથા શ્રી અરવિંદભાઈ પટેલની સુપુત્રી',
      parentsPrefixGroom: 'સૌ. સુનંદાબેન તથા શ્રી મહેન્દ્રભાઈ મહેતાના સુપુત્ર',
      wedsWord: 'સંગ',
      muhuratCardTitle: 'પંચાંગ અને શુભ મુહૂર્ત',
      countdownTitle: 'શુભ લગ્ન ઘડીની પ્રતીક્ષા',
      countdownUnits: {
        days: 'દિવસ',
        hours: 'કલાક',
        minutes: 'મિનિટ',
        seconds: 'સેકન્ડ',
      },
      ceremonyStarted: 'શુભ લગ્નોત્સવનો પ્રારંભ થઈ ચૂક્યો છે',
      exploreButton: 'પરિવાર અને પ્રસંગો જુઓ',
      addCalendarButton: 'કેલેન્ડરમાં ઉમેરો',
    },
    couple: {
      sectionEyebrow: 'સંસ્કાર અને સંબંધનો સંગમ',
      sectionTitle: 'વધૂ-વર, પ્રણય યાત્રા અને પરિવાર',
      sectionSubtitle: 'બે પરિવારોના સ્નેહ, વડીલોના આશીર્વાદ અને પરંપરાઓનું પાવન મિલન',
      brideRole: 'વધૂ',
      groomRole: 'વરરાજા',
      daughterOf: 'માતા-પિતા',
      sonOf: 'માતા-પિતા',
      hometownLabel: 'મૂળ નિવાસ',
      storyHeading: 'મિલનથી મહોત્સવ સુધીની યાત્રા',
      eldersHeading: 'વડીલોના આશીર્વાદ અને મોસાળ પક્ષ',
      galleryHeading: 'મંગલ સ્મૃતિઓ અને ઝલક',
    },
    events: {
      sectionEyebrow: 'સપ્તપદી ઉત્સવ યાત્રા',
      sectionTitle: 'માંગલિક પ્રસંગો અને વિધિ મહત્વ',
      dateLabel: 'તારીખ',
      timeLabel: 'સમય',
      venueLabel: 'સ્થળ',
      attireLabel: 'પરિધાન અને રંગ સૂચન',
      ritualLabel: 'શાસ્ત્રોક્ત મહત્વ',
      previousCeremony: 'અગાઉનો પ્રસંગ',
      nextCeremony: 'આગળનો પ્રસંગ',
      stageView: 'વિગતવાર દર્શન',
      scheduleView: 'સંપૂર્ણ સમયપત્રક',
    },
    venue: {
      sectionEyebrow: 'વિવાહ રાજપરિસર અને પ્રવાસ',
      sectionTitle: 'શુભ સ્થળ, ઉતારા અને માર્ગદર્શન',
      addressHeading: 'સંપૂર્ણ સરનામું',
      muhuratHeading: 'મુખ્ય વિવાહ તિથિ',
      travelHeading: 'પ્રવાસ અને નિવાસ વ્યવસ્થા',
      hospitalityHeading: 'મહેમાનગતિ',
      getDirections: 'ગૂગલ મેપ્સમાં રસ્તો જુઓ',
      copyAddress: 'સરનામું કોપી કરો',
      addressCopied: 'સરનામું કોપી થયું',
      addCalendar: 'તારીખ સાચવો (.ics)',
      coordinatesCaption: 'સરયૂ તટ · અયોધ્યા ધામ',
      palaceView: 'મહેલ દર્શન',
      mapView: 'રાજપરિસર નકશો',
      airLabel: 'વિમાન માર્ગ',
      railLabel: 'રેલવે માર્ગ',
      stayLabel: 'અતિથિ નિવાસ',
      callConcierge: 'સંપર્ક કરો',
    },
    rsvp: {
      sectionEyebrow: 'ઉપસ્થિતિ નોંધણી (RSVP)',
      sectionTitle: 'આપની શુભ ઉપસ્થિતિ જણાવશો',
      sectionSubtitle: 'આપના આગમનની જાણ કરવાથી અમને ઉત્તમ સ્વાગત કરવાની તક મળશે.',
      organizerButton: 'આયોજક યાદી (Dashboard)',
      form: {
        nameLabel: 'આપનું પૂરું નામ',
        namePlaceholder: 'દા.ત. શ્રી રમેશભાઈ શાહ',
        mobileLabel: 'મોબાઈલ નંબર',
        mobilePlaceholder: '+91 98XXX XXXXX',
        guestsLabel: 'કુલ મહેમાન સંખ્યા',
        attendanceLabel: 'ઉપસ્થિતિ સ્વીકૃતિ',
        attendingYes: 'હું / અમે સહપરિવાર ઉપસ્થિત રહીશું',
        attendingNo: 'ક્ષમા કરશો, ઉપસ્થિત નહીં રહી શકાય',
        eventsLabel: 'આપ કયા પ્રસંગોમાં પધારશો?',
        messageLabel: 'નવદંપતી માટે શુભાશિષ સંદેશ',
        messagePlaceholder: 'રાઘવ અને વૈદેહીને મંગલ આશીર્વાદ લખો...',
        submitButton: 'ઉપસ્થિતિ નોંધાવો',
        duplicateError: 'આ મોબાઈલ નંબર પરથી ઉપસ્થિતિ પહેલેથી નોંધાયેલી છે.',
        validationError: 'કૃપા કરીને નામ અને માન્ય મોબાઈલ નંબર દાખલ કરો.',
      },
      confirmation: {
        title: 'આપની નોંધણી માટે હૃદયપૂર્વક આભાર',
        subtitleConfirmed: 'આપના પધારવાની રાહ અમે અંતરના ઉમળકાથી જોઈ રહ્યા છીએ.',
        subtitleDeclined: 'આપની શુભેચ્છાઓ અને આશીર્વાદ માટે ખૂબ ખૂબ આભાર.',
        guestBadge: 'મહેમાનો',
        eventsCount: 'પસંદ કરેલા પ્રસંગો',
        addAnother: 'અન્ય પરિવારજનની નોંધણી કરો',
      },
      dashboard: {
        title: 'આયોજક મહેમાન યાદી',
        subtitle: 'લગ્ન સમારોહના તમામ RSVP પ્રતિભાવોનું સંકલન',
        close: 'બંધ કરો',
        totalResponses: 'કુલ નોંધણી',
        confirmedGuests: 'આવનાર મહેમાનો',
        declinedResponses: 'અસમર્થ',
        searchPlaceholder: 'નામ અથવા મોબાઈલથી શોધો...',
        filterAll: 'બધા',
        filterConfirmed: 'આવનાર',
        filterDeclined: 'નહીં આવી શકનાર',
        exportCsv: 'CSV ડાઉનલોડ',
        clearDemo: 'સેમ્પલ ડેટા રીસેટ',
        emptyState: 'કોઈ મહેમાન નોંધણી મળી નથી.',
        columns: {
          guest: 'મહેમાન',
          mobile: 'મોબાઈલ',
          status: 'સ્થિતિ',
          headcount: 'સંખ્યા',
          ceremonies: 'પ્રસંગો',
          message: 'શુભાશિષ',
        },
      },
    },
    blessings: {
      eyebrow: 'ઈતિ શુભમ્ · મંગલ આશીર્વાદ',
      sanskritVerse: 'સૌમંગલ્યં સદા ભૂયાત્ સીતારામ પ્રસાદતઃ',
      verseTranslation: 'શ્રી સીતા-રામના દિવ્ય આશીર્વાદથી જીવનમાં સદાય મંગલ અને આનંદ વ્યાપે.',
      closingMessage: 'આપનું સ્નેહભર્યું આગમન અને શુભાશીર્વાદ એ જ અમારો સૌથી મોટો ઉપહાર છે.',
      presenceQuote: '“આપની ઉપસ્થિતિ એ જ અમારો સર્વોત્તમ આશીર્વાદ છે.”',
      hostedBy: 'નિમંત્રક પરિવાર',
      shareTitle: 'પરિવાર કે મિત્ર માટે ખાસ નામવાળી લિંક બનાવો',
      sharePlaceholder: 'મહેમાનનું નામ લખો (દા.ત. શ્રી હર્ષદભાઈ)',
      copyInviteLink: 'નિમંત્રણ લિંક કોપી કરો',
      copiedInviteLink: 'લિંક કોપી થઈ!',
      whatsappShare: 'WhatsApp પર મોકલો',
      pushpanjaliButton: 'શુભ પુષ્પાંજલિ અર્પણ કરો',
      pushpanjaliCountLabel: 'મંગલ આશીર્વાદ અર્પણ',
      wishesHeading: 'સ્નેહીજનોના શુભાશિષ',
      replayGate: 'ફરીથી કંકોત્રી દ્વાર જુઓ',
      rsvpShortcut: 'RSVP પર જાઓ',
    },
    controls: {
      previous: 'પાછળ',
      next: 'આગળ',
      slideCounter: 'પૃષ્ઠ',
    },
  },
  hi: {
    brandTitle: 'राघव · वैदेही',
    navLabels: ['प्रवेशद्वार', 'पत्रिका', 'परिवार', 'उत्सव', 'स्थान', 'उपस्थिति', 'आशीर्वाद'],
    languageNames: {
      gu: 'ગુજરાતી',
      hi: 'हिन्दी',
      en: 'English',
    },
    musicOn: 'संगीत चालू',
    musicOff: 'संगीत बंद',
    opening: {
      eyebrow: 'श्री अयोध्या धाम · राजसी पत्रिका',
      shlokaLine: 'मंगलम् भगवान विष्णु, मंगलम् गरुड़ध्वजः',
      shlokaMeaning: 'प्रभु श्री राम और माता जानकी के पावन विवाह के आदर्श से प्रेरित शुभ उत्सव',
      greetingPrefix: 'आदरणीय',
      defaultTitle: 'शुभ विवाह पत्रिका',
      subtitle: 'पटेल एवं मेहता परिवार की ओर से आपको सपरिवार स्नेहपूर्ण आमंत्रण',
      sealCaption: 'राजमुद्रा खोलकर निमंत्रण पढ़ें',
      openButton: 'विवाह निमंत्रण खोलें',
      audioHint: 'द्वार खुलते ही मंगल शहनाई एवं बाँसुरी की मधुर धुन प्रारंभ होगी',
    },
    hero: {
      blessingLine: 'प्रभु श्री राम एवं माता सीता के दिव्य आशीर्वाद सहित',
      personalizedWelcome: 'सस्नेह विशेष आमंत्रण:',
      parentsPrefixBride: 'श्रीमती देविकाबेन एवं श्री अरविंदभाई पटेल की सुपुत्री',
      parentsPrefixGroom: 'श्रीमती सुनंदाबेन एवं श्री महेंद्रभाई मेहता के सुपुत्र',
      wedsWord: 'संग',
      muhuratCardTitle: 'पंचांग एवं शुभ मुहूर्त',
      countdownTitle: 'शुभ लग्न घड़ी की प्रतीक्षा',
      countdownUnits: {
        days: 'दिन',
        hours: 'घंटे',
        minutes: 'मिनट',
        seconds: 'सेकंड',
      },
      ceremonyStarted: 'मांगलिक विवाहोत्सव प्रारंभ हो चुका है',
      exploreButton: 'परिवार एवं कार्यक्रम देखें',
      addCalendarButton: 'कैलेंडर में जोड़ें',
    },
    couple: {
      sectionEyebrow: 'संस्कार एवं संबंधों का संगम',
      sectionTitle: 'वर-वधू, प्रणय यात्रा एवं परिवार',
      sectionSubtitle: 'दो परिवारों के स्नेह, वरिष्ठों के आशीर्वाद और परंपराओं का पावन मिलन',
      brideRole: 'वधू',
      groomRole: 'वर',
      daughterOf: 'माता-पिता',
      sonOf: 'माता-पिता',
      hometownLabel: 'निवास स्थान',
      storyHeading: 'मिलन से महोत्सव तक की यात्रा',
      eldersHeading: 'वरिष्ठों का आशीर्वाद एवं मामा पक्ष',
      galleryHeading: 'मांगलिक झलकियाँ एवं स्मृतियाँ',
    },
    events: {
      sectionEyebrow: 'सप्तपदी उत्सव यात्रा',
      sectionTitle: 'मांगलिक कार्यक्रम एवं विधि महत्व',
      dateLabel: 'दिनांक',
      timeLabel: 'समय',
      venueLabel: 'स्थल',
      attireLabel: 'परिधान एवं रंग सुझाव',
      ritualLabel: 'वैदिक महत्व',
      previousCeremony: 'पिछला उत्सव',
      nextCeremony: 'अगला उत्सव',
      stageView: 'विस्तृत दृश्य',
      scheduleView: 'संपूर्ण कार्यक्रम सूची',
    },
    venue: {
      sectionEyebrow: 'विवाह राजपरिसर एवं यात्रा',
      sectionTitle: 'शुभ स्थल, आवास एवं मार्गदर्शन',
      addressHeading: 'पूर्ण पता',
      muhuratHeading: 'मुख्य विवाह तिथि',
      travelHeading: 'यात्रा एवं आवास व्यवस्था',
      hospitalityHeading: 'अतिथि सत्कार',
      getDirections: 'गूगल मैप्स में मार्ग देखें',
      copyAddress: 'पता कॉपी करें',
      addressCopied: 'पता कॉपी हो गया',
      addCalendar: 'तिथि सहेजें (.ics)',
      coordinatesCaption: 'सरयू तट · अयोध्या धाम',
      palaceView: 'महल दर्शन',
      mapView: 'परिसर मानचित्र',
      airLabel: 'वायु मार्ग',
      railLabel: 'रेल मार्ग',
      stayLabel: 'अतिथि आवास',
      callConcierge: 'संपर्क करें',
    },
    rsvp: {
      sectionEyebrow: 'उपस्थिति पंजीकरण (RSVP)',
      sectionTitle: 'कृपया अपनी उपस्थिति की पुष्टि करें',
      sectionSubtitle: 'आपके आगमन की पूर्व सूचना से हमें आपका उत्तम स्वागत करने में सहायता मिलेगी।',
      organizerButton: 'आयोजक सूची (Dashboard)',
      form: {
        nameLabel: 'आपका शुभ नाम',
        namePlaceholder: 'जैसे: श्री रमेशभाई शाह',
        mobileLabel: 'मोबाइल नंबर',
        mobilePlaceholder: '+91 98XXX XXXXX',
        guestsLabel: 'कुल अतिथि संख्या',
        attendanceLabel: 'उपस्थिति स्वीकृति',
        attendingYes: 'हम सपरिवार समारोह में सम्मिलित होंगे',
        attendingNo: 'क्षमा करें, उपस्थित नहीं हो पाएंगे',
        eventsLabel: 'आप किन कार्यक्रमों में पधारेंगे?',
        messageLabel: 'नवदंपति के लिए शुभाशीष संदेश',
        messagePlaceholder: 'राघव एवं वैदेही के लिए मंगल कामना लिखें...',
        submitButton: 'उपस्थिति दर्ज करें',
        duplicateError: 'इस मोबाइल नंबर से उपस्थिति पहले ही दर्ज की जा चुकी है।',
        validationError: 'कृपया नाम और मान्य मोबाइल नंबर दर्ज करें।',
      },
      confirmation: {
        title: 'पंजीकरण के लिए हृदय से धन्यवाद',
        subtitleConfirmed: 'हम आपके पावन आगमन की प्रतीक्षा बड़े उत्साह से कर रहे हैं।',
        subtitleDeclined: 'आपकी शुभकामनाओं एवं आशीर्वाद के लिए हार्दिक आभार।',
        guestBadge: 'अतिथि',
        eventsCount: 'चयनित कार्यक्रम',
        addAnother: 'अन्य सदस्य की उपस्थिति जोड़ें',
      },
      dashboard: {
        title: 'आयोजक अतिथि सूची',
        subtitle: 'विवाहोत्सव के समस्त RSVP विवरणों का प्रबंधन',
        close: 'बंद करें',
        totalResponses: 'कुल प्रविष्टियाँ',
        confirmedGuests: 'निश्चित अतिथि',
        declinedResponses: 'अनुपस्थित',
        searchPlaceholder: 'नाम या मोबाइल से खोजें...',
        filterAll: 'सभी',
        filterConfirmed: 'पुष्ट',
        filterDeclined: 'असमर्थ',
        exportCsv: 'CSV डाउनलोड',
        clearDemo: 'सैंपल रीसेट करें',
        emptyState: 'कोई अतिथि प्रविष्टि नहीं मिली।',
        columns: {
          guest: 'अतिथि',
          mobile: 'मोबाइल',
          status: 'स्थिति',
          headcount: 'संख्या',
          ceremonies: 'कार्यक्रम',
          message: 'संदेश',
        },
      },
    },
    blessings: {
      eyebrow: 'इति शुभम् · मंगल आशीर्वाद',
      sanskritVerse: 'सौमंगल्यं सदा भूयात् सीताराम प्रसादतः',
      verseTranslation: 'श्री सीताराम की दिव्य कृपा से नवदंपति के जीवन में सदैव मंगल और आनंद रहे।',
      closingMessage: 'आपका स्नेहपूर्ण आगमन और शुभाशीष ही हमारे परिवार के लिए सबसे अमूल्य भेंट है।',
      presenceQuote: '“आपकी उपस्थिति ही हमारा सबसे बड़ा आशीर्वाद है।”',
      hostedBy: 'आमंत्रक परिवार',
      shareTitle: 'अतिथि के नाम सहित व्यक्तिगत निमंत्रण लिंक बनाएँ',
      sharePlaceholder: 'अतिथि का नाम लिखें (जैसे: श्री हर्षदभाई)',
      copyInviteLink: 'निमंत्रण लिंक कॉपी करें',
      copiedInviteLink: 'लिंक कॉपी हो गया!',
      whatsappShare: 'WhatsApp पर भेजें',
      pushpanjaliButton: 'शुभ पुष्पांजलि अर्पित करें',
      pushpanjaliCountLabel: 'मंगल आशीर्वाद अर्पित',
      wishesHeading: 'स्नेहीजनों के शुभाशीष',
      replayGate: 'पुनः पत्रिका द्वार देखें',
      rsvpShortcut: 'RSVP पर जाएँ',
    },
    controls: {
      previous: 'पीछे',
      next: 'आगे',
      slideCounter: 'पृष्ठ',
    },
  },
  en: {
    brandTitle: 'Raghav · Vaidehi',
    navLabels: ['Palace Seal', 'Kankotri', 'Families', 'Ceremonies', 'Venue', 'RSVP', 'Blessings'],
    languageNames: {
      gu: 'ગુજરાતી',
      hi: 'हिन्दी',
      en: 'English',
    },
    musicOn: 'Music On',
    musicOff: 'Music Off',
    opening: {
      eyebrow: 'Ayodhya Dham · Royal Kankotri',
      shlokaLine: 'Mangalam Bhagavan Vishnu, Mangalam Garudadhvajah',
      shlokaMeaning: 'Inspired by the timeless grace and sacred union of Lord Shri Ram and Goddess Sita',
      greetingPrefix: 'Warmest Greetings,',
      defaultTitle: 'Shubh Vivah Patrika',
      subtitle: 'The Patel & Mehta Families cordially invite you to grace the wedding celebration',
      sealCaption: 'Break the Royal Wax Seal to Unfold',
      openButton: 'Open Wedding Invitation',
      audioHint: 'Classical bansuri & temple bells will begin softly as the palace doors part',
    },
    hero: {
      blessingLine: 'With the blessings of Lord Shri Ram and Goddess Sita',
      personalizedWelcome: 'Specially crafted for',
      parentsPrefixBride: 'Daughter of Smt. Devikaben & Shri Arvindbhai Patel',
      parentsPrefixGroom: 'Son of Smt. Sunandaben & Shri Mahendrabhai Mehta',
      wedsWord: 'Weds',
      muhuratCardTitle: 'Panchang & Shubh Muhurat',
      countdownTitle: 'Counting the Moments to Shubh Muhurat',
      countdownUnits: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      ceremonyStarted: 'The sacred wedding festivities are underway',
      exploreButton: 'Explore Couple & Ceremonies',
      addCalendarButton: 'Add to Calendar',
    },
    couple: {
      sectionEyebrow: 'Heritage & Family Lineage',
      sectionTitle: 'The Couple, Story & Elders',
      sectionSubtitle: 'Two cherished families uniting in reverence, joy, and devotion',
      brideRole: 'The Bride',
      groomRole: 'The Groom',
      daughterOf: 'Parents',
      sonOf: 'Parents',
      hometownLabel: 'Family Seat',
      storyHeading: 'Our Journey Together',
      eldersHeading: 'Elders’ Blessings & Maternal Mosal',
      galleryHeading: 'Royal Moments & Celebration Preview',
    },
    events: {
      sectionEyebrow: 'Seven Sacred Gatherings',
      sectionTitle: 'Ceremonies, Rituals & Attire',
      dateLabel: 'Date',
      timeLabel: 'Time',
      venueLabel: 'Pavilion',
      attireLabel: 'Attire & Palette',
      ritualLabel: 'Sacred Significance',
      previousCeremony: 'Previous Event',
      nextCeremony: 'Next Event',
      stageView: 'Royal Stage',
      scheduleView: 'Full Itinerary',
    },
    venue: {
      sectionEyebrow: 'Royal Estate & Travel Guide',
      sectionTitle: 'Venue, Stay & Directions',
      addressHeading: 'Palace Address',
      muhuratHeading: 'Wedding Date & Muhurat',
      travelHeading: 'Travel & Guest Stay',
      hospitalityHeading: 'Guest Hospitality',
      getDirections: 'Get Directions in Google Maps',
      copyAddress: 'Copy Address',
      addressCopied: 'Address Copied',
      addCalendar: 'Save Date (.ics)',
      coordinatesCaption: 'Banks of Saryu · Ayodhya Dham',
      palaceView: 'Palace View',
      mapView: 'Estate Map',
      airLabel: 'By Air',
      railLabel: 'By Train',
      stayLabel: 'Guest Stay',
      callConcierge: 'Call Host',
    },
    rsvp: {
      sectionEyebrow: 'Kindly Respond (RSVP)',
      sectionTitle: 'Confirm Your Presence',
      sectionSubtitle: 'Let us know which ceremonies you will join so we may welcome you warmly.',
      organizerButton: 'Organizer Dashboard',
      form: {
        nameLabel: 'Guest Full Name',
        namePlaceholder: 'e.g., Shri Rameshbhai Shah',
        mobileLabel: 'Mobile Number',
        mobilePlaceholder: '+91 98XXX XXXXX',
        guestsLabel: 'Number of Guests',
        attendanceLabel: 'Attendance',
        attendingYes: 'Joyfully accepts & will attend',
        attendingNo: 'Regretfully unable to attend',
        eventsLabel: 'Select Ceremonies Attending',
        messageLabel: 'Blessings for the Couple',
        messagePlaceholder: 'Share your wishes for Raghav & Vaidehi...',
        submitButton: 'Submit RSVP',
        duplicateError: 'An RSVP with this mobile number has already been recorded.',
        validationError: 'Please provide your full name and a valid mobile number.',
      },
      confirmation: {
        title: 'Thank You for Responding',
        subtitleConfirmed: 'Your presence will illuminate our celebration in Ayodhya.',
        subtitleDeclined: 'We deeply appreciate your warm blessings from afar.',
        guestBadge: 'Guests',
        eventsCount: 'Selected Ceremonies',
        addAnother: 'Register Another Family Member',
      },
      dashboard: {
        title: 'Organizer Guest Ledger',
        subtitle: 'Search, filter, and export guest attendance records',
        close: 'Close',
        totalResponses: 'Responses',
        confirmedGuests: 'Confirmed Guests',
        declinedResponses: 'Declined',
        searchPlaceholder: 'Search by guest name or mobile...',
        filterAll: 'All',
        filterConfirmed: 'Confirmed',
        filterDeclined: 'Declined',
        exportCsv: 'Export CSV',
        clearDemo: 'Reset Sample List',
        emptyState: 'No matching guest records found.',
        columns: {
          guest: 'Guest Name',
          mobile: 'Mobile',
          status: 'Status',
          headcount: 'Guests',
          ceremonies: 'Ceremonies',
          message: 'Blessing',
        },
      },
    },
    blessings: {
      eyebrow: 'Iti Shubham · Final Blessings',
      sanskritVerse: 'Saumangalyam Sada Bhuyat Sitarama Prasadatah',
      verseTranslation: 'May auspicious harmony forever abide by the grace of Shri Sita and Shri Ram.',
      closingMessage: 'Your gracious presence and heartfelt blessings mean everything to our families.',
      presenceQuote: '“Your presence is our greatest blessing.”',
      hostedBy: 'With Warmth & Reverence',
      shareTitle: 'Create a Personalized Invite Link for a Guest',
      sharePlaceholder: 'Enter guest name (e.g., Shri Harshadbhai)',
      copyInviteLink: 'Copy Invite Link',
      copiedInviteLink: 'Link Copied!',
      whatsappShare: 'Share on WhatsApp',
      pushpanjaliButton: 'Shower Floral Blessings',
      pushpanjaliCountLabel: 'Auspicious Blessings Offered',
      wishesHeading: 'Warm Wishes from Loved Ones',
      replayGate: 'Replay Wax-Seal Entrance',
      rsvpShortcut: 'Go to RSVP',
    },
    controls: {
      previous: 'Previous',
      next: 'Next',
      slideCounter: 'Screen',
    },
  },
};
