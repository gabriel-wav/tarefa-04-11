<?php
use PHPUnit\Framework\TestCase;

class ApiTest extends TestCase
{
    public function testApiRetornaListaEmJson(): void
    {
        // Simulamos uma requisição para a nossa nova api.php
        $url = "http://localhost/api.php?action=list";
        $content = @file_get_contents($url);

        if ($content === false) {
            $content = @file_get_contents("http://localhost:8000/api.php?action=list");
        }

        if ($content === false) {
            $_GET['action'] = 'list';
            ob_start();
            require __DIR__ . '/../api.php';
            $content = (string) ob_get_clean();
        }

        // Verificamos se o que recebemos é um JSON válido
        $data = json_decode($content, true);
        $this->assertIsArray($data);
    }
}
