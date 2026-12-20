<?php

declare(strict_types=1);
require_once __DIR__ . '/bootstrap.php';

rateLimit('academy');
$data = readJsonBody();
$config = config();
$recipient = trim((string) ($config['academy_receiver'] ?? ''));
if (!filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
    respond(503, ['error' => 'Academy mail delivery is not configured']);
}

verifyTurnstile($data, $config, 'academy');
requireHumanTiming($data);
requireConsent($data);

$kind = textValue($data, 'kind', 20);
if (!in_array($kind, ['interest', 'inhouse'], true)) {
    respond(400, ['error' => 'Invalid academy inquiry type']);
}

$name = textValue($data, 'name', 160);
$email = emailValue($data, 'email');
$courseId = $kind === 'interest' ? textValue($data, 'courseId', 12, false) : '';
$courseTitle = $courseId !== '' ? textValue($data, 'courseTitle', 240) : '';
$courseDate = $courseId !== '' ? textValue($data, 'courseDate', 100) : '';
if ($courseId !== '' && !preg_match('/^\d+\.\d+$/D', $courseId)) {
    respond(400, ['error' => 'Invalid module ID']);
}
$message = $kind === 'inhouse' ? textValue($data, 'message', 2000, false) : '';

$fingerprint = [$kind, $name, $email, $courseId, $courseTitle, $courseDate, $message];
rejectObviousSpam($fingerprint);
rejectDuplicate('academy', $fingerprint);

$inhouse = $kind === 'inhouse';
$mail = mailer($config);
$mail->addAddress($recipient);
$mail->addReplyTo($email, $name);
$mail->Subject = $inhouse
    ? 'MOVIN Akademie: Neue Inhouse-Anfrage'
    : 'MOVIN Akademie: Neue unverbindliche Vormerkung' . ($courseId !== '' ? ' – Modul ' . $courseId : '');

$body = [
    $inhouse ? 'Über die Akademie-Seite wurde eine Inhouse-Anfrage eingereicht.'
        : 'Über die Akademie-Seite wurde ein unverbindliches Interesse vorgemerkt.',
    '',
    ($inhouse ? 'Praxis oder Einrichtung: ' : 'Name: ') . $name,
    'E-Mail: ' . $email,
];

if (!$inhouse) {
    $body[] = $courseId !== '' ? 'Modul: ' . $courseId . ' · ' . $courseTitle : 'Modul: Allgemeines Interesse';
    if ($courseDate !== '') {
        $body[] = 'Geplanter Termin: ' . $courseDate;
    }
}
if ($message !== '') {
    $body[] = '';
    $body[] = 'Interesse des Teams:';
    $body[] = $message;
}

$mail->Body = implode("\n", $body);
sendOrFail($mail);
markSubmission('academy', $fingerprint);
respond(200, ['message' => 'Academy inquiry sent']);
