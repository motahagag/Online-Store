import { phrasesAr } from './phrases';

// أضف أي نص جديد هنا بالإنجليزي والعربي، واستخدمه بـ t('key') من useI18n().
export const translations = {
  en: {
    home: 'Home', shop: 'Shop', categories: 'Categories', about: 'About', contact: 'Contact', offers: 'Offers',
    cart: 'Cart', language: 'العربية',
    addToCart: 'Add to Cart', viewDetails: 'View Details',
    // Hero
    heroTitle: 'Discover the Latest Trends', heroSubtitle: 'Shop the newest arrivals and exclusive collections', shopNow: 'Shop Now',
    // Footer
    footerAbout: 'Your one-stop destination for fashion, electronics, and lifestyle products. Shop smart. Shop fast. Shop with confidence.',
    quickLinks: 'Quick Links', aboutUs: 'About Us', customerService: 'Customer Service', contactUs: 'Contact Us',
    shippingInfo: 'Shipping Info', returns: 'Returns', faq: 'FAQ', followUs: 'Follow Us', rights: 'All rights reserved.',
    // Cart
    yourCart: 'Your Cart', cartEmpty: 'Your cart is empty', continueShopping: 'Continue Shopping', remove: 'Remove',
    checkout: 'Proceed to Checkout', product: 'Product', price: 'Price', quantity: 'Quantity', total: 'Total',
    subtotal: 'Subtotal', shipping: 'Shipping', tax: 'Tax',
    // Checkout
    orderSummary: 'Order Summary', contactInfo: 'Contact Information', shippingAddress: 'Shipping Address',
    email: 'Email', firstName: 'First Name', lastName: 'Last Name', address: 'Address', city: 'City',
    postalCode: 'Postal Code', country: 'Country', phone: 'Phone Number', paymentMethod: 'Payment Method',
    codNotice: 'Cash on delivery: you pay when the order arrives. Online card payment will be available once a payment gateway is connected.',
    completeOrder: 'Complete Order', sending: 'Sending...', cartEmptyError: 'Your cart is empty',
    loginRequired: 'Please sign in first to complete your order', orderFailed: 'Something went wrong while sending the order',
    orderConfirmed: 'Order Confirmed!', orderThanks: 'Thank you for your purchase. Your order has been confirmed and will be shipped soon.',
    qty: 'Qty',
    favEmptyTitle: "Your Favorites is Empty", favEmptyText: "Start adding items you love to your favorites!", browseProducts: "Browse Products", item: "Item", items: "Items", clearAll: "Clear All",
    // Auth
    welcomeBack: 'Welcome Back', createAccount: 'Create Account', fullName: 'Full Name', password: 'Password',
    signIn: 'Sign In', signUp: 'Sign Up', noAccount: "Don't have an account? Sign up", haveAccount: 'Already have an account? Sign in',
  },
  ar: {
    home: 'الرئيسية', shop: 'المتجر', categories: 'الأقسام', about: 'من نحن', contact: 'اتصل بنا', offers: 'العروض',
    cart: 'السلة', language: 'English',
    addToCart: 'أضف للسلة', viewDetails: 'التفاصيل',
    heroTitle: 'اكتشف أحدث الصيحات', heroSubtitle: 'تسوّق أحدث الوصولات والمجموعات الحصرية', shopNow: 'تسوّق الآن',
    footerAbout: 'وجهتك الأولى للأزياء والإلكترونيات ومنتجات نمط الحياة. تسوّق بذكاء، تسوّق بسرعة، وتسوّق بثقة.',
    quickLinks: 'روابط سريعة', aboutUs: 'من نحن', customerService: 'خدمة العملاء', contactUs: 'اتصل بنا',
    shippingInfo: 'معلومات الشحن', returns: 'الاسترجاع', faq: 'الأسئلة الشائعة', followUs: 'تابعنا', rights: 'جميع الحقوق محفوظة.',
    yourCart: 'سلة المشتريات', cartEmpty: 'السلة فاضية', continueShopping: 'كمّل التسوّق', remove: 'حذف',
    checkout: 'إتمام الشراء', product: 'المنتج', price: 'السعر', quantity: 'الكمية', total: 'الإجمالي',
    subtotal: 'المجموع الفرعي', shipping: 'الشحن', tax: 'الضريبة',
    orderSummary: 'ملخص الطلب', contactInfo: 'بيانات التواصل', shippingAddress: 'عنوان الشحن',
    email: 'البريد الإلكتروني', firstName: 'الاسم الأول', lastName: 'اسم العائلة', address: 'العنوان', city: 'المدينة',
    postalCode: 'الرمز البريدي', country: 'الدولة', phone: 'رقم الموبايل', paymentMethod: 'طريقة الدفع',
    codNotice: 'الدفع عند الاستلام: بتدفع لما الطلب يوصلك. الدفع بالكارت هيتفعّل بعد ربط بوابة دفع.',
    completeOrder: 'إتمام الطلب', sending: 'جاري الإرسال...', cartEmptyError: 'السلة فاضية',
    loginRequired: 'لازم تسجّل دخول الأول عشان تكمّل الطلب', orderFailed: 'حصل خطأ أثناء إرسال الطلب',
    orderConfirmed: 'تم تأكيد طلبك!', orderThanks: 'شكراً لشرائك. تم تأكيد طلبك وهيتم شحنه قريباً.',
    qty: 'الكمية',
    favEmptyTitle: "مفضلتك فارغة", favEmptyText: "ابدأ بإضافة المنتجات التي تعجبك إلى المفضلة!", browseProducts: "تصفّح المنتجات", item: "منتج", items: "منتجات", clearAll: "مسح الكل",
    ...phrasesAr,
    welcomeBack: 'أهلاً بعودتك', createAccount: 'إنشاء حساب', fullName: 'الاسم بالكامل', password: 'كلمة المرور',
    signIn: 'تسجيل الدخول', signUp: 'إنشاء حساب', noAccount: 'معندكش حساب؟ سجّل الآن', haveAccount: 'عندك حساب؟ سجّل دخول',
  },
};
