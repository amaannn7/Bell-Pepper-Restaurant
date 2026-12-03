"""
Builds prisma/seed-data/menu.json from the Bell Pepper menu board, transcribed by hand.

Source: photo of the menu board inside the restaurant (Google Maps, April 2026), supplied by the
owner on 3 Dec 2026. English and Arabic names are as printed on the board; prices are in SAR.
The board's own headings are Hot Beverages, Breakfast, Lunch, Sandwich and Snacks; the long Lunch
list is split into smaller groups here so the menu is easier to browse.

Left unpriced (shown as "price on request" until set in the admin):
- Beef Curry, Beef Masala, Beef Fry: the printed prices are overwritten by hand and not legible.
- Unniyappam: the price is hidden in the photo.
Handwritten price changes that are legible were used (Poori Set 5, Beef Chilly 15, Beef Dry Fry 15,
Mutton Masala 17, Mutton Curry 13). The Lunch list continues below the edge of the photo; those rows
are not included. The board's calorie column is too small to read, so calories are left empty.

Run: python3 scripts/menu/build-menu.py
"""
import json
import re
from pathlib import Path

SOURCE = "Menu board in the restaurant (photo, Apr 2026, supplied by the owner 3 Dec 2026)"

# (slug, English, Arabic, items); item = (English, Arabic, price) or (English, Arabic, [(size EN, size AR, price), ...])
MENU = [
    ("hot-beverages", "Hot Beverages", "المشروبات الساخنة", [
        ("Tea", "شاي", 1.5),
        ("Coffee", "قهوة", 2),
        ("Horlicks", "هورليكس", 3),
        ("Boost", "تعزيز", 3),
    ]),
    ("breakfast", "Breakfast", "الفطور", [
        ("Porotta", "بوروتا", 1),
        ("Pathiri", "باتيري", 3),
        ("Appam", "ابام", 4),
        ("Idiyappam", "إيديابام", 4),
        ("Idli", "إدلي", 4),
        ("Dosa", "دوسة", 4),
        ("Masala Dosa", "ماسالا دوسة", 6),
        ("Ghee Roast", "سمن مشوي", 6),
        ("Poori Set", "مجموعة بوري", 5),
        ("Chappathi", "تشاباتي", 2),
        ("Puttu", "بوتو", 3),
        ("Egg Curry", "كاري البيض", 3),
        ("Egg Roast", "بيض مشوي", 3),
        ("Alu Baji", "آلو باجي", 3),
        ("Chana", "شانا", 3),
        ("Moong Dal", "مونج دال", 3),
        ("Green Peas", "البازلاء الخضراء", 3),
        ("Veg Mix", "مزيج الخضار", 3),
        ("Chicken Liver", "كبد الدجاج", 5),
        ("Keema", "كيما", 3),
        ("Fish Curry", "كاري السمك", 7),
        ("Uppma", "أوبما", 3),
    ]),
    ("rice-biriyani", "Meals, Rice & Biriyani", "الوجبات والأرز والبرياني", [
        ("Meals", "وجبات", 8),
        ("Ghee Rice", "أرز بالسمن", 8),
        ("Chicken Biriyani", "برياني دجاج", 13),
        ("Beef Biriyani", "برياني لحم بقري", 14),
        ("Mutton Biriyani", "برياني لحم ضأن", 16),
        ("Fish Biriyani", "برياني سمك", 16),
    ]),
    ("chicken", "Chicken", "الدجاج", [
        ("Chicken Masala", "دجاج ماسالا", 14),
        ("Chicken Kuruma", "دجاج كوروما", 14),
        ("Chicken Parattu", "دجاج باراتو", 14),
        ("Chicken 65", "دجاج ٦٥", 12),
        ("Chicken Garlic", "دجاج بالثوم", 14),
        ("Chicken Ginger", "دجاج بالزنجبيل", 14),
        ("Chicken Pepper", "دجاج بالفلفل", 14),
        ("Butter Chicken", "دجاج بالزبدة", 14),
        ("Chicken Chilly", "دجاج بالفلفل الحار", 14),
        ("Chicken Manjoori", "دجاج مانجوري", 14),
        ("Chicken Roast", "دجاج مشوي", 14),
    ]),
    ("beef-mutton", "Beef & Mutton", "لحم البقر والضأن", [
        ("Beef Curry", "كاري لحم بقري", None),
        ("Beef Masala", "لحم ماسالا", None),
        ("Beef Fry", "لحم بقري مقلي", None),
        ("Beef Chilly", "لحم بقري حار", 15),
        ("Beef Dry Fry", "لحم بقري مقلي جاف", 15),
        ("Mutton Masala", "لحم ضأن ماسالا", 17),
        ("Mutton Curry", "لحم ضأن بالكاري", 13),
    ]),
    ("seafood", "Fish & Seafood", "الأسماك والمأكولات البحرية", [
        ("Fish Head", "رأس السمكة", 10),
        ("Fish Curry", "كاري السمك", 7),
        ("Fish Fry", "مقلي السمك", [("Small", "صغير", 3), ("Medium", "وسط", 6), ("Large", "كبير", 8)]),
        ("Fish Masala", "سمك ماسالا", [("Small", "صغير", 10), ("Medium", "وسط", 14), ("Large", "كبير", 18)]),
        ("Squid Masala", "الحبار ماسالا", 14),
        ("Prawn Masala", "روبيان ماسالا", 14),
    ]),
    ("camel-rabbit-duck", "Camel, Rabbit & Duck", "الجمل والأرنب والبط", [
        ("Camel Masala", "الجمل ماسالا", 12),
        ("Rabbit Masala", "أرنب ماسالا", 14),
        ("Duck Roast", "مشوي البط", 14),
    ]),
    ("vegetarian", "Vegetarian", "الأطباق النباتية", [
        ("Veg Kuruma", "كورما نباتي", 5),
        ("Chana Masala", "شانا ماسالا", 5),
        ("Green Peace Masala", "السلام الأخضر ماسالا", 5),
        ("Gravy", "المرق", 2),
        ("Paneer Butter Masala", "بانير زبدة ماسالا", 12),
        ("Paneer Chilly", "بانير تشيلي", 12),
        ("Gopi Chilly", "جوبي تشيلي", 10),
        ("Gopi Masala", "جوبي ماسالا", 10),
    ]),
    ("fried-rice-noodles", "Fried Rice & Noodles", "الأرز المقلي والنودلز", [
        ("Fried Rice Veg", "أرز مقلي بالخضار", 12),
        ("Fried Rice Chicken", "دجاج أرز مقلي", 13),
        ("Fried Rice Beef", "لحم البقر الأرز المقلي", 14),
        ("Fried Rice Mutton", "لحم ضأن أرز مقلي", 14),
        ("Fried Rice Egg", "بيضة أرز مقلي", 13),
        ("Fried Rice Mix", "مزيج الأرز المقلي", 14),
        ("Schezwan Fried Rice", "أرز شيزوان مقلي", 14),
        ("Noodles Chicken", "نودلز دجاج", 13),
        ("Noodles Beef", "نودلز لحم", 14),
        ("Noodles Mutton", "نودلز لحم ضأن", 14),
        ("Noodles Egg", "بيضة نودلز", 13),
        ("Noodles Veg", "نودلز نباتية", 12),
        ("Noodles Mix", "مزيج الشعرية", 14),
    ]),
    ("kothu-porotta", "Kothu Porotta", "كوتو بوروتا", [
        ("Kothu Porotta Chicken", "دجاج كوتو بوروتا", 15),
        ("Kothu Porotta Beef", "لحم البقر كوتو بوروتا", 15),
        ("Kothu Porotta Mutton", "لحم ضأن كوتو بوروتا", 15),
        ("Kothu Porotta Mix", "مزيج كوتو بوروتا", 15),
        ("Kothu Porotta Egg", "بيضة كوتو بوروتا", 10),
    ]),
    ("sandwich", "Sandwich", "الساندويتش", [
        ("Egg Porotta", "بيض بوروتا", 3),
        ("Shuk Shuka Jubin", "شوك شوكا جوبين", 3),
        ("Porotta Jubin", "بوروتا جوبين", 2),
        ("Egg Porotta Jubin", "بيضة بوروتا جوبين", 4),
    ]),
    ("snacks", "Snacks", "الوجبات الخفيفة", [
        ("Banana Fry", "الموز فراي", 2),
        ("Egg Vada", "بيض فادا", 1),
        ("Vada", "فادا", 1),
        ("Ulli Vada", "أولي فادا", 1),
        ("Parippu Vada", "باريبو فادا", 1),
        ("Chicken Roll", "رول دجاج", 2),
        ("Elanchi", "إلانشي", 2),
        ("Elayada", "العيادة", 2),
        ("Sugeen", "سوجين", 1),
        ("Neyyappam", "نيبابام", 1),
        ("Unniyappam", "أونيبابام", None),
    ]),
]


def slugify(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def halalas(p):
    return None if p is None else round(p * 100)


# Representative stock photos (scripts/assets/stock-images.mjs, credits in docs/photo-credits.md):
# a dish gets one when public/images/menu/<slug>.webp exists.
PHOTOS = Path(__file__).resolve().parents[2] / "public" / "images" / "menu"

categories, items, seen = [], [], set()
for ci, (cslug, cen, car, dishes) in enumerate(MENU):
    categories.append({"slug": cslug, "nameEn": cen, "nameAr": car, "descriptionEn": "", "descriptionAr": "", "sortOrder": ci})
    for ii, (en, ar, price) in enumerate(dishes):
        slug = slugify(en)
        if slug in seen:  # e.g. Fish Curry is on both the breakfast and the lunch list
            slug = f"{slug}-{cslug}"
        seen.add(slug)
        sizes = price if isinstance(price, list) else [("", "", price)]
        items.append({
            "slug": slug,
            "category": cslug,
            "nameEn": en,
            "nameAr": ar,
            "descriptionEn": "",
            "descriptionAr": "",
            "imageUrl": f"/images/menu/{slug}.webp" if (PHOTOS / f"{slug}.webp").exists() else None,
            "cutoutUrl": None,
            "cutoutWhole": False,
            "isFeatured": False,
            "isPopular": False,
            "isAvailable": True,
            "sortOrder": ii,
            "source": SOURCE,
            "variants": [
                {"nameEn": sen, "nameAr": sar, "priceHalalas": halalas(sp), "calories": None, "sortOrder": n}
                for n, (sen, sar, sp) in enumerate(sizes)
            ],
        })

out = Path(__file__).resolve().parents[2] / "prisma" / "seed-data" / "menu.json"
out.write_text(json.dumps({
    "source": f"{SOURCE}. Names and prices as printed; see scripts/menu/build-menu.py for what could not be read.",
    "categories": categories,
    "items": items,
}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"{len(categories)} categories, {len(items)} dishes -> {out}")
