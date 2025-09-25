# 🎨 AI Prompt Gallery - Promptly

AI Prompt Gallery, yaratıcı AI promptlarını keşfetmek, paylaşmak ve organize etmek için tasarlanmış modern bir web platformudur. Kullanıcılar AI ile ürettikleri görselleri ve kullandıkları promptları görüntüleyebilir, keşfedebilir ve ilham alabilir.

## ✨ Özellikler

### 🏠 Ana Sayfa
- Pinterest tarzı responsive grid layout
- AI prompt'ları ve görselleri keşfetme
- Örnek prompt koleksiyonu

### 🔍 Keşfet Sayfası
- Gelişmiş arama ve filtreleme
- Kategori bazlı filtreleme (Digital Art, Nature, Portrait, Architecture, vb.)
- Tag sistemi ile detaylı arama
- Sıralama seçenekleri (En Yeni, En Popüler, En Çok İndirilen)

### 📝 Prompt Detay Sayfası
- Tam prompt metni görüntüleme
- AI çıktı parametreleri
- Yorum sistemi
- Beğeni ve indirme sayaçları
- Yazar bilgileri

### 👤 Profil Sayfası
- Örnek kullanıcı profili
- Prompt koleksiyonu görüntüleme
- Kullanıcı istatistikleri

### ➕ Prompt Oluşturma
- Yeni prompt ekleme formu (demo)
- Görsel yükleme arayüzü
- Kategori ve tag ekleme
- AI çıktı bilgileri

## 🛠️ Teknoloji Stack'i

- **Framework:** Next.js 15.5.4 (App Router)
- **Frontend:** React 19.1.0, TypeScript
- **Styling:** Tailwind CSS 4.0
- **UI Components:** Radix UI, Lucide React
- **Data:** Statik örnek veriler

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 18+ 
- npm, yarn, pnpm veya bun

### Kurulum Adımları

1. **Projeyi klonlayın:**
```bash
git clone <repository-url>
cd ai-prompt-gallery
```

2. **Bağımlılıkları yükleyin:**
```bash
npm install
# veya
yarn install
# veya
pnpm install
```

3. **Geliştirme sunucusunu başlatın:**
```bash
npm run dev
# veya
yarn dev
# veya
pnpm dev
```

4. **Tarayıcınızda açın:**
[http://localhost:3000](http://localhost:3000) adresine gidin.

## 📁 Proje Yapısı

```
src/
├── app/                    # Next.js App Router sayfaları
│   ├── page.tsx           # Ana sayfa
│   ├── explore/           # Keşfet sayfası
│   ├── profile/           # Profil sayfası
│   ├── create/            # Prompt oluşturma sayfası
│   └── prompt/[id]/       # Prompt detay sayfası
├── components/            # Yeniden kullanılabilir bileşenler
│   ├── Header.tsx         # Site başlığı
│   ├── PromptCard.tsx     # Prompt kartı bileşeni
│   └── ui/                # UI bileşenleri
└── lib/                   # Yardımcı fonksiyonlar
```

## 🎯 Kullanım

### Prompt Keşfetme
1. Ana sayfada veya Keşfet sayfasında prompt'ları görüntüleyin
2. Arama çubuğunu kullanarak belirli prompt'ları arayın
3. Kategoriler ve tag'ler ile filtreleme yapın

### Prompt Görüntüleme
1. "Create" sayfasında örnek prompt oluşturma formunu inceleyin
2. Prompt başlığı, açıklaması ve tam prompt metnini görüntüleyin
3. Kategori ve tag'leri keşfedin
4. AI çıktı bilgilerini inceleyin

### Profil İnceleme
1. Profil sayfasında örnek kullanıcı profilini görüntüleyin
2. Prompt koleksiyonlarını keşfedin
3. İstatistikleri inceleyin

## 🔧 Geliştirme Komutları

```bash
# Geliştirme sunucusu
npm run dev

# Production build
npm run build

# Production sunucusu
npm run start

# Linting
npm run lint
```

## 🎨 UI/UX Özellikleri

- **Responsive Design:** Tüm cihazlarda mükemmel görünüm
- **Dark Theme:** Göz dostu koyu tema
- **Modern UI:** Temiz ve minimal tasarım
- **Smooth Animations:** Akıcı geçişler ve animasyonlar
- **Accessibility:** Erişilebilirlik standartlarına uygun

## 🤝 Katkıda Bulunma

1. Projeyi fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 🔗 Faydalı Linkler

- [Next.js Dokümantasyonu](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide React](https://lucide.dev/)

---

**Promptly** ile AI prompt'larınızı keşfedin ve ilham alın! 🚀
