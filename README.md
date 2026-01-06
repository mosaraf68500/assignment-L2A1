



TypeScript আমাদের জাভাস্ক্রিপ্ট প্রোগ্রামিংকে আরও নিরাপদ এবং সুন্দর করে তোলে। আজ আমরা দুইটি গুরুত্বপূর্ণ বিষয় নিয়ে আলোচনা করব: 
Interface vs Type এবং keyof কীওয়ার্ড।

## What are some differences between interfaces and types in TypeScript?

TypeScript-এ আমরা অবজেক্টের টাইপ বা কাঠামো ডিফাইন করতে interface বা type alias ব্যবহার করতে পারি। এই দুটি একই কাজের জন্য ব্যবহৃত হলেও, কিছু পার্থক্য আছে।

Interface মূলত অবজেক্ট বা ক্লাসের কাঠামো বোঝানোর জন্য ব্যবহৃত হয়। অন্য interface এর সাথে extends করে সহজেই সম্প্রসারণ করা যায়। এছাড়া, একই নামে একাধিক interface ডিফাইন করলে তা অটোমেটিক একত্রিত হয়ে যায়।

Type alias আরও সাধারণ এবং ফ্লেক্সিবল। এটি শুধু অবজেক্ট নয়, প্রিমিটিভ, ইউনিয়ন, টাপল ইত্যাদির টাইপও ডিফাইন করতে পারে। কিন্তু type alias কে একই নামে একত্রিত করা যায় না।

উদাহরণ:

// Interface
interface Person {
    name: string;
    age: number;
}

interface Employee extends Person {
    employeeId: number;
}

// Type Alias
type User = {
    username: string;
    email: string;
};

type Admin = User & {
    role: string;
};

এখানে দেখা যায়, interface সহজে সম্প্রসারণ করা যায় এবং মর্জ করা যায়, আর type alias দিয়ে আমরা intersection (`&`) ব্যবহার করে type সম্প্রসারণ করি।


### What is the use of the keyof keyword in TypeScript? Provide an example

keyof হল TypeScript-এর একটি খুব শক্তিশালী ফিচার। এটি অবজেক্টের প্রোপার্টি নামগুলোকে টাইপ হিসেবে ব্যবহার করতে দেয়। এর ফলে আমরা শুধুমাত্র অবজেক্টে থাকা বৈধ প্রোপার্টি ব্যবহার করতে পারি, অন্য কিছু নয়।

উদাহরণ:


type Person = {
    name: string;
    age: number;
    city: string;
};

type PersonKeys = keyof Person; 


function getProperty(obj: Person, key: PersonKeys) {
    return obj[key];
}

const person: Person = { name: "Mosaraf", age: 22, city: "Barishal" };

console.log(getProperty(person, "name"));
console.log(getProperty(person, "age")); 

এখানে keyof ব্যবহার করে আমরা নিশ্চিত করেছি যে getProperty ফাংশনে শুধুমাত্র Person এর বৈধ প্রোপার্টিই ব্যবহার করা যাবে। এটি টাইপ সেফটি বাড়ায় এবং ভুলের সম্ভাবনা কমায়।


TypeScript ব্যবহার করলে কোড আরও নিরাপদ এবং বুঝতে সহজ হয়। Interface ও Type alias দিয়ে আমরা কাঠামো ঠিক করি, আর keyof দিয়ে প্রোপার্টি চেক করি।


