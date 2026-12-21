<?php
/*
 * کپی این فایل به config.php و تکمیل مقادیر.
 * این فایل را هرگز در جای عمومی منتشر نکنید.
 */
return [
    'db' => [
        // mysql برای هاست اشتراکی (cPanel → MySQL Databases)
        // sqlite فقط برای آزمایش محلی
        'driver' => 'mysql',
        'host' => 'localhost',
        'name' => 'DATABASE_NAME',
        'user' => 'DATABASE_USER',
        'pass' => 'DATABASE_PASSWORD',
        'sqlite_path' => __DIR__ . '/data/community.sqlite',
    ],
    // فقط این آدرس‌ها اجازهٔ استفاده از API از مرورگر را دارند
    'allowed_origins' => ['https://soheilxcoder.github.io'],
    // یک رشتهٔ تصادفی بلند؛ فقط برای ساخت اولین مدیر
    'setup_token' => 'REPLACE_WITH_A_LONG_RANDOM_STRING',
    // نمک برای هش کردن IP؛ یک رشتهٔ تصادفی دیگر
    'ip_salt' => 'REPLACE_WITH_ANOTHER_LONG_RANDOM_STRING',
    'session_days' => 60,
    // دو پست اول هر حساب قبل از نمایش بررسی می‌شوند
    'auto_review_first_posts' => 2,
    // با این تعداد گزارش مستقل، محتوا موقتاً پنهان می‌شود
    'report_auto_hide_threshold' => 3,
];
