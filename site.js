document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const translations = {
  "မီနူး": "Menu",
  "မူလစာမျက်နှာ": "Home",
  "ကျွန်ုပ်တို့အကြောင်း": "About us",
  "ထုတ်ကုန်": "Products",
  "ဓာတ်ပုံများ": "Gallery",
  "ဝန်ဆောင်မှု": "Services",
  "ဆက်သွယ်ရန်": "Contact",
  "ရန်ကုန် · မြန်မာ": "Yangon · Myanmar",
  "နယ်နိမိတ်ကို ခိုင်ခံ့စေပြီး": "Secure your perimeter.",
  "စိတ်ချလုံခြုံမှု ပေးပါသည်။": "Protect what matters.",
  "လုံခြုံရေးသံဆူးကြိုး ဖြန့်ဖြူးခြင်းမှ စနစ်တကျ တပ်ဆင်ပေးခြင်းအထိ — အိမ်၊ စက်ရုံ၊ ဂိုဒေါင်နှင့် ခြံဝင်းများအတွက် ဝန်ဆောင်မှုပေးပါသည်။": "From security razor wire supply to professional installation for homes, factories, warehouses, and compounds.",
  "ဈေးနှုန်းမေးမြန်းရန်": "Request a quote",
  "ဝန်ဆောင်မှုများ": "Explore services",
  "ကာကွယ်မှုကောင်းဖို့": "Better protection starts",
  "မှန်ကန်တဲ့ရွေးချယ်မှု။": "with the right choice.",
  "Saw Bwar Lay Bo Bo Maung Company Limited သည် ရန်ကုန်မြို့အခြေစိုက် လုံခြုံရေးသံဆူးကြိုး ဖြန့်ဖြူးတပ်ဆင်ရေးလုပ်ငန်းဖြစ်ပါသည်။": "Saw Bwar Lay Bo Bo Maung Company Limited is a Yangon-based security razor wire supplier and installation provider.",
  "နေရာအခြေအနေနှင့် လိုအပ်ချက်ကို အရင်နားထောင်ပြီး သင့်တော်သောစနစ်ကို အကြံပြုကာ တပ်ဆင်ပေးပါသည်။": "We listen to your needs, recommend a suitable system for your site, and provide installation.",
  "လုပ်ငန်းအကြောင်းပိုမိုသိရှိရန်": "Learn more about us",
  "လုံခြုံရေးသံဆူးကြိုး": "Security razor wire",
  "ထုတ်ကုန်နှင့် တပ်ဆင်မှု": "Products & installation",
  "သင့်နေရာအတွက်": "Protection designed",
  "သင့်တော်သောကာကွယ်မှု။": "for your site.",
  "ခြံစည်းရိုး၊ အဆောက်အအုံနံရံနှင့် လုပ်ငန်းသုံးခြံဝင်းများတွင် တပ်ဆင်နိုင်သည့် သံဆူးကြိုးစနစ်များကို ဆွေးနွေးရွေးချယ်နိုင်ပါသည်။": "Explore razor wire systems for fences, building walls, and commercial compounds.",
  "ထုတ်ကုန်အသေးစိတ်": "Product details",
  "ရှာဖွေလေ့လာရန်": "Explore",
  "လိုအပ်တာကို": "Everything you need,",
  "တစ်မျက်နှာချင်း ကြည့်ပါ။": "one page at a time.",
  "ကုမ္ပဏီအကြောင်း၊ ထုတ်ကုန်၊ ဓာတ်ပုံနှင့် ဝန်ဆောင်မှုများကို သက်ဆိုင်ရာစာမျက်နှာများတွင် သီးသန့်ဖတ်ရှုနိုင်ပါသည်။": "Explore our company, products, photos, and services on their own dedicated pages.",
  "စတင်ဆွေးနွေးရန်": "Let's get started",
  "သင့်နေရာအကြောင်း": "Tell us about",
  "ပြောပြပေးပါ။": "your site.",
  "Facebook စာမျက်နှာ": "Facebook page",
  "ကုမ္ပဏီအကြောင်း": "About the company",
  "လုံခြုံရေးအတွက်": "Protection with",
  "စိတ်ချယုံကြည်ရသော ရွေးချယ်မှု။": "a team you can trust.",
  "နယ်နိမိတ်တိုင်းအတွက်": "Thoughtful protection",
  "ဂရုတစိုက် ကာကွယ်မှု။": "for every boundary.",
  "လိုအပ်ချက်ကို နားထောင်ပြီး သင့်နေရာနှင့်ကိုက်ညီမည့် လုံခြုံရေးသံဆူးကြိုးစနစ်ကို ဆွေးနွေးရွေးချယ်ပေးပါသည်။": "We listen to your needs and help you choose a security razor wire system that suits your site.",
  "လုပ်ငန်းအကြောင်း": "Who we are",
  "Saw Bwar Lay Bo Bo Maung Company Limited သည် ရန်ကုန်မြို့အခြေစိုက် လုံခြုံရေးသံဆူးကြိုး ဖြန့်ဖြူးခြင်းနှင့် အပြည့်အစုံတပ်ဆင်ပေးခြင်း ဝန်ဆောင်မှုကို လုပ်ကိုင်ပါသည်။": "Saw Bwar Lay Bo Bo Maung Company Limited is based in Yangon and supplies and installs security razor wire systems.",
  "အိမ်ခြံဝင်း၊ စက်ရုံ၊ ဂိုဒေါင်၊ လုပ်ငန်းသုံးခြံဝင်းနှင့် အခြားနေရာများအတွက် လိုအပ်သော ကာကွယ်ရေးအဆင့်ကို ဆွေးနွေးပြီး၊ နေရာအခြေအနေအလိုက် လက်တွေ့ကျသောစနစ်ကို ရွေးချယ်နိုင်ရန် ကူညီပေးပါသည်။": "We discuss protection needs for homes, factories, warehouses, commercial compounds, and other sites, then help identify a practical system for the location.",
  "တပ်ဆင်မည့်နေရာ၊ အသုံးပြုမည့်ပုံစံနှင့် လိုအပ်ချက်ကို ဖုန်း သို့မဟုတ် Facebook မှတစ်ဆင့် တိုက်ရိုက်မေးမြန်းနိုင်ပါသည်။": "Contact us by phone or Facebook to discuss your installation site, preferred setup, and requirements.",
  "ခြံဝင်းလုံခြုံရေးအတွက်": "Razor wire systems",
  "သံဆူးကြိုးစနစ်များ။": "for perimeter security.",
  "သင့်နေရာအမျိုးအစားနှင့် တပ်ဆင်မည့်နယ်နိမိတ်ကို ဆွေးနွေးပြီး သင့်တော်သောထုတ်ကုန်ကို ရွေးချယ်ပါ။": "Discuss your site and boundary with us to find a suitable product.",
  "မြင်သာသော အတားအဆီး။": "A visible deterrent.",
  "ခြံစည်းရိုးနှင့် အဆောက်အအုံနံရံများ၏ အပေါ်ပိုင်းတွင် တပ်ဆင်အသုံးပြုရန် ရည်ရွယ်သည့် သံဆူးကြိုးစနစ်ဖြစ်ပါသည်။": "A razor wire system designed for installation along the top of fences and building walls.",
  "အလျား၊ တပ်ဆင်မည့်နေရာနှင့် လိုအပ်ချက်အလိုက် ရနိုင်သောအမျိုးအစားများကို မေးမြန်းနိုင်ပါသည်။ သင့်တော်သောအမျိုးအစားနှင့် တပ်ဆင်မှုကို အတည်ပြုရန် ကျွန်ုပ်တို့ထံ တိုက်ရိုက်ဆက်သွယ်ပါ။": "Ask us about available options for your required length, site, and application. Contact us to confirm product suitability and installation details.",
  "ရရှိနိုင်မှု မေးမြန်းရန်": "Check availability",
  "ခြံစည်းရိုးအပေါ်": "Fence-top installation",
  "ပတ်လည်ခြံစည်းရိုး၏ အပေါ်ဘက်တွင် ထပ်ဆောင်းကာကွယ်မှုအဖြစ် တပ်ဆင်ရန် ဆွေးနွေးနိုင်ပါသည်။": "Discuss adding an extra layer of protection along the top of your perimeter fence.",
  "နံရံအပေါ်ပိုင်း": "Wall-top installation",
  "အိမ်၊ ဂိုဒေါင်နှင့် စက်ရုံနံရံများအတွက် နေရာအခြေအနေအလိုက် တပ်ဆင်မှုကို စီစဉ်နိုင်ပါသည်။": "Plan a site-specific installation for homes, warehouses, and factory walls.",
  "ထောက်ပံ့မှုနှင့် တပ်ဆင်မှု": "Supply & installation",
  "ထုတ်ကုန်ရရှိနိုင်မှု၊ နေရာတိုင်းတာမှုနှင့် တပ်ဆင်ခြင်းအကြောင်း တစ်နေရာတည်းတွင် ဆွေးနွေးနိုင်ပါသည်။": "Discuss product availability, site measurements, and installation in one place.",
  "ဓာတ်ပုံပြခန်း": "Photo gallery",
  "တပ်ဆင်အသုံးပြုပုံကို": "See installation",
  "ဓာတ်ပုံများဖြင့် ကြည့်ပါ။": "examples in photos.",
  "ကြည်လင်သော သံဆူးကြိုး stock ဓာတ်ပုံများကို အရည်အသွေးမြင့် ပုံစံဖြင့် ထည့်သွင်းထားပါသည်။": "Clear, high-quality razor wire stock photos are included below.",
  "ခြံစည်းရိုးအပေါ် တပ်ဆင်မှု": "Fence-top installation",
  "လုံခြုံရေးသံဆူးကြိုး": "Security razor wire",
  "မူရင်းဓာတ်ပုံနှင့် နောက်ဆုံးတင်ထားသောပုံများကို": "View original and recent photos on the",
  "တွင် ကြည့်ရှုနိုင်ပါသည်။": ".",
  "မူရင်းပုံ": "Original photo",
  "မူရင်းပုံ ↗": "Original photo ↗",
  "Saw Bwar Lay Facebook ဓာတ်ပုံစာမျက်နှာ": "Saw Bwar Lay Facebook photos page",
  "ဝန်ဆောင်မှု": "Services",
  "ပစ္စည်းရွေးချယ်မှုမှ": "From product selection",
  "တပ်ဆင်ပြီးစီးသည်အထိ။": "through installation.",
  "သင့်ပရောဂျက်၏ နယ်နိမိတ်အခြေအနေကို ဆွေးနွေးပြီး လိုအပ်သည့်အဆင့်များကို စီစဉ်နိုင်ပါသည်။": "Discuss your perimeter requirements and plan the right steps for your project.",
  "01 / ဆွေးနွေးခြင်း": "01 / DISCUSS",
  "နေရာအခြေအနေ": "Understand the site",
  "တပ်ဆင်မည့်နေရာ၊ အကျယ်အဝန်းနှင့် သင့်လိုအပ်ချက်ကို အရင်မေးမြန်းဆွေးနွေးပါသည်။": "We start by discussing your location, boundary size, and requirements.",
  "02 / ရွေးချယ်ခြင်း": "02 / SELECT",
  "သင့်တော်သောစနစ်": "Choose a suitable system",
  "ရရှိနိုင်သောထုတ်ကုန်နှင့် တပ်ဆင်မည့်ပုံစံကို နေရာအလိုက် ရွေးချယ်ရန် ကူညီပေးပါသည်။": "We help you select an available product and installation approach for your site.",
  "03 / တပ်ဆင်ခြင်း": "03 / INSTALL",
  "အလုပ်ပြီးစီးမှု": "Complete the installation",
  "သဘောတူညီထားသော ထုတ်ကုန်ဖြန့်ဖြူးခြင်းနှင့် တပ်ဆင်ရေးအစီအစဉ်ကို ဆက်လက်ဆောင်ရွက်ပါသည်။": "We proceed with the agreed product supply and installation plan.",
  "ဝန်ဆောင်မှုမေးမြန်းရန်": "Ask about services",
  "ထုတ်ကုန်ရရှိနိုင်မှု၊ တပ်ဆင်မည့်နေရာနှင့် ဈေးနှုန်းအကြောင်း တိုက်ရိုက်မေးမြန်းနိုင်ပါသည်။": "Contact us directly about product availability, your installation site, and pricing.",
  "တိုက်ရိုက်ဆက်သွယ်ရန်": "CONTACT US DIRECTLY",
  "နေရာတစ်နေရာအတွက်": "For your site,",
  "အကြံပေးပြီး တပ်ဆင်ပေးပါမယ်။": "advise and install.",
  "Facebook ကဖြစ်ဖြစ်၊ ဖုန်းကနေဖြစ်ဖြစ် တိုက်ရိုက်ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။": "Reach us directly by phone or through Facebook.",
  "တပ်ဆင်မည့်နေရာ၊ အသုံးပြုမည့်ပုံစံနှင့် တပ်ဆင်မှုအကြောင်းကို ကြိုတင်ဆွေးနွေးနိုင်ပါသည်။": "Tell us about your installation site and requirements so we can discuss the right setup.",
  "ဖုန်းခေါ်ရန်": "PHONE",
  "တည်နေရာ": "LOCATION",
  "ရန်ကုန်၊ မြန်မာ။ Yangon, Myanmar": "Yangon, Myanmar",
  "လာရောက်မည့်အချိန်နှင့် လုပ်ငန်းဆောင်ရွက်နိုင်မှုကို ကြိုတင်ဖုန်းဆက်အတည်ပြုပါ။": "Please call ahead to confirm availability before visiting.",
  "လိပ်စာနှင့် ဆက်သွယ်ရန်": "Locations & contact",
  "ကျွန်ုပ်တို့၏": "Our",
  "ရုံးခွဲများ": "Locations",
  "ရန်ကုန်အရောင်းခန်း (၁)": "Yangon Showroom (1)",
  "အမှတ် (၃၄/A)၊ ကမ္ဘာအေးဘုရားခန်းမ၊ (နှင်းဆီကုန်းဘိုးဘွားရိပ်သာအရှေ့)၊ ဗဟန်းမြို့နယ်၊ ရန်ကုန်မြို့။": "No. 34/A, Kaba Aye Pagoda Hall, opposite Hninzigone Home for the Aged, Bahan Township, Yangon.",
  "ရန်ကုန်အရောင်းခန်း (၂)": "Yangon Showroom (2)",
  "အဆောင် (၃၆/A)၊ ပြည်လမ်းမကြီး၊ (၉) မိုင်၊ မရမ်းကုန်း၊ ရန်ကုန်မြို့။": "Building 36/A, Pyay Road, 9 Mile, Mayangone Township, Yangon.",
  "ရန်ကုန်အရောင်းခန်း (၃)": "Yangon Showroom (3)",
  "အမှတ် (၁၁၇)၊ အခန်း (၅)၊ မွေးမြူရေးနှင့်ရေလုပ်ငန်းဘဏ်ဘေး၊ စော်ဘွားကြီးကုန်းကားဝင်း၊ အင်းစိန်မြို့နယ်၊ ရန်ကုန်မြို့။": "No. 117, Room 5, beside the Livestock and Fisheries Bank, Sawbwar Gyi Kone Bus Terminal, Insein Township, Yangon.",
  "နေပြည်တော်အရောင်းခန်း": "Naypyidaw Showroom",
  "ဆင်ရတနာနှင့်မြင်းရတနာကြား၊ စိုက်ပျိုးရေးရုံးရှေ့၊ ဆောက်လုပ်ရေးတိုက်ခန်း၊ ပျဉ်းမနားမြို့၊ နေပြည်တော်။": "Between Sin Yadanar and Myin Yadanar, opposite the Agriculture Office, Construction Building, Pyinmana, Naypyidaw.",
  "မန္တလေးအရောင်းခန်း": "Mandalay Showroom",
  "အမှတ် (၄၃)၊ ၂၂ လမ်း၊ ၈၂ လမ်းနှင့် ၈၃ လမ်းကြား၊ အောင်မြေသာဇံမြို့နယ်၊ မန္တလေးမြို့။": "No. 43, 22nd Street, between 82nd and 83rd Streets, Aungmyaythazan Township, Mandalay.",
  "မှတ်ချက် - တဆင့်ရောင်းချရန် ကိုယ်စားလှယ်ပေးထားခြင်း လုံးဝမရှိပါ။": "Note: We do not have any authorized resellers.",
  "Saw Bwar Lay မူလစာမျက်နှာ": "Saw Bwar Lay home",
  "လမ်းညွှန်မီနူး ဖွင့်ရန်": "Open navigation menu",
  "အဓိကလမ်းညွှန်": "Main navigation",
  "ခြံစည်းရိုးပေါ်ရှိ သံဆူးကြိုးအနီးကပ်ပုံ၊ Pexels မှ stock ဓာတ်ပုံ": "Razor wire close-up, stock photo from Pexels",
  "ခြံစည်းရိုးပေါ်ရှိ သံဆူးကြိုးအနီးကပ်ပုံ၊ အလှဆင်ရည်ရွယ်ချက်အတွက် အသုံးပြုထားသော stock ဓာတ်ပုံ": "Razor wire close-up, stock photo from Pexels",
  "ဓာတ်ပုံပြခန်းကို ကြည့်ရန်": "View the photo gallery",
  "သံဆူးကြိုး၏ ရှင်းလင်းသော အနီးကပ်ဓာတ်ပုံ၊ Pexels stock image": "Clear razor wire close-up, stock photo from Pexels",
  "ခြံစည်းရိုးပေါ်ရှိ သံဆူးကြိုး၏ ကြည်လင်သော အနီးကပ်ဓာတ်ပုံ": "Clear close-up of razor wire on a fence",
  "သံဆူးကြိုးအသေးစိတ်၏ ကြည်လင်သော အနီးကပ်ဓာတ်ပုံ": "Clear close-up showing razor wire detail",
  "သံဆူးကြိုးအနီးကပ်ပုံ၊ အလှဆင်ရည်ရွယ်ချက်အတွက် အသုံးပြုထားသော stock ဓာတ်ပုံ": "Razor wire close-up used as a stock illustration",
  "သံဆူးကြိုး၏ ကြည်လင်သော အနီးကပ်ဓာတ်ပုံ၊ Pexels မှ stock ဓာတ်ပုံ": "Clear razor wire close-up, stock photo from Pexels",
  "လူနေအိမ်ခြံစည်းရိုးတစ်လျှောက် တပ်ဆင်ထားသော သံဆူးကြိုး": "Razor wire installed along a residential fence",
  "သံဆူးကြိုးကွိုင်များကို စင်ပေါ်တွင် စနစ်တကျ ပြသထားပုံ": "Razor wire coils neatly displayed on shelves",
  "အိမ်ခြံဝင်းအတွင်း တပ်ဆင်ထားသော သံဆူးကြိုးစည်းရိုး": "Razor wire fencing installed around a home",
  "တပ်ဆင်အသုံးပြုရန် အသင့်ရှိသော သံဆူးကြိုးကွိုင်များ": "Razor wire coils ready for installation",
  "အိမ်ခြံစည်းရိုးတစ်လျှောက် တပ်ဆင်ထားသော သံဆူးကြိုး": "Razor wire installed along a residential boundary",
  "အဆောက်အအုံနံရံနှင့်အမိုးပေါ် တပ်ဆင်ထားသော သံဆူးကြိုး": "Razor wire installed along a building wall and roof",
  "အုတ်နံရံနှင့် သံဆူးကြိုးကွိုင်ရှည်များ": "Razor wire coils installed along a brick wall",
  "အိမ်ခြံစည်းရိုးပေါ်ရှိ သံဆူးကြိုးကာရံမှု": "Razor wire barrier mounted on a residential fence",
  "လူနေအိမ်ခြံစည်းရိုးနှင့် သံဆူးကြိုးတပ်ဆင်မှု": "Razor wire installation around a residence",
  "သံဆူးကြိုးလုံခြုံရေးထုတ်ကုန်များ ပြသထားပုံ": "Security razor wire products on display",
  "ဆိုင်ရှေ့တွင် သံဆူးကြိုးကွိုင်များကို ပြသထားပုံ": "Razor wire coils displayed outside the shop",
  "နေအိမ်ခြံဝင်းအကာအရံ": "Residential perimeter protection",
  "နေအိမ်နယ်နိမိတ်တစ်လျှောက် တပ်ဆင်ထားသော သံဆူးကြိုး။": "Razor wire installed along a residential boundary.",
  "ခြံစည်းရိုးတစ်လျှောက်": "Along the perimeter fence",
  "အဆောက်အအုံခြံစည်းရိုးပေါ်ရှိ တပ်ဆင်ပြီးစီးမှု။": "Completed installation on a property fence.",
  "အဆောက်အအုံအကာအရံ": "Building perimeter protection",
  "နံရံနှင့်အမိုးပေါ်တွင် တပ်ဆင်ထားသော လုံခြုံရေးစနစ်။": "Security system installed along walls and roof.",
  "အပြင်ဘက်ခြံစည်းရိုး": "Exterior perimeter fence",
  "ခြံဝင်းတစ်လျှောက် စဉ်ဆက်မပြတ် တပ်ဆင်ထားပုံ။": "Continuous installation around the property.",
  "အုတ်နံရံကာကွယ်ရေး": "Brick wall protection",
  "သံဆူးကြိုးကွိုင်များဖြင့် နံရံပတ်လည် ကာရံထားပုံ။": "Razor wire coils installed along the wall.",
  "မြင်သာသောနယ်နိမိတ်": "Visible perimeter protection",
  "အုတ်တိုင်နှင့် သံတိုင်ပေါ်တွင် တပ်ဆင်ထားသော သံဆူးကြိုး။": "Razor wire installed along masonry and metal posts.",
  "အိမ်ခြံဝင်းတပ်ဆင်မှု": "Residential installation",
  "အိမ်ရာခြံစည်းရိုးတစ်လျှောက် ရှင်းလင်းသော အကာအရံ။": "A clear protective barrier along a residential fence.",
  "ထုတ်ကုန်ပြသမှု": "Product display",
  "တပ်ဆင်အသင့် လုံခြုံရေးသံဆူးကြိုး ထုတ်ကုန်များ။": "Security razor wire products ready for installation.",
  "ကုန်ပစ္စည်းစင်": "Product shelving",
  "သံဆူးကြိုးကွိုင်များကို စနစ်တကျ စင်ပေါ်တွင် ပြသထားပုံ။": "Razor wire coils neatly displayed on shelving.",
  "ကုန်ပစ္စည်းနမူနာ": "Product selection",
  "တပ်ဆင်အသုံးပြုမည့် သံဆူးကြိုးကွိုင်များကို ပြသထားပုံ။": "Razor wire coils prepared for installation.",
  "ပုံကြီးဖြင့်ကြည့်ရန်": "View image enlarged",
  "ပုံကြီးပိတ်ရန်": "Close enlarged image",
  "စော်ဘွားလေး — လက်တွေ့တပ်ဆင်ပြီးစီးမှုများ": "Saw Bwar Lay — Completed installations",
  "လုပ်ငန်းခွင်ဓာတ်ပုံများကို ကြည့်ရန် ↗": "View project photos ↗",
  "စော်ဘွားလေး၏ လက်တွေ့တပ်ဆင်ပြီးစီးမှုနှင့် ထုတ်ကုန်ဓာတ်ပုံများကို ကြည့်ရှုနိုင်ပါသည်။": "Explore real Saw Bwar Lay installations and product photos.",
  "စော်ဘွားလေး ဗိုလ်ဗိုလ်မောင် ကုမ္ပဏီလီမိတက်မှ တင်သွင်းသည့် နိုင်ငံခြားဖြစ် ဘလိတ်ဓားသွားဆူးကြိုး၏ အားသာချက်များ": "Advantages of imported razor wire supplied by Saw Bwar Lay Bo Bo Maung Co., Ltd.",
  "ခေတ်မီသေသပ်လှပပြီး ခိုင်ခံ့သော ဒီဇိုင်းပုံစံအမျိုးမျိုး ရရှိနိုင်ပါသည်။": "Choose from a range of modern, neat, attractive, and durable designs.",
  "ပလာယာဖြင့် အလွယ်တကူဖြတ်တောက်ရန် ခက်ခဲပြီး အဆက်ရာ၊ ဖြတ်ဆက်၊ ညှပ်ဆက်များ မပါဝင်ပါ။": "Designed to resist cutting with pliers, with no visible joints, splices, or clips.",
  "လူနေအိမ်၊ သံရုံး၊ စက်ရုံနှင့် ဂိုဒေါင်များ၏ လုံခြုံရေးအတွက် အထူးသင့်လျော်ပါသည်။": "Well suited to security around homes, embassies, factories, and warehouses.",
  "ဈေးနှုန်းသက်သာပြီး အရည်အသွေးမြင့်မားကောင်းမွန်ပါသည်။ နိုင်ငံခြားဖြစ် ဘလိတ်ဓားသွားဆူးကြိုးအစစ်ဖြစ်သောကြောင့် လှပ၊ သေသပ်၊ ချွန်ထက်ပြီး ကြာရှည်ခံအသုံးပြုနိုင်ပါသည်။": "Affordable and high quality. Genuine imported razor wire with a neat, attractive, sharp finish, made for long-lasting use.",
  "အရည်အသွေးမြင့် နိုင်ငံခြားထုတ် ဆက်စပ်ပစ္စည်းများကို ဝါရင့်ကျွမ်းကျင်ဝန်ထမ်းများက အိမ်အရောက် ပို့ဆောင်ပြီး လုပ်အားခမယူဘဲ တပ်ဆင်ပေးပါသည်။": "Experienced installers deliver high-quality imported accessories and provide installation with no labor charge.",
  "ရန်ကုန်နှင့် နေပြည်တော်တွင် ခေတ်မီသေသပ်လှပသော ဒီဇိုင်းများဖြင့် လူကြီးမင်းတို့ စိတ်တိုင်းကျ ၁၀၀% နေ့ချင်းပြီး၊ ပိတ်ရက်မရှိ၊ ဈေးနှုန်းသက်သာစွာဖြင့် တိုက်ရိုက်တပ်ဆင်ရောင်းချပေးနေပါသည်။": "In Yangon and Naypyidaw, we offer modern designs, customized service, same-day completion, and direct sales and installation at affordable prices, seven days a week."
};

const pageTitles = {
  "Saw Bwar Lay | လုံခြုံရေးသံဆူးကြိုး": "Saw Bwar Lay | Security Razor Wire",
  "ကျွန်ုပ်တို့အကြောင်း | Saw Bwar Lay": "About Us | Saw Bwar Lay",
  "ထုတ်ကုန် | Saw Bwar Lay": "Products | Saw Bwar Lay",
  "ဓာတ်ပုံများ | Saw Bwar Lay": "Gallery | Saw Bwar Lay",
  "ဝန်ဆောင်မှု | Saw Bwar Lay": "Services | Saw Bwar Lay",
  "ဆက်သွယ်ရန် | Saw Bwar Lay": "Contact | Saw Bwar Lay"
};

const descriptionTranslations = {
  "Saw Bwar Lay Bo Bo Maung Company Limited — security steel blade wire supply and installation in Yangon, Myanmar.": "Saw Bwar Lay Bo Bo Maung Company Limited — security razor wire supply and installation in Yangon, Myanmar.",
  "Saw Bwar Lay Bo Bo Maung Company Limited အကြောင်း — ရန်ကုန်မြို့ရှိ လုံခြုံရေးသံဆူးကြိုး ဖြန့်ဖြူးတပ်ဆင်ရေးလုပ်ငန်း။": "About Saw Bwar Lay Bo Bo Maung Company Limited, a security razor wire supplier and installer in Yangon.",
  "Saw Bwar Lay လုံခြုံရေးသံဆူးကြိုး ထုတ်ကုန်နှင့် တပ်ဆင်အသုံးပြုပုံများ။": "Explore Saw Bwar Lay security razor wire products and installation applications.",
  "Saw Bwar Lay Facebook စာမျက်နှာမှ အများမြင် လုံခြုံရေးသံဆူးကြိုးဓာတ်ပုံများ။": "Explore real Saw Bwar Lay installations and product photos.",
  "စော်ဘွားလေး၏ လက်တွေ့တပ်ဆင်ပြီးစီးမှုနှင့် ထုတ်ကုန်ဓာတ်ပုံများကို ကြည့်ရှုနိုင်ပါသည်။": "Explore real Saw Bwar Lay installations and product photos.",
  "Saw Bwar Lay လုံခြုံရေးသံဆူးကြိုး ဖြန့်ဖြူးခြင်း၊ နေရာဆွေးနွေးခြင်းနှင့် တပ်ဆင်ခြင်းဝန်ဆောင်မှုများ။": "Saw Bwar Lay security razor wire supply, site consultation, and installation services.",
  "Saw Bwar Lay Bo Bo Maung Company Limited ကို ဖုန်း သို့မဟုတ် Facebook မှတစ်ဆင့် ဆက်သွယ်မေးမြန်းရန်။": "Contact Saw Bwar Lay Bo Bo Maung Company Limited by phone or Facebook."
};

const originalText = new Map();
const originalAttributes = new Map();
let isEnglish = false;

const translateTextNodes = (toEnglish) => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const original = originalText.get(node);
    const trimmed = original.trim();
    const translated = translations[trimmed];
    if (toEnglish && translated) {
      node.nodeValue = original.replace(trimmed, translated);
    } else {
      node.nodeValue = original;
    }
  }
};

const translateAttributes = (toEnglish) => {
  document.querySelectorAll("[aria-label], img[alt]").forEach((element) => {
    ["aria-label", "alt"].forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      const key = `${element.tagName}:${attribute}`;
      if (!originalAttributes.has(key)) originalAttributes.set(key, new Map());
      const values = originalAttributes.get(key);
      if (!values.has(element)) values.set(element, element.getAttribute(attribute));
      const original = values.get(element);
      element.setAttribute(attribute, toEnglish ? (translations[original] || original) : original);
    });
  });
};

document.querySelectorAll(".language-switch").forEach((switcher) => {
  switcher.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      isEnglish = button.dataset.language === "en";
      document.documentElement.lang = isEnglish ? "en" : "my";
      document.title = isEnglish ? (pageTitles[document.title] || document.title) : [...Object.entries(pageTitles)].find(([, english]) => english === document.title)?.[0] || document.title;
      const description = document.querySelector('meta[name="description"]');
      if (description) {
        const original = description.dataset.original || description.content;
        description.dataset.original = original;
        description.content = isEnglish ? (descriptionTranslations[original] || original) : original;
      }
      translateTextNodes(isEnglish);
      translateAttributes(isEnglish);
      switcher.querySelectorAll("[data-language]").forEach((languageButton) => {
        languageButton.setAttribute("aria-pressed", String(languageButton.dataset.language === (isEnglish ? "en" : "my")));
      });
      switcher.setAttribute("aria-label", isEnglish ? "Choose language" : "ဘာသာစကားရွေးချယ်ရန်");
      const menuToggle = document.querySelector(".nav-toggle");
      if (menuToggle) menuToggle.setAttribute("aria-label", isEnglish ? "Open navigation menu" : "လမ်းညွှန်မီနူး ဖွင့်ရန်");
      const navigation = document.querySelector(".nav-links");
      if (navigation) navigation.setAttribute("aria-label", isEnglish ? "Main navigation" : "အဓိကလမ်းညွှန်");
    });
  });
});

const imageViewer = document.createElement("dialog");
imageViewer.className = "image-viewer";
imageViewer.setAttribute("aria-label", "ပုံကြီးဖြင့်ကြည့်ရန်");
const imageViewerClose = document.createElement("button");
imageViewerClose.className = "image-viewer-close";
imageViewerClose.type = "button";
imageViewerClose.textContent = "×";
imageViewerClose.setAttribute("aria-label", "ပုံကြီးပိတ်ရန်");
const imageViewerImage = document.createElement("img");
imageViewerImage.alt = "";
imageViewer.append(imageViewerClose, imageViewerImage);
document.body.append(imageViewer);

const openImageViewer = (image) => {
  imageViewerImage.src = image.currentSrc || image.src;
  imageViewerImage.alt = image.alt;
  imageViewer.showModal();
  imageViewerClose.focus();
};

document.querySelectorAll("img:not(.image-viewer img)").forEach((image) => {
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", "ပုံကြီးဖြင့်ကြည့်ရန်");
  image.addEventListener("click", (event) => {
    event.preventDefault();
    openImageViewer(image);
  });
  image.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openImageViewer(image);
  });
});

imageViewerClose.addEventListener("click", () => imageViewer.close());
imageViewer.addEventListener("keydown", (event) => {
  if (event.key === "Escape") imageViewer.close();
});
imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) imageViewer.close();
});
