HEALTHY CEYLON APP - install guide
==================================

මේ folder එකේ තියෙන files ඔක්කොම (index.html, sw.js, manifest.webmanifest, logo.png, icons 4) repository එකේ root එකේම තියෙන්න ඕන.

1) GitHub Pages (දැනට පාවිච්චි කරන ක්‍රමය)
   Repository එකේ Add file > Upload files, මේ files ඔක්කොම drag කරන්න, Commit changes.
   එකම නම් වලින් upload කළාම පරණ files replace වෙනවා. විනාඩි 1-10කින් Pages update වෙනවා.
   App link: https://healthyceylon.github.io/Healthy-Ceylon/

2) එක් එක් device එකේ install කරන්න (link එක open කරලා)
   iPhone / iPad : Safari > Share > Add to Home Screen
   Android tab   : Chrome > menu (3 dots) > Install app / Add to Home screen
   Windows (Asus laptop) : Chrome හෝ Edge > address bar එකේ Install icon

3) Update කරන හැටි (auto)
   අලුත් files GitHub එකට upload කළාම, install කරපු හැම device එකම internet තියෙද්දී open කරනකොට auto update වෙනවා.

4) Tabs
   Home   : Cash in hand, Bank balance, customers ණය, suppliers ට ණය, due popup, stock, charts
   Stock  : packs හදන එක, Blend (Masala Chai), stock table
   Sell   : sale (Cash / Bank / Credit), Invoice, Receipt, ගෙවීම් add කරන එක
   Spend  : raw material purchase (Cash / Bank / Credit), වෙනත් වියදම්
   People : customer advance / ගෙවීම්, supplier ට ගෙවීම්
   Docs   : Quotation, Purchase order
   More   : Products add, Money (opening balances, bank deposit), Settings (bank details, credit days, reminder message), Cloud sync

5) CLOUD SYNC (device කිහිපයක data auto sync) - එක පාරක් set up කරන්න
   (Firebase නොමිලේ. Menu නම් ටිකක් වෙනස් වෙන්න පුළුවන්.)
   a) console.firebase.google.com ට Google account එකෙන් login වෙන්න. Add project > නමක් (උදා: healthy-ceylon) > Google Analytics OFF > Create.
   b) වම් menu: Build > Authentication > Get started > Sign-in method > Email/Password ON > Save.
   c) Authentication > Users > Add user: email එකක් (ඔයාගේ email එක හොඳයි) සහ password එකක් දාන්න. මේක තමයි "Sync login".
   d) Build > Realtime Database > Create Database > location (Singapore) > Start in LOCKED mode > Enable.
   e) Realtime Database > Rules tab. ඇති ඔක්කොම මකලා මේක paste කරන්න. YOUR_SYNC_EMAIL වෙනුවට (c) එකේ email එක ලියන්න (quotes තියාගන්න). Publish.
        {
          "rules": {
            ".read":  "auth != null && auth.token.email == 'YOUR_SYNC_EMAIL'",
            ".write": "auth != null && auth.token.email == 'YOUR_SYNC_EMAIL'"
          }
        }
      (මේකෙන් ඔයාගේ login එකට විතරක් data කියවන්න/ලියන්න පුළුවන්. වෙන කාටවත් බැහැ.)
   f) Realtime Database > Data tab එකේ උඩින් තියෙන URL එක copy කරන්න (https://....firebasedatabase.app).
   g) Project settings (gear icon) > General > "Your apps" > Web (</>) icon > app nickname > Register app. එතකොට පෙනෙන firebaseConfig එකේ apiKey එක copy කරන්න (Web API key).
   h) App එකේ More > Cloud sync: Database URL, Web API key, Sync email, Sync password ලියලා "Save and connect".
      "Synced" කියලා ආවොත් හරි. අනිත් හැම device එකකම (h) විතරක් කරන්න, එකම details.
   Data එකට උඩින් device එකේ ඉඳන් "● Synced" පෙන්නනවා. Internet නැතිවුණාම device එකේ save වෙලා, internet ආවම sync වෙනවා.

6) Backup
   Cloud sync තිබුණත් Home > Download backup (JSON) සතියකට වතාවක් Files/Drive එකට save කරන්න.
   "Merge backup" = දෙපැත්තේම entries තියාගන්නවා. "Restore" = මේ device එකේ ඔක්කොම replace.

7) Reminders (ණය මතක් කිරීම)
   App එක open කරද්දී due / overdue customers ට popup එකක් එනවා. WhatsApp හෝ SMS බොත්තම ඔබපුවාම message එක ලියවිලා open වෙනවා, Send ඔබන්න විතරයි.
   (නොමිලේ app එකකට ඉබේම යවන්න බැහැ.) Message එක More > Settings එකෙන් වෙනස් කරන්න පුළුවන්.

8) 2026-12-13 අලුත් දේවල් (More tab එකේ)
   Opening   : cash, bank, opening stock, ඔයාට එන පරණ ණය, ඔයා ගෙවන්න තියෙන ණය ඇතුළත් කරන්න. මේවා sales/purchases/expenses ලෙස ගණන් වෙන්නේ නැහැ, ලාභයට බලපාන්නේ නැහැ.
   Excel     : "Download staff Excel" = අද තත්ත්වයෙන් පටන් ගන්න සේවකයන්ට දෙන workbook එක (Purchases, Sales, Packing, Blends, Expenses, Receipts, SupplierPay, Transfers, Stock, Summary).
               මාසාන්තයේ ඔවුන් එවන file එක "Import the staff Excel" වලින් upload කරන්න. පළමුව check page එකක් පෙනේ (වැරදි තිබුණොත් පේළි අංක සහිතව). Confirm කළාම විතරයි data ඇතුළත් වෙන්නේ.
               හැම import එකක්ම කලින් data උඩට එකතු වෙනවා. වැරදුණොත් "Undo this import" කරන්න පුළුවන්.
   GitHub එකට upload කරන files: index.html, sw.js, jszip.min.js (අලුත්), logo.png, manifest.webmanifest, icons, README.txt

9) Login: Director සහ Others
   පළමු වතාවට app එක open කරද්දී Director password (6+ අකුරු) සහ Others password (4+ අකුරු) හදන්න. ඊට පස්සේ හැම open එකකදීම login වෙන්න ඕන.
   Director : සියල්ල (dashboard, cash, bank, ලාභය, ණය, delete, products add, settings, Cloud sync, Activity log).
   Others   : නම ටයිප් කරලා Others password දාන්න. Stock, Sell, Spend, People (forms), Docs විතරයි. Cash/bank/ලාභය/ණය ගාණ පේන්නේ නැහැ. Delete කරන්න බැහැ. අලුත් product දාන්න බැහැ.
   හැම entry එකකටම "Input by <නම>" සහ edit කළොත් "Edited by <නම>" පෙනෙනවා. Director ට More > Activity එකෙන් කවුරු මොකක්ද කළේ, පරණ ගාණ > අලුත් ගාණ බලන්න පුළුවන්.
   සටහන: මේක සාමාන්‍ය විශ්වාසවන්ත සේවකයන්ට ගැලපෙන ආරක්ෂාවක්. Cloud sync password එක සේවකයන්ට දෙන්න එපා.
10) අලුත් products (ඉබේම එකතු වේ): Honey Tamarind, Black Tea, Mixed Nuts & Seeds සහ raw materials (Tamarind, Sugar, Kithul Treacle, Cashews, Almonds, Walnuts, Pistachio, Pumpkin Seeds, Sunflower Seeds, Golden Raisins).
    Honey Tamarind / Mixed Nuts හදන්නේ Stock > "Blend or make from raw materials" වලින්. ඉස්සරහට වෙනත් product එකතු කරන්න More > Products (Director).

9) 2026-12-20 අලුත් දේවල් (Packaging, bottle/jar products, profit)
   More > Packaging : pouches (Black/Craft/Transparent zip lock, Aluminium, Polythene), bottle, sticker, box ලැයිස්තුව. අලුත් එකක් එකතු කරන්න (sizes දුන්නොත් size එකකට එකක් හැදෙනවා). කලින් තියෙන packaging stock "Opening" කොටසෙන් දාන්න.
   Spend > "Packaging purchase" : pouch / bottle / sticker මිලදී ගැනීම. ගාණ සහ ගෙවපු විදිය (Cash/Bank/Credit) සටහන් වෙනවා, supplier ට ණය People එකේ පේනවා.
                                  උදා: sticker 10ක් Rs 1000 => එකක් Rs 100 ලෙස stock එකට යනවා.
   Stock > "Make packs from loose stock" : pack කරද්දී පාවිච්චි කරන pouch / sticker (එක pack එකකට කීයක්ද) තෝරන්න. එවිට pack එකේ cost එකට packaging cost එකත් එකතු වෙනවා.
   Stock > "Make a finished product" : bottle/jar/mixed pack හදන්න.
       උදා: Mixed Nuts & Seeds, 330g, bottle 1ක් = nuts/seeds වර්ග 6ක් 50g බැගින් + Bottle 330g x1 + Sticker x1.
       Save කළාම: nuts/seeds loose stock එකින් එක 50g බැගින් අඩු වෙනවා, empty bottle සහ sticker stock අඩු වෙනවා, Mixed Nuts & Seeds bottle එක stock එකට එනවා.
       එක bottle එකක cost එක (ingredients + bottle + sticker) පෙනෙනවා. ඊළඟ පාර ඒ product + size එකම තෝරද්දී කලින් recipe එක ඉබේම පිරෙනවා.
   Sell : product, quantity, price ගහද්දී Director ට cost සහ profit (Rs සහ %) ඒ වෙලාවෙම පේනවා. Home එකේ Packaging stock සහ Packaging bought ද පේනවා.
   Stock tab : "Packaging stock" table (ඉතිරි ගාණ, එකක cost, වටිනාකම) සහ "Finished products made" ඉතිහාසය.
   Download : Spend > Packaging purchases, Stock > Packaging stock CSV/PDF.
   සටහන : staff Excel එකේ packaging තීරු තවම නැහැ. Packaging සහිත packing/bottle හැදීම app එකේම කරන්න.
   නිවැරදි කිරීම : Spend tab එකේ "Edit" බොත්තම පරණ version එකේ expense date field එකත් එක්ක අවුල් වුණා. ඒක හැදුවා.
