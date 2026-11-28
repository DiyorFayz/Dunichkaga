import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ClayCake } from './ClayElements';
import { sound } from '../utils/audio';
import { Heart, Sparkles, Cake, Image as ImageIcon, ArrowLeft, ArrowRight, Eye, X } from 'lucide-react';

interface WishesHubProps {
  onNext: () => void;
  onBack: () => void;
}

interface WishCardData {
  id: string;
  sender: string;
  relation: string;
  photo: string;
  icon: string;
  bgColor: 'cream' | 'lavender' | 'peach' | 'mint';
  badge: string;
  fullMessage: string;
}

const WISHES_DATA: WishCardData[] = [
  {
    id: 'dad',
    sender: 'Dadamdan',
    relation: 'Otaning cheksiz mehri va mustahkam tayanchi',
    photo: '/images/dad_mom_complex.webp',
    icon: '👨‍👧',
    bgColor: 'cream',
    badge: 'Ota duosi 🤲',
    fullMessage: 'Mening jonim qizim Dunyoxon! Tug\'ilgan kuning muborak bo\'lsin! Sen bizning xonadonimizning quyoshisan. Qalbing doimo shunday toza, beg\'ubor, yuzingdagi tabassum mangu bo\'lsin. O\'qishlaringda va kelajakdagi orzularingda doimo yuksak marralarni zabt etishingga ishonaman. Qadaming oq, omading doimiy bo\'lsin. Dadam sen bilan har doim faxrlanadi!',
  },
  {
    id: 'mom',
    sender: 'Onajoningdan',
    relation: 'Mehr bulog\'i va qalb oftobi',
    photo: '/images/family_table.webp',
    icon: '🌸',
    bgColor: 'lavender',
    badge: 'Ona mehri 💖',
    fullMessage: 'Jonim bolam Dunyoxonim! Sen dunyoga kelgan kuning uyimizga haqiqiy baraka va quvonch kirib kelgan. Qadamlaring oq, umring uzoq va mazmunli bo\'lsin. Har doim shunday odobli, aqlli, hammaga mehr ulashuvchi go\'zal qiz bo\'lib ulg\'ay. Yomon ko\'zlardan, xafagarchiliklardan Yaratganning O\'zi asrasin. Har bir kuning bayramdek o\'tsin!',
  },
  {
    id: 'brother',
    sender: 'Akang Diyorbekdan',
    relation: 'Eng sodiq do\'st va suyukli aka',
    photo: '/images/fountain_brother.webp',
    icon: '👫',
    bgColor: 'peach',
    badge: 'Aka g\'amxo\'rligi 🚀',
    fullMessage: 'Salom mening erka va aqlli singlim Dunyoxon! Senga dunyodagi eng katta baxt, sog\'lik va cheksiz quvonch tilayman! Qanday katta orzularing bo\'lsa, barchasiga yetish. Men doim sening yoningdaman, seni doimo qo\'llab-quvvatlayman va har bir yutug\'ingdan faxrlanaman. Doim shunday quvnoq va samimiy bo\'lib yur!',
  },
  {
    id: 'sabrina',
    sender: 'Opang Sabrinadan',
    relation: 'Mehribon va suyukli opa mehri',
    photo: '/images/cafe_family.webp',
    icon: '👭🌸',
    bgColor: 'mint',
    badge: 'Opa tilagi 💖',
    fullMessage: 'Mening jonim, erka va shirin singilcham Dunyoxon! Tug\'ilgan kuning muborak bo\'lsin! Sen bizning uyimizning cheksiz quvonchisan. Har doim shunday quvnoq, aqlli, chiroyli va odobli qiz bo\'lib ulg\'ay. Qadamlaring doimo oq, orzularing yuksak bo\'lsin. Opang seni har doim yaxshi ko\'radi, doim qo\'llab-quvvatlaydi va sen bilan faxrlanadi! Yana bir bor tavallud ayyoming qutlug\' bo\'lsin, Dunichkam! 💖🌸',
  },
];

// 15 memories with their natural aspect ratio categories
const MEMORIES = [
  {
    id: 1,
    title: 'Milliy libosda nafosat',
    date: 'O\'zbekona go\'zallik 🌺',
    caption: 'Atlas ko\'ylakda chaqnab turgan go\'zal Dunyoxon!',
    img: '/images/national_dress.webp',
    sticker: '🌸',
  },
  {
    id: 2,
    title: 'Ota-ona bag\'rida',
    date: 'Oila mehr-oqibati 🕌',
    caption: 'Dadam va onam bilan muqaddas ziyorat va fayzli onlarda.',
    img: '/images/dad_mom_complex.webp',
    sticker: '👑',
  },
  {
    id: 3,
    title: 'Favvoralar oqshomi',
    date: 'Akasi Diyorbek bilan 🌈',
    caption: 'Shahar chiroqlari va rang-barang favvoralar oldida birgalikda!',
    img: '/images/fountain_brother.webp',
    sticker: '👫',
  },
  {
    id: 4,
    title: 'Samarqand — Registon',
    date: 'Tarixiy sayohat 🏛️',
    caption: 'Qadimiy obidalar fonida unutilmas selfi va tabassum!',
    img: '/images/samarkand_registan.webp',
    sticker: '✨',
  },
  {
    id: 5,
    title: 'Qizil no\'xatli jajji qizaloq',
    date: 'Erka bolalik 🎈',
    caption: 'Kichkintoy Dunyoxonning eng shirin bolalik xotirasi.',
    img: '/images/baby_polkadot.webp',
    sticker: '🍭',
  },
  {
    id: 6,
    title: 'Ko\'zoynakli moda malikasi',
    date: 'Quvnoq bolalik 🎀',
    caption: 'Kamalakdek rangin kamoncha va zamonaviy ko\'zoynakda!',
    img: '/images/sunglasses_bow.webp',
    sticker: '🕶️',
  },
  {
    id: 7,
    title: 'Qishki ertak va qor',
    date: 'Sehrli lahzalar ❄️',
    caption: 'Momiq qor va oppoq qishning quvonchli lahzalari.',
    img: '/images/winter_filter.webp',
    sticker: '☃️',
  },
  {
    id: 8,
    title: 'Ulkan shaxmat maydonida',
    date: 'Aql va donolik ♟️',
    caption: 'Mantiqiy o\'yinlar va yorqin g\'alabalar sari dadil qadam!',
    img: '/images/giant_chess.webp',
    sticker: '🏆',
  },
  {
    id: 9,
    title: 'Kafeda shirin damlar',
    date: 'Oila davrasida 🍔',
    caption: 'Diyorbek va Sabrina bilan kafeda shirinliklar tanovvul qilar ekan.',
    img: '/images/cafe_family.webp',
    sticker: '🍟',
  },
  {
    id: 10,
    title: 'Ice City muz saroyi',
    date: 'Sarguzashtlar diyori 🏰',
    caption: 'Muzli qasrda ertaklardagi malikadek nur sochib turgan payt.',
    img: '/images/ice_city.webp',
    sticker: '⛸️',
  },
  {
    id: 11,
    title: 'Yashil ko\'zlar sehri',
    date: 'Beg\'ubor qalb ✨',
    caption: 'Dunyoxonning sehrli va nurli ko\'zlaridagi samimiyat.',
    img: '/images/eyes_freckles.webp',
    sticker: '💚',
  },
  {
    id: 12,
    title: 'Qaynoq oilaviy dasturxon',
    date: 'Oila baxti 🍲',
    caption: 'Dadam, onam va barcha yaqinlar bir dasturxon atrofida jam!',
    img: '/images/family_table.webp',
    sticker: '❤️',
  },
  {
    id: 13,
    title: 'Do\'stlar bilan quvnoq kun',
    date: 'Bolalik quvonchi 👭',
    caption: 'Hovlida tengdoshlar bilan quvnoq o\'yinlar va baxtli kulgular!',
    img: '/images/friends_outdoor.webp',
    sticker: '🎉',
  },
  {
    id: 14,
    title: 'Aka-singil shaxmatchilar',
    date: 'Zukkolik siri 🧠',
    caption: 'Diyorbek bilan birgalikdagi intellektual bellashuv va mehr.',
    img: '/images/chess_brother.webp',
    sticker: '⭐',
  },
  {
    id: 15,
    title: 'Sehrli va nurli tabassum',
    date: 'Doimiy quvonch 🌸',
    caption: 'Har doim yuzingizdan mana shunday shirin tabassum arimasin!',
    img: '/images/sweet_smile.webp',
    sticker: '💫',
  },
];

export const WishesHub: React.FC<WishesHubProps> = ({ onNext, onBack }) => {
  const [isCakeBlown, setIsCakeBlown] = useState<boolean>(false);
  const [activeMemoryModal, setActiveMemoryModal] = useState<typeof MEMORIES[0] | null>(null);

  const handleCutCake = () => {
    if (isCakeBlown) {
      sound.playPop();
      setIsCakeBlown(false);
      return;
    }

    sound.playBlow();
    setTimeout(() => {
      sound.playApplause();
    }, 400);

    setIsCakeBlown(true);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="py-5 px-3 sm:px-5 max-w-5xl mx-auto flex flex-col gap-8 gpu-accelerated">
      {/* Page Header */}
      <div className="text-center">
        <span className="clay-badge px-3.5 py-1.5 bg-lavender-100 text-purple-900 font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          2-sahifa: Oila Tilaklari va Xotiralar
        </span>
        <h2 className="font-fredoka text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight">
          Yurakdan Chiqqan Samimiy Tilaklar 💌
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm md:text-base text-gray-600 max-w-lg mx-auto">
          Dadam, onam, akang Diyorbek va opang Sabrina tomonidan Dunyoxon uchun maxsus ezgu tilaklar!
        </p>
      </div>

      {/* ALL WISHES CARDS PERMANENTLY OPEN GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {WISHES_DATA.map((wish) => {
          const bgClass = {
            peach: 'clay-card-peach',
            lavender: 'clay-card-lavender',
            mint: 'clay-card-mint',
            cream: 'clay-card-cream',
          }[wish.bgColor];

          return (
            <div
              key={wish.id}
              className={`p-4 sm:p-5 rounded-3xl transition-transform ${bgClass} shadow-md flex flex-col justify-between`}
            >
              <div>
                {/* Header with Photo, Name & Badge */}
                <div className="flex items-center justify-between gap-2.5 pb-3 border-b border-black/5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border-2 border-white shadow-sm shrink-0 bg-white">
                      <img
                        src={wish.photo}
                        alt={wish.sender}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h3 className="font-fredoka text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-1.5">
                        <span>{wish.sender}</span>
                        <span className="text-base">{wish.icon}</span>
                      </h3>
                      <p className="text-[11px] sm:text-xs font-semibold text-gray-500 leading-tight">
                        {wish.relation}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/80 text-gray-700 shadow-sm whitespace-nowrap shrink-0">
                    {wish.badge}
                  </span>
                </div>

                {/* Wish Message */}
                <div className="mt-3.5 text-gray-800 leading-relaxed font-medium bg-white/80 p-3.5 sm:p-4 rounded-2xl shadow-inner border border-white text-xs sm:text-sm">
                  <p className="italic">"{wish.fullMessage}"</p>
                </div>
              </div>

              {/* Heart Sign-off */}
              <div className="mt-3 flex justify-end items-center gap-1 text-[11px] sm:text-xs font-bold text-rose-600 pt-1">
                <Heart className="w-3.5 h-3.5 fill-rose-500" />
                <span>Cheksiz mehr va muhabbat bilan</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Birthday Cake Section */}
      <div className="clay-card p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6 my-1 border-2 border-white shadow-md">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-peach-100 text-rose-700 font-bold text-xs mb-2">
            <Cake className="w-3.5 h-3.5" />
            <span>Virtual Tantanali Marosim</span>
          </div>
          <h3 className="font-fredoka text-xl sm:text-3xl font-bold text-gray-800">
            {isCakeBlown ? "Uraaa! Dunyoxonning Orzulari Ushaldi! 🎉" : "Keling, Shamlarni O'chiramiz! 🎂"}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-600 max-w-md">
            {isCakeBlown
              ? "Qalbda eng ezgu niyatlar qilindi! Olqishlar va quvonch senga hamroh bo'lsin!"
              : "Dilingizda eng ezgu niyatni tuting va quyidagi tugmani bosib virtual tort shamlari va tortni kesing!"}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <button
              onClick={handleCutCake}
              className={`clay-button text-sm sm:text-base px-6 py-3 rounded-full ${
                isCakeBlown ? 'clay-button-mint' : 'clay-button-peach'
              }`}
            >
              <Cake className="w-4 h-4" />
              <span>{isCakeBlown ? "Qayta sham yoqish 🕯️" : "Tortni kesish va shamni o'chirish 🎂"}</span>
            </button>
          </div>
        </div>

        <div className="relative">
          <ClayCake isBlownOut={isCakeBlown} />
        </div>
      </div>

      {/* Mini Memories Gallery - MASONRY LAYOUT WITH ORIGINAL UNCONSTRAINED PHOTO RATIOS */}
      <div className="mt-2">
        <div className="text-center mb-5">
          <h3 className="font-fredoka text-xl sm:text-3xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <ImageIcon className="w-5 h-5 text-rose-500" />
            <span>Dunyoxonning Xotiralar Galereyasi 📸</span>
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Barcha rasmlar to'liq o'zining asl o'lchamida (Kattalashtirish uchun bosing)
          </p>
        </div>

        {/* Masonry Columns: natural height for each card without cropping */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
          {MEMORIES.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                sound.playPop();
                setActiveMemoryModal(item);
              }}
              className="break-inside-avoid mb-4 clay-polaroid p-2.5 sm:p-3 cursor-pointer flex flex-col group active:scale-98 transition-all hover:shadow-lg"
            >
              {/* Photo Container: Natural Aspect Ratio, NO Fixed Height, NO Cropping! */}
              <div className="relative w-full rounded-xl overflow-hidden bg-rose-50/50 border border-white/70 shadow-inner">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-auto block object-contain"
                  loading="lazy"
                />

                {/* Decorative Sticker */}
                <span className="absolute top-2 right-2 text-xl drop-shadow-sm select-none bg-white/85 rounded-full w-8 h-8 flex items-center justify-center shadow-xs">
                  {item.sticker}
                </span>

                {/* Date badge */}
                <span className="absolute bottom-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-xs">
                  {item.date}
                </span>

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/95 p-2 rounded-full text-rose-600 shadow-md">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Polaroid Caption */}
              <div className="pt-2.5 pb-1 px-1">
                <h4 className="font-fredoka text-sm font-bold text-gray-800">{item.title}</h4>
                <p className="text-xs text-gray-500 mt-0.5 font-medium leading-snug">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Memory Preview Modal with 100% Full Uncropped Image */}
      <AnimatePresence>
        {activeMemoryModal && (
          <div
            onClick={() => setActiveMemoryModal(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-5"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="clay-card p-3 sm:p-5 max-w-lg w-full bg-white text-center relative border-3 border-white shadow-2xl max-h-[92vh] flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveMemoryModal(null)}
                className="absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Image Container: Full Aspect Ratio Unconstrained */}
              <div className="flex-1 min-h-0 flex items-center justify-center rounded-2xl overflow-hidden bg-black/5 p-1 relative">
                <img
                  src={activeMemoryModal.img}
                  alt={activeMemoryModal.title}
                  className="max-h-[62vh] sm:max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-md"
                />
                <span className="absolute top-3 left-3 text-2xl select-none bg-white/85 rounded-full w-9 h-9 flex items-center justify-center shadow-md">
                  {activeMemoryModal.sticker}
                </span>
              </div>

              <div className="pt-3 pb-1">
                <h3 className="font-fredoka text-lg sm:text-xl font-bold text-gray-800">{activeMemoryModal.title}</h3>
                <p className="text-[11px] font-bold text-rose-500 uppercase tracking-wider">{activeMemoryModal.date}</p>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-700 leading-relaxed font-medium bg-rose-50/70 p-2.5 rounded-xl border border-rose-100">
                  "{activeMemoryModal.caption}"
                </p>
              </div>

              <button
                onClick={() => setActiveMemoryModal(null)}
                className="clay-button clay-button-peach mt-2 py-2 text-xs sm:text-sm font-bold w-full"
              >
                Yopish ✨
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-rose-100 gap-2">
        <button
          onClick={() => {
            sound.playPop();
            onBack();
          }}
          className="clay-button clay-button-lavender px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Bosh sahifaga</span>
        </button>

        <button
          onClick={() => {
            sound.playPop();
            onNext();
          }}
          className="clay-button clay-button-peach px-5 sm:px-8 py-3 rounded-full text-xs sm:text-base flex items-center gap-2 group"
        >
          <span>Maxsus Sovg'aga</span>
          <span className="text-base sm:text-xl">🎁</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
