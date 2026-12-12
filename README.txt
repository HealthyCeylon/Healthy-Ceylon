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
