export type Language = 'en' | 'id' | 'ms' | 'th';

export interface Translations {
  header: {
    logoAlt: string;
  };
  sidebar: {
    ceresPartner: string;
    searchPartners: string;
    clearSelection: string;
    noMatches: string;
    farm: string;
    searchFarms: string;
    noFarms: string;
    date: string;
    searchDates: string;
    noDates: string;
    scientificView: string;
    noProducts: string;
    descriptiveText: string;
    contactText: string;
    drZhengAlt: string;
    colorbar: {
      low: string;
      high: string;
      dry: string;
      wet: string;
    };
  };
  menu: {
    close: string;
    open: string;
  };
  products: {
    ndvi: { title: string; abbrev: string; body: string };
    gndvi: { title: string; abbrev: string; body: string };
    ndre: { title: string; abbrev: string; body: string };
    ndmi: { title: string; abbrev: string; body: string };
    change: {
      title: string;
      body1: string;
      warning: string;
      body2: string;
    };
  };
}

export const LANGUAGE_OPTIONS: { code: Language; countryCode: string; label: string }[] = [
  { code: 'en', countryCode: 'US', label: 'English' },
  { code: 'id', countryCode: 'ID', label: 'Bahasa Indonesia' },
  { code: 'ms', countryCode: 'MY', label: 'Bahasa Melayu' },
  { code: 'th', countryCode: 'TH', label: 'ภาษาไทย' },
];

export const translations: Record<Language, Translations> = {
  en: {
    header: {
      logoAlt: 'Ceres Logo',
    },
    sidebar: {
      ceresPartner: 'Ceres Partner',
      searchPartners: 'Search partners...',
      clearSelection: 'Clear selection',
      noMatches: 'No matches found',
      farm: 'Farm',
      searchFarms: 'Search farms...',
      noFarms: 'No farms found',
      date: 'Date',
      searchDates: 'Search dates...',
      noDates: 'No dates found',
      scientificView: 'Scientific View',
      noProducts: 'No products available',
      descriptiveText: 'Descriptive text to be added.',
      contactText:
        'If you are interested to learn more or seek to partner on CeresPeng, drop our Data Scientist Dr. Zheng, PengPeng an email at',
      drZhengAlt: 'Dr. Zheng PengPeng',
      colorbar: { low: 'Low', high: 'High', dry: 'Dry', wet: 'Wet' },
    },
    menu: { close: 'Close menu', open: 'Open menu' },
    products: {
      ndvi: {
        title: 'Normalized Difference Vegetative Index',
        abbrev: 'NDVI',
        body: 'is the original vegetative index used by National Aeronautics and Space Administration (NASA) that has shown a strong correspondence to vegetation leaves health as well as density. We have the raw value display as well as the normalized display that compares relative health within block region of interests.',
      },
      gndvi: {
        title: 'Green Normalized Difference Vegetative Index',
        abbrev: 'GNDVI',
        body: "replaces the red reflectance value of NDVI with the green reflectance value to tell us directly how green and dense vegetation leaves are. GNDVI interestingly can also be expressed in reverse, multiplying it by a negative sign, to become Normalized Difference Water Index (NDWI) to evaluate water clogging situation. We have the raw value display as well as the normalized display that compares relative health within block region of interests.",
      },
      ndre: {
        title: 'Normalized Difference Red Edge Index',
        abbrev: 'NDRE',
        body: 'is the little sibling of NDVI by bringing the two contrasting reflectance bands closer in spectra to offer a less sensitive change detection to help estimate smaller variations in vegetation health and density such as chlorophyll content. We have the raw value display as well as the normalized display that compares relative health within block region of interests.',
      },
      ndmi: {
        title: 'Normalized Difference Moisture Index',
        abbrev: 'NDMI',
        body: 'is a gauge for vegetation canopy moisture level. Not to be confused with soil moisture level which is normally detected using Synthetic Aperture Radar satellite systems. We have the raw value display as well as the normalized display that compares relative health within block region of interests.',
      },
      change: {
        title: 'Change Detection',
        body1: "is our powerful Artificial Intelligence solution for detecting all change purpose cases ranging from urban development to deforestation. Powered by our PengVision computer vision model, our AI is flexibly adjustable to detect the elusive temporal evolution of key features not noticeable by the human eye. Choice of purpose is up to the subscriber's choosing. Green stripes indicate positive change while red stripes indicate negative change.",
        warning:
          'Complete blocks of red stripes might indicate that comparison is impossible due to lack of high quality images from the previous month.',
        body2: 'Background is set to grey to ease viewing.',
      },
    },
  },

  id: {
    header: {
      logoAlt: 'Logo Ceres',
    },
    sidebar: {
      ceresPartner: 'Mitra Ceres',
      searchPartners: 'Cari mitra...',
      clearSelection: 'Hapus pilihan',
      noMatches: 'Tidak ada hasil',
      farm: 'Kebun',
      searchFarms: 'Cari kebun...',
      noFarms: 'Kebun tidak ditemukan',
      date: 'Tanggal',
      searchDates: 'Cari tanggal...',
      noDates: 'Tanggal tidak ditemukan',
      scientificView: 'Tampilan Ilmiah',
      noProducts: 'Produk tidak tersedia',
      descriptiveText: 'Teks deskriptif akan ditambahkan.',
      contactText:
        'Jika Anda tertarik untuk mengetahui lebih lanjut atau ingin bermitra di CeresPeng, kirimkan email kepada Ilmuwan Data kami Dr. Zheng, PengPeng di',
      drZhengAlt: 'Dr. Zheng PengPeng',
      colorbar: { low: 'Rendah', high: 'Tinggi', dry: 'Kering', wet: 'Basah' },
    },
    menu: { close: 'Tutup menu', open: 'Buka menu' },
    products: {
      ndvi: {
        title: 'Indeks Vegetasi Perbedaan Ternormalisasi',
        abbrev: 'NDVI',
        body: 'adalah indeks vegetasi orisinal yang digunakan oleh National Aeronautics and Space Administration (NASA) yang menunjukkan korespondensi kuat terhadap kesehatan dan kepadatan daun vegetasi. Kami memiliki tampilan nilai mentah serta tampilan ternormalisasi yang membandingkan kesehatan relatif dalam wilayah blok yang diminati.',
      },
      gndvi: {
        title: 'Indeks Vegetasi Perbedaan Ternormalisasi Hijau',
        abbrev: 'GNDVI',
        body: 'menggantikan nilai reflektansi merah NDVI dengan nilai reflektansi hijau untuk memberi tahu kita secara langsung seberapa hijau dan padat daun vegetasi. GNDVI menariknya juga dapat dinyatakan secara terbalik, dengan mengalikannya dengan tanda negatif, untuk menjadi Normalized Difference Water Index (NDWI) guna mengevaluasi situasi genangan air. Kami memiliki tampilan nilai mentah serta tampilan ternormalisasi yang membandingkan kesehatan relatif dalam wilayah blok yang diminati.',
      },
      ndre: {
        title: 'Indeks Tepi Merah Perbedaan Ternormalisasi',
        abbrev: 'NDRE',
        body: 'adalah adik kecil NDVI dengan membawa dua pita reflektansi yang kontras lebih dekat dalam spektra untuk menawarkan deteksi perubahan yang kurang sensitif guna membantu memperkirakan variasi yang lebih kecil dalam kesehatan dan kepadatan vegetasi seperti kandungan klorofil. Kami memiliki tampilan nilai mentah serta tampilan ternormalisasi yang membandingkan kesehatan relatif dalam wilayah blok yang diminati.',
      },
      ndmi: {
        title: 'Indeks Kelembaban Perbedaan Ternormalisasi',
        abbrev: 'NDMI',
        body: 'adalah alat ukur tingkat kelembaban kanopi vegetasi. Jangan disamakan dengan tingkat kelembaban tanah yang biasanya dideteksi menggunakan sistem satelit Synthetic Aperture Radar. Kami memiliki tampilan nilai mentah serta tampilan ternormalisasi yang membandingkan kesehatan relatif dalam wilayah blok yang diminati.',
      },
      change: {
        title: 'Deteksi Perubahan',
        body1: 'adalah solusi Kecerdasan Buatan kami yang canggih untuk mendeteksi semua kasus penggunaan perubahan mulai dari pembangunan perkotaan hingga deforestasi. Didukung oleh model computer vision PengVision kami, AI kami dapat disesuaikan secara fleksibel untuk mendeteksi evolusi temporal yang sulit dari fitur-fitur utama yang tidak terlihat oleh mata manusia. Pilihan tujuan terserah pelanggan. Garis hijau menunjukkan perubahan positif sementara garis merah menunjukkan perubahan negatif.',
        warning:
          'Blok penuh garis merah mungkin menunjukkan bahwa perbandingan tidak mungkin dilakukan karena kurangnya gambar berkualitas tinggi dari bulan sebelumnya.',
        body2: 'Latar belakang diatur ke abu-abu untuk memudahkan tampilan.',
      },
    },
  },

  ms: {
    header: {
      logoAlt: 'Logo Ceres',
    },
    sidebar: {
      ceresPartner: 'Rakan Ceres',
      searchPartners: 'Cari rakan...',
      clearSelection: 'Kosongkan pilihan',
      noMatches: 'Tiada padanan dijumpai',
      farm: 'Ladang',
      searchFarms: 'Cari ladang...',
      noFarms: 'Tiada ladang dijumpai',
      date: 'Tarikh',
      searchDates: 'Cari tarikh...',
      noDates: 'Tiada tarikh dijumpai',
      scientificView: 'Pandangan Saintifik',
      noProducts: 'Tiada produk tersedia',
      descriptiveText: 'Teks deskriptif akan ditambah.',
      contactText:
        'Jika anda berminat untuk mengetahui lebih lanjut atau ingin bermitra di CeresPeng, hantarkan e-mel kepada Saintis Data kami Dr. Zheng, PengPeng di',
      drZhengAlt: 'Dr. Zheng PengPeng',
      colorbar: { low: 'Rendah', high: 'Tinggi', dry: 'Kering', wet: 'Basah' },
    },
    menu: { close: 'Tutup menu', open: 'Buka menu' },
    products: {
      ndvi: {
        title: 'Indeks Perbezaan Ternormal Vegetasi',
        abbrev: 'NDVI',
        body: 'adalah indeks vegetasi asal yang digunakan oleh National Aeronautics and Space Administration (NASA) yang menunjukkan korespondensi kuat terhadap kesihatan dan ketumpatan daun vegetasi. Kami mempunyai paparan nilai mentah serta paparan ternormal yang membandingkan kesihatan relatif dalam kawasan blok yang diminati.',
      },
      gndvi: {
        title: 'Indeks Perbezaan Ternormal Vegetasi Hijau',
        abbrev: 'GNDVI',
        body: 'menggantikan nilai pantulan merah NDVI dengan nilai pantulan hijau untuk memberitahu kita secara langsung betapa hijau dan padatnya daun vegetasi. GNDVI menariknya juga boleh dinyatakan secara terbalik, dengan mendarabkannya dengan tanda negatif, untuk menjadi Normalized Difference Water Index (NDWI) bagi menilai situasi genangan air. Kami mempunyai paparan nilai mentah serta paparan ternormal yang membandingkan kesihatan relatif dalam kawasan blok yang diminati.',
      },
      ndre: {
        title: 'Indeks Pinggiran Merah Perbezaan Ternormal',
        abbrev: 'NDRE',
        body: 'adalah adik kepada NDVI yang membawa dua jalur pantulan yang berlawanan lebih hampir dalam spektrum untuk menawarkan pengesanan perubahan yang kurang sensitif bagi membantu menganggar variasi yang lebih kecil dalam kesihatan dan ketumpatan vegetasi seperti kandungan klorofil. Kami mempunyai paparan nilai mentah serta paparan ternormal yang membandingkan kesihatan relatif dalam kawasan blok yang diminati.',
      },
      ndmi: {
        title: 'Indeks Kelembapan Perbezaan Ternormal',
        abbrev: 'NDMI',
        body: 'adalah ukuran tahap kelembapan kanopi vegetasi. Jangan dikelirukan dengan tahap kelembapan tanah yang biasanya dikesan menggunakan sistem satelit Synthetic Aperture Radar. Kami mempunyai paparan nilai mentah serta paparan ternormal yang membandingkan kesihatan relatif dalam kawasan blok yang diminati.',
      },
      change: {
        title: 'Pengesanan Perubahan',
        body1: 'adalah penyelesaian Kecerdasan Buatan kami yang berkuasa untuk mengesan semua kes tujuan perubahan dari pembangunan bandar hingga penyahhutanan. Dikuasakan oleh model penglihatan komputer PengVision kami, AI kami boleh disesuaikan secara fleksibel untuk mengesan evolusi temporal yang sukar dari ciri-ciri utama yang tidak dapat dilihat oleh mata kasar. Pilihan tujuan adalah bergantung kepada pilihan pelanggan. Garis hijau menunjukkan perubahan positif manakala garis merah menunjukkan perubahan negatif.',
        warning:
          'Blok penuh garis merah mungkin menunjukkan bahawa perbandingan adalah mustahil kerana kekurangan imej berkualiti tinggi dari bulan sebelumnya.',
        body2: 'Latar belakang ditetapkan kepada kelabu untuk memudahkan penglihatan.',
      },
    },
  },

  th: {
    header: {
      logoAlt: 'โลโก้ Ceres',
    },
    sidebar: {
      ceresPartner: 'พันธมิตร Ceres',
      searchPartners: 'ค้นหาพันธมิตร...',
      clearSelection: 'ล้างการเลือก',
      noMatches: 'ไม่พบรายการที่ตรงกัน',
      farm: 'ฟาร์ม',
      searchFarms: 'ค้นหาฟาร์ม...',
      noFarms: 'ไม่พบฟาร์ม',
      date: 'วันที่',
      searchDates: 'ค้นหาวันที่...',
      noDates: 'ไม่พบวันที่',
      scientificView: 'มุมมองทางวิทยาศาสตร์',
      noProducts: 'ไม่มีผลิตภัณฑ์',
      descriptiveText: 'กำลังเพิ่มข้อความอธิบาย',
      contactText:
        'หากคุณสนใจที่จะเรียนรู้เพิ่มเติมหรือต้องการเป็นพันธมิตรกับ CeresPeng กรุณาส่งอีเมลถึงนักวิทยาศาสตร์ข้อมูลของเรา Dr. Zheng, PengPeng ที่',
      drZhengAlt: 'Dr. Zheng PengPeng',
      colorbar: { low: 'ต่ำ', high: 'สูง', dry: 'แห้ง', wet: 'เปียก' },
    },
    menu: { close: 'ปิดเมนู', open: 'เปิดเมนู' },
    products: {
      ndvi: {
        title: 'ดัชนีพืชพรรณความแตกต่างปกติ',
        abbrev: 'NDVI',
        body: 'คือดัชนีพืชพรรณต้นแบบที่ใช้โดย National Aeronautics and Space Administration (NASA) ที่แสดงความสอดคล้องอย่างแข็งแกร่งต่อสุขภาพและความหนาแน่นของใบพืช เรามีการแสดงค่าดิบรวมถึงการแสดงค่าปกติที่เปรียบเทียบสุขภาพสัมพัทธ์ภายในพื้นที่บล็อกที่สนใจ',
      },
      gndvi: {
        title: 'ดัชนีพืชพรรณความแตกต่างปกติสีเขียว',
        abbrev: 'GNDVI',
        body: 'แทนที่ค่าการสะท้อนแสงสีแดงของ NDVI ด้วยค่าการสะท้อนแสงสีเขียวเพื่อบอกเราโดยตรงว่าใบพืชมีความเขียวและหนาแน่นแค่ไหน GNDVI น่าสนใจตรงที่สามารถแสดงในทางกลับกันได้โดยคูณด้วยเครื่องหมายลบเพื่อกลายเป็น Normalized Difference Water Index (NDWI) สำหรับประเมินสถานการณ์น้ำท่วมขัง เรามีการแสดงค่าดิบรวมถึงการแสดงค่าปกติที่เปรียบเทียบสุขภาพสัมพัทธ์ภายในพื้นที่บล็อกที่สนใจ',
      },
      ndre: {
        title: 'ดัชนีขอบแดงความแตกต่างปกติ',
        abbrev: 'NDRE',
        body: 'คือน้องของ NDVI โดยนำสองแถบการสะท้อนแสงที่ตรงข้ามกันมาใกล้กันมากขึ้นในสเปกตรัมเพื่อนำเสนอการตรวจจับการเปลี่ยนแปลงที่มีความไวน้อยลงเพื่อช่วยประมาณการเปลี่ยนแปลงเล็กน้อยในสุขภาพและความหนาแน่นของพืช เช่น ปริมาณคลอโรฟิลล์ เรามีการแสดงค่าดิบรวมถึงการแสดงค่าปกติที่เปรียบเทียบสุขภาพสัมพัทธ์ภายในพื้นที่บล็อกที่สนใจ',
      },
      ndmi: {
        title: 'ดัชนีความชื้นความแตกต่างปกติ',
        abbrev: 'NDMI',
        body: 'คือเครื่องวัดระดับความชื้นของเรือนยอดพืช ไม่ควรสับสนกับระดับความชื้นในดินซึ่งโดยปกติตรวจจับโดยใช้ระบบดาวเทียม Synthetic Aperture Radar เรามีการแสดงค่าดิบรวมถึงการแสดงค่าปกติที่เปรียบเทียบสุขภาพสัมพัทธ์ภายในพื้นที่บล็อกที่สนใจ',
      },
      change: {
        title: 'การตรวจจับการเปลี่ยนแปลง',
        body1: 'คือโซลูชันปัญญาประดิษฐ์อันทรงพลังของเราสำหรับตรวจจับกรณีการเปลี่ยนแปลงทุกประเภท ตั้งแต่การพัฒนาเมืองไปจนถึงการตัดไม้ทำลายป่า ขับเคลื่อนโดยโมเดลการมองเห็นคอมพิวเตอร์ PengVision ของเรา AI ของเรามีความยืดหยุ่นในการปรับแต่งเพื่อตรวจจับวิวัฒนาการทางเวลาที่ยากจะสังเกตเห็นของคุณสมบัติสำคัญที่ตาเปล่ามองไม่เห็น การเลือกวัตถุประสงค์ขึ้นอยู่กับผู้สมัครสมาชิก แถบสีเขียวแสดงถึงการเปลี่ยนแปลงเชิงบวก ในขณะที่แถบสีแดงแสดงถึงการเปลี่ยนแปลงเชิงลบ',
        warning:
          'บล็อกแถบสีแดงทั้งหมดอาจบ่งชี้ว่าการเปรียบเทียบเป็นไปไม่ได้เนื่องจากขาดภาพคุณภาพสูงจากเดือนที่แล้ว',
        body2: 'พื้นหลังตั้งค่าเป็นสีเทาเพื่อความสะดวกในการดู',
      },
    },
  },
};
