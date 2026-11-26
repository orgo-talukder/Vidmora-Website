# ডাউনলোড পেজ ডকুমেন্টেশন (`download.html`)

## পেজের উদ্দেশ্য
নিরাপদ ও নির্ভুলভাবে অফিসিয়াল `Vidmora_v1.0.apk` ফাইল ডাউনলোডের ব্যবস্থা করা এবং নতুন Android ইউজারদের ছবি ও ধাপে ধাপে সহজ ভাষায় ইন্সটল করা শিখিয়ে দেওয়া।

---

## সেকশন তালিকা
1. **Page Hero**
2. **Primary Download Card & QR Code (মূল ডাউনলোড কার্ড ও স্ক্যানার)**
3. **Interactive 3-Step Installation Guide (৩ ধাপে ইন্সটল গাইড)**
4. **App Details & Release Notes (অ্যাপ সম্পর্কিত তথ্য ও নতুন আপডেট)**

---

### সেকশন ১ ও ২: Primary Download Card ও QR Code
- **রাখা হবে:**
  - অ্যাপ আইকন, নাম (`Vidmora Official Android App`), ভার্সন (`v1.0.0`), সাইজ (`64.3 MB`), সর্বনিম্ন Android ভার্সন (`Android 7.0+`)
  - সবুজ **Download Vidmora APK** বাটন ও **Copy Direct APK Link** বাটন
  - মোবাইল স্ক্যানের জন্য **QR Code**
  - **Security Verification Code** (আগের `SHA-256` লেবেল পরিবর্তন করে সাধারণ ইউজারের জন্য বোধগম্য করা হয়েছে, সাথে কপি বাটন)
- **সরানো/পরিবর্তন করা হয়েছে:**
  - `"Clean signed release build"` → `"Official release"`
  - `"Android 7.0+ (API 24)"` → `"Android 7.0+"` (`API 24` বাদ)
  - মূল ব্যাজ সারি থেকে `com.vidmora.app` প্যাকেজ পিল সরানো হয়েছে।

### সেকশন ৩: Interactive 3-Step Installation Guide
- **রাখা হবে:** ৩টি ক্লিকেবল ধাপ ও পাশে ভিজ্যুয়াল প্রিভিউ।
  - ধাপ ১: অফিসিয়াল APK ডাউনলোড করুন
  - ধাপ ২: এই সোর্স থেকে অনুমতি দিন (`Allow from this source`)
  - ধাপ ৩: ইন্সটল ও দ্রুত সেটআপ সম্পন্ন করুন
- **সরানো/পরিবর্তন করা হয়েছে:**
  - `"Install Media Engines"`, `"Media Add-on"`, `"4K video muxing and MP3 extraction"` → সরিয়ে সাধারণ `"দ্রুত সেটআপ সম্পন্ন করুন"` লেখা হয়েছে।

### সেকশন ৪: App Details & What's New
- **রাখা হবে:**
  - মূল তথ্য টেবিল: Version (`v1.0.0`), Download Size (`64.3 MB`), Minimum Android Version (`Android 7.0+`), Latest Supported Android (`Android 16`), Special Permissions (`None — works on any standard phone`)।
  - **Optional Collapsible (`Technical Details`):** শুধু অ্যাডভান্সড ইউজার চাইলে ক্লিক করে `App ID: com.vidmora.app` দেখতে পারবেন; সাধারণ ইউজারের চোখে এটি সামনে থাকবে না।
  - **What's New (Changelog):** সহজ ভাষায় ৪টি নতুন সুবিধার তালিকা।
- **সরানো/পরিবর্তন করা হয়েছে:**
  - `"Technical Specifications & Requirements"` → `"App Details"` / `"অ্যাপ সম্পর্কিত তথ্য"`
  - `"Root Access Required"` → `"Special Permissions"` / `"বিশেষ পারমিশন"`
  - `"API 24"`, `"API 36"`, `"Opus"`, `"On-demand modular media add-on installer"` — সব বাদ দেওয়া হয়েছে।

---

## সামগ্রিক টোন গাইডলাইন
- নতুন Android ইউজারও যেন কোনো ভয় বা দ্বিধা ছাড়াই ২ মিনিটে APK ইন্সটল করতে পারেন।
- ডেভেলপার টার্ম (API level, package identifier, root, modular installer) সামনে রাখা যাবে না।
