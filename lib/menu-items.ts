/* ============================================================
   DATA MENU — dihasilkan otomatis oleh scripts/generate-menu-data.mjs
   Sumber nama, deskripsi, dan foto: katalog publik starbucks.co.id
   (diakses 22 Des 2026). Foto disimpan lokal di public/menu/.
   Harga, kafein, kalori, alergen, tag rasa, dan kategori internal
   adalah DATA DUMMY (estimasi demo) — bukan data resmi Starbucks.
   ============================================================ */
import type { MenuItem } from "./mock-data";

export const MENU_ITEMS: MenuItem[] = [
  {
    "id": "caramel-macchiato",
    "name": "Caramel Macchiato",
    "category": "kopi",
    "price": 50000,
    "caffeineMg": 80,
    "caffeineLevel": "sedang",
    "calories": 190,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "manis",
      "krimi"
    ],
    "desc": {
      "id": "Espresso combined with vanilla-flavoured syrup, milk and caramel sauce over ice. A Starbucks classic, chilled for a classic summerΓÇÖs day. To our signature espresso we add a creamy mix of vanilla syrup and cold milk poured over ice; itΓÇÖs then topped with our proprietary buttery caramel sauce. Sweet!",
      "en": "Espresso combined with vanilla-flavoured syrup, milk and caramel sauce over ice. A Starbucks classic, chilled for a classic summerΓÇÖs day. To our signature espresso we add a creamy mix of vanilla syrup and cold milk poured over ice; itΓÇÖs then topped with our proprietary buttery caramel sauce. Sweet!"
    },
    "icon": "coffee",
    "tint": [
      "#f2e0c8",
      "#d79a56"
    ],
    "image": "/menu/caramel-macchiato.jpg",
    "popular": true,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "java-chip-frappuccino",
    "name": "Java Chip Frappuccino",
    "category": "frappuccino",
    "price": 52000,
    "caffeineMg": 65,
    "caffeineLevel": "sedang",
    "calories": 380,
    "allergens": [
      "susu",
      "kedelai"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis",
      "pahit"
    ],
    "desc": {
      "id": "We blend mocha sauce and Frappuccino┬« chips with coffee and milk and ice, then top with whipped cream and mocha drizzle to bring you endless java joy.",
      "en": "We blend mocha sauce and Frappuccino┬« chips with coffee and milk and ice, then top with whipped cream and mocha drizzle to bring you endless java joy."
    },
    "icon": "cup",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/java-chip-frappuccino.jpg",
    "popular": true,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "vanilla-sweet-cream-cold-brew",
    "name": "Vanilla Sweet Cream Cold Brew",
    "category": "kopi",
    "price": 45000,
    "caffeineMg": 150,
    "caffeineLevel": "tinggi",
    "calories": 90,
    "allergens": [],
    "tags": [
      "dingin",
      "manis",
      "pahit",
      "krimi"
    ],
    "desc": {
      "id": "Just before serving, our slow-steeped Cold Brew is topped with a delicate float of house-made vanilla sweet cream that cascades throughout the cup.",
      "en": "Just before serving, our slow-steeped Cold Brew is topped with a delicate float of house-made vanilla sweet cream that cascades throughout the cup."
    },
    "icon": "cup",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/vanilla-sweet-cream-cold-brew.jpg",
    "popular": true,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "green-tea-latte",
    "name": "Green Tea Latte",
    "category": "non-kopi",
    "price": 45000,
    "caffeineMg": 35,
    "caffeineLevel": "rendah",
    "calories": 200,
    "allergens": [
      "susu"
    ],
    "tags": [
      "manis",
      "krimi",
      "panas"
    ],
    "desc": {
      "id": "Smooth and creamy matcha is lightly sweetened and served with steamed milk.",
      "en": "Smooth and creamy matcha is lightly sweetened and served with steamed milk."
    },
    "icon": "tea",
    "tint": [
      "#e2ead9",
      "#8fb37a"
    ],
    "image": "/menu/green-tea-latte.jpg",
    "popular": true,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "caramel-frappuccino",
    "name": "Caramel Frappuccino",
    "category": "frappuccino",
    "price": 48000,
    "caffeineMg": 65,
    "caffeineLevel": "sedang",
    "calories": 290,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis"
    ],
    "desc": {
      "id": "Buttery caramel syrup meets coffee, milk and ice for a rendezvous in the blender. Then whipped cream and caramel sauce layer the love on top.",
      "en": "Buttery caramel syrup meets coffee, milk and ice for a rendezvous in the blender. Then whipped cream and caramel sauce layer the love on top."
    },
    "icon": "cup",
    "tint": [
      "#f2e0c8",
      "#d79a56"
    ],
    "image": "/menu/caramel-frappuccino.jpg",
    "popular": true,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "butter-croissant",
    "name": "Butter Croissant",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "An artisan and classic French-style croissant.",
      "en": "An artisan and classic French-style croissant."
    },
    "icon": "croissant",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/butter-croissant.jpg",
    "popular": true,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "ristretto-bianco",
    "name": "Ristretto Bianco",
    "category": "kopi",
    "price": 44000,
    "caffeineMg": 80,
    "caffeineLevel": "sedang",
    "calories": 190,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "manis",
      "pahit",
      "krimi"
    ],
    "desc": {
      "id": "Bold espresso and pure velvet texture. A product of simplicity, crafted into artistry, our baristas know that balance is key to the perfect Ristretto Bianco.",
      "en": "Bold espresso and pure velvet texture. A product of simplicity, crafted into artistry, our baristas know that balance is key to the perfect Ristretto Bianco."
    },
    "icon": "coffee",
    "tint": [
      "#f2e0c8",
      "#d79a56"
    ],
    "image": "/menu/ristretto-bianco.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "iced-espresso-matcha-fusion",
    "name": "Iced Espresso & Matcha Fusion",
    "category": "kopi",
    "price": 50000,
    "caffeineMg": 90,
    "caffeineLevel": "sedang",
    "calories": 190,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "manis",
      "pahit"
    ],
    "desc": {
      "id": "WeΓÇÖve combined our signature Espresso Roast with fine Matcha powder and milk to create the beautifully-layered Matcha & Espresso Fusion. Enjoy it hot and iced.",
      "en": "WeΓÇÖve combined our signature Espresso Roast with fine Matcha powder and milk to create the beautifully-layered Matcha & Espresso Fusion. Enjoy it hot and iced."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/iced-espresso-matcha-fusion.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "flat-white",
    "name": "Flat White",
    "category": "kopi",
    "price": 45000,
    "caffeineMg": 130,
    "caffeineLevel": "tinggi",
    "calories": 190,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "pahit",
      "krimi"
    ],
    "desc": {
      "id": "Expertly steamed milk poured over a double shot of our signature espresso and finished with a thin layer of velvety microfoam.",
      "en": "Expertly steamed milk poured over a double shot of our signature espresso and finished with a thin layer of velvety microfoam."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/flat-white.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "espresso-macchiato",
    "name": "Espresso Macchiato",
    "category": "kopi",
    "price": 38000,
    "caffeineMg": 75,
    "caffeineLevel": "sedang",
    "calories": 30,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "pahit",
      "krimi"
    ],
    "desc": {
      "id": "Sometimes a touch is just enough. And so it is with the slight dab of foam we set atop our signature espresso in this classic European-style beverage.",
      "en": "Sometimes a touch is just enough. And so it is with the slight dab of foam we set atop our signature espresso in this classic European-style beverage."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/espresso-macchiato.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "espresso-con-panna",
    "name": "Espresso Con Panna",
    "category": "kopi",
    "price": 38000,
    "caffeineMg": 75,
    "caffeineLevel": "sedang",
    "calories": 80,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "pahit",
      "krimi"
    ],
    "desc": {
      "id": "The delicate dollop of whipped cream softens the rich and caramelly espresso flavours so exquisitely, you may choose to forego adding sugar altogether.",
      "en": "The delicate dollop of whipped cream softens the rich and caramelly espresso flavours so exquisitely, you may choose to forego adding sugar altogether."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/espresso-con-panna.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "double-shot-iced-shaken-espresso",
    "name": "Double Shot Iced Shaken Espresso",
    "category": "kopi",
    "price": 45000,
    "caffeineMg": 170,
    "caffeineLevel": "tinggi",
    "calories": 15,
    "allergens": [],
    "tags": [
      "dingin",
      "pahit"
    ],
    "desc": {
      "id": "Two fresh shots of espresso, hand shaken with classic syrup and ice, finished with low fat milk mixed with sweetened whipped cream.",
      "en": "Two fresh shots of espresso, hand shaken with classic syrup and ice, finished with low fat milk mixed with sweetened whipped cream."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/double-shot-iced-shaken-espresso.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "cold-foam",
    "name": "Cold Foam",
    "category": "kopi",
    "price": 35000,
    "caffeineMg": 60,
    "caffeineLevel": "sedang",
    "calories": 100,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "pahit"
    ],
    "desc": {
      "id": "Slightly sweetened ice-cold espresso, poured through a distinct layer of surprisingly creamy, nonfat milk cold foam.",
      "en": "Slightly sweetened ice-cold espresso, poured through a distinct layer of surprisingly creamy, nonfat milk cold foam."
    },
    "icon": "cup",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/cold-foam.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "cappuccino",
    "name": "Cappuccino",
    "category": "kopi",
    "price": 42000,
    "caffeineMg": 75,
    "caffeineLevel": "sedang",
    "calories": 190,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "krimi",
      "pahit"
    ],
    "desc": {
      "id": "Espresso with steamed milk, topped with a deep layer of foam.",
      "en": "Espresso with steamed milk, topped with a deep layer of foam."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/cappuccino.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "caffe-mocha",
    "name": "Caff├¿ Mocha",
    "category": "kopi",
    "price": 38000,
    "caffeineMg": 75,
    "caffeineLevel": "sedang",
    "calories": 250,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "manis",
      "krimi"
    ],
    "desc": {
      "id": "Espresso with bittersweet mocha sauce and steamed milk, topped with sweetened whipped cream. Delightful.",
      "en": "Espresso with bittersweet mocha sauce and steamed milk, topped with sweetened whipped cream. Delightful."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/caffe-mocha.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "caffe-latte",
    "name": "Caff├¿ Latte",
    "category": "kopi",
    "price": 38000,
    "caffeineMg": 75,
    "caffeineLevel": "sedang",
    "calories": 190,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "krimi",
      "pahit"
    ],
    "desc": {
      "id": "Rich, full-bodied espresso in steamed milk, lightly topped with foam. A caff├¿ latte is simply a shot or two of bold, tasty espresso with fresh, sweet steamed milk over it.",
      "en": "Rich, full-bodied espresso in steamed milk, lightly topped with foam. A caff├¿ latte is simply a shot or two of bold, tasty espresso with fresh, sweet steamed milk over it."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/caffe-latte.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "caffe-americano",
    "name": "Caff├¿ Americano",
    "category": "kopi",
    "price": 38000,
    "caffeineMg": 75,
    "caffeineLevel": "sedang",
    "calories": 15,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "pahit"
    ],
    "desc": {
      "id": "HOT: Rich, full-bodied espresso with hot water.",
      "en": "HOT: Rich, full-bodied espresso with hot water."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/caffe-americano.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "asian-dolce-latte",
    "name": "Asian Dolce Latte",
    "category": "kopi",
    "price": 48000,
    "caffeineMg": 80,
    "caffeineLevel": "sedang",
    "calories": 250,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "manis",
      "krimi"
    ],
    "desc": {
      "id": "Double-shots of the premium, dark-roasted Starbucks Espresso Roast, combine with the uniquely developed dolce sauce. Starbucks celebrates the unique flavor of Asia by introducing Asian Dolce Latte, the new smooth and velvety textured latte with an Asian twist. Inspired by how coffee is drank in many parts of Asia, strong yet smooth and flavored, Asian Dolce Latte has a delicious local flavor in every sip.",
      "en": "Double-shots of the premium, dark-roasted Starbucks Espresso Roast, combine with the uniquely developed dolce sauce. Starbucks celebrates the unique flavor of Asia by introducing Asian Dolce Latte, the new smooth and velvety textured latte with an Asian twist. Inspired by how coffee is drank in many parts of Asia, strong yet smooth and flavored, Asian Dolce Latte has a delicious local flavor in every sip."
    },
    "icon": "coffee",
    "tint": [
      "#f2e0c8",
      "#d79a56"
    ],
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "misto",
    "name": "Misto",
    "category": "kopi",
    "price": 34000,
    "caffeineMg": 95,
    "caffeineLevel": "sedang",
    "calories": 80,
    "allergens": [
      "susu"
    ],
    "tags": [
      "panas",
      "pahit",
      "krimi"
    ],
    "desc": {
      "id": "Equal parts fresh filter coffee and frothy steamed milk.",
      "en": "Equal parts fresh filter coffee and frothy steamed milk."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/misto.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "freshly-brewed-coffee",
    "name": "Freshly Brewed Coffee",
    "category": "kopi",
    "price": 30000,
    "caffeineMg": 140,
    "caffeineLevel": "tinggi",
    "calories": 10,
    "allergens": [],
    "tags": [
      "panas",
      "pahit"
    ],
    "desc": {
      "id": "Enjoy our rich, flavorful brewed coffees any time of day. Brewed perfectly for those who enjoy their coffee black, check in with our baristas on our selected brew of the day.",
      "en": "Enjoy our rich, flavorful brewed coffees any time of day. Brewed perfectly for those who enjoy their coffee black, check in with our baristas on our selected brew of the day."
    },
    "icon": "coffee",
    "tint": [
      "#e6d7c3",
      "#b99572"
    ],
    "image": "/menu/freshly-brewed-coffee.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "cold-brew",
    "name": "Cold Brew",
    "category": "kopi",
    "price": 40000,
    "caffeineMg": 160,
    "caffeineLevel": "tinggi",
    "calories": 15,
    "allergens": [],
    "tags": [
      "dingin",
      "pahit"
    ],
    "desc": {
      "id": "Slow-steeped, small-batch and super smooth. To create our signature recipe, our team spent months experimenting with different brew times and coffee varietals. We specifically developed the Starbucks┬« Cold Brew Blend to heighten the rich, naturally sweet flavor created during the cold brewing process.",
      "en": "Slow-steeped, small-batch and super smooth. To create our signature recipe, our team spent months experimenting with different brew times and coffee varietals. We specifically developed the Starbucks┬« Cold Brew Blend to heighten the rich, naturally sweet flavor created during the cold brewing process."
    },
    "icon": "cup",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/cold-brew.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "raspberry-currant-frappuccino",
    "name": "Raspberry Currant Frappuccino",
    "category": "frappuccino",
    "price": 48000,
    "caffeineMg": 25,
    "caffeineLevel": "rendah",
    "calories": 290,
    "allergens": [],
    "tags": [
      "dingin",
      "krimi",
      "manis",
      "segar"
    ],
    "desc": {
      "id": "Made with freshly brewed Teavana┬« tea, blended juice and ice.",
      "en": "Made with freshly brewed Teavana┬« tea, blended juice and ice."
    },
    "icon": "cup",
    "tint": [
      "#f3ddd8",
      "#e08f8f"
    ],
    "image": "/menu/raspberry-currant-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "mango-passion-frappuccino",
    "name": "Mango Passion Frappuccino",
    "category": "frappuccino",
    "price": 48000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 290,
    "allergens": [],
    "tags": [
      "dingin",
      "krimi",
      "manis",
      "segar"
    ],
    "desc": {
      "id": "A tropical mango and passionfruit infusion, perfectly blended with a fruity hibiscus tea and ice.",
      "en": "A tropical mango and passionfruit infusion, perfectly blended with a fruity hibiscus tea and ice."
    },
    "icon": "cup",
    "tint": [
      "#f3ddd8",
      "#e08f8f"
    ],
    "image": "/menu/mango-passion-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "vanilla-cream-frappuccino",
    "name": "Vanilla Cream Frappuccino",
    "category": "frappuccino",
    "price": 46000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 330,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis"
    ],
    "desc": {
      "id": "This rich and creamy blend of vanilla bean, milk and ice topped with whipped cream takes va-va-vanilla flavor to another level. To change things up, try it Affogato-style by adding an Affogato-style shot: a hot espresso shot poured right over the top.",
      "en": "This rich and creamy blend of vanilla bean, milk and ice topped with whipped cream takes va-va-vanilla flavor to another level. To change things up, try it Affogato-style by adding an Affogato-style shot: a hot espresso shot poured right over the top."
    },
    "icon": "cup",
    "tint": [
      "#f2e0c8",
      "#d79a56"
    ],
    "image": "/menu/vanilla-cream-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "green-tea-cream-frappuccino",
    "name": "Green Tea Cream Frappuccino",
    "category": "frappuccino",
    "price": 48000,
    "caffeineMg": 25,
    "caffeineLevel": "rendah",
    "calories": 330,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis"
    ],
    "desc": {
      "id": "We blend sweetened premium matcha green tea, milk and ice and top it with sweetened whipped cream to give you a delicious boost of energy.",
      "en": "We blend sweetened premium matcha green tea, milk and ice and top it with sweetened whipped cream to give you a delicious boost of energy."
    },
    "icon": "cup",
    "tint": [
      "#f2e0c8",
      "#d79a56"
    ],
    "image": "/menu/green-tea-cream-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "double-chocolate-cream-frappuccino",
    "name": "Double Chocolate Cream Frappuccino",
    "category": "frappuccino",
    "price": 52000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 380,
    "allergens": [
      "susu",
      "kedelai"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis"
    ],
    "desc": {
      "id": "Rich mocha-flavored sauce meets up with chocolaty chips, milk and ice for a blender bash. Top it off with sweetened whipped cream and mocha drizzle for a real party in your mouth.",
      "en": "Rich mocha-flavored sauce meets up with chocolaty chips, milk and ice for a blender bash. Top it off with sweetened whipped cream and mocha drizzle for a real party in your mouth."
    },
    "icon": "cup",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/double-chocolate-cream-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "caramel-cream-frappuccino",
    "name": "Caramel Cream Frappuccino",
    "category": "frappuccino",
    "price": 48000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 330,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis"
    ],
    "desc": {
      "id": "Milk blended with caramel sauce and ice then topped with whipped cream and caramel drizzle.",
      "en": "Milk blended with caramel sauce and ice then topped with whipped cream and caramel drizzle."
    },
    "icon": "cup",
    "tint": [
      "#f2e0c8",
      "#d79a56"
    ],
    "image": "/menu/caramel-cream-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "mocha-jelly-frappuccino",
    "name": "Mocha Jelly Frappuccino",
    "category": "frappuccino",
    "price": 52000,
    "caffeineMg": 65,
    "caffeineLevel": "sedang",
    "calories": 290,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis",
      "pahit"
    ],
    "desc": {
      "id": "Mocha sauce, Frappuccino┬« roast coffee, coffee jelly, milk and ice all come together for a delecious mocha flavor.",
      "en": "Mocha sauce, Frappuccino┬« roast coffee, coffee jelly, milk and ice all come together for a delecious mocha flavor."
    },
    "icon": "cup",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/mocha-jelly-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "mocha-frappuccino",
    "name": "Mocha Frappuccino",
    "category": "frappuccino",
    "price": 48000,
    "caffeineMg": 65,
    "caffeineLevel": "sedang",
    "calories": 290,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis",
      "pahit"
    ],
    "desc": {
      "id": "Mocha sauce, Frappuccino┬« roast coffee, milk and ice all come together for a mocha flavor that'll leave you wanting more.",
      "en": "Mocha sauce, Frappuccino┬« roast coffee, milk and ice all come together for a mocha flavor that'll leave you wanting more."
    },
    "icon": "cup",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/mocha-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "hazelnut-frappuccino",
    "name": "Hazelnut Frappuccino",
    "category": "frappuccino",
    "price": 48000,
    "caffeineMg": 65,
    "caffeineLevel": "sedang",
    "calories": 290,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis"
    ],
    "desc": {
      "id": "Coffee blended with toffee nut syrup, milk and ice. Topped with hazelnut drizzle.",
      "en": "Coffee blended with toffee nut syrup, milk and ice. Topped with hazelnut drizzle."
    },
    "icon": "cup",
    "tint": [
      "#f2e0c8",
      "#d79a56"
    ],
    "image": "/menu/hazelnut-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "espresso-frappuccino",
    "name": "Espresso Frappuccino",
    "category": "frappuccino",
    "price": 48000,
    "caffeineMg": 95,
    "caffeineLevel": "sedang",
    "calories": 290,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "pahit"
    ],
    "desc": {
      "id": "Coffee is combined with a shot of espresso and milk, then blended with ice to give you a nice little jolt and lots of sipping joy.",
      "en": "Coffee is combined with a shot of espresso and milk, then blended with ice to give you a nice little jolt and lots of sipping joy."
    },
    "icon": "cup",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/espresso-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "dark-mocha-frappuccino",
    "name": "Dark Mocha Frappuccino",
    "category": "frappuccino",
    "price": 52000,
    "caffeineMg": 65,
    "caffeineLevel": "sedang",
    "calories": 290,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis",
      "pahit"
    ],
    "desc": {
      "id": "For serious chocolate lovers: We blend dark cocoa with milk, ice and coffee for an extraordinarily chocolatey experience that's then topped with a swirl of whipped cream.",
      "en": "For serious chocolate lovers: We blend dark cocoa with milk, ice and coffee for an extraordinarily chocolatey experience that's then topped with a swirl of whipped cream."
    },
    "icon": "cup",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/dark-mocha-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "coffee-frappuccino",
    "name": "Coffee Frappuccino",
    "category": "frappuccino",
    "price": 48000,
    "caffeineMg": 65,
    "caffeineLevel": "sedang",
    "calories": 290,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "pahit"
    ],
    "desc": {
      "id": "Starbucks┬« coffee is blended with nonfat milk and ice for a sip on the light side.",
      "en": "Starbucks┬« coffee is blended with nonfat milk and ice for a sip on the light side."
    },
    "icon": "cup",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/coffee-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "caramel-java-chip-frappuccino",
    "name": "Caramel Java Chip Frappuccino",
    "category": "frappuccino",
    "price": 52000,
    "caffeineMg": 65,
    "caffeineLevel": "sedang",
    "calories": 380,
    "allergens": [
      "susu",
      "kedelai"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis",
      "pahit"
    ],
    "desc": {
      "id": "Java Chip Frappuccino┬« with a swirl of caramel sauce on top.",
      "en": "Java Chip Frappuccino┬« with a swirl of caramel sauce on top."
    },
    "icon": "cup",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/caramel-java-chip-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "caramel-coffee-jelly-frappuccino",
    "name": "Caramel Coffee Jelly Frappuccino",
    "category": "frappuccino",
    "price": 52000,
    "caffeineMg": 65,
    "caffeineLevel": "sedang",
    "calories": 290,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis",
      "pahit"
    ],
    "desc": {
      "id": "A marvel of three delicious layers ΓÇô innovative coffee jelly, creamy caramel Frappuccino blended with milk, coffee and ice finished with a fluffy cloud of whipped cream topped with caramel drizzle.",
      "en": "A marvel of three delicious layers ΓÇô innovative coffee jelly, creamy caramel Frappuccino blended with milk, coffee and ice finished with a fluffy cloud of whipped cream topped with caramel drizzle."
    },
    "icon": "cup",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/caramel-coffee-jelly-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "asian-dolce-frappuccino",
    "name": "Asian Dolce Frappuccino",
    "category": "frappuccino",
    "price": 48000,
    "caffeineMg": 65,
    "caffeineLevel": "sedang",
    "calories": 290,
    "allergens": [
      "susu"
    ],
    "tags": [
      "dingin",
      "krimi",
      "manis"
    ],
    "desc": {
      "id": "Double-shots of the premium, dark-roasted Starbucks Espresso Roast, with blended ice, combine with the uniquely developed dolce sauce.",
      "en": "Double-shots of the premium, dark-roasted Starbucks Espresso Roast, with blended ice, combine with the uniquely developed dolce sauce."
    },
    "icon": "cup",
    "tint": [
      "#f2e0c8",
      "#d79a56"
    ],
    "image": "/menu/asian-dolce-frappuccino.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "earl-grey-tea-latte",
    "name": "Earl Grey Tea Latte",
    "category": "non-kopi",
    "price": 44000,
    "caffeineMg": 40,
    "caffeineLevel": "rendah",
    "calories": 200,
    "allergens": [
      "susu"
    ],
    "tags": [
      "manis",
      "krimi",
      "panas",
      "pahit"
    ],
    "desc": {
      "id": "Sweetened earl grey tea with some steamed milk and vanilla syrup.",
      "en": "Sweetened earl grey tea with some steamed milk and vanilla syrup."
    },
    "icon": "tea",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/earl-grey-tea-latte.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "chai-tea-latte",
    "name": "Chai Tea Latte",
    "category": "non-kopi",
    "price": 44000,
    "caffeineMg": 40,
    "caffeineLevel": "rendah",
    "calories": 200,
    "allergens": [
      "susu"
    ],
    "tags": [
      "manis",
      "krimi",
      "panas",
      "pahit"
    ],
    "desc": {
      "id": "A less-sweet take on our beloved Classic Chai Tea Latte. Black tea--infused with cinnamon, clove and other warming spices--is steamed with milk and sweetened with liquid cane sugar.",
      "en": "A less-sweet take on our beloved Classic Chai Tea Latte. Black tea--infused with cinnamon, clove and other warming spices--is steamed with milk and sweetened with liquid cane sugar."
    },
    "icon": "tea",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/chai-tea-latte.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "black-tea-latte",
    "name": "Black Tea Latte",
    "category": "non-kopi",
    "price": 42000,
    "caffeineMg": 40,
    "caffeineLevel": "rendah",
    "calories": 200,
    "allergens": [
      "susu"
    ],
    "tags": [
      "manis",
      "krimi",
      "panas",
      "pahit"
    ],
    "desc": {
      "id": "A select blend of rich, full leaf black teas are lightly sweetened with liquid cane sugar and topped with steamed milk and a velvety foam.",
      "en": "A select blend of rich, full leaf black teas are lightly sweetened with liquid cane sugar and topped with steamed milk and a velvety foam."
    },
    "icon": "tea",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/black-tea-latte.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "teavana-mint-blend-hot-tea",
    "name": "TEAVANA Mint Blend Hot Tea",
    "category": "non-kopi",
    "price": 36000,
    "caffeineMg": 35,
    "caffeineLevel": "rendah",
    "calories": 5,
    "allergens": [],
    "tags": [
      "segar",
      "panas"
    ],
    "desc": {
      "id": "A bracing blend of mint with a pinch of tarragon. Light, sweet flavours of spearmint and the bold,cooling taste of peppermint and gentle, warming tarragon. Delicately balanced in colour, crisp in flavour and refreshingly delicious.",
      "en": "A bracing blend of mint with a pinch of tarragon. Light, sweet flavours of spearmint and the bold,cooling taste of peppermint and gentle, warming tarragon. Delicately balanced in colour, crisp in flavour and refreshingly delicious."
    },
    "icon": "tea",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/teavana-mint-blend-hot-tea.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "teavana-english-breakfast-hot-tea",
    "name": "TEAVANA English Breakfast Hot Tea",
    "category": "non-kopi",
    "price": 36000,
    "caffeineMg": 35,
    "caffeineLevel": "rendah",
    "calories": 5,
    "allergens": [],
    "tags": [
      "segar",
      "panas",
      "pahit"
    ],
    "desc": {
      "id": "Each sip of this beloved morning black tea unfolds to reveal the complexity of the high grown full leaves. An elegant, time- honored classic that brings a royal nod to every cup.",
      "en": "Each sip of this beloved morning black tea unfolds to reveal the complexity of the high grown full leaves. An elegant, time- honored classic that brings a royal nod to every cup."
    },
    "icon": "tea",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/teavana-english-breakfast-hot-tea.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "teavana-earl-grey-hot-tea",
    "name": "TEAVANA Earl Grey Hot Tea",
    "category": "non-kopi",
    "price": 36000,
    "caffeineMg": 40,
    "caffeineLevel": "rendah",
    "calories": 5,
    "allergens": [],
    "tags": [
      "segar",
      "panas",
      "pahit"
    ],
    "desc": {
      "id": "We take a strong black tea base and add the essence of bergamot, a citrus fruit with subtle lemon and floral lavender notes, to create this aromatically awesome tea flavor.",
      "en": "We take a strong black tea base and add the essence of bergamot, a citrus fruit with subtle lemon and floral lavender notes, to create this aromatically awesome tea flavor."
    },
    "icon": "tea",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/teavana-earl-grey-hot-tea.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "teavana-citrus-mint-hot-tea",
    "name": "TEAVANA Citrus Mint Hot Tea",
    "category": "non-kopi",
    "price": 36000,
    "caffeineMg": 35,
    "caffeineLevel": "rendah",
    "calories": 5,
    "allergens": [],
    "tags": [
      "segar",
      "panas"
    ],
    "desc": {
      "id": "Bright citrus and rich China Chun Mee green tea base gets a hint of spearmint for a combination where refreshing meets refreshing.",
      "en": "Bright citrus and rich China Chun Mee green tea base gets a hint of spearmint for a combination where refreshing meets refreshing."
    },
    "icon": "tea",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/teavana-citrus-mint-hot-tea.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "teavana-chamomile-hot-tea",
    "name": "TEAVANA Chamomile Hot Tea",
    "category": "non-kopi",
    "price": 36000,
    "caffeineMg": 35,
    "caffeineLevel": "rendah",
    "calories": 5,
    "allergens": [],
    "tags": [
      "segar",
      "panas"
    ],
    "desc": {
      "id": "A comforting blend of chamomile, rose petals and soothing herbs.",
      "en": "A comforting blend of chamomile, rose petals and soothing herbs."
    },
    "icon": "tea",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/teavana-chamomile-hot-tea.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "teavana-chai-hot-tea",
    "name": "TEAVANA Chai Hot Tea",
    "category": "non-kopi",
    "price": 36000,
    "caffeineMg": 40,
    "caffeineLevel": "rendah",
    "calories": 5,
    "allergens": [],
    "tags": [
      "segar",
      "panas",
      "pahit"
    ],
    "desc": {
      "id": "A satisfyingly rich blend of black teas and exotic spices.",
      "en": "A satisfyingly rich blend of black teas and exotic spices."
    },
    "icon": "tea",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/teavana-chai-hot-tea.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "iced-shaken-lemonade-tea",
    "name": "Iced Shaken Lemonade Tea",
    "category": "non-kopi",
    "price": 34000,
    "caffeineMg": 15,
    "caffeineLevel": "rendah",
    "calories": 120,
    "allergens": [],
    "tags": [
      "dingin",
      "segar",
      "manis"
    ],
    "desc": {
      "id": "Dark black tea. Sunny lemonade. Can such contradictory figures truly coexist in one delightfully refreshing drink? Thankfully, in this case opposites not only attract, they form the perfect marriage. Better yet, no one has to make any compromises ΓÇô especially not in the flavour department.",
      "en": "Dark black tea. Sunny lemonade. Can such contradictory figures truly coexist in one delightfully refreshing drink? Thankfully, in this case opposites not only attract, they form the perfect marriage. Better yet, no one has to make any compromises ΓÇô especially not in the flavour department."
    },
    "icon": "tea",
    "tint": [
      "#e3e9dc",
      "#a9c2a0"
    ],
    "image": "/menu/iced-shaken-lemonade-tea.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "signature-chocolate",
    "name": "Signature Chocolate",
    "category": "non-kopi",
    "price": 42000,
    "caffeineMg": 10,
    "caffeineLevel": "rendah",
    "calories": 280,
    "allergens": [
      "susu",
      "kedelai"
    ],
    "tags": [
      "manis",
      "krimi",
      "panas"
    ],
    "desc": {
      "id": "Chocolate and dairy milk, steamed together to create a hot chocolate fit for a chocaholic! Topped with whipped cream and dusted with cocoa.",
      "en": "Chocolate and dairy milk, steamed together to create a hot chocolate fit for a chocaholic! Topped with whipped cream and dusted with cocoa."
    },
    "icon": "cup",
    "tint": [
      "#ead9cd",
      "#b58d7f"
    ],
    "image": "/menu/signature-chocolate.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "green-tea-and-ogura-swiss-roll",
    "name": "Green Tea and Ogura Swiss Roll",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Green tea roll cake spreads with green tea cream and ogura.",
      "en": "Green tea roll cake spreads with green tea cream and ogura."
    },
    "icon": "cake",
    "tint": [
      "#e2ead9",
      "#8fb37a"
    ],
    "image": "/menu/green-tea-and-ogura-swiss-roll.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "french-cherry-tart",
    "name": "French Cherry Tart",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Deskripsi resmi belum tersedia di katalog sumber.",
      "en": "Official description is not available in the source catalog."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/french-cherry-tart.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "espresso-brownies",
    "name": "Espresso Brownies",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Simply a rectangular chocolate and espresso baked confection.",
      "en": "Simply a rectangular chocolate and espresso baked confection."
    },
    "icon": "cake",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/espresso-brownies.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "chocolate-ganache-raspberry-cake",
    "name": "Chocolate Ganache & Raspberry Cake",
    "category": "makanan",
    "price": 34000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Rich moist fudgy chocolate cake.",
      "en": "Rich moist fudgy chocolate cake."
    },
    "icon": "cake",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/chocolate-ganache-raspberry-cake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "carrot-walnut-cake",
    "name": "Carrot Walnut Cake",
    "category": "makanan",
    "price": 34000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kacang"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Deskripsi resmi belum tersedia di katalog sumber.",
      "en": "Official description is not available in the source catalog."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/carrot-walnut-cake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "banana-maltine-eclairs",
    "name": "Banana Maltine Eclairs",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A delightful soft baked choux paste filled with rich chocolate cream and banana flavor, topped with chocolate crisp.",
      "en": "A delightful soft baked choux paste filled with rich chocolate cream and banana flavor, topped with chocolate crisp."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/banana-maltine-eclairs.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "apple-and-cinnamon-crumble",
    "name": "Apple and Cinnamon Crumble",
    "category": "makanan",
    "price": 34000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Classic apple pie with crumble in thin flaky buttery crust.",
      "en": "Classic apple pie with crumble in thin flaky buttery crust."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/apple-and-cinnamon-crumble.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "reserve-smoked-beef-quiche",
    "name": "Smoked Beef Quiche",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Savory creamy egg and cheese pie with smoked beef slices.",
      "en": "Savory creamy egg and cheese pie with smoked beef slices."
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/reserve-smoked-beef-quiche.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "reserve-cheese-quiche",
    "name": "Cheese Quiche",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Savory creamy egg and cheese pie.",
      "en": "Savory creamy egg and cheese pie."
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/reserve-cheese-quiche.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "tuna-black-pepper-sour-dough-bread",
    "name": "Tuna Black Pepper Sour Dough Bread",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Roast zucchini, onion, capsicum, garlic, tuna black pepper and cheese slice.",
      "en": "Roast zucchini, onion, capsicum, garlic, tuna black pepper and cheese slice."
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/tuna-black-pepper-sour-dough-bread.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "spicy-roast-beef-dark-ciabatta",
    "name": "Spicy Roast Beef Dark Ciabatta",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Roast beef , garlic, butter, onion caramelized, jalapeno, mushroom, in Ciabatta bread.",
      "en": "Roast beef , garlic, butter, onion caramelized, jalapeno, mushroom, in Ciabatta bread."
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/spicy-roast-beef-dark-ciabatta.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "smoked-beef-mushroom-and-cheese-panini",
    "name": "Smoked Beef Mushroom and Cheese Panini",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Panini bread filled with smoked beef slices, saut├⌐ed mushroom, and cheddar cheese slices.",
      "en": "Panini bread filled with smoked beef slices, saut├⌐ed mushroom, and cheddar cheese slices."
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/smoked-beef-mushroom-and-cheese-panini.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "mediterranean-chicken-sandwich",
    "name": "Mediterranean Chicken Sandwich",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Soft Rosemary bread filled with Mediterranean spiced chicken and a dash of spicy tomato puree and Cucumber pickle.",
      "en": "Soft Rosemary bread filled with Mediterranean spiced chicken and a dash of spicy tomato puree and Cucumber pickle."
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/mediterranean-chicken-sandwich.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "honey-mustard-roast-beef-focaccia",
    "name": "Honey Mustard Roast Beef Focaccia",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Focaccia bread filled with honey mustard, roast garlic, onion, and tomato.",
      "en": "Focaccia bread filled with honey mustard, roast garlic, onion, and tomato."
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/honey-mustard-roast-beef-focaccia.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "bahn-mie-chicken-baguette",
    "name": "Bahn Mie Chicken Baguette",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Vietnamese baguette with slow roast chicken, spicy mayonnaise, crispy pickled carrot & turnip, and fresh herbs.",
      "en": "Vietnamese baguette with slow roast chicken, spicy mayonnaise, crispy pickled carrot & turnip, and fresh herbs."
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/bahn-mie-chicken-baguette.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "wild-berry-muffin",
    "name": "Wild Berry Muffin",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Morning quick bread with wild blueberries and buttery crumbles.",
      "en": "Morning quick bread with wild blueberries and buttery crumbles."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/wild-berry-muffin.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "smoked-beef-emmental-croissant",
    "name": "Smoked Beef Emmental Croissant",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Square croissant filled with ementhal cheese and smoked beef.",
      "en": "Square croissant filled with ementhal cheese and smoked beef."
    },
    "icon": "croissant",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/smoked-beef-emmental-croissant.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "reserve-raisin-oatmeal-scones",
    "name": "Raisin Oatmeal Scones",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "An old fashioned scone with raisin & buttermilk.",
      "en": "An old fashioned scone with raisin & buttermilk."
    },
    "icon": "cookie",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/reserve-raisin-oatmeal-scones.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "madeleine",
    "name": "Madeleine",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 160,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Small sponge cakes with a distinctive shell-like shape acquired from being baked in pans with shell-shaped depressions.",
      "en": "Small sponge cakes with a distinctive shell-like shape acquired from being baked in pans with shell-shaped depressions."
    },
    "icon": "cookie",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/madeleine.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "gluten-free-almond-financier",
    "name": "Gluten Free Almond Financier",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 160,
    "allergens": [
      "susu",
      "telur",
      "kacang"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Small French almond cake, flavored with brown butter.",
      "en": "Small French almond cake, flavored with brown butter."
    },
    "icon": "cookie",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/gluten-free-almond-financier.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "cinnamon-rolls",
    "name": "Cinnamon Rolls",
    "category": "makanan",
    "price": 34000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Croissant dough with French butter, palm sugar and cinnamon.",
      "en": "Croissant dough with French butter, palm sugar and cinnamon."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/cinnamon-rolls.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "reserve-chocolate-croissant",
    "name": "Chocolate Croissant",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Deskripsi resmi belum tersedia di katalog sumber.",
      "en": "Official description is not available in the source catalog."
    },
    "icon": "croissant",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "choco-chunk-praline-muffin",
    "name": "Choco Chunk Praline Muffin",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kacang"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Morning quick bread with chocolate praline.",
      "en": "Morning quick bread with chocolate praline."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/choco-chunk-praline-muffin.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "choco-chips-pistachio-pocket",
    "name": "Choco Chips Pistachio Pocket",
    "category": "makanan",
    "price": 34000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kacang"
    ],
    "tags": [
      "panggang"
    ],
    "desc": {
      "id": "Buttery sweet pastry filled with pistachio custard and choco chips.",
      "en": "Buttery sweet pastry filled with pistachio custard and choco chips."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/choco-chips-pistachio-pocket.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "canele",
    "name": "Canele",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 160,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A vanilla flavored small French pastry with a soft and tender custard center and a dark thick caramelized crust.",
      "en": "A vanilla flavored small French pastry with a soft and tender custard center and a dark thick caramelized crust."
    },
    "icon": "cookie",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/canele.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "almond-whirl-choco-chips-danish",
    "name": "Almond Whirl Choco Chips Danish",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kacang"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Round Danish filled with chocolate chips, creamy almond custard cream and topped with roasted almond slices.",
      "en": "Round Danish filled with chocolate chips, creamy almond custard cream and topped with roasted almond slices."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/almond-whirl-choco-chips-danish.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "tuna-cheese-whole-wheat-panini",
    "name": "Tuna Cheese Whole Wheat Panini",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "All time favorite Tuna sandwich in healthy Whole Wheat",
      "en": "All time favorite Tuna sandwich in healthy Whole Wheat"
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/tuna-cheese-whole-wheat-panini.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "trio-mixed-roll",
    "name": "Trio Mixed Roll",
    "category": "makanan",
    "price": 34000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Three types of Dinner Rolls with Tuna, Omelette and Chicken filling",
      "en": "Three types of Dinner Rolls with Tuna, Omelette and Chicken filling"
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/trio-mixed-roll.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "smoked-beef-mushroom-cheese-panini",
    "name": "Smoked Beef Mushroom & Cheese Panini",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "All time favorite Smoked Beef & Cheese pressed sandwich",
      "en": "All time favorite Smoked Beef & Cheese pressed sandwich"
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/smoked-beef-mushroom-cheese-panini.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "peanut-butter-panini",
    "name": "Peanut Butter Panini",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kacang"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "A straigh forward Panini sandwich with rich Peanut Butter filling",
      "en": "A straigh forward Panini sandwich with rich Peanut Butter filling"
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/peanut-butter-panini.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "grilled-smoked-beef-cheese-decker",
    "name": "Grilled Smoked Beef & Cheese Decker",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "A staple Toastie grilled sandwich with Beef & Cheese filling",
      "en": "A staple Toastie grilled sandwich with Beef & Cheese filling"
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/grilled-smoked-beef-cheese-decker.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "classic-tuna-toastie",
    "name": "Classic Tuna Toastie",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "A staple Toastie Grilled Sandwich with Tuna filling",
      "en": "A staple Toastie Grilled Sandwich with Tuna filling"
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/classic-tuna-toastie.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "beef-filone",
    "name": "Beef Filone",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Soft Baguette with Smoked Beef & Cheese filling",
      "en": "Soft Baguette with Smoked Beef & Cheese filling"
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/beef-filone.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "all-day-b-fast-bun",
    "name": "All Day B'Fast Bun",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "A wake me up sandwich, with Egg, Cheese and Smoked Chicken",
      "en": "A wake me up sandwich, with Egg, Cheese and Smoked Chicken"
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/all-day-b-fast-bun.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "raisin-oatmeal-cookies",
    "name": "Raisin Oatmeal Cookies",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 180,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Energy booster cookie made from raisin & oats.",
      "en": "Energy booster cookie made from raisin & oats."
    },
    "icon": "cookie",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/raisin-oatmeal-cookies.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "fresh-juice",
    "name": "Fresh Juice",
    "category": "makanan",
    "price": 28000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 120,
    "allergens": [],
    "tags": [
      "dingin",
      "segar"
    ],
    "desc": {
      "id": "Variants of fresh juice for your healthy grab and go: orange, apple, bananamix, mangosteen.",
      "en": "Variants of fresh juice for your healthy grab and go: orange, apple, bananamix, mangosteen."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/fresh-juice.jpg",
    "popular": false,
    "temperature": [
      "dingin"
    ],
    "available": true
  },
  {
    "id": "chocolate-stroopwafel",
    "name": "Chocolate Stroopwafel",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A classic dutch cookie made from caramel & chocolate.",
      "en": "A classic dutch cookie made from caramel & chocolate."
    },
    "icon": "cookie",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/chocolate-stroopwafel.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "chocolate-chip-cookies",
    "name": "Chocolate Chip Cookies",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 180,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Your classic & staple chocolate chip cookie.",
      "en": "Your classic & staple chocolate chip cookie."
    },
    "icon": "cookie",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/chocolate-chip-cookies.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "caramel-stroopwafel",
    "name": "Caramel Stroopwafel",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A classic dutch cookie made from caramel.",
      "en": "A classic dutch cookie made from caramel."
    },
    "icon": "cookie",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/caramel-stroopwafel.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "banana-cake",
    "name": "Banana Cake",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Moist and flavorful banana quickbread cake.",
      "en": "Moist and flavorful banana quickbread cake."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/banana-cake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "via-red-velvet-roll-cake",
    "name": "Via Red Velvet Roll Cake",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Velvety red jelly rolled cake blend with praline nuts",
      "en": "Velvety red jelly rolled cake blend with praline nuts"
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/via-red-velvet-roll-cake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "starbucks-vanilla-keju-cake",
    "name": "Starbucks Vanilla Keju Cake",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A typical sponge cake with Vanilla Custard Keju filling",
      "en": "A typical sponge cake with Vanilla Custard Keju filling"
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/starbucks-vanilla-keju-cake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "starbucks-pandan-gula-aren-cake",
    "name": "Starbucks Pandan Gula Aren Cake",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A typical sponge cake with Pandan & Palm Sugar filling",
      "en": "A typical sponge cake with Pandan & Palm Sugar filling"
    },
    "icon": "cake",
    "tint": [
      "#e2ead9",
      "#8fb37a"
    ],
    "image": "/menu/starbucks-pandan-gula-aren-cake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "scarlet-velvet-cake",
    "name": "Scarlet Velvet Cake",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "This Red Velvet cake frosted with Classci cream Cheese",
      "en": "This Red Velvet cake frosted with Classci cream Cheese"
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/scarlet-velvet-cake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "oreo-cheesecake",
    "name": "Oreo Cheesecake",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis",
      "gurih"
    ],
    "desc": {
      "id": "A classic twist with Cheesecake and Oreo bit",
      "en": "A classic twist with Cheesecake and Oreo bit"
    },
    "icon": "cake",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/oreo-cheesecake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "new-york-cheesecake",
    "name": "New York Cheesecake",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis",
      "gurih"
    ],
    "desc": {
      "id": "A staple at its best Cheesecake, New York style",
      "en": "A staple at its best Cheesecake, New York style"
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/new-york-cheesecake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "classic-dark-chocolate-cake",
    "name": "Classic Dark Chocolate Cake",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A classic Devil's Food Cake with Dark chocolate ganache",
      "en": "A classic Devil's Food Cake with Dark chocolate ganache"
    },
    "icon": "cake",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/classic-dark-chocolate-cake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "avocado-medley-cake",
    "name": "Avocado Medley Cake",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A mousse cake with Avocado Cr├¿me and Chocolate Mousse",
      "en": "A mousse cake with Avocado Cr├¿me and Chocolate Mousse"
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/avocado-medley-cake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "tuna-puff",
    "name": "Tuna Puff",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Buttery flaky savory tuna puff pastry",
      "en": "Buttery flaky savory tuna puff pastry"
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/tuna-puff.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "triple-chocolate-muffin",
    "name": "Triple Chocolate Muffin",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Deskripsi resmi belum tersedia di katalog sumber.",
      "en": "Official description is not available in the source catalog."
    },
    "icon": "cake",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/triple-chocolate-muffin.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "sumatra-chocolate-eclair",
    "name": "Sumatra Chocolate ├ëclair",
    "category": "makanan",
    "price": 34000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A choux pastry filled with Sumatran Chocolate filling",
      "en": "A choux pastry filled with Sumatran Chocolate filling"
    },
    "icon": "cake",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/sumatra-chocolate-eclair.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "srikaya-swirl-danish",
    "name": "Srikaya Swirl Danish",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A classic Danish Swirl with Srikaya filling",
      "en": "A classic Danish Swirl with Srikaya filling"
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/srikaya-swirl-danish.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "spicy-tuna-bread",
    "name": "Spicy Tuna Bread",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Soft sweet dough filled with Spicy Savory Tuna",
      "en": "Soft sweet dough filled with Spicy Savory Tuna"
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/spicy-tuna-bread.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "pillow-glazed-doughnut",
    "name": "Pillow Glazed Doughnut",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "An old time doughnut topped glazed",
      "en": "An old time doughnut topped glazed"
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/pillow-glazed-doughnut.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "peanut-butter-cornflakes-cookie",
    "name": "Peanut Butter Cornflakes Cookie",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 180,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kacang"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A classic Peanut Butter cookie recipe twisted with Cornflakes",
      "en": "A classic Peanut Butter cookie recipe twisted with Cornflakes"
    },
    "icon": "cookie",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/peanut-butter-cornflakes-cookie.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "old-fashioned-blueberry-muffin",
    "name": "Old Fashioned Blueberry Muffin",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A classic Starbucks muffin filled with a smooth blueberry filling.",
      "en": "A classic Starbucks muffin filled with a smooth blueberry filling."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/old-fashioned-blueberry-muffin.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "nutella-bombolone",
    "name": "Nutella Bombolone",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kacang",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A classic bombolone filled with Nutella filling",
      "en": "A classic bombolone filled with Nutella filling"
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/nutella-bombolone.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "espresso-brownie",
    "name": "Espresso Brownie",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A rich moist, fudgy espresso brownie.",
      "en": "A rich moist, fudgy espresso brownie."
    },
    "icon": "cake",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/espresso-brownie.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "cinnamon-roll",
    "name": "Cinnamon Roll",
    "category": "makanan",
    "price": 34000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Sweet dough with cinnamon filling, sultanas and topped with a cream cheese style icing.",
      "en": "Sweet dough with cinnamon filling, sultanas and topped with a cream cheese style icing."
    },
    "icon": "cake",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/cinnamon-roll.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "cinnamon-chocolate-marble-cake",
    "name": "Cinnamon Chocolate Marble Cake",
    "category": "makanan",
    "price": 42000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kedelai"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "A quickbread marbled with cinnamon and chocolate into loaf style",
      "en": "A quickbread marbled with cinnamon and chocolate into loaf style"
    },
    "icon": "cake",
    "tint": [
      "#e6d6c8",
      "#a6836c"
    ],
    "image": "/menu/cinnamon-chocolate-marble-cake.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "cheese-bagels",
    "name": "Cheese Bagels",
    "category": "makanan",
    "price": 45000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 400,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "A New York style bagel topped with Asiago cheese, poppy and sesame seeds, onion and garlic.",
      "en": "A New York style bagel topped with Asiago cheese, poppy and sesame seeds, onion and garlic."
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/cheese-bagels.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "beef-sausage-cheese-croissant",
    "name": "Beef Sausage & Cheese Croissant",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "This classic croissant is made with 100 percent butter to create a golden, crunchy top and soft, flaky layers inside.",
      "en": "This classic croissant is made with 100 percent butter to create a golden, crunchy top and soft, flaky layers inside."
    },
    "icon": "croissant",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/beef-sausage-cheese-croissant.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "bagel-bites",
    "name": "Bagel Bites",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 360,
    "allergens": [
      "gluten",
      "susu",
      "telur"
    ],
    "tags": [
      "panggang",
      "gurih"
    ],
    "desc": {
      "id": "Bagel in small bites with Cheese Melt filling.",
      "en": "Bagel in small bites with Cheese Melt filling."
    },
    "icon": "sandwich",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/bagel-bites.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "almond-croissant",
    "name": "Almond Croissant",
    "category": "makanan",
    "price": 32000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 300,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kacang"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Deskripsi resmi belum tersedia di katalog sumber.",
      "en": "Official description is not available in the source catalog."
    },
    "icon": "croissant",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  },
  {
    "id": "7-seeds-cookie",
    "name": "7 Seeds Cookie",
    "category": "makanan",
    "price": 24000,
    "caffeineMg": 0,
    "caffeineLevel": "bebas",
    "calories": 180,
    "allergens": [
      "gluten",
      "susu",
      "telur",
      "kacang"
    ],
    "tags": [
      "panggang",
      "manis"
    ],
    "desc": {
      "id": "Not your ordinary 7 Type Seeds mix in with a Peanut Butter Batter",
      "en": "Not your ordinary 7 Type Seeds mix in with a Peanut Butter Batter"
    },
    "icon": "cookie",
    "tint": [
      "#f3e3c4",
      "#dbad66"
    ],
    "image": "/menu/7-seeds-cookie.jpg",
    "popular": false,
    "temperature": [
      "panas"
    ],
    "available": true
  }
];
