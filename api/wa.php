<?php
/**
 * WhatsApp click counter for the Hostinger static build, served at /api/wa-clicks.
 *
 * POST {"page": "/some/path", "method": "floating_button" | "inline_button" | "footer_link"}
 *   counts one click and answers 204. Analytics.tsx sends it with sendBeacon whenever a wa.me link is clicked.
 * GET shows a small stats page (aggregate counts only, noindex).
 *
 * No personal data is stored: only the date (UTC), the page path and the button type.
 * Data lives outside the web root (one level above public_html) in wa-clicks.json.
 */
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');

$dir = dirname(__DIR__, 2);
if (!is_writable($dir)) {
  $dir = __DIR__ . '/data';
  if (!is_dir($dir)) @mkdir($dir, 0755, true);
}
$file = $dir . '/wa-clicks.json';
$methods = ['floating_button', 'inline_button', 'footer_link'];

function load_data($fp) {
  rewind($fp);
  $raw = stream_get_contents($fp);
  $d = $raw ? json_decode($raw, true) : null;
  return is_array($d) && isset($d['days']) && is_array($d['days']) ? $d : ['days' => []];
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  // Rate limit: 20 clicks per minute per IP (the IP is hashed in a temp file and never stored with the counts).
  $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
  $rl = sys_get_temp_dir() . '/ftp_wa_' . md5($ip);
  $hits = array_filter(@json_decode(@file_get_contents($rl), true) ?: [], fn($t) => $t > time() - 60);
  if (count($hits) >= 20) { http_response_code(429); exit; }
  $hits[] = time();
  @file_put_contents($rl, json_encode(array_values($hits)));

  $body = json_decode(file_get_contents('php://input', false, null, 0, 2000), true);
  if (!is_array($body)) { http_response_code(400); exit; }
  $page = substr((string)($body['page'] ?? ''), 0, 200);
  if (!preg_match('#^/[A-Za-z0-9/_.\-]*$#', $page)) $page = '/';
  if (strlen($page) > 1) $page = rtrim($page, '/');
  $method = in_array($body['method'] ?? '', $methods, true) ? $body['method'] : 'inline_button';
  $day = gmdate('Y-m-d');

  $fp = @fopen($file, 'c+');
  if (!$fp) { http_response_code(500); exit; }
  flock($fp, LOCK_EX);
  $d = load_data($fp);
  $t = $d['days'][$day] ?? ['total' => 0, 'methods' => [], 'pages' => []];
  $t['total']++;
  $t['methods'][$method] = ($t['methods'][$method] ?? 0) + 1;
  // Cap distinct pages per day so junk paths cannot grow the file without limit.
  if (isset($t['pages'][$page]) || count($t['pages']) < 1000) $t['pages'][$page] = ($t['pages'][$page] ?? 0) + 1;
  $d['days'][$day] = $t;
  ksort($d['days']);
  ftruncate($fp, 0);
  rewind($fp);
  fwrite($fp, json_encode($d));
  fflush($fp);
  flock($fp, LOCK_UN);
  fclose($fp);
  http_response_code(204);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') { http_response_code(405); exit; }

$d = ['days' => []];
if (is_file($file) && ($fp = @fopen($file, 'r'))) { flock($fp, LOCK_SH); $d = load_data($fp); flock($fp, LOCK_UN); fclose($fp); }
$days = $d['days'];

function sum_range($days, $from) {
  $out = ['total' => 0, 'methods' => [], 'pages' => []];
  foreach ($days as $day => $t) {
    if ($from !== null && $day < $from) continue;
    $out['total'] += $t['total'] ?? 0;
    foreach ($t['methods'] ?? [] as $k => $v) $out['methods'][$k] = ($out['methods'][$k] ?? 0) + $v;
    foreach ($t['pages'] ?? [] as $k => $v) $out['pages'][$k] = ($out['pages'][$k] ?? 0) + $v;
  }
  arsort($out['pages']);
  return $out;
}
$today = gmdate('Y-m-d');
$r = [
  'Today' => sum_range(array_intersect_key($days, [$today => 1]), null),
  'Last 7 days' => sum_range($days, gmdate('Y-m-d', strtotime('-6 days'))),
  'Last 30 days' => sum_range($days, gmdate('Y-m-d', strtotime('-29 days'))),
  'All time' => sum_range($days, null),
];
$labels = ['floating_button' => 'Floating button', 'inline_button' => 'Page buttons', 'footer_link' => 'Footer link'];
$h = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');

header('Content-Type: text/html; charset=utf-8');
?><!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>WhatsApp clicks</title>
<style>
body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:0;background:#f6f7f6;color:#111}
main{max-width:980px;margin:0 auto;padding:28px 16px 60px}h1{font-size:26px;margin:0 0 4px}p.s{color:#555;margin:0 0 24px}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:28px}
.c{background:#fff;border:1px solid #e2e5e2;border-radius:12px;padding:16px}.c b{display:block;font-size:34px;color:#0b7a3b}
.c span{color:#555;font-size:14px}.c small{display:block;color:#666;margin-top:6px;font-size:13px}
h2{font-size:18px;margin:28px 0 10px}table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #e2e5e2;border-radius:12px;overflow:hidden}
th,td{text-align:left;padding:9px 12px;border-bottom:1px solid #eef0ee;font-size:14px;word-break:break-all}th{background:#f0f3f0}td.n{text-align:right;width:90px}
</style></head><body><main>
<h1>WhatsApp clicks</h1>
<p class="s">Clicks on any WhatsApp button on funnelsthatprint.com. Dates are UTC. A click means someone opened WhatsApp; it does not confirm a message was sent.</p>
<div class="g">
<?php foreach ($r as $name => $x): ?>
<div class="c"><span><?= $h($name) ?></span><b><?= (int)$x['total'] ?></b>
<small><?php $parts = []; foreach ($labels as $k => $l) if (!empty($x['methods'][$k])) $parts[] = $h($l) . ': ' . (int)$x['methods'][$k]; echo $parts ? implode('<br>', $parts) : 'No clicks yet'; ?></small></div>
<?php endforeach; ?>
</div>
<h2>Top pages, last 30 days</h2>
<table><tr><th>Page</th><th class="n">Clicks</th></tr>
<?php $i = 0; foreach ($r['Last 30 days']['pages'] as $p => $n): if ($i++ >= 50) break; ?>
<tr><td><a href="<?= $h($p) ?>"><?= $h($p) ?></a></td><td class="n"><?= (int)$n ?></td></tr>
<?php endforeach; if ($i === 0): ?><tr><td colspan="2">No clicks yet</td></tr><?php endif; ?>
</table>
<h2>By day</h2>
<table><tr><th>Date</th><th class="n">Clicks</th></tr>
<?php $i = 0; foreach (array_reverse($days, true) as $day => $t): if ($i++ >= 60) break; ?>
<tr><td><?= $h($day) ?></td><td class="n"><?= (int)($t['total'] ?? 0) ?></td></tr>
<?php endforeach; if ($i === 0): ?><tr><td colspan="2">No clicks yet</td></tr><?php endif; ?>
</table>
</main></body></html>
