### ✅ Readme: 
Create a README file to answer the following question-

 - What is JSX, and why is it used?
  🔹 JSX (JavaScript XML) হলো জাভাস্ক্রিপ্টের একটি syntax extension (অতিরিক্ত লেখার নিয়ম)। এটা দেখতে অনেকটা HTML-এর মতো, কিন্তু আসলে জাভাস্ক্রিপ্ট কোড।

 - What is the difference between State and Props?
  🔹 State হলো একটি কম্পোনেন্টের ভিতরের ডেটা বা অবস্থা, যা সময়ের সাথে পরিবর্তন হতে পারে।

  🔹 পরিবর্তনযোগ্য (Mutable) → useState বা setState দিয়ে পরিবর্তন করা যায়।

  🔹 কোথায় থাকে → শুধু সেই কম্পোনেন্টেই থাকে যেখানে ডিফাইন করা হয়েছে।

 - What is the useState hook, and how does it work?
   🔹useState হলো একটি React Hook, যা ফাংশনাল কম্পোনেন্টে state (অবস্থা/ডেটা) তৈরি ও ম্যানেজ করতে ব্যবহৃত হয়।

  🔹এটা আমাদের ভেতরের ডেটা (যেটা পরিবর্তন হতে পারে) ট্র্যাক করতে দেয়।

 - How can you share state between components in React?
   🔹React-এ state by default কম্পোনেন্টের মধ্যে local থাকে। কিন্তু নেক সময় আমরা চাই এক কম্পোনেন্টের state অন্য কম্পোনেন্টের সাথে শেয়ার করতে। এই কাজের জন্য React এ কয়েকটি পদ্ধতি আছে।

 - How is event handling done in React?
  🔹React-এ ইভেন্টের নাম camelCase ফর্ম্যাটে লেখা হয় (HTML এর মতো small letters নয়)।

  🔹ইভেন্ট হ্যান্ডলার function হিসেবে লেখা হয়, ডাবল কোটে নয়।