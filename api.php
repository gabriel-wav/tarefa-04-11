<?php
// api.php - O PHP agora é apenas um Provedor de Dados (API)
require_once __DIR__ . '/src/Model/Task.php';

// Configuramos o cabeçalho para que o navegador entenda que estamos enviando JSON
if (!headers_sent()) {
    header('Content-Type: application/json');
}

$pdo = new PDO('sqlite:' . __DIR__ . '/tasks.sqlite');
$model = new Task($pdo);

$action = $_GET['action'] ?? 'list';

try {
    switch ($action) {
        case 'list':
            // Retorna a lista de tarefas formatada em JSON
            echo json_encode($model->getAll());
            break;

        case 'create':
            // Recebe dados JSON do Front-end
            $rawInput = file_get_contents('php://input');
            $data = json_decode($rawInput, true);
            if (!is_array($data)) {
                $data = [];
            }
            $model->save(
                $data['title'] ?? '',
                $data['description'] ?? '',
                $data['due_date'] ?? ''
            );
            echo json_encode(['status' => 'success']);
            break;

        case 'complete':
            $model->complete($_GET['id'] ?? 0);
            echo json_encode(['status' => 'success']);
            break;

        case 'delete':
            $model->delete($_GET['id'] ?? 0);
            echo json_encode(['status' => 'success']);
            break;

        default:
            echo json_encode(['status' => 'error', 'message' => 'Ação inválida']);
            break;
    }
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode(['error' => $e->getMessage()]);
}
