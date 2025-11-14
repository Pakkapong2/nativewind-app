const products =[
    {
        "id": 1,
        "name": "Classic Logo Tee - Black",
        "brand": "Supreme",
        "price": 95,
        "image": "https://store.arcticmonkeys.com/cdn/shop/products/am-black_3d95fb8f-c038-43f1-972c-b955633ab8e1.png?v=1657190727"
    },
    {
        "id": 2,
        "name": "Air Jordan Graphic Tee",
        "brand": "Nike",
        "price": 45,
        "image": "https://d2cva83hdk3bwc.cloudfront.net/hj2362-133-nike-air-jordan-85-graphic-t-shirt-1.jpg"
    },
    {
        "id": 3,
        "name": "Trefoil Essential Tee - White",
        "brand": "Adidas",
        "price": 35,
        "image": "https://thumblr.uniid.it/product/384949/b6f4c936938c.jpg?width=3840&format=webp&q=75"
    },
    {
        "id": 4,
        "name": "Polo Pony T-Shirt - Navy",
        "brand": "Ralph Lauren",
        "price": 60,
        "image": "https://m.media-amazon.com/images/I/51CuMqP1MbL._AC_UY1000_.jpg"
    },
    {
        "id": 5,
        "name": "Small Box Logo Tee - Gray",
        "brand": "BAPE (A Bathing Ape)",
        "price": 110,
        "image": "https://image.goxip.com/d-YSOJsZv5LQ7I6G1vOsyp2H2BU=/fit-in/500x500/filters:format(jpg):quality(80):fill(white)/https:%2F%2Fcdn-images.farfetch-contents.com%2F15%2F84%2F79%2F28%2F15847928_39053165_1000.jpg"
    },
    {
        "id": 6,
        "name": "z",
        "brand": "CDG Play",
        "price": 120,
        "image": "https://down-th.img.susercontent.com/file/d0fa5cafb750ecf91346b8a70802dbd4"
    },
    {
        "id": 7,
        "name": "Essentials Logo T-Shirt",
        "brand": "Fear of God (FOG)",
        "price": 85,
        "image": "https://galaxycnx.com/upload-img/ESSENTIALS/CHANON/TEE/1/07.png"
    },
    {
        "id": 8,
        "name": "Skate Old School Tee",
        "brand": "Vans",
        "price": 30,
        "image": "https://i.etsystatic.com/41371150/r/il/88774a/6496775490/il_fullxfull.6496775490_9m2w.jpg"
    },
    {
        "id": 9,
        "name": "Monogram T-Shirt",
        "brand": "Calvin Klein",
        "price": 50,
        "image": "https://th.mlb-korea.com/cdn/shop/files/8800276186536_01_07205376-34b5-453b-97ce-e6596ce5eb77.jpg?v=1743581508"
    },
    {
        "id": 10,
        "name": "The North Face Half Dome Tee",
        "brand": "The North Face",
        "price": 40,
        "image": "https://media.lotsthailand.com/media/catalog/product/cache/e8f0cefff9f026cc0879ddcb20b4f989/7/w/7wchjk3-a_1.jpg"
    },
    {
        "id": 11,
        "name": "KAWS Uniqlo T-Shirt (2025)",
        "brand": "Uniqlo (UT)",
        "price": 25,
        "image": "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/476351/item/goods_09_476351_3x4.jpg?width=288"
    },
    {
        "id": 12,
        "name": "Big C Logo Tee - Reverse Weave",
        "brand": "Champion",
        "price": 55,
        "image": "https://i.ebayimg.com/images/g/MDkAAOSwBY5dviGG/s-l1200.png"
    },
    {
        "id": 13,
        "name": "Puma T7 Graphic Tee",
        "brand": "Puma",
        "price": 32,
        "image": "https://thumblr.uniid.it/product/388150/e790faa0436a.jpg?width=3840&format=webp&q=75"
    },
    {
        "id": 14,
        "name": "Tommy Flag T-Shirt",
        "brand": "Tommy Hilfiger",
        "price": 48,
        "image": "https://d2cva83hdk3bwc.cloudfront.net/kith-x-tommy-hilfiger-flag-tee-white-1.jpg"
    },
    {
        "id": 15,
        "name": "Double G T-Shirt (Parody)",
        "brand": "GUESS",
        "price": 38,
        "image": "https://i.ebayimg.com/images/g/j8AAAOSweRxhIBKx/s-l1200.png"
    },
    {
        "id": 16,
        "name": "Lacoste Croc Logo Tee",
        "brand": "Lacoste",
        "price": 75,
        "image": "https://www.workingclassheroes.co.uk/images/products/archive/t/th/th6386teenvybl.jpg?width=1998&height=1998&quality=85&mode=pad&format=webp&bgcolor=ffffff"
    },
    {
        "id": 17,
        "name": "Levi's Batwing Logo Tee",
        "brand": "Levi's",
        "price": 34,
        "image": "https://davesnewyork.com/cdn/shop/products/Levi_sBatwing0139-2_620x700.jpg?v=1673031745"
    },
    {
        "id": 18,
        "name": "Palm Angels Bear Tee",
        "brand": "Palm Angels",
        "price": 130,
        "image": "https://cdn-images.farfetch-contents.com/23/07/44/64/23074464_54594557_1000.jpg"
    },
    {
        "id": 19,
        "name": "Dior Oblique T-Shirt",
        "brand": "Dior (Luxury)",
        "price": 550,
        "image": "https://assets.christiandior.com/is/image/diorprod/113J692A0614C540_E01-3?$default_GHC$&crop=445,150,1117,1351&wid=1850&hei=2000&scale=0.875"
    },
    {
        "id": 20,
        "name": "Balenciaga Logo Tee - Oversize",
        "brand": "Balenciaga (Luxury)",
        "price": 500,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFE7qFxqmyhnITgsH9nKUR8NcHK3qKibRlMg&s"
    }
]
export default products