HEALTHY CEYLON APP - install guide
==================================

මේ folder එකේ තියෙන files (index.html, sw.js, manifest.webmanifest, icons) ඔක්කොම එකට තියෙන්න ඕන.

1) නොමිලේ hosting එකක එක පාරක් upload කරන්න
   Option A - Netlify Drop (drag & drop): app.netlify.com/drop
      මේ folder එක (unzip කරලා) drag කරන්න. ඒ site එක ඔයාගේ account එකට claim කරන්න (නොමිලේ account එකක් ඕන).
   Option B - GitHub Pages: repository එකක් හදලා files upload කරලා Settings > Pages ON කරන්න.
   Option C - Cloudflare Pages (Direct Upload).
   (Website වල screens වෙනස් වෙන්න පුළුවන්. ඕනම free static hosting එකක් වැඩ.)
   ලැබෙන https:// link එක app එකේ address එක.

2) එක් එක් device එකේ install කරන්න (link එක open කරලා)
   iPhone / iPad : Safari > Share > Add to Home Screen
   Android tab   : Chrome > menu (3 dots) > Install app / Add to Home screen
   Windows (Asus laptop / desktop) : Chrome හෝ Edge > address bar එකේ Install icon, හෝ menu > Apps > Install this site as an app
   පළවෙනි පාර internet on කරලා open කරන්න. ඊට පස්සේ offline වුනත් වැඩ.

3) Update කරන හැටි (auto)
   index.html (හෝ අනිත් files) අලුත් version එකක් hosting එකට upload කළාම, ඒ link එකෙන් install කරපු හැම device එකම
   internet එක තියෙද්දී app එක open කරනකොට auto update වෙනවා. Re-install ඕන නැහැ.

4) Data ගැන වැදගත්
   Data save වෙන්නේ ඒ device එකේම. Device අතර auto sync නැහැ.
   එක device එකක entries අනිත් එකට ගන්න:  Home > Backup and devices
     - ඒ device එකේ "Download backup"
     - මේ device එකේ "Merge backup from another device"  (දෙපැත්තේම entries තියෙනවා, stock ආයෙත් ගණනය වෙනවා)
   "Restore" කියන්නේ මේ device එකේ ඔක්කොම replace කරනවා.
   Invoice number එක device අනුව වෙනස් වෙන්න "Invoice header details" > prefix එක (HC / HL / HP ...) වෙනස් කරන්න.

5) පරණ file version එකේ data තියෙනවා නම්
   පරණ එකේ "Download backup", අලුත් app එකේ "Restore (replace all data)".

6) 2026-12-11 අලුත් version එකේ වෙනස්කම්
   - Buy tab එක අයින් කරලා, raw material ගැනීම Spend tab එකට දැම්මා (Spend > Raw material purchase).
   - Pack tab එක Stock tab එක වුණා: Stock now table එක, packs හදන එක, සහ Blend (Masala Chai වගේ raw materials මිශ්‍ර කරලා හදන එක).
   - Home dashboard එකේ Stock now, Stock value, Raw material bought එකතු වුණා.
   - Products tab එකෙන් අලුත් product එකතු කරන්න, pack sizes වෙනස් කරන්න පුළුවන්.
   - Print වෙනුවට PDF: Invoice එක සහ reports PDF එකක් විදියට Share / Save කරන්න පුළුවන් (WhatsApp, Files, Print).
   - Invoice එක අලුත් design එකක්, bank details දාන්න field එකක් (Invoice header details ඇතුළේ).
   - දවස් 7කට වඩා backup නැත්නම් Home එකේ මතක් කරනවා.
   - පරණ data (sales, purchases, stock) ඒ විදියටම තියෙනවා. GitHub එකේ files replace කරන්න කලින් Home > Download backup කරගන්න.
