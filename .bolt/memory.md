# Project memory

## Product intent & audience

- Layihə "Avto.az" adlı mövcud avtomobil saytıdır (vite-react).
- İstifadəçi açıq şəkildə istəyir: mövcud layihə olduğu kimi saxlanmalıdır — yeni sayt yaratmaq və ya sıfırdan yazmaq qadağandır.
- Əsas səhifələr: ana səhifə, kataloq, markalar, müqayisə, "öz nömrəm".

## Brand personality & voice

- (Hələ müəyyən edilməyib — mövcud layihənin tonu saxlanılır, dəyişdirilmir.)

## Visual design & UX direction

- Mövcud dizayn və struktur referans nöqtəsidir; dəyişiklik lazım olsa mövcud fayllar üzərində minimal edilir.
- Əsas strukturlar: `src/`, `public/`, `package.json`, `styles.css`.

## Decisions, constraints & rationale

- Yalnız layihənin normal açılması üçün lazımi asılılıq və yolları yoxlamaq icazəlidir; artıq faylların silinməsi və yenidən yazılması qadağandır.
- Quraşdırma zamanı npm-də daxili xəta çıxdığı üçün layihənin öz lock faylından istifadə etmək seçildi — bu, gələcək quraşdırmalarda da üstünlüklü yanaşmadır.
- Layihənin öz testləri (4 fayl, 24 test) işlək və keçən vəziyyətdədir — dəyişikliklərdən sonra testləri yoxlamaq yaxşı praktikadır.
- Qurulma uğurla keçir; önizləmə işlək vəziyyətdədir.

## Open questions & assumptions

- İstifadəçinin layihəyə gələcək dəyişikliklər (yeni funksionallıq, dizayn yeniləmələri) əlavə edib-etməyəcəyi hələ bəlli deyil.
- Testlərin məzmunu və əhatə dairəsi hələ incələnməyib.