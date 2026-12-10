# Project memory

## Product intent & audience

- Layihə "Avto.az" adlı mövcud avtomobil saytıdır (vite-react).
- Mövcud layihə olduğu kimi saxlanmalıdır — yeni sayt yaratmaq və ya sıfırdan yazmaq qadağandır; səhifə quruluşu, rotalar və işlək komponentlər qorunmalıdır.
- Əsas səhifələr: ana səhifə, kataloq, markalar, müqayisə, "öz nömrəm".
- "Öz nömrəm" (nömrə konstruktoru) səhifəsinin şəkil təyinat məntiqi dəyişikliklərdən kənar saxlanılmalıdır — yalnız kataloq/markalar/ana səhifə şəkillərinə toxunulur.

## Brand personality & voice

- Sadə, korporativ və peşəkar avtomobil kataloğu tonu.

## Visual design & UX direction

- Arzu olunan görünüş: saf ağ (#FFFFFF) zəmin, real, düz öndən çəkilmiş (front-facing) stüdiyo avtomobil fotoları, təbii kölgələr.
- Qadağan: `fallback-car.jpg`, bütün süni/tünd/placeholder/arxa görünüşlü avtomobil görselləri, tünd foto overlay-lər, şəkillər üzərində `object-cover` kəsmə və `bg-muted` fonlar (müqayisə kartı daxil), səhifə fonunda dekorativ gradientlər.
- Şəkillər tam görünən rejimdə (cover əvəzinə) göstərilir; "Kvadrat / 2 qat" düyməsi ilə alt/sağ-alt rozet çakışmaması nəzərə alınmalıdır (alt boşluq və müqayisə düyməsinin yerləşimi düzəldilib).
- Əsas strukturlar: `src/`, `public/`, `package.json`, `styles.css` (rəng palitrası burada).

## Decisions, constraints & rationale

- Görsel yolları `src/data/plate-cars.ts` və əlaqəli data/komponent fayllarında `public/images/` altındakı real, mövcud fayllarla birebir uyğunlaşdırılmalıdır; kırık/əksək görsel qalmamalıdır.
- `public/images` daxilində 76 avtomobil modeli üçün real stüdiyo şəkilləri yoxdur (yalnız `fallback-car.jpg` var) — modelə uyğun şəkil paketi istifadçi tərəfindən təmin olunmalıdır və ya marka/bədən tipinə uyğun stock şəkillər (məs. Pexels) istifadə oluna bilər; stock variantında dəqiq nəsil/model uyğunluğu zəmanətli deyil.
- İstifadçi nümunə şəkillər göndərib; onları bütün modellərə tətbiq etmək uyğunsuzluq yaradacağı üçün qəbul edilməyib — hər modelə uyğun fərqli şəkillər lazımdır.
- "Öz nömrəm" səhifəsinin köhnə asset şəkil yolları saxlanılıb (müvafiq bəzi fayllar `public/images`-də mövcuddur).
- Yalnız layihənin normal açılması üçün lazımi asılılıq və yolları yoxlamaq icazəlidir; artıq faylların silinməsi və yenidən yazılması qadağandır.
- npm daxili xətalar səbəbindən layihənin öz lock faylından istifadə üstünlüklüdür.
- Testlər (4 fayl, 24 test) keçən vəziyyətdədir — dəyişikliklərdən sonra build + test yoxlamaq praktikadır.

## Open questions & assumptions

- İstifadçi modelə uyğun real stüdiyo şəkil paketi təmin edəcək, yoxsa stock şəkillərlə (dəqiq model uyğunluğu olmadan) razılaşacaq — gözləmədədir.
- `public/images`-də çatışmayan real avtomobil fotolarının sonradan istifadəçi tərəfindən əlavə olunub-olunmayacağı bəlli deyil.
- Testlərin məzmunu və əhatə dairəsi hələ incələnməyib.