<?php
/**
 * Funnels That Print MCP server (read-only), served at https://www.funnelsthatprint.com/mcp
 *
 * Model Context Protocol over Streamable HTTP, stateless: each POST carries a
 * JSON-RPC 2.0 message (or a batch) and gets a JSON response. No sessions, no
 * server-to-client streaming, no authentication: every tool only reads public
 * pages of this website. Data comes from /agent-data.json and the Markdown
 * copies under /md/, both generated at build time from the same data as the
 * HTML pages. Described by /.well-known/mcp/server-card.json.
 */

const SERVER_NAME = 'funnelsthatprint';
const SERVER_TITLE = 'Funnels That Print';
const SERVER_VERSION = '1.0.0';
const SUPPORTED_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const SITE = 'https://www.funnelsthatprint.com';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') {
    // No server-to-client stream is offered.
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Use POST with a JSON-RPC 2.0 body. Server card: ' . SITE . '/.well-known/mcp/server-card.json']);
    exit;
}

$raw = file_get_contents('php://input', false, null, 0, 1048576);
$msg = json_decode($raw ?: '', true);
header('Content-Type: application/json; charset=utf-8');
if (!is_array($msg)) {
    echo json_encode(rpc_error(null, -32700, 'Parse error'));
    exit;
}

$isBatch = array_is_list_compat($msg);
$responses = [];
foreach ($isBatch ? $msg : [$msg] as $m) {
    $r = handle(is_array($m) ? $m : []);
    if ($r !== null) $responses[] = $r;
}
if (!$responses) { http_response_code(202); exit; } // only notifications
echo json_encode($isBatch ? $responses : $responses[0], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

// ---------------------------------------------------------------------------

function array_is_list_compat(array $a): bool {
    return $a === [] || array_keys($a) === range(0, count($a) - 1);
}

function rpc_error($id, int $code, string $message): array {
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]];
}

function rpc_result($id, $result): array {
    return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result];
}

function data(): array {
    static $d = null;
    if ($d === null) {
        $json = @file_get_contents(dirname(__DIR__) . '/agent-data.json');
        $d = $json ? (json_decode($json, true) ?: []) : [];
    }
    return $d;
}

function text_result(string $text, bool $isError = false): array {
    $r = ['content' => [['type' => 'text', 'text' => $text]]];
    if ($isError) $r['isError'] = true;
    return $r;
}

/** Markdown copy of a site path, or null. Only paths listed in agent-data.json are readable. */
function page_markdown(string $path): ?string {
    $path = '/' . trim(preg_replace('~^https?://[^/]+~i', '', trim($path)), '/');
    foreach (data()['pages'] ?? [] as $p) {
        if ($p['path'] === $path) {
            $file = dirname(__DIR__) . '/md' . ($path === '/' ? '/index' : $path) . '.md';
            $md = @file_get_contents($file);
            return $md === false ? null : $md;
        }
    }
    return null;
}

function tools(): array {
    $ro = ['readOnlyHint' => true, 'destructiveHint' => false, 'idempotentHint' => true, 'openWorldHint' => false];
    return [
        [
            'name' => 'get_pricing',
            'title' => 'Get pricing',
            'description' => 'Funnels That Print build packages and prices (USD, one-time), usage costs and setup time.',
            'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
            'annotations' => $ro,
        ],
        [
            'name' => 'list_services',
            'title' => 'List services',
            'description' => 'All services offered by Funnels That Print (answering services, AI and automation, funnels), grouped, with page URLs.',
            'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
            'annotations' => $ro,
        ],
        [
            'name' => 'search_site',
            'title' => 'Search the site',
            'description' => 'Find pages on funnelsthatprint.com (services, industries, tools, guides, blog posts) matching a query. Returns titles, summaries and URLs.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'query' => ['type' => 'string', 'description' => 'Words to look for, for example "after hours answering service" or "gohighlevel pricing".'],
                    'limit' => ['type' => 'integer', 'minimum' => 1, 'maximum' => 20, 'description' => 'Maximum results (default 8).'],
                ],
                'required' => ['query'],
            ],
            'annotations' => $ro,
        ],
        [
            'name' => 'get_page',
            'title' => 'Read a page',
            'description' => 'The full content of one funnelsthatprint.com page as Markdown. Pass a path such as "/pricing" or "/blog/answering-service-cost", or "/" for the home page.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => ['path' => ['type' => 'string', 'description' => 'Page path or full URL on funnelsthatprint.com.']],
                'required' => ['path'],
            ],
            'annotations' => $ro,
        ],
        [
            'name' => 'get_contact',
            'title' => 'Get contact details',
            'description' => 'How to contact Funnels That Print or book a strategy call. Returns links only; it does not send anything.',
            'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
            'annotations' => $ro,
        ],
    ];
}

function call_tool(string $name, array $args): array {
    $d = data();
    switch ($name) {
        case 'get_pricing':
            $p = $d['pricing'] ?? null;
            if (!$p) return text_result('Pricing data is unavailable. See ' . SITE . '/pricing', true);
            $lines = ["Funnels That Print pricing (" . $p['currency'] . ", one-time builds):"];
            foreach ($p['packages'] as $k) $lines[] = sprintf('- %s: $%s. %s', $k['name'], number_format($k['price']), $k['includes']);
            $lines[] = $p['usage'];
            $lines[] = $p['setupTime'];
            $lines[] = $p['note'];
            $lines[] = 'Details: ' . $p['pricingPage'];
            return text_result(implode("\n", $lines));
        case 'list_services':
            $out = [];
            foreach ($d['services'] ?? [] as $g) {
                $out[] = '## ' . $g['group'];
                foreach ($g['items'] as $i) $out[] = '- ' . $i['name'] . ': ' . $i['url'];
                $out[] = '';
            }
            $out[] = 'All services: ' . SITE . '/services';
            return text_result(implode("\n", $out));
        case 'search_site':
            $q = strtolower(trim((string)($args['query'] ?? '')));
            if ($q === '') return text_result('Provide a query.', true);
            $limit = max(1, min(20, (int)($args['limit'] ?? 8)));
            $words = array_values(array_filter(preg_split('/\s+/', $q), fn($w) => strlen($w) > 1));
            $scored = [];
            foreach ($d['pages'] ?? [] as $p) {
                $title = strtolower($p['title']); $hay = $title . ' ' . strtolower($p['summary']) . ' ' . $p['path'];
                $s = (strpos($hay, $q) !== false ? 10 : 0) + (strpos($title, $q) !== false ? 10 : 0);
                foreach ($words as $w) { if (strpos($hay, $w) !== false) $s += 2; if (strpos($title, $w) !== false) $s += 2; }
                if ($s > 0) $scored[] = [$s, $p];
            }
            usort($scored, fn($a, $b) => $b[0] <=> $a[0]);
            if (!$scored) return text_result('No pages matched "' . $q . '". Full page list: ' . SITE . '/llms.txt');
            $out = [];
            foreach (array_slice($scored, 0, $limit) as [$s, $p]) {
                $out[] = '- ' . $p['title'] . "\n  " . SITE . $p['path'] . "\n  " . $p['summary'];
            }
            return text_result(implode("\n", $out));
        case 'get_page':
            $md = page_markdown((string)($args['path'] ?? ''));
            return $md === null
                ? text_result('No page with that path. Use search_site to find a path, or see ' . SITE . '/llms.txt', true)
                : text_result($md);
        case 'get_contact':
            $c = $d['contact'] ?? [];
            return text_result(implode("\n", [
                'Book a strategy call: ' . ($c['bookCall'] ?? SITE . '/book-a-call'),
                'Contact form: ' . ($c['contactPage'] ?? SITE . '/contact'),
                'Email: ' . ($c['email'] ?? 'info@funnelsthatprint.com'),
                'Phone and WhatsApp: ' . ($c['phone'] ?? ''),
            ]));
    }
    return text_result('Unknown tool: ' . $name, true);
}

function resources(): array {
    return [
        ['uri' => SITE . '/llms.txt', 'name' => 'llms.txt', 'title' => 'Site summary for AI tools', 'mimeType' => 'text/plain'],
        ['uri' => SITE . '/llms-full.txt', 'name' => 'llms-full.txt', 'title' => 'Full page list with summaries', 'mimeType' => 'text/plain'],
        ['uri' => SITE . '/md/index.md', 'name' => 'home', 'title' => 'Home page as Markdown', 'mimeType' => 'text/markdown'],
        ['uri' => SITE . '/md/pricing.md', 'name' => 'pricing', 'title' => 'Pricing page as Markdown', 'mimeType' => 'text/markdown'],
    ];
}

function read_resource(string $uri): ?array {
    foreach (resources() as $r) {
        if ($r['uri'] !== $uri) continue;
        $rel = substr($uri, strlen(SITE));
        $text = @file_get_contents(dirname(__DIR__) . $rel);
        if ($text === false) return null;
        return ['contents' => [['uri' => $uri, 'mimeType' => $r['mimeType'], 'text' => $text]]];
    }
    return null;
}

function handle(array $m): ?array {
    $id = $m['id'] ?? null;
    $method = $m['method'] ?? '';
    $params = is_array($m['params'] ?? null) ? $m['params'] : [];
    $isNotification = !array_key_exists('id', $m);
    if (($m['jsonrpc'] ?? '') !== '2.0' || !is_string($method) || $method === '') {
        return $isNotification ? null : rpc_error($id, -32600, 'Invalid Request');
    }
    if ($isNotification) return null; // notifications/initialized, cancelled, etc.

    switch ($method) {
        case 'initialize':
            $asked = (string)($params['protocolVersion'] ?? '');
            return rpc_result($id, [
                'protocolVersion' => in_array($asked, SUPPORTED_VERSIONS, true) ? $asked : SUPPORTED_VERSIONS[0],
                'capabilities' => ['tools' => ['listChanged' => false], 'resources' => ['listChanged' => false, 'subscribe' => false]],
                'serverInfo' => ['name' => SERVER_NAME, 'title' => SERVER_TITLE, 'version' => SERVER_VERSION, 'websiteUrl' => SITE],
                'instructions' => 'Read-only access to public information about Funnels That Print: services, pricing, contact details and the full text of any page. Use search_site to find a page and get_page to read it.',
            ]);
        case 'ping':
            return rpc_result($id, new stdClass());
        case 'tools/list':
            return rpc_result($id, ['tools' => tools()]);
        case 'tools/call':
            $name = (string)($params['name'] ?? '');
            $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
            if (!in_array($name, array_column(tools(), 'name'), true)) return rpc_error($id, -32602, 'Unknown tool: ' . $name);
            return rpc_result($id, call_tool($name, $args));
        case 'resources/list':
            return rpc_result($id, ['resources' => resources()]);
        case 'resources/read':
            $r = read_resource((string)($params['uri'] ?? ''));
            return $r ? rpc_result($id, $r) : rpc_error($id, -32002, 'Resource not found');
        case 'resources/templates/list':
            return rpc_result($id, ['resourceTemplates' => []]);
        case 'prompts/list':
            return rpc_result($id, ['prompts' => []]);
    }
    return rpc_error($id, -32601, 'Method not found: ' . $method);
}
