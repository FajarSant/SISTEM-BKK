## 🎬 Motion & Animation Improvements - Documentation

### ✨ Apa yang Telah Diperbaharui:

#### 1. **`src/lib/motion-presets.ts`** - NEW
File utilities berisi preset animasi yang smooth dan dapat digunakan kembali:

**Fade & Slide Animations:**
- `fadeInAnimation` - Fade in sederhana
- `fadeInUpAnimation` - Fade in + slide up (Classic entrance)
- `fadeInDownAnimation` - Fade in + slide down
- `fadeInLeftAnimation` - Fade in + slide left
- `fadeInRightAnimation` - Fade in + slide right

**Scale Animations:**
- `scaleInAnimation` - Scale up dengan fade in
- `shimmerAnimation` - Shimmer effect untuk skeleton loaders
- `pulseAnimation` - Pulse effect untuk elements

**Container & Item Animations:**
- `staggerContainerAnimation` - Parent container untuk stagger effect
- `staggerItemAnimation` - Child items dalam stagger container

**Viewport Settings (Scroll Trigger):**
- `viewportSettings` - Standard scroll trigger (10% visibility)
- `viewportSettingsAggressive` - Early trigger (5% visibility)
- `viewportSettingsConservative` - Late trigger (25% visibility)

**Specialized Animations:**
- `navbarAnimation` - Untuk navbar/header
- `heroTitleAnimation` - Untuk hero titles
- `heroSubtitleAnimation` - Untuk hero subtitles
- `heroButtonAnimation` - Untuk hero buttons
- `buttonHoverAnimation` - Button hover effect
- `cardHoverAnimation` - Card hover effect

#### 2. **`src/components/ui/skeleton-loaders.tsx`** (UPDATED)
Semua komponen skeleton sekarang menggunakan:
- ✅ Smooth animations dari motion presets
- ✅ Scroll trigger dengan `whileInView`
- ✅ Viewport settings untuk kontrol trigger
- ✅ Staggered delays yang optimal (0.12s per item)
- ✅ Better easing functions (cubic-bezier)

**Komponen yang diupdate:**
- JobCardSkeleton
- CompanyCardSkeleton
- UserCardSkeleton
- ApplicationCardSkeleton
- StatisticSkeleton
- ListItemSkeleton

#### 3. **`src/app/loading.tsx`** (UPDATED)
Loading page sekarang menggunakan:
- ✅ Preset animasi dari motion-presets
- ✅ Stagger container untuk stats section
- ✅ Stagger container untuk job cards grid
- ✅ Scroll trigger untuk semua sections
- ✅ Smooth transitions antara elements

#### 4. **`src/app/page.tsx`** (UPDATED)
Main page sekarang memiliki akses ke:
- ✅ Semua preset animasi motion
- ✅ Siap untuk scroll-triggered animations
- ✅ Optimized untuk performance

### 🎯 Fitur Utama:

**1. Smooth Easing Functions:**
```typescript
ease: [0.25, 0.46, 0.45, 0.94] // Custom cubic-bezier untuk natural feel
```

**2. Scroll Trigger dengan Viewport Settings:**
```typescript
whileInView="animate"
initial="initial"
viewport={{ once: true, amount: 0.1, margin: "0px 0px -100px 0px" }}
```

**3. Stagger Effect untuk Multiple Items:**
```typescript
staggerContainerAnimation // Parent
staggerItemAnimation      // Children
// Otomatis delay 0.1s antar item dengan 0.2s initial delay
```

**4. Duration & Timing:**
- Fade animations: 0.6s
- Scale animations: 0.6s
- Stagger animations: 0.6s per item
- Shimmer loop: 2s

### 🚀 Cara Menggunakan:

**Basic Scroll Trigger:**
```tsx
import { fadeInUpAnimation, viewportSettings } from '@/lib/motion-presets';

<motion.div
  {...fadeInUpAnimation}
  whileInView="animate"
  initial="initial"
  viewport={viewportSettings}
>
  Content muncul saat scroll
</motion.div>
```

**Stagger Container dengan Items:**
```tsx
import { staggerContainerAnimation, staggerItemAnimation } from '@/lib/motion-presets';

<motion.div {...staggerContainerAnimation}>
  {items.map(item => (
    <motion.div key={item.id} {...staggerItemAnimation}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

**Dengan Custom Delay:**
```tsx
import { fadeInUpAnimation } from '@/lib/motion-presets';

<motion.div
  {...fadeInUpAnimation}
  transition={{
    ...fadeInUpAnimation.transition,
    delay: 0.3,
  }}
  whileInView="animate"
  initial="initial"
  viewport={viewportSettings}
>
  Custom delayed animation
</motion.div>
```

**Hover Effects:**
```tsx
import { buttonHoverAnimation, cardHoverAnimation } from '@/lib/motion-presets';

{/* Button */}
<motion.button {...buttonHoverAnimation}>
  Click me
</motion.button>

{/* Card */}
<motion.div {...cardHoverAnimation}>
  Card content
</motion.div>
```

### 📊 Animasi Flow:

```
User scrolls down
        ↓
Element comes into viewport (amount: 0.1 = 10% visible)
        ↓
whileInView triggers
        ↓
Initial state: opacity: 0, y: 20, scale: 0.9
        ↓
Animate state: opacity: 1, y: 0, scale: 1
        ↓
Duration: 0.6s dengan ease: cubic-bezier(0.25, 0.46, 0.45, 0.94)
        ↓
Once: true (animasi hanya satu kali per element)
        ↓
Smooth, elegant entrance ✨
```

### 🎨 Timing Reference:

| Animation | Duration | Delay | Ease |
|-----------|----------|-------|------|
| Fade In | 0.6s | - | easeOut |
| Fade In Up | 0.6s | - | cubic-bezier |
| Scale In | 0.6s | - | cubic-bezier |
| Stagger Items | 0.6s per item | 0.1s | cubic-bezier |
| Shimmer Loop | 2s | - | easeInOut |
| Pulse | 2s | - | easeInOut |

### ⚙️ Viewport Settings Options:

```typescript
// Standard - Trigger at 10% visibility
viewportSettings = { once: true, amount: 0.1, margin: "0px 0px -100px 0px" }

// Aggressive - Trigger earlier (5% visibility)
viewportSettingsAggressive = { once: true, amount: 0.05, margin: "0px 0px -150px 0px" }

// Conservative - Trigger later (25% visibility)
viewportSettingsConservative = { once: true, amount: 0.25, margin: "0px 0px 0px 0px" }
```

### 💡 Performance Tips:

1. **Gunakan `once: true`** - Animasi hanya sekali, tidak berulang
2. **Optimize `amount` setting** - Jangan terlalu kecil untuk performa lebih baik
3. **Stagger delays** - Gunakan 0.1s untuk natural feel
4. **Reuse presets** - Jangan buat animasi baru, gunakan yang ada
5. **Avoid excessive whileInView** - Setiap motion element dengan whileInView butuh observer

### 🔄 Migration dari Old Animations:

**Before:**
```tsx
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: 0.1 * i, duration: 0.5 }}
```

**After:**
```tsx
{...fadeInUpAnimation}
transition={{...fadeInUpAnimation.transition, delay: 0.1 * i}}
whileInView="animate"
initial="initial"
viewport={viewportSettings}
```

### 📝 Checklist untuk Implementasi:

- [x] Create motion-presets.ts dengan all animations
- [x] Update skeleton-loaders.tsx dengan scroll triggers
- [x] Update loading.tsx dengan stagger containers
- [x] Import motion presets di page.tsx
- [ ] Implement scroll triggers di semua sections di page.tsx
- [ ] Test animations di berbagai device sizes
- [ ] Optimize performance jika diperlukan

### 🐛 Troubleshooting:

**Animasi tidak trigger saat scroll?**
- Check `viewport={{ once: true }}` setting
- Ensure element is inside scrollable container
- Check `amount: 0.1` (10% dari element harus visible)

**Animasi terlalu cepat/lambat?**
- Adjust `duration` di transition
- Modify `ease` function untuk feel yang berbeda

**Shimmer effect tidak smooth?**
- Adjust `duration: 2` menjadi lebih besar/kecil
- Change `opacity` values dalam shimmerAnimation

