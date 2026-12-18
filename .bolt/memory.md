# Project memory

## Product intent & audience

- "Avto.az" — mövcud avtomobil kataloq saytı (vite-react). Layihə olduğu kimi saxlanmalıdır; sıfırdan yazmaq, səhifə quruluşunu/rotaları/işlək komponentləri pozmamaq.
- Əsas səhifələr: ana səhifə, kataloq, markalar, müqayisə, "öz nömrəm" (nömrə konstruktoru), admin panel (menyuda **Admin** bölməsi).
- Admin panel: kataloq, markalar və nömrə konstruktoru üzrə statistikalar, yeni modellər, axtarış, sürətli keçidlər. Login/auth istənilməyib.
- "Öz nömrəm" səhifəsinin şəkil təyinat məntiqi və köhnə asset yolları dəyişikliklərdən kənardır.

## Brand personality & voice

- Sadə, korporativ, peşəkar avtomobil kataloğu tonu.

## Visual design & UX direction

- Vizual standart: təmiz ağ (#FFFFFF) fonlu, düz öndən çəkilmiş real stüdiyo avtomobil fotoları, təbii kölgələr; kənar mənzərə, qarışıq fon, AI görüntü, su nişanı qadağandır.
- Qadağan: `fallback-car.jpg` (tam təmizlənib), bütün süni/tünd/placeholder/arxa görünüşlü görsellər, tünd overlay-lər, `object-cover` kəsmə və `bg-muted` fonlar (müqayisə kartı daxil), fon gradientləri, bütün modellərə eyni fallback şəkli.
- Ehtiyat (fallback) şəkil məntiqi tamamilə silinib; ehtiyat şəkil modelin əsas fotosunu heç vaxt əvəz etmir.
- Kataloqda hər avtomobil üçün yalnız modelə uyğun tək ön foto ("Ön görünüş" etiketi); thumbnail/qalereya keçidləri çıxarılıb.
- Əsas strukturlar: `src/`, `public/`, `package.json`, `styles.css` (rəng palitrası burada).

## Decisions, constraints & rationale

- Şəkil yolları `src/data/plate-cars.ts`, `src/assets/plate-cars/` və `public/images/plate-cars/` ilə birebir uyğun olmalıdır; build-də kırık şəkil qalmamalıdır. Boşluqlu fayl adları `%20` ilə referans edilir.
- Kataloq fotoları istifadəçi ZIP arxivlərlə hissə-hissə göndərilir; yalnız uyğun modeli olan, düz ön görünüşlü fotolar bağlanır (nümunə: RS6 kataloqda yoxdur; "bmw-5-series.jpg" əslində Porsche 911 idi — bağlanmadı).
- Bağlanmış modellər: Audi A4 B9, A6 C8, BMW 5 Series F10/E34/E39/G60, i5 G60, 3 Series E30/E46/G20, Mercedes W140/G463/W123/W124/W211 (hamısı düz ön görünüşlü, ağ fonlu).
- Kataloqda 5 Series G60 dublikatı aradan qaldırılıb: benzinli 520i çıxarıldı, elektrikli i5 G60 saxlanılıb.
- 3 Lada modeli həm kataloqa, həm "Öz nömrəm"-ə əlavə edilib: Lada Samara VAZ-2114, Lada Granta VAZ-2190, Lada Priora VAZ-2170. Şəkillər üçün hazırda Wikimedia ön şəkillərindən istifadə olunur (istifadəçi şəkilləri ayrıca fayl kimi düşməyib).
- Köhnə arxiv şəkilləri data daxilində qorunur (silinmə qadağası); lazımsız şəkillər istifadədən çıxarılır.
- Yalnız layihənin açılması üçün lazımlı asılılıq/yol yoxlamasına icazə var; artıq faylların silinməsi/yenidən yazılması qadağandır.
- npm daxili xətalar səbəbindən layihənin öz lock faylı üstünlüklüdür.
- Dev önizləmə ilişməsinin səbəbi xüsusi `src/server.ts` SSR wrapper girişinə yönləndirmə idi; çıxarıldı, standart TanStack axını bərpa edilib. SSR wrapper-i yenidən əlavə etməmək üstünlüklüdür.
- Dəyişikliklərdən sonra build + tip yoxlaması + testlər (4 fayl, 24 test) keçirilir; Lada modelləri əlavə olunanda testlər yeni saylara uyğunlaşdırılıb və 24/24 keçir. Preview-də köhnə kontent görünərsə pəncərəni yeniləmək tövsiyə olunur.

## Open questions & assumptions

- Lada modellərinin real stüdiyo fotoları ilə əvəz edilməsi açıqdır (hazırkı şəkillər Wikimedia mənbəlidir).
- Admin panel üçün giriş/auth sisteminin lazım olub-olmaması açıqdır.
- Bütün modellərin real ön fotosu hələ yığılmayıb; istifadəçi ZIP-lərlə davam edəcək.
- Testlərin məzmunu və əhatə dairəsi incələnməyib.