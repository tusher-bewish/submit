let myPromise = new Promise((resolve, reject) => {
  let success = true; // ধরো কাজ ঠিকঠাক হলো

  if (success) {
    resolve("✅ কাজ সফলভাবে সম্পন্ন!");
  } else {
    reject("❌ কিছু একটা ভুল হয়েছে!");
  }
});
let fetchData = new Promise((resolve, reject) => {
  console.log("📡 সার্ভারে অনুরোধ পাঠানো হলো...");

  setTimeout(() => {
    let success = true;

    if (success) {
      resolve("✅ ডেটা সফলভাবে পাওয়া গেছে!");
    } else {
      reject("❌ সার্ভার থেকে ডেটা আনা যায়নি!");
    }
  }, 2000);
});

fetchData
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err))
  .finally(() => console.log("🎯 অপারেশন শেষ"));
