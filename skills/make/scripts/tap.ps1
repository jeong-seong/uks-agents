# tap.mjs for Windows computers without Node. Same arguments, same steps, same answer:
#   powershell -NoProfile -File tap.ps1 index.html --user-agreed --script steps.js --size 390x844 --now 2026-03-01T08:00:00+09:00 --zone Asia/Seoul
# --user-agreed: the user has said yes to a separate, empty test browser with the walls between pages switched off.
# Without --script it lists what can be pressed. Save the steps as a UTF-8 file.
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding $false
try { [Console]::OutputEncoding = $utf8 } catch {}
$o = @{ size = ''; now = ''; zone = ''; script = '' }; $page = ''; $agreed = $false
for ($i = 0; $i -lt $args.Count; $i++) { $a = [string]$args[$i]; if ($a -match '^--(size|now|zone|script)$') { $o[$Matches[1]] = [string]$args[++$i] } elseif ($a -eq '--user-agreed') { $agreed = $true } elseif (-not $page) { $page = $a } }
if (-not $page) { 'Which page? For example: tap.ps1 index.html --script steps.js'; exit 2 }
if (-not $agreed) { 'This way starts a separate, empty browser in which the walls between pages are switched off, and opens only the page under test in it. Ask the user whether it may, then add --user-agreed. Without a yes, write that the screen was not checked.'; exit 2 }
$here = (Get-Location).ProviderPath
function Full($f) { [IO.Path]::GetFullPath([IO.Path]::Combine($here, $f)) }
if ($page -notmatch '^https?:') { $page = Full $page; if (-not (Test-Path -LiteralPath $page)) { "No such file: $page"; exit 2 } }
$browser = @($env:CHROME_PATH) + @($env:ProgramFiles, ${env:ProgramFiles(x86)}, $env:LOCALAPPDATA | Where-Object { $_ } | ForEach-Object { "$_\Google\Chrome\Application\chrome.exe"; "$_\Microsoft\Edge\Application\msedge.exe" }) | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1
if (-not $browser) { 'No Chrome or Edge found. Set CHROME_PATH to its program file.'; exit 2 }
$dir = Join-Path ([IO.Path]::GetTempPath()) ('tap-' + [guid]::NewGuid().ToString('N').Substring(0, 8)); $out = "$dir\out"
[void](New-Item -ItemType Directory -Force $out)
$code = 2; $chrome = $null
try {
  $free = New-Object Net.Sockets.TcpListener ([Net.IPAddress]::Loopback, 0); $free.Start(); $port = $free.LocalEndpoint.Port; $free.Stop()
  $js = { param($t) "'" + ([string]$t).Replace('\', '/').Replace("'", "\'") + "'" }
  $config = "window.CONFIG = { port: $port, page: $(& $js $page), size: $(& $js $o.size), now: $(& $js $o.now), zone: $(& $js $o.zone), folder: '$($out.Replace('\', '\\').Replace("'", "\'"))', out: $(& $js "file:///$out"), stopped: 'tap-stopped.png' };"
  $steps = ''; if ($o.script) { $steps = [IO.File]::ReadAllText((Full $o.script), $utf8); $config += ' window.HAS_STEPS = true;' }
  [IO.File]::WriteAllText("$dir\config.js", $config + "`nwindow.onerror = (m) => { window.STEP_ERROR = m; };", $utf8)
  [IO.File]::WriteAllText("$dir\steps.js", $(if ($steps.Trim()) { "window.STEPS = async (p) => {`n$steps`n};" } else { '' }), $utf8)
  Copy-Item -LiteralPath "$PSScriptRoot\tap-browser.js" $dir
  [IO.File]::WriteAllText("$dir\tap.html", '<!doctype html><meta charset="utf-8"><script src="config.js"></script><script src="steps.js"></script><script src="tap-browser.js"></script>', $utf8)
  $flags = '--headless=new', '--mute-audio', "--remote-debugging-port=$port", '--remote-allow-origins=*', '--disable-web-security', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', "`"--user-data-dir=$dir\profile`"", "`"$dir\tap.html`""
  $chrome = Start-Process -FilePath $browser -ArgumentList $flags -PassThru -RedirectStandardError "$dir\log.txt"
  # The answer is there before the browser has closed itself, which can take many seconds.
  $end = (Get-Date).AddSeconds(110); $first = (Get-Date).AddSeconds(30); $answer = ''; $stuck = $false
  while ((Get-Date) -lt $end) { Start-Sleep -Milliseconds 80; if (Test-Path "$out\uks-result.txt") { try { $answer = [IO.File]::ReadAllText("$out\uks-result.txt", $utf8) } catch {} }; if ($answer -match '@code \d') { break }; if ($chrome.HasExited) { $stuck = -not (Test-Path "$out\uks-alive.txt"); break }; if ((Get-Date) -gt $first -and -not (Test-Path "$out\uks-alive.txt")) { $stuck = $true; break } }
  if ($answer) {
    foreach ($line in $answer.TrimEnd("`n") -split "`n") {
      if ($line -match '^@code (\d)$') { $code = [int]$Matches[1] }
      elseif ($line -match '^@move (uks-picture-\d+\.png) (.+)$') { $from = "$out\$($Matches[1])"; $to = $(if ($Matches[2] -eq 'tap-stopped.png') { Join-Path ([IO.Path]::GetTempPath()) 'tap-stopped.png' } else { Full $Matches[2] }); [void](New-Item -ItemType Directory -Force (Split-Path $to)); Move-Item -Force -LiteralPath $from $to; "picture: $to" }
      else { $line }
    }
  } elseif ($stuck) { 'The browser started, but no page opens in it. This is what happens inside a sandbox such as the one Codex uses. Ask the user whether this one command may run outside the sandbox, then run it again. Without a yes, write that the screen was not checked.' } else { 'The browser gave no answer within 110 seconds.' }
} finally {
  # Ends the browser and deletes its folder without keeping anyone waiting.
  $clean = "if ('$($chrome.Id)') { taskkill /PID '$($chrome.Id)' /T /F }; for (`$i = 0; `$i -lt 60 -and (Test-Path -LiteralPath '$($dir.Replace("'", "''"))'); `$i++) { Remove-Item -Recurse -Force -LiteralPath '$($dir.Replace("'", "''"))' -ErrorAction SilentlyContinue; Start-Sleep 1 }"
  Start-Process powershell.exe -WindowStyle Hidden -ArgumentList '-NoProfile', '-Command', "`"$clean`""
}
exit $code
