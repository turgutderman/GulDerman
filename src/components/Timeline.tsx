import { useLanguage } from '../i18n/LanguageContext';

const timelineData = {
  en: [
    { year: '1942', event: 'Born in Ankara, Turkey' },
    { year: '1962', event: 'Graduated from Arnavutköy American Girls\' College, Istanbul' },
    { year: '1970–75', event: 'Studied engraving & lithography at Salzburg Summer Academy (Austrian scholarship)' },
    { year: '1971', event: 'BA from Istanbul State Academy of Fine Arts, Bedri Rahmi Eyüboğlu workshop' },
    { year: '1977', event: 'Guest artist at Rochester Institute of Technology, Printing Department' },
    { year: '1980', event: 'Returned to Salzburg Summer Academy for lithography' },
    { year: '1981–93', event: 'Guest artist at Salzburg Lithography Workshop (six residencies)' },
    { year: '1982', event: 'Completed PhD in Art History, Istanbul University' },
    { year: '1982–93', event: 'Created serigraphy works at Çamlıca Art House' },
    { year: '1994', event: 'Passed away, leaving a rich legacy of paintings, lithographs, and prints' },
  ],
  tr: [
    { year: '1942', event: 'Ankara\'da doğdu' },
    { year: '1962', event: 'Arnavutköy Amerikan Kız Koleji\'nden mezun oldu' },
    { year: '1970–75', event: 'Avusturya bursu ile Salzburg Yaz Akademisi\'nde gravür ve litografi eğitimi' },
    { year: '1971', event: 'İstanbul Devlet Güzel Sanatlar Akademisi, Bedri Rahmi Eyüboğlu Atölyesi\'nden lisans' },
    { year: '1977', event: 'Rochester Institute of Technology Baskı Bölümü\'nde misafir sanatçı' },
    { year: '1980', event: 'Salzburg Yaz Akademisi\'ne litografi için geri dönüş' },
    { year: '1981–93', event: 'Salzburg Taş Baskı Atölyesi\'nde misafir sanatçı (altı kez)' },
    { year: '1982', event: 'İstanbul Üniversitesi Sanat Tarihi doktora tamamlandı' },
    { year: '1982–93', event: 'Çamlıca Sanat Evi\'nde serigrafi çalışmaları' },
    { year: '1994', event: 'Zengin bir sanat mirası bırakarak vefat etti' },
  ],
};

export default function Timeline() {
  const { lang, t } = useLanguage();
  const events = timelineData[lang];

  return (
    <section id="timeline" className="py-20 md:py-28">
      <div className="container max-w-3xl">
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
      </div>
    </section>
  );
}
