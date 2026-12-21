<?php

declare(strict_types=1);
require_once __DIR__ . '/bootstrap.php';

rateLimit('sports');
$data = readJsonBody();
$config = config();

foreach (['standort', 'test', 'name', 'email', 'phone', 'message'] as $field) {
    if (isset($data[$field]) && !is_string($data[$field])) {
        respond(400, ['error' => 'Invalid form field']);
    }
}

$locations = [
    'lorettoberg' => ['label' => 'Freiburg – Lorettoberg', 'recipient' => $config['sports_lorettoberg_receiver'] ?? ''],
    'mooswald' => ['label' => 'Freiburg – Mooswald', 'recipient' => $config['sports_mooswald_receiver'] ?? ''],
];
$tests = [
    'beratung' => 'Beratung zur Testauswahl',
    'test-movin-check' => 'Movin Check',
    'test-verlauf' => 'Verlaufstest',
    'test-return-to-sport' => 'Return to Sport Test',
    'test-return-to-competition' => 'Return to Competition Test',
    'paket-comeback' => 'Paket Comeback',
    'team-check' => 'Team Check / Mannschaft',
];

$standort = textValue($data, 'standort', 40);
$test = textValue($data, 'test', 60);
if (!isset($locations[$standort], $tests[$test])) {
    respond(400, ['error' => 'Invalid location or test']);
}
if (in_array($test, ['test-return-to-competition', 'team-check'], true) && $standort !== 'mooswald') {
    respond(400, ['error' => 'Selected test is not offered at this location']);
}
$recipient = trim((string) $locations[$standort]['recipient']);
if (!filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
    respond(503, ['error' => 'Sports mail delivery is not configured']);
}

verifyTurnstile($data, $config, 'sports');
requireHumanTiming($data);
requireConsent($data);

$name = textValue($data, 'name', 160);
$email = emailValue($data, 'email');
$phone = textValue($data, 'phone', 80, false);
$message = textValue($data, 'message', 2000, false);

$fingerprint = [$standort, $test, $name, $email, $phone, $message];
rejectObviousSpam($fingerprint);
rejectDuplicate('sports', $fingerprint);

$mail = mailer($config);
$mail->addAddress($recipient);
$mail->addReplyTo($email, $name);
$mail->Subject = 'MOVIN Sports: Neue Anfrage – ' . $tests[$test];
$mail->Body = implode("\n", [
    'Über die MOVIN Sports-Seite wurde eine neue Anfrage eingereicht.',
    '',
    'Gewünschter Test: ' . $tests[$test],
    'Standort: ' . $locations[$standort]['label'],
    'Name: ' . $name,
    'E-Mail: ' . $email,
    'Telefon: ' . ($phone !== '' ? $phone : 'Nicht angegeben'),
    '',
    'Nachricht:',
    $message !== '' ? $message : 'Keine zusätzliche Nachricht',
]);

sendOrFail($mail);
markSubmission('sports', $fingerprint);
respond(200, ['message' => 'Sports inquiry sent']);
