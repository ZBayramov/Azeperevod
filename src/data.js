//
// CONTENT SETTINGS - edit these files first when details change.
// Prices and legal fees are copied from the old website, NOT newly verified.
//
export const contact = {
  name: 'Заур Байрамов',
  email: 'office@azeperevod.com',
  phone: '+994505267737',
  phoneLabel: '(+99450) 526-77-37',
  city: 'Баку, Азербайджан',
  // Update these links only after they are confirmed.
  social: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/zaurbayramov/en/' },
    { label: 'VK', url: 'https://vk.com/azeperevod' },
    { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100008827687775' }
  ]
};

// Update one row here; all three languages will show the same correct amount.
// Translation rates: edit this list to update prices in RU / EN / AZ.
export const prices = [
  {
    id: "az",
    ru: "Азербайджанский",
    en: "Azerbaijani",
    az: "Azərbaycan dili",
    from: 350,
    to: 400,
    azPrice: "8 AZN-dən",
    enPrice: "From €0.072 / $0.08 per word (€18 / $20 per page)"
  },
  {
    id: "az-special",
    ru: "Азербайджанский — художественный, IT, технический и медицинский перевод",
    en: "Azerbaijani — literary, IT, technical and medical translation",
    az: "Azərbaycan dili — bədii, IT, texniki və tibbi tərcümə",
    from: 450,
    to: 550,
    azPrice: "12–15 AZN-dən",
    enPrice: "From €0.072 / $0.08 per word (€18 / $20 per page)"
  },
  {
    id: "eu4",
    ru: "Английский, украинский, французский, немецкий, испанский, итальянский",
    en: "English, Ukrainian, French, German, Spanish, Italian",
    az: "İngilis, ukrayna, fransız, alman, ispan, italyan dilləri",
    from: 400,
    to: 500,
    azPrice: "10 AZN-dən",
    enPrice: "From €0.065 / $0.07 per word (€16 / $18 per page)"
  },
  {
    id: "group1",
    ru: "Грузинский, литовский, чешский, турецкий, болгарский, казахский, киргизский, узбекский, таджикский, латышский, польский, эстонский, туркменский",
    en: "Georgian, Lithuanian, Czech, Turkish, Bulgarian, Kazakh, Kyrgyz, Uzbek, Tajik, Latvian, Polish, Estonian, Turkmen",
    az: "Gürcü, litva, çex, türk, bolqar, qazax, qırğız, özbək, tacik, latış, polyak, eston, türkmən dilləri",
    from: 450,
    to: 550,
    azPrice: "12 AZN-dən",
    enPrice: "From €0.072 / $0.08 per word (€18 / $20 per page)"
  },
  {
    id: "group2",
    ru: "Румынский, македонский, шведский, боснийский, греческий, датский, норвежский, финский, словацкий, словенский, португальский, сербский, хорватский",
    en: "Romanian, Macedonian, Swedish, Bosnian, Greek, Danish, Norwegian, Finnish, Slovak, Slovenian, Portuguese, Serbian, Croatian",
    az: "Rumın, makedon, isveç, bosniya, yunan, danimarka, norveç, fin, slovak, sloven, portuqal, serb, xorvat dilləri",
    from: 500,
    to: 600,
    azPrice: "15 AZN-dən",
    enPrice: "From €0.096 / $0.105 per word (€24 / $26 per page)"
  },
  {
    id: "group3",
    ru: "Китайский, корейский, монгольский, албанский, индонезийский, малайский, непальский, тайский, лезгинский, фарси, арабский, вьетнамский, хинди",
    en: "Chinese, Korean, Mongolian, Albanian, Indonesian, Malay, Nepali, Thai, Lezgian, Farsi, Arabic, Vietnamese, Hindi",
    az: "Çin, koreya, monqol, alban, indoneziya, malay, nepal, tay, ləzgi, fars, ərəb, vyetnam, hind dilləri",
    from: 550,
    to: 700,
    azPrice: "15 AZN-dən",
    enPrice: "From €0.096 / $0.105 per word (€24 / $26 per page)"
  }
];

// Payment methods confirmed in the October 2026 brief.
// Confirm that each payment method is available for the customer before invoicing.
export const paymentMethods = [
  { id: 'sber', label: 'Сбер', src: '/assets/payments/sber-transparent.png', width: 132, height: 37 },
  { id: 'sbp', label: 'СБП', src: '/assets/payments/sbp.svg', width: 100, height: 40 },
  { id: 'mastercard', label: 'Mastercard', src: '/assets/payments/mastercard.svg', width: 65, height: 44 },
  { id: 'visa', label: 'Visa', src: '/assets/payments/visa.svg', width: 88, height: 32 },
  { id: 'westernunion', label: 'Western Union', src: '/assets/payments/westernunion.svg', width: 156, height: 36 },
  { id: 'yoomoney', label: 'ЮMoney', src: '/assets/payments/yoomoney.svg', width: 138, height: 32 }
];

export const brandLogo = "/assets/brand/azeperevod-wordmark.png";
