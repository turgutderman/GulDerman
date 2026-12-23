import { useLanguage } from '../i18n/LanguageContext';

const timelineData = {
  en: [
    { year: '1942', event: 'Born in Ankara' },
    { year: '1962', event: 'Graduated from the Arnavutköy American Girls\' College, Istanbul' },
    { year: '1970', event: 'Salzburg Summer Academy, etching with Prof. Otto Eglau (Austrian Ministry of Culture scholarship)' },
    { year: '1971', event: 'Graduated from the Istanbul State Academy of Fine Arts, atelier of Prof. Bedri Rahmi Eyüboğlu; first solo shows' },
    { year: '1975', event: 'Salzburg Summer Academy, lithography with Prof. Werner Otte; solo show at the Künstlerhaus, Salzburg' },
    { year: '1977', event: 'Guest artist in stone lithography, Rochester Institute of Technology' },
    { year: '1980', event: 'Salzburg Summer Academy, lithography with Prof. Werner Otte (City of Salzburg scholarship)' },
    { year: '1981–93', event: 'Six times guest artist of the City of Salzburg in its lithography workshops' },
    { year: '1982', event: 'Doctorate in Art History, Istanbul University' },
    { year: '1982–93', event: 'Serigraphs made at the Çamlıca Art House' },
    { year: '1988', event: 'Her book Resimli Taş Baskısı Halk Hikayeleri is published' },
    { year: '1992', event: 'Legends of Istanbul art book and exhibition, Garanti Art Gallery, Beyoğlu; then Ankara, İzmir and Eskişehir in 1993' },
    { year: '1993', event: 'A Tale of Two Cities with Laila Hilsen in Hamar, Ålesund and Kristiansund, Norway' },
    { year: '1994', event: 'Print exhibition in Bursa; she dies the same year' },
  ],
  tr: [
    { year: '1942', event: 'Ankara\'da doğdu' },
    { year: '1962', event: 'İstanbul Arnavutköy Amerikan Kız Koleji\'ni bitirdi' },
    { year: '1970', event: 'Salzburg Yaz Akademisi, Prof. Otto Eglau ile gravür (Avusturya Kültür Bakanlığı bursu)' },
    { year: '1971', event: 'Devlet Güzel Sanatlar Akademisi, Prof. Bedri Rahmi Eyüboğlu atölyesinden mezuniyet; ilk kişisel sergiler' },
    { year: '1975', event: 'Salzburg Yaz Akademisi, Prof. Werner Otte ile litografi; Salzburg Künstlerhaus\'ta kişisel sergi' },
    { year: '1977', event: 'Rochester Institute of Technology\'de misafir sanatçı olarak taş baskı' },
    { year: '1980', event: 'Salzburg Yaz Akademisi, Prof. Werner Otte ile litografi (Salzburg Belediyesi bursu)' },
    { year: '1981–93', event: 'Salzburg Belediyesi litografi atölyelerinde altı kez misafir sanatçı' },
    { year: '1982', event: 'İstanbul Üniversitesi Sanat Tarihi doktorası' },
    { year: '1982–93', event: 'Serigrafileri Çamlıca Sanat Evi\'nde yaptı' },
    { year: '1988', event: 'Resimli Taş Baskısı Halk Hikayeleri kitabı yayımlandı' },
    { year: '1992', event: 'İstanbul Efsaneleri sanat kitabı ve sergisi, Garanti Sanat Galerisi, Beyoğlu; 1993\'te Ankara, İzmir ve Eskişehir' },
    { year: '1993', event: 'Laila Hilsen ile İki Şehrin Hikâyesi, Hamar, Ålesund ve Kristiansund, Norveç' },
    { year: '1994', event: 'Bursa\'da baskı sergisi; aynı yıl aramızdan ayrıldı' },
  ],
};

const awards = {
  en: [
    '1973 Vakko Design and Art Competition, honourable mention, Istanbul',
    '1974 Sheraton Hotels Art Competition, honourable mention, Istanbul',
    '1975 Ankara Sanat magazine art competition, honourable mention, Ankara',
    '1976 UFACSI international women artists, Clermont-Ferrand, Grand Prix, won with the Turkish group, France',
    '1977 UFACSI international women artists, Charleroi, Talens Talent Award, Belgium',
    '1981 UFACSI international women artists, Clermont-Ferrand and Vichy, special jury prize, France',
    '1983 Viking Paper original print competition, honourable mention, İzmir',
    '1986 11th Trofeo Raffaello, fifth prize, Milan',
    '1987 3rd Talens Painting Competition, Grand Talens Award, Istanbul',
    '1987 13th Trofeo Dürer, third prize, Milan',
    '1988 Gülhane Sanat original print competition, honourable mention, Istanbul',
    '1990 Sanat Çevresi achievement plaque',
  ],
  tr: [
    '1973 Vakko Desen ve Sanat Yarışması, Mansiyon, İstanbul',
    '1974 Sheraton Otelleri Sanat Yarışması, Mansiyon, İstanbul',
    '1975 Ankara Sanat Dergisi Ödüllü Sanat Yarışması, Mansiyon, Ankara',
    '1976 UFACSI Uluslararası Kadın Sanatçılar, Clermont-Ferrand, Büyük Ödül (Türk grubu ile), Fransa',
    '1977 UFACSI Uluslararası Kadın Sanatçılar, Charleroi, Talens Yetenek Ödülü, Belçika',
    '1981 UFACSI Uluslararası Kadın Sanatçılar, Clermont-Ferrand ve Vichy, Jüri Özel Ödülü, Fransa',
    '1983 Viking Kağıt Özgün Baskı Yarışması, Mansiyon, İzmir',
    '1986 11. Trofeo Raffaello, Beşincilik Ödülü, Milano',
    '1987 3. Talens Resim Yarışması, Büyük Talens Ödülü, İstanbul',
    '1987 13. Trofeo Dürer, Üçüncülük Ödülü, Milano',
    '1988 Gülhane Sanat Özgün Baskı Yarışması, Mansiyon, İstanbul',
    '1990 Sanat Çevresi Başarı Plaketi',
  ],
};

const collections = {
  en: [
    'National Library, Ankara', 'Museum of Painting and Sculpture, Istanbul', 'Ministry of Culture, Turkey',
    'Turkish House, New York', 'Bureau for Artistic Exhibitions, Kraków', 'Ukrainian Contemporary Art Museum, Ivano-Frankivsk',
    'Fredrikstad contemporary graphic arts collection, Norway', 'Turkish Embassy, Lisbon', 'Bayreuth City Museum',
    'Münster City Hall', 'Rupertinum graphic collection, Salzburg',
  ],
  tr: [
    'Milli Kütüphane, Ankara', 'Resim ve Heykel Müzesi, İstanbul', 'Kültür Bakanlığı',
    'Türk Evi, New York', 'Sanat Sergileri Bürosu, Krakov', 'Ukrayna Çağdaş Sanat Müzesi, İvano-Frankivsk',
    'Fredrikstad çağdaş grafik sanatlar koleksiyonu, Norveç', 'Lizbon Türk Büyükelçiliği', 'Bayreuth Şehir Müzesi',
    'Münster Belediye Binası', 'Rupertinum Grafik Koleksiyonu, Salzburg',
  ],
};

const listLabels = {
  en: { awards: 'Awards', collections: 'Public collections' },
  tr: { awards: 'Ödüller', collections: 'Kamu koleksiyonları' },
};

export default function Timeline() {
  const { lang, t } = useLanguage();
  const events = timelineData[lang];
  const labels = listLabels[lang];

  return (
    <section id="timeline" className="py-20 md:py-28">
      <div className="container max-w-4xl">
        <h2
          className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] text-center mb-16"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t.timeline.title}
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[60px] md:left-[80px] top-0 bottom-0 w-px bg-[var(--color-light-gray)]" />

          <div className="space-y-8">
            {events.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 md:gap-6">
                {/* Year */}
                <div
                  className="w-[52px] md:w-[68px] text-right shrink-0 text-sm md:text-base font-bold text-[var(--color-gold)]"
                  style={{ fontFamily: 'var(--font-ui)' }}
                >
                  {item.year}
                </div>

                {/* Dot */}
                <div className="relative shrink-0">
                  <div className="w-3 h-3 rounded-full bg-[var(--color-deep-blue)] border-2 border-[var(--color-cream)] shadow-sm mt-1.5" />
                </div>

                {/* Event text */}
                <p
                  className="text-[var(--color-charcoal)] text-sm md:text-base leading-relaxed pt-0.5"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {item.event}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mt-20">
          {([['awards', awards[lang]], ['collections', collections[lang]]] as const).map(([key, items]) => (
            <div key={key}>
              <h3
                className="text-xl font-bold text-[var(--color-charcoal)] mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {labels[key]}
              </h3>
              <ul className="space-y-2 text-sm text-[var(--color-charcoal)] leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
