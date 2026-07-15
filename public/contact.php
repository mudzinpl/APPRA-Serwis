<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, max-age=0');

function respond(int $status, bool $success): void
{
    http_response_code($status);
    echo json_encode(
        ['success' => $success],
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    );
    exit;
}

function post_field(string $name): ?string
{
    if (!isset($_POST[$name]) || !is_string($_POST[$name])) {
        return null;
    }

    return trim(str_replace("\0", '', $_POST[$name]));
}

function text_length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

function contains_header_injection(string $value): bool
{
    return preg_match('/[\r\n]/', $value) === 1;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false);
}

$contentType = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
$requestedWith = $_SERVER['HTTP_X_REQUESTED_WITH'] ?? '';
if (strpos($contentType, 'multipart/form-data') !== 0 || $requestedWith !== 'XMLHttpRequest') {
    respond(403, false);
}

$requestHost = strtolower(preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? ''));
$sourceUrl = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$sourceHost = strtolower((string) parse_url($sourceUrl, PHP_URL_HOST));
if ($requestHost === '' || $sourceHost === '' || !hash_equals($requestHost, $sourceHost)) {
    respond(403, false);
}

$website = post_field('website');
if ($website === null) {
    respond(422, false);
}
if ($website !== '') {
    respond(200, true);
}

$fullName = post_field('fullName');
$phone = post_field('phone');
$email = post_field('email');
$vehicle = post_field('vehicle');
$registrationNumber = post_field('registrationNumber');
$caseType = post_field('caseType');
$description = post_field('description');
$preferredContact = post_field('preferredContact');
$rodoConsent = post_field('rodoConsent');

if (
    $fullName === null || $phone === null || $email === null || $vehicle === null ||
    $registrationNumber === null || $caseType === null || $description === null ||
    $preferredContact === null || $rodoConsent === null
) {
    respond(422, false);
}

if (
    $fullName === '' || text_length($fullName) > 120 ||
    $phone === '' || text_length($phone) > 40 ||
    $email === '' || text_length($email) > 190 ||
    $vehicle === '' || text_length($vehicle) > 120 ||
    $registrationNumber === '' || text_length($registrationNumber) > 30 ||
    $description === '' || text_length($description) > 3000
) {
    respond(422, false);
}

$allowedCaseTypes = [
    'szkoda komunikacyjna',
    'naprawa powypadkowa',
    'oględziny',
    'pojazd zastępczy',
    'inna sprawa',
];
$allowedContactTypes = ['telefon', 'e-mail'];

if (
    !in_array($caseType, $allowedCaseTypes, true) ||
    !in_array($preferredContact, $allowedContactTypes, true) ||
    $rodoConsent !== 'on'
) {
    respond(422, false);
}

if (
    contains_header_injection($fullName) ||
    contains_header_injection($email) ||
    filter_var($email, FILTER_VALIDATE_EMAIL) === false
) {
    respond(422, false);
}

$safeFullName = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $fullName) ?? '';
$safeEmail = filter_var($email, FILTER_SANITIZE_EMAIL);
if ($safeFullName === '' || $safeEmail === '' || !hash_equals($email, $safeEmail)) {
    respond(422, false);
}

$ipAddress = $_SERVER['REMOTE_ADDR'] ?? 'nieznany';
if (filter_var($ipAddress, FILTER_VALIDATE_IP) === false) {
    $ipAddress = 'nieznany';
}

date_default_timezone_set('Europe/Warsaw');
$sentAt = date('Y-m-d H:i:s T');
$subject = 'Nowe zgłoszenie ze strony APPRA Serwis';
$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

$message = implode("\r\n", [
    'Imię i nazwisko: ' . $safeFullName,
    'Telefon: ' . $phone,
    'E-mail: ' . $safeEmail,
    'Marka i model pojazdu: ' . $vehicle,
    'Numer rejestracyjny: ' . $registrationNumber,
    'Rodzaj sprawy: ' . $caseType,
    'Preferowana forma kontaktu: ' . $preferredContact,
    'Zgoda na politykę prywatności: TAK',
    '',
    'Treść wiadomości:',
    $description,
    '',
    'Data wysłania: ' . $sentAt,
    'Adres IP użytkownika: ' . $ipAddress,
]);

$encodedSender = '=?UTF-8?B?' . base64_encode('APPRA Serwis') . '?=';
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: ' . $encodedSender . ' <formularz@appraserwis.pl>',
    'Reply-To: ' . $safeEmail,
]);

$sent = @mail('serwis@appra.eu', $encodedSubject, $message, $headers);
respond($sent ? 200 : 500, $sent);
