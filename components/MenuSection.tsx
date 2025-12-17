import React, { useState } from 'react';
import { MENU_ITEMS, PLACEHOLDER_IMG_BASE } from '../constants';
import { MenuCategory, MenuItem } from '../types';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'All'>('All');

  const categories = ['All', ...Object.values(MenuCategory)];

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 px-4 md:px-8 bg-brand-dark relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-secondary/10 via-brand-dark to-brand-dark pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
            <h3 className="text-brand-primary text-sm font-bold tracking-[0.2em] uppercase mb-4">Culinary Masterpieces</h3>
            <h2 className="text-4xl md:text-6xl font-serif text-white font-bold mb-6">Our Exquisite Menu</h2>
            <p className="text-stone-400 max-w-2xl mx-auto text-lg leading-relaxed font-light">
                Indulge in a curated selection of dishes where every ingredient tells a story of heritage, fire, and flavor.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent mx-auto mt-8"></div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat as MenuCategory | 'All')}
                    className={`px-5 py-2.5 rounded-full text-xs md:text-sm tracking-wider uppercase font-bold transition-all duration-300 border 
                        ${activeCategory === cat 
                            ? 'bg-brand-primary border-brand-primary text-white shadow-[0_0_20px_rgba(249,115,22,0.4)] transform scale-105' 
                            : 'bg-stone-900/50 border-stone-800 text-stone-500 hover:text-white hover:border-brand-primary/50 hover:bg-stone-800'}`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
            ))}
        </div>
      </div>
    </section>
  );
};

const MenuCard: React.FC<{ item: MenuItem }> = ({ item }) => {
    // We add 'enhance=true' or similar context if supported by backend, 
    // but mainly relying on the prompt. Added 'nologo' and specific seed.
    const getUrl = (seed: string | number) => 
        `${PLACEHOLDER_IMG_BASE}/${encodeURIComponent(item.imagePrompt)}?width=800&height=600&nologo=true&seed=${seed}&enhance=true`;

    const [imgSrc, setImgSrc] = useState(getUrl(item.id));
    const [retryCount, setRetryCount] = useState(0);

    const handleImageError = () => {
        if (retryCount < 2) {
            // Retry with a random seed to get a different variation or bypass cache issues
            const newSeed = Math.floor(Math.random() * 100000);
            setImgSrc(getUrl(newSeed));
            setRetryCount(prev => prev + 1);
        } else {
            // Fallback to a category-specific static image from Unsplash to ensure visual variety
            const fallbackMap: Record<string, string> = {
                'Soup': "https://images.unsplash.com/photo-1547592166-23acbe3a624b?q=80&w=800&auto=format&fit=crop",
                'Noodles': "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop",
                'Momos': "https://images.unsplash.com/photo-1626804475297-411dbe169c0d?q=80&w=800&auto=format&fit=crop", // Dumplings
                'Rolls': "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop", // Burrito/Roll style
                'Chinese': "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=800&auto=format&fit=crop",
                'Indian Veg': "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?q=80&w=800&auto=format&fit=crop",
                'Indian Non-Veg': "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800&auto=format&fit=crop",
                'Rice & Breads': "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop",
            };
            
            const categoryFallback = fallbackMap[item.category] || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop";
            setImgSrc(categoryFallback);
        }
    };

    return (
        <div className="group bg-stone-900 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-brand-primary/10 transition-all duration-500 hover:-translate-y-2 border border-stone-800 flex flex-col h-full relative">
            <div className="h-72 overflow-hidden relative">
                <div className="absolute inset-0 bg-stone-800 animate-pulse" /> {/* Loading Placeholder */}
                <img 
                    src={imgSrc} 
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 relative z-10"
                    loading="lazy"
                    onError={handleImageError}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-80 z-20"></div>
                
                {/* Badges */}
                <div className="absolute top-4 right-4 z-30 flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg backdrop-blur-md border
                        ${item.isVeg 
                            ? 'bg-green-950/60 text-green-400 border-green-500/30' 
                            : 'bg-red-950/60 text-red-400 border-red-500/30'}`}>
                        {item.isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col relative z-20 -mt-16 mx-3 mb-3 bg-stone-900/90 backdrop-blur-xl rounded-2xl border border-stone-700/50 shadow-xl">
                <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-serif font-bold text-stone-100 group-hover:text-brand-primary transition-colors leading-tight">
                        {item.name}
                    </h4>
                    <span className="text-brand-primary font-bold text-lg whitespace-nowrap ml-2">₹{item.price}</span>
                </div>
                <p className="text-stone-400 text-xs mb-4 line-clamp-2 leading-relaxed tracking-wide">
                    {item.imagePrompt.split(',')[0]}. Prepared with authentic passion.
                </p>
                <div className="mt-auto pt-4 border-t border-stone-800 flex justify-between items-center">
                    <span className="text-[10px] text-stone-500 uppercase tracking-[0.2em] font-bold">{item.category}</span>
                    <button className="w-8 h-8 rounded-full bg-stone-800 text-brand-primary border border-stone-700 hover:bg-brand-primary hover:text-white hover:border-brand-primary flex items-center justify-center transition-all duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default MenuSection;