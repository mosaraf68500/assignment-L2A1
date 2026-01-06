const formatValue = (
  value: string | number | boolean
): string | number | boolean => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return !value;
  }
};

const getLength = (value: string | any[]): number => {
  if (typeof value == "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  }
  return 0;
};

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `'Name: ${this.name} , Age : ${this.age}'`;
  }
}
const person1 = new Person("John Doe", 30);

const person2 = new Person("Alice", 25);

type book = {
  title: string;
  rating: number;
};
const filterByRating = (value: book[]): book[] => {
  const highRatedBooks = value.filter((val) => val.rating > 4);
  return highRatedBooks;
};

const books = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];

type user = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const filterActiveUsers = (Users: user[]): user[] => {
  const activeUser = Users.filter((User) => User.isActive == true);
  return activeUser;
};

const users = [
  { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
  { id: 2, name: "Asha", email: "asha@example.com", isActive: false },
  { id: 3, name: "Rumi", email: "rumi@example.com", isActive: true },
];

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
const printBookDetails = (book: Book) => {
  const availability = book.isAvailable ? "Yes" : "No";
  console.log(`Title : ${book.title} Author:${book.author}
Published:${book.publishedYear} Available:${availability} `);
};
const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: false,
};
printBookDetails(myBook);

function getUniqueValues(arr1: number[], arr2: number[]): number[] {
  for (let i = 0; i < arr2.length; i++) {
    const value = arr2[i];
    if (value !== undefined) {
      let exists = false;
      for (let j = 0; j < arr1.length; j++) {
        if (arr1[j] === value) {
          exists = true;
          break;
        }
      }
      if (!exists) {
        arr1.push(value);
      }
    }
  }
  return arr1;
}

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];

interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

function calculateTotalPrice(products: Product[]): number {
  return products
    .map((product) => {
      const total = product.price * product.quantity;
      return product.discount ? total * (1 - product.discount / 100) : total;
    })
    .reduce((acc, curr) => acc + curr, 0);
}
const products: Product[] = [
  { name: "Pen", price: 30, quantity: 2 },
  { name: "Notebook", price: 25, quantity: 3, discount: 10 },
  { name: "Bag", price: 50, quantity: 1, discount: 20 },
];
