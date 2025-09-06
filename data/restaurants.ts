import { Restaurant, RestaurantDetails } from "@/types";

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Pizza Hut",
    image:
      "https://wallpapers.com/images/featured/pizza-hut-gqkamsjea7s76iqm.jpg",
    rating: 4.2,
    deliveryTime: "25-30 mins",
    cuisine: ["Pizza", "Italian"],
    costForTwo: 600,
    distance: "2.5 km",
    promoted: true,
    discount: "50% OFF",
  },
  {
    id: "2",
    name: "KFC",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOvM8y1w_jiWw48JLoIyZa6hskfRrkrTORQ&s",
    rating: 4.0,
    deliveryTime: "20-25 mins",
    cuisine: ["Burgers", "Fast Food"],
    costForTwo: 400,
    distance: "1.8 km",
    discount: "30% OFF",
  },
  {
    id: "3",
    name: "Biryani Blues",
    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/d8/37/3a/chicken-biryani-leg-pc.jpg?w=700&h=400&s=1",
    rating: 4.5,
    deliveryTime: "35-40 mins",
    cuisine: ["Biryani", "Indian"],
    costForTwo: 500,
    distance: "3.2 km",
  },
  {
    id: "4",
    name: "McDonald's",
    image:
      "https://images.unsplash.com/photo-1606720335177-3d04e70fb13b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWNkb25hbGRzfGVufDB8fDB8fHww",
    rating: 3.9,
    deliveryTime: "15-20 mins",
    cuisine: ["Burgers", "Fast Food"],
    costForTwo: 350,
    distance: "1.2 km",
    discount: "20% OFF",
  },
  {
    id: "5",
    name: "Subway",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvDfNfzWCOqYzeqgmIk9Xkc9aUZhseVYjHfw&s",
    rating: 4.1,
    deliveryTime: "10-15 mins",
    cuisine: ["Sandwiches", "Healthy"],
    costForTwo: 300,
    distance: "0.8 km",
    promoted: true,
  },
  {
    id: "6",
    name: "Dominos",
    image:
      "https://plus.unsplash.com/premium_photo-1733306588881-0411931d4fed?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZG9taW5vcyUyMHBpenphfGVufDB8fDB8fHww",
    rating: 4.3,
    deliveryTime: "30-35 mins",
    cuisine: ["Pizza", "Italian"],
    costForTwo: 550,
    distance: "2.1 km",
    discount: "40% OFF",
  },
  {
    id: "7",
    name: "Starbucks",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiPenjZsqLBT5YW-TyW2pi5dCk_eeJDqMyMQ&s",
    rating: 4.4,
    deliveryTime: "5-10 mins",
    cuisine: ["Coffee", "Beverages"],
    costForTwo: 400,
    distance: "1.5 km",
  },
  {
    id: "8",
    name: "Taco Bell",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ26IQWagSXzGcW7Na6IKyNyjKrkEJvlZDBjQ&s",
    rating: 3.8,
    deliveryTime: "20-25 mins",
    cuisine: ["Mexican", "Fast Food"],
    costForTwo: 450,
    distance: "3.0 km",
    discount: "25% OFF",
  },
];

export const restaurantDetails: RestaurantDetails[] = [
  {
    id: "1",
    name: "Pizza Hut",
    image:
      "https://wallpapers.com/images/featured/pizza-hut-gqkamsjea7s76iqm.jpg",
    rating: 4.2,
    deliveryTime: "25-30 mins",
    cuisine: ["Pizza", "Italian"],
    costForTwo: 600,
    distance: "2.5 km",
    description:
      "Delicious pizzas with fresh ingredients and authentic Italian flavors",
    address: "123 Food Street, MG Road, Bangalore",
    phone: "+91 9876543210",
    menu: [
      {
        id: "1",
        name: "Margherita Pizza",
        description: "Classic pizza with fresh mozzarella, tomatoes and basil",
        price: 299,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREHe66f4PjGyj38v2OAJTOvomWXlCjQuAwf4_M5PrVVZnwqc2A1PUPrDo&s",
        category: "Pizza",
        isVeg: true,
        bestseller: true,
        rating: 4.5,
      },
      {
        id: "2",
        name: "Pepperoni Pizza",
        description: "Spicy pepperoni with mozzarella cheese",
        price: 399,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgZ0I0_YZAZoX9l5BFb61r43LTxX9ZntLtP-_3tns43oggWvOkfXVSgcjL7ssJ1eN13rk&usqp=CAU",
        category: "Pizza",
        isVeg: false,
        rating: 4.3,
      },
      {
        id: "3",
        name: "Chicken Supreme",
        description: "Loaded with chicken, bell peppers and onions",
        price: 449,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvnfdC3ovSDCtYLuDS-lXvqw6sCj8WlAlFrQ932zLwh-iGBJFgO_Ij8o8&s",
        category: "Pizza",
        isVeg: false,
        bestseller: true,
        rating: 4.4,
      },
      {
        id: "4",
        name: "Garlic Bread",
        description: "Freshly baked bread with garlic butter",
        price: 149,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCLY--fj-sj2iJBYqPj6eVCtuuqSohU5lhKstKetEuAIHnHiERVs6-7zc&s",
        category: "Sides",
        isVeg: true,
        rating: 4.2,
      },
    ],
  },
  {
    id: "2",
    name: "KFC",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOvM8y1w_jiWw48JLoIyZa6hskfRrkrTORQ&s",
    rating: 4.0,
    deliveryTime: "20-25 mins",
    cuisine: ["Burgers", "Fast Food"],
    costForTwo: 400,
    distance: "1.8 km",
    description: "Finger lickin' good! Original recipe chicken and more",
    address: "456 Brigade Road, Bangalore",
    phone: "+91 9876543211",
    menu: [
      {
        id: "5",
        name: "Original Recipe Chicken",
        description: "2 pieces of our signature fried chicken",
        price: 249,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXIC2KEYs6YvIqLApS4xCMDI4Rxc5jHK2C5A&s",
        category: "Chicken",
        isVeg: false,
        bestseller: true,
        rating: 4.2,
      },
      {
        id: "6",
        name: "Zinger Burger",
        description: "Spicy chicken burger with mayo and lettuce",
        price: 199,
        image:
          "https://cdn.pixabay.com/photo/2014/10/23/18/05/burger-500054_1280.jpg",
        category: "Burgers",
        isVeg: false,
        rating: 4.1,
      },
      {
        id: "7",
        name: "Popcorn Chicken",
        description: "Bite-sized pieces of tender chicken",
        price: 179,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkioShot7uBJbJeqvKki1UMxD69i9SVOH1Cw&s",
        category: "Chicken",
        isVeg: false,
        bestseller: true,
        rating: 4.0,
      },
    ],
  },
  {
    id: "3",
    name: "Biryani Blues",
    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/d8/37/3a/chicken-biryani-leg-pc.jpg?w=700&h=400&s=1",
    rating: 4.5,
    deliveryTime: "35-40 mins",
    cuisine: ["Biryani", "Indian"],
    costForTwo: 500,
    distance: "3.2 km",
    description: "Authentic Hyderabadi biryani and Indian cuisine",
    address: "789 Koramangala, Bangalore",
    phone: "+91 9876543212",
    menu: [
      {
        id: "8",
        name: "Chicken Biryani",
        description: "Aromatic basmati rice with tender chicken pieces",
        price: 349,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoIycguxFgTpIN3L00tYQhJ2WkypXj5w_QkQ&s",
        category: "Biryani",
        isVeg: false,
        bestseller: true,
        rating: 4.6,
      },
      {
        id: "9",
        name: "Mutton Biryani",
        description: "Rich and flavorful mutton biryani",
        price: 449,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW7pzNn4YiKs9PbUfHUsNH0rmgfVLaipZkxw&s",
        category: "Biryani",
        isVeg: false,
        rating: 4.7,
      },
      {
        id: "10",
        name: "Veg Biryani",
        description: "Vegetarian biryani with mixed vegetables",
        price: 299,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTobtYrM_BfFC73fzVOv4cm-reSL2QjbOWYAQ&s",
        category: "Biryani",
        isVeg: true,
        rating: 4.3,
      },
    ],
  },
  {
    id: "4",
    name: "McDonald's",
    image:
      "https://images.unsplash.com/photo-1606720335177-3d04e70fb13b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWNkb25hbGRzfGVufDB8fDB8fHww",
    rating: 3.9,
    deliveryTime: "15-20 mins",
    cuisine: ["Burgers", "Fast Food"],
    costForTwo: 350,
    distance: "1.2 km",
    description: "I'm lovin' it! Classic burgers, fries and more",
    address: "101 Commercial Street, Bangalore",
    phone: "+91 9876543213",
    menu: [
      {
        id: "11",
        name: "Big Mac",
        description: "Two all-beef patties, special sauce, lettuce, cheese",
        price: 249,
        image:
          "https://cdn.pixabay.com/photo/2014/10/23/18/05/burger-500054_1280.jpg",
        category: "Burgers",
        isVeg: false,
        bestseller: true,
        rating: 4.1,
      },
      {
        id: "12",
        name: "Chicken McNuggets",
        description: "Tender chicken pieces with dipping sauce",
        price: 179,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBwOIbQG_YDxO_POvu_Yr8RHqGV3ano05okw&s",
        category: "Chicken",
        isVeg: false,
        rating: 4.0,
      },
    ],
  },
  {
    id: "5",
    name: "Subway",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvDfNfzWCOqYzeqgmIk9Xkc9aUZhseVYjHfw&s",
    rating: 4.1,
    deliveryTime: "10-15 mins",
    cuisine: ["Sandwiches", "Healthy"],
    costForTwo: 300,
    distance: "0.8 km",
    description: "Eat fresh! Customizable sandwiches and healthy options",
    address: "202 Indiranagar, Bangalore",
    phone: "+91 9876543214",
    menu: [
      {
        id: "13",
        name: "Chicken Teriyaki",
        description: "Grilled chicken with teriyaki sauce",
        price: 199,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL2xvBzGIvHuJvrNDWiYiu5Py2zA5XPwIMMA&s",
        category: "Sandwiches",
        isVeg: false,
        bestseller: true,
        rating: 4.2,
      },
      {
        id: "14",
        name: "Veggie Delite",
        description: "Fresh vegetables with your choice of sauce",
        price: 149,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHDS8kcvnL7HRqWrKvLkFhBHGs0EFbpWzNyQ&s",
        category: "Sandwiches",
        isVeg: true,
        rating: 3.9,
      },
    ],
  },
  {
    id: "6",
    name: "Dominos",
    image:
      "https://plus.unsplash.com/premium_photo-1733306588881-0411931d4fed?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZG9taW5vcyUyMHBpenphfGVufDB8fDB8fHww",
    rating: 4.3,
    deliveryTime: "30-35 mins",
    cuisine: ["Pizza", "Italian"],
    costForTwo: 550,
    distance: "2.1 km",
    description: "Oh Yes We Did! Delicious pizzas delivered fast",
    address: "303 HSR Layout, Bangalore",
    phone: "+91 9876543215",
    menu: [
      {
        id: "15",
        name: "Farmhouse Pizza",
        description:
          "Delightful combination of onion, capsicum, tomato & grilled mushroom",
        price: 399,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhTDu9JbLgAPugZjCIAUIQg8pmhJu9Cssebg&s",
        category: "Pizza",
        isVeg: true,
        bestseller: true,
        rating: 4.4,
      },
      {
        id: "16",
        name: "Chicken Dominator",
        description: "Loaded with grilled chicken chunks, onion, capsicum",
        price: 499,
        image:
          "https://cdn.pixabay.com/photo/2020/05/17/04/22/pizza-5179939_1280.jpg",
        category: "Pizza",
        isVeg: false,
        rating: 4.5,
      },
    ],
  },
  {
    id: "7",
    name: "Starbucks",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiPenjZsqLBT5YW-TyW2pi5dCk_eeJDqMyMQ&s",
    rating: 4.4,
    deliveryTime: "5-10 mins",
    cuisine: ["Coffee", "Beverages"],
    costForTwo: 400,
    distance: "1.5 km",
    description:
      "To inspire and nurture the human spirit – one person, one cup and one neighborhood at a time",
    address: "404 UB City Mall, Bangalore",
    phone: "+91 9876543216",
    menu: [
      {
        id: "17",
        name: "Caramel Macchiato",
        description:
          "Espresso combined with vanilla syrup, steamed milk and caramel drizzle",
        price: 299,
        image:
          "https://cdn.pixabay.com/photo/2018/01/31/09/57/coffee-3120750_1280.jpg",
        category: "Coffee",
        isVeg: true,
        bestseller: true,
        rating: 4.6,
      },
      {
        id: "18",
        name: "Chocolate Croissant",
        description:
          "Buttery, flaky pastry wrapped around two pieces of chocolate",
        price: 199,
        image:
          "https://cdn.pixabay.com/photo/2014/11/28/08/03/brownie-548591_1280.jpg",
        category: "Bakery",
        isVeg: true,
        rating: 4.3,
      },
    ],
  },
  {
    id: "8",
    name: "Taco Bell",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ26IQWagSXzGcW7Na6IKyNyjKrkEJvlZDBjQ&s",
    rating: 3.8,
    deliveryTime: "20-25 mins",
    cuisine: ["Mexican", "Fast Food"],
    costForTwo: 450,
    distance: "3.0 km",
    description: "Live Más! Bold Mexican-inspired flavors",
    address: "505 Forum Mall, Bangalore",
    phone: "+91 9876543217",
    menu: [
      {
        id: "19",
        name: "Crunchy Taco",
        description:
          "Seasoned beef in a crunchy taco shell with lettuce and cheese",
        price: 149,
        image:
          "https://cdn.pixabay.com/photo/2017/06/29/20/09/mexican-2456038_1280.jpg",
        category: "Tacos",
        isVeg: false,
        bestseller: true,
        rating: 4.0,
      },
      {
        id: "20",
        name: "Veggie Burrito",
        description:
          "Seasoned rice, black beans, and fresh vegetables wrapped in a warm tortilla",
        price: 199,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSClERZfY6asG2GhT2-RnjR1eXmwjFDSpsaOg&s",
        category: "Burritos",
        isVeg: true,
        rating: 3.8,
      },
    ],
  },
];
