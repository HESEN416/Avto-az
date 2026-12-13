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
- Şəkillər tam görünən rejimdə (cover əvəzinə) göstərilir; "Kvadrat / 2 qat" düyməsi ilə rozet çakışmaması nəzərə alınmalıdır (alt boşluq və müqayisə düyməsinin yerləşimi düzəldilib).
- Kataloqda hər avtomobil üçün yalnız modelə uyğun tək ön (front-facing) foto göstərilir; arxa, yan, salon və digər çoxrakurslu şəkillər kataloqdan tamamilə silinib. Thumbnail/qalereya keçid blokları çıxarılıb; kataloqda foto sayı etiketi "8 foto" → "Ön görünüş" olaraq dəyişdirilib.
- Əsas strukturlar: `src/`, `public/`, `package.json`, `styles.css` (rəng palitrası burada).

## Decisions, constraints & rationale

- Görsel yolları `src/data/plate-cars.ts` və əlaqəli data/komponent fayllarında `public/images/` altındakı real, mövcud fayllarla birebir uyğunlaşdırılmalıdır; kırık/əksək görsel qalmamalıdır.
- Kataloqda bütün 76 avtomobil üçün modelə uyğun ön görünüş foto seçilib; kataloq kontekstində lazımsız (arxa/yan/salon) şəkillər istifadədən çıxarılıb — köhnə arxiv şəkilləri data daxilində qorunub (silinmə qadağası pozmamaq şərti ilə).
- "Öz nömrəm" səhifəsinin köhnə asset şəkil yolları saxlanılıb (müvafiq fayllar `public/images`-də mövcuddur).
- Yalnız layihənin normal açılması üçün lazımi asılılıq və yolları yoxlamaq icazəlidir; artıq faylların silinməsi və yenidən yazılması qadağandır.
- npm daxili xətalar səbəbindən layihənin öz lock faylından istifadə üstünlüklüdür.
- Dəyişikliklərdən sonra build + tip yoxlaması + testlər (4 fayl, 24 test) keçirilir; son yoxlamalar uğurludur.
- Preview-də köhnə kontent görünərsə, istifadəçiyə preview pəncərəsini yeniləmək/yenidən başlatmaq tövsiyə olunur.

## Open questions & assumptions

- Şəkil mənbəyi sualı əvvəllər açıq idi (istifadəçi paketi vs stock şəkillər); hazırda ön görünüşlər modelə uyğun quraşdırılıb, lakin şəkillərin real model dəqiqliyi təsdiqlənməyib.
- `public/images`-də çatışmayan real avtomobil fotolarının sonradan istifadəçi tərəfindən əlavə olunub-olunmayacağı bəlli deyil.
- Testlərin məzmunu və əhatə dairəsi hələ incələnməyib.