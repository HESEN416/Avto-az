# Project memory

## Product intent & audience

- Layihə "Avto.az" adlı mövcud avtomobil saytıdır (vite-react).
- Mövcud layihə olduğu kimi saxlanmalıdır — yeni sayt yaratmaq və ya sıfırdan yazmaq qadağandır; səhifə quruluşu, rotalar və işlək komponentlər qorunmalıdır.
- Əsas səhifələr: ana səhifə, kataloq, markalar, müqayisə, "öz nömrəm".

## Brand personality & voice

- Sadə, korporativ və peşəkar avtomobil kataloğu tonu (dizayn qərarından törəyib).

## Visual design & UX direction

- Arzu olunan görünüş: saf ağ (#FFFFFF) zəminlər, real, düz öndən çəkilmiş (front-facing) stüdiyo avtomobil fotoları.
- Qadağan/ardıcıl olmayacaq şeylər: `fallback-car.jpg`, bütün süni/tünd/placeholder avtomobil görselləri, tünd foto overlay-lər, şəkillər üzərində `object-cover` kəsmə və `bg-muted` fonlar (müqayisə kartı da daxil olmaqla), səhifə fonunda dekorativ gradientlər.
- Şəkillər tam görünən rejimdə (cover əvəzinə) göstərilir; "Kvadrat / 2 qat" düyməsi ilə alt/sağ-alt rozet və elementlərin çakışmaması nəzərə alınmalıdır (alt boşluq və müqayisə düyməsinin yerləşimi düzəldilib).
- Əsas strukturlar: `src/`, `public/`, `package.json`, `styles.css` (rəng palitrası burada).

## Decisions, constraints & rationale

- Görsel yolları `src/data/plate-cars.ts` və əlaqəli data/komponent fayllarında `public/images/` altındakı real, mövcud fayllarla birebir uyğunlaşdırılmalıdır; kırık/əksik görsel qalmamalıdır.
- `public/images` daxilində bəzi avtomobil faylları mövcud olmadığından nömrə konstruktorundakı işlək şəkil yolları mövcud asset sistemi ilə saxlanıldı.
- Yalnız layihənin normal açılması üçün lazımi asılılıq və yolları yoxlamaq icazəlidir; artıq faylların silinməsi və yenidən yazılması qadağandır.
- npm daxili xətalar səbəbindən layihənin öz lock faylından istifadə üstünlüklü yanaşmadır.
- Layihə testləri (4 fayl, 24 test) işlək və keçən vəziyyətdədir — dəyişikliklərdən sonra build + test yoxlamaq praktikadır.

## Open questions & assumptions

- `public/images`-də çatışmayan real avtomobil fotolarının istifadəçi tərəfindən əlavə olunub-olunmayacağı bəlli deyil; nömrə konstruktoru hələ köhnə asset yollarını saxlayır.
- Testlərin məzmunu və əhatə dairəsi hələ incələnməyib.