<?php
header('Content-Type: application/json'); // Indique que la réponse sera du JSON

$response = [];

// Vérifie si la requête a été envoyée avec la méthode POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {

  // Récupère et nettoie les données du formulaire
  $name = htmlspecialchars(trim($_POST['lname']));
  $email = filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL);
  $message = htmlspecialchars(trim($_POST['message']));

  // Valide les données
  if (empty($lname) || empty($email) || empty($message) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $response['status'] = 'error';
    $response['message'] = 'Veuillez remplir tous les champs correctement.';
  } else {
    // Paramètres de l'email
    $to = "georgesmariemah@yahoo.fr"; // Remplace par ton adresse email
    $subject = "Nouveau message de contact de " . $name;
    $headers = "From: " . $email . "\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    // Tente d'envoyer l'email
    if (mail($to, $subject, $message, $headers)) {
      $response['status'] = 'success';
      $response['message'] = 'Votre message a été envoyé avec succès !';
    } else {
      $response['status'] = 'error';
      $response['message'] = 'Une erreur est survenue lors de l\'envoi du message.';
    }
  }
} else {
  $response['status'] = 'error';
  $response['message'] = 'Méthode de requête non autorisée.';
}

echo json_encode($response);
