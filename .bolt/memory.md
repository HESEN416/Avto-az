# Project memory

## Product intent & audience

- "Avto.az" — mövcud avtomobil kataloq saytı (vite-react). Layihə olduğu kimi saxlanmalıdır; sıfırdan yazmaq, səhifə quruluşunu/rotaları/işlək komponentləri pozmamaq.
- Əsas səhifələr: ana səhifə, kataloq, markalar, müqayisə, "öz nömrəm" (nömrə konstruktoru).
- "Öz nömrəm" səhifəsinin şəkil təyinat məntiqi və köhnə asset yolları dəyişikliklərdən kənardır — yalnız kataloq/markalar/ana səhifə şəkillərinə toxunulur.

## Brand personality & voice

- Sadə, korporativ, peşəkar avtomobil kataloğu tonu.

## Visual design & UX direction

- Vizual standart: təmiz ağ (#FFFFFF) fonlu, düz öndən çəkilmiş real stüdiyo avtomobil fotoları, təbii kölgələr; kənar mənzərə, qarışıq fon, AI görüntü, su nişanı qadağandır.
- Qadağan: `fallback-car.jpg` (tam təmizlənib), bütün süni/tünd/placeholder/arxa görünüşlü görsellər, tünd overlay-lər, `object-cover` kəsmə və `bg-muted` fonlar (müqayisə kartı daxil), fon gradientləri, bütün modellərə eyni fallback şəkli.
- Ehtiyat (fallback) şəkil məntiqi tamamilə silinib; ehtiyat şəkil modelin əsas fotosunu heç vaxt əvəz etmir.
- Şəkillər tam görünən rejimdə göstərilir; "Kvadrat / 2 qat" rozet çakışması düzəldilib.
- Kataloqda hər avtomobil üçün yalnız modelə uyğun tək ön foto; çoxrakurslu şəkillər və thumbnail/qalereya keçidləri çıxarılıb, foto etiketi "Ön görünüş".
- Əsas strukturlar: `src/`, `public/`, `package.json`, `styles.css` (rəng palitrası burada).

## Decisions, constraints & rationale

- Şəkil yolları `src/data/plate-cars.ts`, `src/assets/plate-cars/` və `public/images/plate-cars/` ilə birebir uyğun olmalıdır; build-də kırık şəkil qalmamalıdır.
- Kataloqun 76 avtomobili üçün modelə uyğun ön görünüş prosesi gedir: istifadəçi ZIP arxivlərlə real fotoları hissə-hissə göndərir; hər partiya modelə uyğunlaşdırılaraq kataloqa bağlanır.
- Yalnız uyğun modeli olan, düz ön görünüşlü fotolar bağlanır; uyğun modeli olmayan və ya məzmunu fərqli foto səhv modelə tətbiq edilmir (nümunə: RS6 kataloqda yoxdur; "bmw-5-series.jpg" əslində Porsche 911 idi — bağlanmadı).
- Son bağlanan partiyalar: Audi A4 B9, Audi A6 C8, BMW 5 Series F10; Mercedes W140, G463, W123, W124, W211; BMW 5 Series E34, BMW 3 Series E30, BMW 5 Series E39, BMW i5 G60, BMW 3 Series E46 (hamısı düz ön görünüşlü, ağ fonlu).
- Köhnə arxiv şəkilləri data daxilində qorunur (silinmə qadağası pozmamaq şərti ilə); lazımsız şəkillər istifadədən çıxarılır.
- Yalnız layihənin açılması üçün lazımlı asılılıq/yol yoxlamasına icazə var; artıq faylların silinməsi/yenidən yazılması qadağandır.
- npm daxili xətalar səbəbindən layihənin öz lock faylı üstünlüklüdür.
- Dev önizləmə ilişməsinin səbəbi xüsusi `src/server.ts` SSR wrapper girişinə yönləndirmə idi; bu yönləndirmə çıxarıldı və layihə standart TanStack giriş/önizləmə axınına qaytarıldı. Xüsusi SSR wrapper-i yenidən əlavə etməmək üstünlüklüdür.
- Dəyişikliklərdən sonra build + tip yoxlaması + testlər (4 fayl, 24 test) keçirilir; preview-də köhnə kontent/xəta görünərsə pəncərəni yeniləmək və ya bağlayıb yenidən açmaq tövsiyə olunur.

## Open questions & assumptions

- Şəkillərin real model dəqiqliyi hər partiyada manual yoxlanılır; bütün 76 modelin real fotosu hələ yığılmayıb (istifadəçi hissəli ZIP-lərlə davam edəcək).
- `public/images`-də çatışmayan real fotoların tam təminatı hələ açıqdır.
- Testlərin məzmunu və əhatə dairəsi incələnməyib.