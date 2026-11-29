document.addEventListener('DOMContentLoaded', () => {
  const translations = {
    fa: {
      meta_title: 'دکتر امیر زرگر | دندانپزشک و متخصص ایمپلنت غرب تهران بلوار فردوس',
      meta_desc: 'دکتر امیر زرگر دندانپزشک عمومی با فعالیت حرفه‌ای از ۲۰۰۶، متخصص درمان‌های ترمیمی پیشرفته، پروتز و جراحی ایمپلنت دندان در بلوار فردوس شرق تهران و دبی (دارای مجوز DHA).',
      meta_keywords: 'دکتر امیر زرگر, دندانپزشک عمومی, دندانپزشک بلوار فردوس شرق, ایمپلنت دندان تهران, سینوس لیفت غرب تهران, مجوز DHA دبی, پروتز دندانی, درمان ترمیمی و زیبایی, عصب کشی',
      nav_home: 'خانه',
      nav_about: 'درباره من',
      nav_services: 'خدمات',
      nav_contact: 'تماس',
      hero_title: 'دکتر امیر زرگر',
      hero_degree: 'دندانپزشک عمومی <span dir="ltr">(D.D.S.)</span>',
      hero_img_alt: 'تصویر پرتره دکتر امیر زرگر، دندانپزشک عمومی (D.D.S.) و جراح ایمپلنت دندان در بلوار فردوس شرق تهران و دبی (DHA)',
      hero_desc_desktop: 'فعال در حوزه درمان‌های ترمیمی، پروتزهای دندانی و ایمپلنت<br>دارای مجوز سازمان بهداشت دبی (DHA)<br>و صلاحیت تخصصی ایمپلنت',
      hero_desc_mobile: 'درمان‌های ترمیمی، پروتزهای دندانی و ایمپلنت<br>دارای مجوز DHA دبی و صلاحیت ایمپلنت',
      action_map: 'مسیریابی',
      action_instagram: 'اینستاگرام',
      action_whatsapp: 'واتساپ',
      action_call: 'تماس',
      feat1_title: 'رویکرد جامع درمانی',
      feat1_sub: 'متناسب با نیاز هر بیمار',
      feat2_title: 'مجوز DHA و ایمپلنت',
      feat2_sub: 'سازمان بهداشت دبی',
      feat3_title: 'تجربه حرفه‌ای',
      feat3_sub: 'فعالیت حرفه‌ای از ۲۰۰۶',
      book_btn: 'دریافت نوبت',
      hours_label: 'ساعات پذیرش',
      hours_morning: 'صبح روزهای زوج: ۱۰ الی ۱۳',
      hours_evening: 'عصر شنبه تا چهارشنبه: ۱۶ الی ۲۰',
      addr_heading: 'آدرس',
      addr_city: 'تهران، بلوار فردوس شرق',
      addr_street: 'روبه‌روی باشگاه مخابرات، پلاک ۱۵۳',
      addr_unit: 'طبقه اول، واحد ۳',
      about_heading: 'درباره دکتر امیر زرگر (D.D.S.)',
      about_tab_bio: 'معرفی و مجوزها',
      about_tab_career: 'سوابق شغلی و مدیریتی',
      back_home: 'بازگشت به خانه',
      bio_title: 'معرفی و سوابق تحصیلی',
      bio_p1: 'دکتر امیر زرگر، دندانپزشک عمومی با فعالیت حرفه‌ای از سال ۲۰۰۶ در حوزه دندانپزشکی، مدیریت مراکز درمانی و ارائه خدمات تخصصی و عمومی دندانپزشکی در ایران و امارات متحده عربی (دبی) هستند.',
      bio_p2: 'ایشان فارغ‌التحصیل رشته دکترای جراحی دندان (Doctor of Dental Surgery – DDS) از دانشگاه آزاد اسلامی تهران (۲۰۰۰ تا ۲۰۰۶) بوده و دارای گواهینامه تخصصی دوره ایمپلنت دندان از مرکز جهاد دانشگاهی (ACECR – ۲۰۰۹) و امتیاز انجام درمان‌های پیشرفته ایمپلنت (DHA Implant Privilege) در دبی هستند.',
      cred1_title: 'دکترای DDS (۲۰۰۶)',
      cred1_sub: 'دانشگاه آزاد اسلامی تهران',
      cred2_title: 'مجوز DHA و ایمپلنت',
      cred2_sub: 'سازمان بهداشت دبی (Emirates ID)',
      cred3_title: 'گواهینامه ایمپلنت (۲۰۰۹)',
      cred3_sub: 'جهاد دانشگاهی (ACECR)',
      skills_title: 'توانمندی‌ها و صلاحیت‌های کلیدی',
      skill_1: 'انجام درمان‌های پیشرفته ایمپلنت، جراحی سینوس لیفت باز (Open Sinus Lift) و بازسازی هدایت‌شده استخوان (GBR)',
      skill_2: 'درمان‌های پروتزی ثابت، متحرک و اوردنچرهای متکی بر ایمپلنت',
      skill_3: 'انجام درمان‌های ترمیمی پیشرفته و پیچیده (بیش از ۷۰٪ مراجعان مطب خصوصی)',
      skill_4: 'مسلط به زبان‌های فارسی (زبان مادری) و انگلیسی (Fluent)',
      book_consult_btn: 'دریافت نوبت مشاوره و درمان',
      c1_date: 'ژوئن ۲۰۲۳ تا دسامبر ۲۰۲۳',
      c1_loc: 'دبی، امارات متحده عربی',
      c1_role: 'دندانپزشک عمومی — بیمارستان ایرانیان (Iranian Hospital L.L.C)',
      c1_desc: 'ارائه طیف گسترده‌ای از خدمات عمومی دندانپزشکی، ارزیابی سلامت دهان و دندان، مشاوره بهداشتی و کنترل درد پس از درمان برای بیماران بین‌المللی.',
      c2_date: 'سپتامبر ۲۰۱۳ تا آگوست ۲۰۲۳',
      c2_loc: 'تهران، ایران',
      c2_role: 'دندانپزشک عمومی — مطب خصوصی (Private Dental Office)',
      c2_desc: 'پذیرش روزانه حدود ۲۰ بیمار (۷۰٪ نیازمند درمان‌های ترمیمی پیشرفته و پیچیده)، انجام ایمپلنت، سینوس لیفت باز، GBR، اوردنچر و پروتزهای ثابت و متحرک.',
      c3_date: 'سپتامبر ۲۰۰۸ تا سپتامبر ۲۰۱۳',
      c3_loc: 'تهران، ایران',
      c3_role: 'مدیر و دندانپزشک — پلی‌کلینیک پارتیان (Partian Polyclinic)',
      c3_desc: 'مدیریت فعالیت‌های روزانه کلینیک، نظارت بر عملکرد و کیفیت درمان سایر دندانپزشکان، مدیریت جریان پذیرش بیش از ۱۰۰ بیمار و ارائه خدمات جراحی و عمومی.',
      c4_date: 'ژوئیه ۲۰۰۶ تا سپتامبر ۲۰۰۸',
      c4_loc: 'سمنان، ایران',
      c4_role: 'دندانپزشک عمومی — بیمارستان سمنان (Semnan Hospital)',
      c4_desc: 'معاینه و درمان بیش از ۲۰۰۰ بیمار در حوزه‌های درمان ریشه (RCT)، پروتزهای دندانی، جرم‌گیری حرفه‌ای، سیلانت و فلورایدتراپی.',
      srv_heading: 'خدمات',
      srv_sub: 'برای مشاهده راهنمای کامل درمان و تشخیص، روی هر خدمت کلیک کنید',
      srv_read_more: 'مشاهده توضیحات کامل',
      srv_modal_book: 'رزرو نوبت مشاوره برای این خدمت',
      s1_title: 'ایمپلنت دندان و جراحی سینوس لیفت در غرب تهران',
      s1_desc: 'جایگزینی دندان‌های ازدست‌رفته و بازسازی استخوان فک',
      s2_title: 'جراحی‌های دهان و دندان',
      s2_desc: 'انجام انواع جراحی‌های دهان و دندان',
      s3_title: 'درمان‌های ترمیمی و زیبایی دندان در بلوار فردوس',
      s3_desc: 'ترمیم دندان‌ها و بهبود زیبایی لبخند',
      s4_title: 'پروتزهای ثابت، متحرک و اوردنچر ایمپلنت در غرب تهران',
      s4_desc: 'پروتزهای متحرک، ثابت و متکی بر ایمپلنت',
      s5_title: 'اندودنتیکس و درمان ریشه (عصب‌کشی) در بلوار فردوس',
      s5_desc: 'درمان بیماری‌های ریشه (عصب‌کشی)',
      s6_title: 'پریودنتولوژی',
      s6_desc: 'تشخیص و درمان بیماری‌های لثه و بافت‌های نگهدارنده دندان',
      s7_title: 'تشخیص بیماری‌های دهان',
      s7_desc: 'معاینه و تشخیص ضایعات و بیماری‌های دهان',
      s8_title: 'دندانپزشکی کودکان',
      s8_desc: 'پیشگیری و درمان مشکلات دهان و دندان در کودکان',
      contact_heading: 'تماس و دریافت نوبت مطب',
      contact_info_title: 'راه‌های تماس مستقیم و نشانی مطب',
      contact_chip: 'پذیرش با تعیین وقت قبلی',
      call_clinic_label: 'تماس مستقیم مطب',
      wa_mobile_label: 'واتساپ و شماره موبایل',
      email_label: 'ایمیل مستقیم',
      c_addr_label: 'نشانی مطب تهران:',
      c_addr_val: 'تهران، بلوار فردوس شرق، روبه‌روی باشگاه مخابرات، پلاک ۱۵۳، طبقه اول، واحد ۳',
      c_hours_label: 'ساعات پذیرش:',
      c_hours_val: 'صبح روزهای زوج: ۱۰ الی ۱۳ | عصر شنبه تا چهارشنبه: ۱۶ الی ۲۰',
      map_google: 'گوگل مپ',
      map_neshan: 'نشان',
      map_balad: 'بلد',
      form_heading: 'درخواست نوبت آنلاین',
      trigger_desc: 'برای ثبت درخواست نوبت و هماهنگی زمان مراجعه با مطب دکتر امیر زرگر، دکمه زیر را بزنید تا فرم نوبت‌دهی باز شود.',
      lbl_name: 'نام و نام خانوادگی',
      ph_name: 'نام و نام خانوادگی شما',
      lbl_phone: 'شماره تماس',
      ph_phone: '09360263648',
      lbl_service: 'خدمت مورد نظر',
      lbl_shift: 'نوبت پیشنهادی مراجعه',
      submit_wa: 'ارسال درخواست نوبت در واتساپ',
      map_modal_title: 'مسیریابی به مطب دکتر امیر زرگر',
      open_google: 'باز کردن در Google Maps',
      open_neshan: 'باز کردن در مسیریاب نشان (Neshan)',
      open_balad: 'باز کردن در مسیریاب بلد (Balad)',
      call_modal_title: 'تماس تلفنی با مطب دکتر امیر زرگر',
      call_clinic_now: 'شماره‌گیری تلفن مطب:',
      wa_mobile_now: 'ارتباط در واتساپ:',
      footer_rights: 'تمامی حقوق این وب‌سایت محفوظ است.'
    },
    en: {
      meta_title: 'Dr. Amir Zargar, D.D.S. | Dentist & Implantology in West Tehran (Ferdows Blvd) & Dubai (DHA)',
      meta_desc: 'Dr. Amir Zargar, D.D.S., General Dentist with clinical practice since 2006, specializing in advanced restorative dentistry, prosthetics, dental implants & sinus lift in Ferdows Blvd Tehran and Dubai (DHA licensed).',
      meta_keywords: 'Dr. Amir Zargar DDS, General Dentist Dubai DHA, Dental Implants West Tehran, Ferdows Blvd Dentist, Sinus Lift, GBR, Prosthodontics, Restorative Dentistry',
      nav_home: 'Home',
      nav_about: 'About',
      nav_services: 'Services',
      nav_contact: 'Contact',
      hero_title: 'Dr. Amir Zargar',
      hero_degree: 'General Dentist <span dir="ltr">(D.D.S.)</span>',
      hero_img_alt: 'Portrait of Dr. Amir Zargar, D.D.S., General Dentist & Implant Practitioner in Ferdows Blvd Tehran and Dubai (DHA)',
      hero_desc_desktop: 'Focused on Restorative Dentistry, Prosthodontics & Implants<br>Licensed by Dubai Health Authority (DHA)<br>with DHA Implant Privilege',
      hero_desc_mobile: 'Restorative, Prosthodontics & Implants<br>Dubai DHA Licensed & Implant Privilege',
      action_map: 'Location',
      action_instagram: 'Instagram',
      action_whatsapp: 'WhatsApp',
      action_call: 'Call Clinic',
      feat1_title: 'Comprehensive Care',
      feat1_sub: 'Tailored to each patient',
      feat2_title: 'DHA & Implant Privilege',
      feat2_sub: 'Dubai Health Authority',
      feat3_title: 'Professional Experience',
      feat3_sub: 'Clinical practice since 2006',
      book_btn: 'Book Appointment',
      hours_label: 'Clinic Hours',
      hours_morning: 'Even days mornings: 10:00 – 13:00',
      hours_evening: 'Sat–Wed evenings: 16:00 – 20:00',
      addr_heading: 'Address',
      addr_city: 'Tehran, East Ferdows Blvd',
      addr_street: 'Opposite Mokhaberat Club, No. 153',
      addr_unit: '1st Floor, Unit 3',
      about_heading: 'About Dr. Amir Zargar (D.D.S.)',
      about_tab_bio: 'Profile & Licenses',
      about_tab_career: 'Clinical & Management',
      back_home: 'Back to Home',
      bio_title: 'Professional Profile & Education',
      bio_p1: 'Dr. Amir Zargar is a General Dentist with clinical practice since 2006 across dental care, clinic management, and general/implant dentistry in Iran and the United Arab Emirates (Dubai).',
      bio_p2: 'He earned his Doctor of Dental Surgery (D.D.S.) degree from Islamic Azad University of Tehran (2000–2006), holds a Dental Implants Certificate from ACECR (2009), and is licensed by the Dubai Health Authority (DHA) with registered DHA Implant Privilege.',
      cred1_title: 'D.D.S. Degree (2006)',
      cred1_sub: 'Islamic Azad University, Tehran',
      cred2_title: 'DHA & Implant Privilege',
      cred2_sub: 'Dubai Health Authority (Emirates ID)',
      cred3_title: 'Implant Certificate (2009)',
      cred3_sub: 'ACECR, Tehran',
      skills_title: 'Core Clinical Capabilities',
      skill_1: 'Dental implants, Open Sinus Lift surgery, and Guided Bone Regeneration (GBR)',
      skill_2: 'Fixed prosthodontics, removable dentures, and implant-supported overdentures',
      skill_3: 'Advanced & complex restorative treatments (~70% of private office cases)',
      skill_4: 'Fluent in Persian (Native) and English (Fluent)',
      book_consult_btn: 'Schedule Consultation & Care',
      c1_date: 'Jun 2023 – Dec 2023',
      c1_loc: 'Dubai, UAE',
      c1_role: 'General Dentist — Iranian Hospital L.L.C',
      c1_desc: 'Delivered comprehensive general dentistry, oral health assessments, preventive guidance, and post-treatment pain management for diverse patients.',
      c2_date: 'Sep 2013 – Aug 2023',
      c2_role: 'General Dentist — Private Dental Office',
      c2_desc: 'Managed ~20 daily patients (~70% requiring advanced/complex restorative care), implants, open sinus lift, GBR, overdentures, and fixed/removable prosthetics.',
      c3_date: 'Sep 2008 – Sep 2013',
      c3_loc: 'Tehran, Iran',
      c3_role: 'Manager & Dentist — Partian Polyclinic',
      c3_desc: 'Supervised daily clinic operations, dentist treatment quality, patient flow (100+ patients noted), oral surgery, and general dental care.',
      c4_date: 'Jul 2006 – Sep 2008',
      c4_loc: 'Semnan, Iran',
      c4_role: 'General Dentist — Semnan Hospital',
      c4_desc: 'Evaluated and treated 1,000–2,000+ patients across root canal therapy (RCT), prosthodontics, scaling/cleaning, sealants, and fluoride therapy.',
      srv_heading: 'Services',
      srv_sub: 'Click any service card to read full clinical & diagnostic details',
      srv_read_more: 'Read Full Guide',
      srv_modal_book: 'Book Consultation for This Service',
      s1_title: 'Dental Implants & Open Sinus Lift Surgery',
      s1_desc: 'Tooth replacement, implants & jawbone regeneration',
      s2_title: 'Oral & Dental Surgery',
      s2_desc: 'Comprehensive oral and dental surgical procedures',
      s3_title: 'Restorative & Esthetic Dentistry',
      s3_desc: 'Tooth restoration and smile esthetics enhancement',
      s4_title: 'Fixed, Removable & Implant Prosthodontics',
      s4_desc: 'Removable, fixed & implant-supported prostheses',
      s5_title: 'Endodontics (Root Canal Therapy)',
      s5_desc: 'Root canal therapy and pulp disease treatment',
      s6_title: 'Periodontics (Gum Care)',
      s6_desc: 'Diagnosis and care of gum & supporting tissues',
      s7_title: 'Oral Disease Diagnosis',
      s7_desc: 'Examination and diagnosis of oral lesions & conditions',
      s8_title: 'Pediatric Dentistry',
      s8_desc: 'Prevention and dental care for children',
      contact_heading: 'Contact & Clinic Appointments',
      contact_info_title: 'Direct Contact & Clinic Address',
      contact_chip: 'By Prior Appointment',
      call_clinic_label: 'Direct Clinic Phone',
      wa_mobile_label: 'WhatsApp & Mobile',
      email_label: 'Direct Email',
      c_addr_label: 'Tehran Clinic Address:',
      c_addr_val: 'Tehran, East Ferdows Blvd, Opp. Mokhaberat Club, No. 153, 1st Floor, Unit 3',
      c_hours_label: 'Clinic Hours:',
      c_hours_val: 'Even days mornings: 10:00–13:00 | Sat–Wed evenings: 16:00–20:00',
      map_google: 'Google Maps',
      map_neshan: 'Neshan Map',
      map_balad: 'Balad Map',
      form_heading: 'Online Appointment Request',
      trigger_desc: 'Click the button below to open the online appointment form and coordinate your visit with Dr. Amir Zargar’s clinic.',
      lbl_name: 'Full Name',
      ph_name: 'Your full name',
      lbl_phone: 'Phone Number',
      ph_phone: '09360263648',
      lbl_service: 'Requested Service',
      lbl_shift: 'Preferred Visit Time',
      submit_wa: 'Send Request via WhatsApp',
      map_modal_title: 'Directions to Dr. Amir Zargar Clinic',
      open_google: 'Open in Google Maps',
      open_neshan: 'Open in Neshan Map',
      open_balad: 'Open in Balad Map',
      call_modal_title: 'Call Dr. Amir Zargar Dental Clinic',
      call_clinic_now: 'Call Clinic Landline:',
      wa_mobile_now: 'Message on WhatsApp:',
      footer_rights: 'All rights reserved.'
    }
  };

  const serviceDetails = {
    s1: {
      fa: {
        title: 'ایمپلنت دندان و جراحی سینوس لیفت در غرب تهران',
        body: `
          <p><strong>ایمپلنت دندان</strong> ماندگارترین راهکار جایگزینی ریشه و تاج دندان‌های ازدست‌رفته است. دکتر امیر زرگر با گواهینامه دوره ایمپلنت جهاد دانشگاهی (۲۰۰۹) و مجوز رسمی صلاحیت ایمپلنت سازمان بهداشت دبی (DHA Implant Privilege)، درمان ایمپلنت را با بررسی دقیق استخوان و بایت انجام می‌دهند.</p>
          <h4>چه زمانی به این درمان نیاز دارید؟</h4>
          <ul>
            <li>از دست دادن یک یا چند دندان بر اثر پوسیدگی عمیق، شکستگی ریشه یا التهاب لثه</li>
            <li>لق بودن دندان مصنوعی و نیاز به کاشت ایمپلنت یا اوردنچر متکی بر ایمپلنت</li>
            <li>تحلیل استخوان فک بالا و نیاز به <strong>جراحی سینوس لیفت باز (Open Sinus Lift)</strong> یا <strong>بازسازی هدایت‌شده استخوان (GBR)</strong></li>
          </ul>
          <h4>چرا برای این درمان به دکتر امیر زرگر مراجعه کنیم؟</h4>
          <p>ترکیب سابقه بالینی از ۲۰۰۶، تجربه در مطب خصوصی تهران و بیمارستان دبی با مجوز DHA و تمرکز بر حفظ بافت‌های اطراف باعث می‌شود طرح درمان دقیق و متناسب با شرایط واقعی فک شما انتخاب شود.</p>
        `
      },
      en: {
        title: 'Dental Implants & Open Sinus Lift Surgery',
        body: `
          <p><strong>Dental implants</strong> offer a predictable, long-term solution for replacing missing teeth. Holding an ACECR Dental Implants Certificate (2009) and registered <strong>DHA Implant Privilege</strong> in Dubai, Dr. Amir Zargar provides comprehensive implant and bone grafting care.</p>
          <h4>When Do You Need This Treatment?</h4>
          <ul>
            <li>Missing one or more teeth due to decay, root fracture, or gum disease</li>
            <li>Unstable removable dentures requiring implant crowns or implant-supported overdentures</li>
            <li>Insufficient bone height in the upper jaw requiring <strong>Open Sinus Lift</strong> or <strong>Guided Bone Regeneration (GBR)</strong></li>
          </ul>
          <h4>Why See Dr. Amir Zargar?</h4>
          <p>Clinical practice since 2006, international experience in Tehran and Dubai under DHA standards, and careful bone/prosthetic planning ensure reliable outcomes.</p>
        `
      }
    },
    s2: {
      fa: {
        title: 'جراحی‌های دهان و دندان',
        body: `
          <p>مداخلات جراحی دهان و دندان برای رفع مشکلات پیچیده‌تر از ترمیم ساده، خارج کردن دندان‌های نهفته یا آماده کردن فک برای درمان‌های پروتزی و ایمپلنت انجام می‌شوند.</p>
          <h4>چه زمانی به جراحی دهان نیاز دارید؟</h4>
          <ul>
            <li>درد، فشار یا التهاب مکرر در ناحیه دندان عقل نهفته یا نیمه‌نهفته</li>
            <li>باقی ماندن ریشه دندان یا دندان‌های آسیب‌دیده‌ای که امکان نگهداری آن‌ها وجود ندارد</li>
            <li>نیاز به اصلاح لبه استخوان یا آماده‌سازی بافت پیش از پروتز و ایمپلنت</li>
          </ul>
          <h4>چرا برای این درمان به دکتر امیر زرگر مراجعه کنیم؟</h4>
          <p>تجربه مدیریتی و بالینی در پلی‌کلینیک، بیمارستان و مطب خصوصی همراه با رعایت دقیق اصول استریلیزاسیون و کنترل درد پس از عمل، آرامش و ایمنی بیشتری برای مراجعه‌کننده ایجاد می‌کند.</p>
        `
      },
      en: {
        title: 'Oral & Dental Surgery',
        body: `
          <p>Oral surgery addresses impacted teeth, non-restorable roots, and anatomical preparation needed for safe prosthetic or implant restoration.</p>
          <h4>When Do You Need Oral Surgery?</h4>
          <ul>
            <li>Recurring pain, swelling, or gum inflammation around impacted wisdom teeth</li>
            <li>Retained root fragments or broken teeth that cannot be restored</li>
            <li>Bone reshaping, Open Sinus Lift, or GBR prior to prosthetic/implant work</li>
          </ul>
          <h4>Why See Dr. Amir Zargar?</h4>
          <p>Over two decades of clinical practice since 2006 with strict infection control and clear post-operative care instructions.</p>
        `
      }
    },
    s3: {
      fa: {
        title: 'درمان‌های ترمیمی و زیبایی دندان در بلوار فردوس',
        body: `
          <p>درمان‌های ترمیمی و زیبایی دندان برای بازسازی ساختار ازدست‌رفته دندان و بهبود هماهنگی رنگ و فرم لبخند انجام می‌شوند. حدود ۷۰ درصد مراجعان مطب خصوصی دکتر امیر زرگر را موارد ترمیمی پیشرفته و پیچیده تشکیل می‌دادند.</p>
          <h4>چه زمانی به درمان ترمیمی و زیبایی نیاز دارید؟</h4>
          <ul>
            <li>حساسیت دندان به سرما، گرما یا شیرینی و ایجاد پوسیدگی یا تغییر رنگ</li>
            <li>شکستگی لبه دندان یا فرسوده و تیره شدن ترمیم‌های قدیمی</li>
            <li>تمایل به اصلاح فرم، بستن فاصله جزئی دندان‌ها یا زیبایی بیشتر لبخند</li>
          </ul>
          <h4>چرا برای این درمان به دکتر امیر زرگر مراجعه کنیم؟</h4>
          <p>رویکرد محافظه‌کارانه در حفظ بافت سالم دندان، دقت در تطابق رنگ و فرم و سابقه طولانی در درمان‌های ترمیمی پیچیده در بلوار فردوس شرق تهران.</p>
        `
      },
      en: {
        title: 'Restorative & Esthetic Dentistry',
        body: `
          <p>Restorative and esthetic dentistry rebuilds damaged tooth structure while improving natural shade, contour, and smile balance.</p>
          <h4>When Do You Need Restorative or Esthetic Care?</h4>
          <ul>
            <li>Sensitivity to cold, heat, or sweets, or visible decay and discoloration</li>
            <li>Chipped edges or worn, aging fillings that need replacement</li>
            <li>Desire for more natural tooth proportions and balanced smile aesthetics</li>
          </ul>
          <h4>Why See Dr. Amir Zargar?</h4>
          <p>Extensive hands-on experience—with roughly 70% of private office cases involving advanced restorative treatments—focused on conservative, natural results.</p>
        `
      }
    },
    s4: {
      fa: {
        title: 'پروتزهای ثابت، متحرک و اوردنچر ایمپلنت در غرب تهران',
        body: `
          <p>پروتزهای دندانی جایگزین دندان‌های ازدست‌رفته می‌شوند تا قدرت جویدن، تلفظ صحیح و فرم طبیعی صورت حفظ شود.</p>
          <h4>چه زمانی به پروتز دندانی نیاز دارید؟</h4>
          <ul>
            <li>از دست دادن یک یا چند دندان و نیاز به روکش یا بریج ثابت</li>
            <li>بی‌دندانی نسبی یا کامل و نیاز به پروتز متحرک استاندارد</li>
            <li>نیاز به افزایش ثبات دست‌دندان از طریق <strong>اوردنچر متکی بر ایمپلنت</strong></li>
          </ul>
          <h4>چرا برای این درمان به دکتر امیر زرگر مراجعه کنیم؟</h4>
          <p>تسلط هم‌زمان بر پروتزهای ثابت، متحرک و متکی بر ایمپلنت کمک می‌کند مناسب‌ترین گزینه از نظر کارایی جویدن و دوام برای شما انتخاب شود.</p>
        `
      },
      en: {
        title: 'Fixed, Removable & Implant Prosthodontics',
        body: `
          <p>Dental prosthetics restore chewing function, clear speech, and facial support when teeth are missing or heavily worn.</p>
          <h4>When Do You Need Prosthodontic Care?</h4>
          <ul>
            <li>Missing teeth requiring crowns or fixed bridges</li>
            <li>Partial or complete tooth loss needing removable dentures</li>
            <li>Loose dentures requiring <strong>implant-supported overdentures</strong> for stronger retention</li>
          </ul>
          <h4>Why See Dr. Amir Zargar?</h4>
          <p>Comprehensive experience across fixed, removable, and implant-supported prostheses tailored to each patient’s bite and anatomy.</p>
        `
      }
    },
    s5: {
      fa: {
        title: 'اندودنتیکس و درمان ریشه (عصب‌کشی) در بلوار فردوس',
        body: `
          <p><strong>درمان ریشه (عصب‌کشی)</strong> با پاک‌سازی و مهروموم کانال‌های داخل ریشه، درد و عفونت ناشی از درگیری عصب دندان را برطرف می‌کند تا دندان طبیعی حفظ شود.</p>
          <h4>چه زمانی به درمان ریشه نیاز دارید؟</h4>
          <ul>
            <li>درد خودبه‌خودی یا شبانه دندان یا درد ماندگار پس از تماس با سرد و گرم</li>
            <li>درد هنگام جویدن یا فشار روی دندان</li>
            <li>تورم لثه یا ایجاد جوش چرکی نزدیک ریشه دندان</li>
          </ul>
          <h4>چرا برای این درمان به دکتر امیر زرگر مراجعه کنیم؟</h4>
          <p>سابقه گسترده در درمان ریشه از ابتدای فعالیت حرفه‌ای در بیمارستان و کلینیک تا مطب خصوصی، همراه با بررسی دقیق وضعیت تاج برای ترمیم اصولی پس از عصب‌کشی.</p>
        `
      },
      en: {
        title: 'Endodontics (Root Canal Therapy)',
        body: `
          <p><strong>Root canal therapy (RCT)</strong> treats inflamed or infected dental pulp so your natural tooth can be preserved comfortably.</p>
          <h4>When Do You Need Root Canal Treatment?</h4>
          <ul>
            <li>Spontaneous or nighttime toothache, or lingering sensitivity to temperature</li>
            <li>Pain when biting down on the tooth</li>
            <li>Gum swelling or a localized abscess near the tooth root</li>
          </ul>
          <h4>Why See Dr. Amir Zargar?</h4>
          <p>Long-standing clinical experience in endodontics and post-endodontic restoration to protect the treated tooth long-term.</p>
        `
      }
    },
    s6: {
      fa: {
        title: 'پریودنتولوژی و درمان بیماری‌های لثه',
        body: `
          <p>بیماری‌های لثه و بافت‌های نگهدارنده دندان در صورت درمان نشدن می‌توانند باعث تحلیل استخوان و لقی دندان‌ها شوند.</p>
          <h4>چه زمانی به بررسی و درمان لثه نیاز دارید؟</h4>
          <ul>
            <li>خونریزی لثه هنگام مسواک زدن یا کشیدن نخ دندان</li>
            <li>تورم، قرمزی، حساسیت لثه یا بوی ناخوشایند دهان</li>
            <li>تحلیل لثه یا احساس لقی خفیف در دندان‌ها</li>
          </ul>
          <h4>چرا برای این درمان به دکتر امیر زرگر مراجعه کنیم؟</h4>
          <p>توجه هم‌زمان به سلامت لثه، کنترل جرم و آموزش مراقبت روزانه، پایه ایمنی برای تمام درمان‌های ترمیمی و ایمپلنت محسوب می‌شود.</p>
        `
      },
      en: {
        title: 'Periodontics & Gum Health Care',
        body: `
          <p>Periodontal care protects the gums and bone supporting your teeth and implants against inflammation and attachment loss.</p>
          <h4>When Do You Need Gum Care?</h4>
          <ul>
            <li>Bleeding gums during brushing or flossing</li>
            <li>Swollen, tender gums or persistent breath odor</li>
            <li>Gum recession or early tooth mobility</li>
          </ul>
          <h4>Why See Dr. Amir Zargar?</h4>
          <p>Preventive and periodontal evaluation integrated into every treatment plan for lasting oral stability.</p>
        `
      }
    },
    s7: {
      fa: {
        title: 'تشخیص بیماری‌های دهان و معاینه جامع',
        body: `
          <p>معاینه دقیق دهان و تشخیص به‌موقع ضایعات یا پوسیدگی‌ها، از تبدیل شدن مشکلات کوچک به درمان‌های پرهزینه و پیچیده جلوگیری می‌کند.</p>
          <h4>چه زمانی به معاینه و تشخیص دهان نیاز دارید؟</h4>
          <ul>
            <li>چکاپ دوره‌ای سلامت دهان و دندان حتی در صورت نداشتن درد شدید</li>
            <li>مشاهده زخم، لکه سفید یا قرمز یا برجستگی غیرعادی در مخاط دهان</li>
            <li>نیاز به طرح درمان شفاف و مرحله‌به‌مرحله پیش از شروع درمان‌ها</li>
          </ul>
          <h4>چرا برای این درمان به دکتر امیر زرگر مراجعه کنیم؟</h4>
          <p>بیش از دو دهه تجربه ارزیابی بالینی بیمارانی با نیازهای متنوع در ایران و دبی به مراجعه‌کننده کمک می‌کند تصویر روشن و قابل اعتمادی از وضعیت دهان خود داشته باشد.</p>
        `
      },
      en: {
        title: 'Oral Disease Diagnosis & Comprehensive Exam',
        body: `
          <p>Thorough oral examination and early diagnosis help catch dental and mucosal issues before they become complex or costly.</p>
          <h4>When Do You Need a Diagnostic Exam?</h4>
          <ul>
            <li>Routine dental checkups even without acute pain</li>
            <li>Unexplained sores, patches, or tissue changes in the mouth</li>
            <li>Seeking a clear, prioritized treatment plan before starting care</li>
          </ul>
          <h4>Why See Dr. Amir Zargar?</h4>
          <p>Clinical diagnostic experience since 2006 across hospital, polyclinic, private practice, and Dubai settings.</p>
        `
      }
    },
    s8: {
      fa: {
        title: 'دندانپزشکی کودکان و درمان‌های پیشگیرانه',
        body: `
          <p>مراقبت از دندان‌های شیری و دائمی در سنین کودکی، پایه سلامت دندان‌ها در بزرگسالی را می‌سازد و از ترس کودک از دندانپزشکی جلوگیری می‌کند.</p>
          <h4>چه زمانی به خدمات دندانپزشکی کودکان نیاز دارید؟</h4>
          <ul>
            <li>نیاز به <strong>فیشور سیلانت</strong> یا <strong>فلورایدتراپی</strong> برای پیشگیری از پوسیدگی دندان‌های کودک</li>
            <li>پوسیدگی دندان‌های شیری، حساسیت یا نیاز به آموزش صحیح مسواک زدن</li>
            <li>معاینه منظم رشد دندان‌ها و نظم فکی در سنین رشد</li>
          </ul>
          <h4>چرا برای این درمان به دکتر امیر زرگر مراجعه کنیم؟</h4>
          <p>تجربه کار با گروه‌های سنی مختلف و تاکید بر پیشگیری و درمان ملایم، فضای مطمئن و قابل اعتمادی برای کودکان و والدین فراهم می‌کند.</p>
        `
      },
      en: {
        title: 'Pediatric & Preventive Dentistry',
        body: `
          <p>Early preventive dental care protects developing teeth and helps children build comfortable, lasting oral hygiene habits.</p>
          <h4>When Do You Need Pediatric Dental Care?</h4>
          <ul>
            <li><strong>Dental sealants</strong> or <strong>fluoride therapy</strong> to prevent cavities</li>
            <li>Cavities in primary teeth or guidance on proper brushing habits</li>
            <li>Routine monitoring of tooth eruption and dental development</li>
          </ul>
          <h4>Why See Dr. Amir Zargar?</h4>
          <p>Patient-centered care since 2006 for patients across age groups, emphasizing prevention and gentle treatment.</p>
        `
      }
    }
  };

  const navTriggers = document.querySelectorAll('[data-view]');
  const navLinks = document.querySelectorAll('.nav-link');
  const viewPanels = document.querySelectorAll('.view-panel');

  const aboutTabBtns = document.querySelectorAll('[data-about-tab]');
  const aboutTabContents = document.querySelectorAll('.about-tab-content');

  const openBookingBtn = document.getElementById('openBookingBtn');
  const aboutBookingBtn = document.getElementById('aboutBookingBtn');
  const contactOpenBookingBtn = document.getElementById('contactOpenBookingBtn');
  const closeBookingBtn = document.getElementById('closeBookingBtn');
  const bookingModal = document.getElementById('bookingModal');

  const openMapModalBtn = document.getElementById('openMapModalBtn');
  const closeMapModalBtn = document.getElementById('closeMapModalBtn');
  const mapModal = document.getElementById('mapModal');

  const openCallModalBtn = document.getElementById('openCallModalBtn');
  const closeCallModalBtn = document.getElementById('closeCallModalBtn');
  const callModal = document.getElementById('callModal');

  const serviceCards = document.querySelectorAll('[data-service-id]');
  const serviceDetailModal = document.getElementById('serviceDetailModal');
  const serviceDetailTitle = document.getElementById('serviceDetailTitle');
  const serviceDetailBody = document.getElementById('serviceDetailBody');
  const closeServiceDetailBtn = document.getElementById('closeServiceDetailBtn');
  const serviceBookNowBtn = document.getElementById('serviceBookNowBtn');

  const bookingForm = document.getElementById('bookingForm');
  const serviceSelect = document.getElementById('serviceType');

  const langToggleBtn = document.getElementById('langToggleBtn');
  const langToggleLabel = document.getElementById('langToggleLabel');

  let currentLang = 'fa';
  let activeServiceKey = 's1';

  const updateSchemaForLang = (lang, dict) => {
    const schemaEl = document.getElementById('schemaDentist');
    if (!schemaEl) return;
    try {
      const schemaData = JSON.parse(schemaEl.textContent);
      if (schemaData['@graph'] && schemaData['@graph'][0]) {
        const dentist = schemaData['@graph'][0];
        dentist.inLanguage = lang;
        if (lang === 'en') {
          dentist.name = 'Dr. Amir Zargar, D.D.S.';
          dentist.description = dict.meta_desc;
          dentist.address = {
            '@type': 'PostalAddress',
            streetAddress: 'East Ferdows Blvd, Opp. Mokhaberat Club, No. 153, 1st Floor, Unit 3',
            addressLocality: 'Tehran',
            addressRegion: 'West Tehran',
            addressCountry: 'IR'
          };
          if (schemaData['@graph'][1] && schemaData['@graph'][1].mainEntity) {
            schemaData['@graph'][1].mainEntity = [
              {
                '@type': 'Question',
                name: 'Where is Dr. Amir Zargar’s dental clinic located and what are the hours?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Dr. Amir Zargar’s clinic is located at East Ferdows Blvd, Opp. Mokhaberat Club, No. 153, 1st Floor, Unit 3, West Tehran. Hours are 10:00–13:00 on even days mornings and 16:00–20:00 Saturday–Wednesday evenings.'
                }
              },
              {
                '@type': 'Question',
                name: 'What are Dr. Amir Zargar’s specialties and credentials?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Dr. Amir Zargar is a General Dentist (D.D.S.) with clinical practice since 2006, licensed by the Dubai Health Authority (DHA) with DHA Implant Privilege, specializing in dental implants, sinus lift, GBR, prosthodontics, and restorative dentistry.'
                }
              }
            ];
          }
        } else {
          dentist.name = 'دکتر امیر زرگر';
          dentist.description = dict.meta_desc;
          dentist.address = {
            '@type': 'PostalAddress',
            streetAddress: 'بلوار فردوس شرق، روبه‌روی باشگاه مخابرات، پلاک ۱۵۳، طبقه اول، واحد ۳',
            addressLocality: 'تهران',
            addressRegion: 'تهران، غرب تهران',
            addressCountry: 'IR'
          };
          if (schemaData['@graph'][1] && schemaData['@graph'][1].mainEntity) {
            schemaData['@graph'][1].mainEntity = [
              {
                '@type': 'Question',
                name: 'مطب دندانپزشکی دکتر امیر زرگر در تهران کجاست و ساعات پذیرش چگونه است؟',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'مطب دکتر امیر زرگر در غرب تهران، بلوار فردوس شرق، روبه‌روی باشگاه مخابرات، پلاک ۱۵۳، طبقه اول، واحد ۳ واقع شده است. ساعات پذیرش صبح روزهای زوج ۱۰ الی ۱۳ و عصر شنبه تا چهارشنبه ۱۶ الی ۲۰ است.'
                }
              },
              {
                '@type': 'Question',
                name: 'تخصص و سوابق حرفه‌ای دکتر امیر زرگر چیست؟',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'دکتر امیر زرگر دندانپزشک عمومی (D.D.S.) با فعالیت حرفه‌ای از سال ۲۰۰۶، دارای مجوز سازمان بهداشت دبی (DHA) و صلاحیت تخصصی ایمپلنت (DHA Implant Privilege) و متمرکز بر ایمپلنت، سینوس لیفت، GBR، پروتزهای دندانی و درمان‌های ترمیمی پیشرفته است.'
                }
              }
            ];
          }
        }
      }
      schemaEl.textContent = JSON.stringify(schemaData, null, 2);
    } catch (_) {}
  };

  const applyLanguage = (lang, syncUrl = true) => {
    currentLang = lang === 'en' ? 'en' : 'fa';
    const dict = translations[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'en' ? 'ltr' : 'rtl';
    document.title = dict.meta_title;

    if (langToggleLabel) {
      langToggleLabel.textContent = currentLang === 'en' ? 'FA' : 'EN';
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-content]').forEach((el) => {
      const key = el.getAttribute('data-i18n-content');
      if (dict[key] !== undefined) {
        el.setAttribute('content', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) {
        el.setAttribute('alt', dict[key]);
      }
    });

    if (serviceDetailModal && !serviceDetailModal.hidden && serviceDetails[activeServiceKey]) {
      const detail = serviceDetails[activeServiceKey][currentLang];
      serviceDetailTitle.textContent = detail.title;
      serviceDetailBody.innerHTML = detail.body;
    }

    updateSchemaForLang(currentLang, dict);

    if (syncUrl) {
      const params = new URLSearchParams(window.location.search);
      if (currentLang === 'en') {
        params.set('lang', 'en');
      } else {
        params.delete('lang');
      }
      const qs = params.toString();
      const newUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', newUrl);
    }
  };

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'fa' ? 'en' : 'fa', true);
    });
  }

  const validViews = ['home', 'about', 'services', 'contact'];

  const switchView = (targetView, updateHash = true) => {
    const safeView = validViews.includes(targetView) ? targetView : 'home';
    viewPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `view-${safeView}`);
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-view') === safeView);
    });

    if (updateHash) {
      const nextHash = safeView === 'home' ? '' : `#${safeView}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}${nextHash}`);
      }
    }
  };

  navTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const target = trigger.getAttribute('data-view');
      if (target) {
        switchView(target, true);
      }
    });
  });

  // Initial URL query (?lang=en) and hash (#about, #services, #contact) sync
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  if (urlLang === 'en' || urlLang === 'fa') {
    applyLanguage(urlLang, false);
  }

  const initialHash = window.location.hash.replace('#', '');
  if (validViews.includes(initialHash)) {
    switchView(initialHash, false);
  }

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    switchView(validViews.includes(h) ? h : 'home', false);
  });

  aboutTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-about-tab');
      aboutTabBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      aboutTabContents.forEach((content) => {
        content.classList.toggle('is-active', content.id === `about-tab-${targetTab}`);
      });
    });
  });

  const openServiceDetail = (srvKey) => {
    if (!serviceDetails[srvKey] || !serviceDetailModal) return;
    activeServiceKey = srvKey;
    const detail = serviceDetails[srvKey][currentLang];
    serviceDetailTitle.textContent = detail.title;
    serviceDetailBody.innerHTML = detail.body;
    serviceDetailModal.hidden = false;
    serviceDetailModal.style.display = 'flex';
  };

  const closeServiceDetail = () => {
    if (serviceDetailModal) {
      serviceDetailModal.hidden = true;
      serviceDetailModal.style.display = 'none';
    }
  };

  serviceCards.forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-service-id');
      if (key) openServiceDetail(key);
    });
  });

  if (closeServiceDetailBtn) closeServiceDetailBtn.addEventListener('click', closeServiceDetail);
  if (serviceDetailModal) {
    serviceDetailModal.addEventListener('click', (e) => {
      if (e.target === serviceDetailModal) closeServiceDetail();
    });
  }

  const openBooking = (event) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (bookingModal) {
      bookingModal.hidden = false;
      bookingModal.style.display = 'flex';
    }
  };
  const closeBooking = () => {
    if (bookingModal) {
      bookingModal.hidden = true;
      bookingModal.style.display = 'none';
    }
  };

  if (serviceBookNowBtn) {
    serviceBookNowBtn.addEventListener('click', () => {
      closeServiceDetail();
      if (serviceSelect) {
        const optionToSelect = serviceSelect.querySelector(`option[data-i18n="${activeServiceKey}_title"]`);
        if (optionToSelect) {
          serviceSelect.value = optionToSelect.value;
        }
      }
      openBooking();
    });
  }

  if (openBookingBtn) openBookingBtn.addEventListener('click', openBooking);
  if (aboutBookingBtn) aboutBookingBtn.addEventListener('click', openBooking);
  if (contactOpenBookingBtn) contactOpenBookingBtn.addEventListener('click', openBooking);
  if (closeBookingBtn) closeBookingBtn.addEventListener('click', closeBooking);
  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeBooking();
    });
  }

  const openMap = () => {
    if (mapModal) {
      mapModal.hidden = false;
      mapModal.style.display = 'flex';
    }
  };
  const closeMap = () => {
    if (mapModal) {
      mapModal.hidden = true;
      mapModal.style.display = 'none';
    }
  };

  if (openMapModalBtn) openMapModalBtn.addEventListener('click', openMap);
  if (closeMapModalBtn) closeMapModalBtn.addEventListener('click', closeMap);
  if (mapModal) {
    mapModal.addEventListener('click', (e) => {
      if (e.target === mapModal) closeMap();
    });
  }

  const openCall = () => {
    if (callModal) {
      callModal.hidden = false;
      callModal.style.display = 'flex';
    }
  };
  const closeCall = () => {
    if (callModal) {
      callModal.hidden = true;
      callModal.style.display = 'none';
    }
  };

  if (openCallModalBtn) openCallModalBtn.addEventListener('click', () => { setTimeout(openCall, 120); });
  if (closeCallModalBtn) closeCallModalBtn.addEventListener('click', closeCall);
  if (callModal) {
    callModal.addEventListener('click', (e) => {
      if (e.target === callModal) closeCall();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBooking();
      closeMap();
      closeCall();
      closeServiceDetail();
    }
  });

  const sendWhatsAppBooking = (name, phone, service, time) => {
    const message =
      currentLang === 'en'
        ? `Hello, Appointment request from Dr. Amir Zargar website:%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0APreferred Time: ${encodeURIComponent(time)}`
        : `سلام، درخواست نوبت از وب‌سایت دکتر امیر زرگر:%0Aنام: ${encodeURIComponent(name)}%0Aشماره تماس: ${encodeURIComponent(phone)}%0Aخدمت: ${encodeURIComponent(service)}%0Aنوبت پیشنهادی: ${encodeURIComponent(time)}`;
    const whatsappUrl = `https://wa.me/989360263648?text=${message}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('patientName').value.trim();
      const phone = document.getElementById('patientPhone').value.trim();
      const service = document.getElementById('serviceType').value;
      const time = document.getElementById('preferredTime').value;

      sendWhatsAppBooking(name, phone, service, time);
      closeBooking();
      bookingForm.reset();
    });
  }
});
