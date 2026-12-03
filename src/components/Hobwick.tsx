import hobwickIcon from '../assets/HobwickIcon.png';

/**
 * A short pointer to Hobwick, the home-inventory app from the same maker. Its own page (public/hobwick/) has the
 * details and the beta sign-up, so this only says what it is and links there.
 */
export default function Hobwick() {
  return (
    <section id="hobwick" className="py-20 bg-zinc-50 text-zinc-900 border-t border-zinc-200">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white border border-zinc-200 rounded-3xl p-8 md:p-10 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <img
            src={hobwickIcon}
            alt="Hobwick app icon"
            width={112}
            height={112}
            className="w-28 h-28 rounded-3xl shadow-md shrink-0"
          />
          <div className="text-center md:text-left">
            <p className="text-sm font-bold uppercase tracking-wide text-zinc-500 mb-2">Also from the maker of Loot Goblin</p>
            <h2 className="text-3xl font-bold mb-3">Hobwick: home inventory for insurance</h2>
            <p className="text-zinc-600 text-lg mb-6">
              Record what you own, room by room, so an insurance claim is easier if the worst happens. Your inventory
              lives on your phone. In beta on iPhone and Android, in English and French.
            </p>
            <a
              href="hobwick/#beta"
              className="inline-flex items-center justify-center px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-2xl transition-all shadow-sm"
            >
              Join the Hobwick beta
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
