# Project memory

## Product intent & audience

- "Avto.az" adlı mövcud avtomobil kataloq saytı (vite-react).
- Mövcud layihə olduğu kimi saxlanmalıdır — sıfırdan yazmaq qadağandır; səhifə quruluşu, rotalar və işlək komponentlər qorunmalıdır.
- Əsas səhifələr: ana səhifə, kataloq, markalar, müqayisə, "öz nömrəm" (nömrə konstruktoru).
- "Öz nömrəm" səhifəsinin şəkil təyinat məntiqi dəyişikliklərdən kənarda saxlanılır — yalnız kataloq/markalar/ana səhifə şəkillərinə toxunulur (model əlaqələri ayrıca qorunur).

## Brand personality & voice

- Sadə, korporativ, peşəkar avtomobil kataloğu tonu.

## Visual design & UX direction

- Vizual standart: təmiz ağ (#FFFFFF) fonlu, düz öndən çəkilmiş (front-facing) real stüdiyo avtomobil fotoları, təbii kölgələr; kənar mənzərə, qarışıq fon, AI görüntü, su nişanı qadağandır.
- Qadağan: `fallback-car.jpg` (layihədən tam təmizlənib), bütün süni/tünd/placeholder/arxa görünüşlü görsellər, tünd foto overlay-lər, `object-cover` kəsmə və `bg-muted` fonlar (müqayisə kartı daxil), səhifə fonunda dekorativ gradientlər, hər modelə eyni fallback şəklinin düşməsi.
- Ehtiyat (fallback) şəkil məntiqi tamamilə silinib — ehtiyat şəkil heç vaxt modelin əsas fotosunu əvəz etmir.
- Şəkillər tam görünən rejimdə göstərilir; "Kvadrat / 2 qat" rozet çakışması düzəldilib (alt boşluq və müqayisə düyməsinin yerləşimi).
- Kataloqda hər avtomobil üçün yalnız modelə uyğun tək ön foto; arxa/yan/salon çoxrakurslu şəkillər kataloqdan silinib, thumbnail/qalereya keçidləri çıxarılıb, foto etiketi "Ön görünüş"dir.
- Əsas strukturlar: `src/`, `public/`, `package.json`, `styles.css` (rəng palitrası burada).

## Decisions, constraints & rationale

- Şəkil yolları `src/data/plate-cars.ts`, `src/assets/plate-cars/` və `public/images/plate-cars/` ilə birebir uyğunlaşdırılmalıdır; model seçiləndə həmin modelin öz ağ fonlu ön görünüşü yüklənməlidir, kırık/əksək görsel qalmamalıdır, build-də şəkil problemi olmamalıdır.
- Kataloqun bütün 76 avtomobili üçün modelə uyğun ön görünüş seçilib; lazımsız şəkillər istifadədən çıxarılıb, köhnə arxiv şəkilləri data daxilində qorunub (silinmə qadağası pozmamaq şərti ilə).
- "Öz nömrəm" səhifəsinin köhnə asset şəkil yolları saxlanılıb.
- Yalnız layihənin açılması üçün lazımi asılılıq/yol yoxlamasına icazə var; artıq faylların silinməsi və yenidən yazılması qadağandır.
- npm daxili xətalar səbəbindən layihənin öz lock faylı üstünlüklüdür.
- Dəyişikliklərdən sonra build + tip yoxlaması + testlər (4 fayl, 24 test) keçirilir; son yoxlamalar uğurludur.
- Preview-də köhnə kontent görünərsə, preview pəncərəsini yeniləmək/yenidən başlatmaq tövsiyə olunur.

## Open questions & assumptions

- Şəkillərin real model dəqiqliyi (hər foto həqiqətən həmin modeldir?) təsdiqlənməyib.
- `public/images`-də çatışmayan real fotoların sonradan istifadəçi tərəfindən əlavə olunub-olunmayacağı bəlli deyil.
- Testlərin məzmunu və əhatə dairəsi hələ incələnməyib.