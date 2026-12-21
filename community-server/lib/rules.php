<?php
declare(strict_types=1);

/*
 * قوانین محتوا. این فهرست آغازین است و هر زمان می‌توانید گسترشش دهید.
 * پست یا دیدگاهی که یکی از این عبارت‌ها را داشته باشد، پیش از نمایش بررسی می‌شود.
 */
const HELD_TERMS = [
    'قطع دارو', 'داروهایم را قطع', 'دوز بالا', 'دوز زیاد', 'بدون نسخه', 'بدون پزشک',
    'تزریق', 'استروئید', 'فروش', 'خرید و فروش', 'واتس‌اپ', 'واتساپ', 'تلگرام', 'اینستاگرام',
    'شماره تماس', 'whatsapp', 'telegram', 'instagram', 'steroid', 'prescription', 'dosage',
];

const REPORT_REASONS = [
    'harassment' => 'آزار، تحقیر یا تهدید',
    'medical_risk' => 'توصیهٔ پزشکی خطرناک یا ادعای درمان قطعی',
    'spam' => 'تبلیغ، فروش یا هرزنامه',
    'sexual' => 'محتوای جنسی',
    'personal_info' => 'افشای اطلاعات شخصی',
    'self_harm' => 'تشویق به آسیب به خود',
    'appeal' => 'درخواست بررسی مجدد',
    'other' => 'سایر موارد',
];

const MOD_REASONS = [
    'harassment' => 'این محتوا آزار یا تحقیر دیگران را دربردارد.',
    'medical_risk' => 'این محتوا توصیهٔ پزشکی خطرناک یا ادعای درمان قطعی دارد.',
    'spam' => 'این محتوا تبلیغ، فروش یا هرزنامه است.',
    'sexual' => 'این محتوا با قوانین جامعه دربارهٔ محتوای جنسی در تضاد است.',
    'personal_info' => 'این محتوا اطلاعات شخصی یک فرد را بدون اجازه منتشر می‌کند.',
    'self_harm' => 'این محتوا آسیب به خود را تشویق یا عادی‌سازی می‌کند.',
    'other' => 'این محتوا با قوانین جامعه در تضاد است.',
    'review' => 'این محتوا تا بررسی تیم جامعه نمایش داده نمی‌شود.',
    'auto_hidden' => 'این محتوا به‌دلیل گزارش‌های متعدد، موقتاً پنهان شده و در حال بررسی است.',
];

function normalizeFa(string $s): string
{
    $s = mb_strtolower($s, 'UTF-8');
    $s = strtr($s, [
        'ي' => 'ی', 'ك' => 'ک', 'ۀ' => 'ه', "\u{200C}" => ' ',
        '۰' => '0', '۱' => '1', '۲' => '2', '۳' => '3', '۴' => '4',
        '۵' => '5', '۶' => '6', '۷' => '7', '۸' => '8', '۹' => '9',
    ]);
    return trim((string)preg_replace('/\s+/u', ' ', $s));
}

/** @return string[] matched reasons (empty means the text can be published) */
function holdReasons(string $text): array
{
    $reasons = [];
    $norm = normalizeFa($text);
    foreach (HELD_TERMS as $term) {
        if (str_contains($norm, normalizeFa($term))) {
            $reasons[] = 'term';
            break;
        }
    }
    if (preg_match('~(https?://|www\.)|\b[a-z0-9-]+\.(com|net|org|ir|io|co|me|ly)\b~iu', $text)) {
        $reasons[] = 'link';
    }
    return $reasons;
}

function validHandle(string $h): bool
{
    return (bool)preg_match('/^[\p{L}\p{N}_]{3,24}$/u', $h) && !preg_match('/^[0-9_]+$/', $h);
}
