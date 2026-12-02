param(
    [string]$Source = 'D:\个人知识库\小熊同学知识库\Malaysia_Datascience',
    [string]$Python = 'E:\anaconda3\python.exe',
    [string]$Git = 'C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\cmd\git.exe',
    [switch]$Run
)
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$logDir = Join-Path $env:LOCALAPPDATA 'StudynoteSync'
$log = Join-Path $logDir 'utm.log'
$note = Join-Path $Source '作业备忘录.md'

if (-not $Run) {
    Write-Output "This script only runs the scheduled job. Use -Run."
    exit 0
}

New-Item -ItemType Directory -Path $logDir -Force | Out-Null
Add-Content -LiteralPath $log -Value "$(Get-Date -Format o) UTM fetch started"

try {
    $Source = (Resolve-Path -LiteralPath $Source).Path
    $Python = (Get-Command $Python -CommandType Application).Source
    $Git = (Get-Command $Git -CommandType Application).Source
} catch {
    Add-Content -LiteralPath $log -Value "$(Get-Date -Format o) Startup failed: $($_.Exception.Message)"
    exit 1
}

# 1. 从 Moodle 抓取未完成作业，写进 作业备忘录.md 的 UTM 区段
& $Python (Join-Path $root 'utm_todo_sync.py') $note 2>&1 |
    ForEach-Object { $_.ToString() } |
    Out-File -LiteralPath $log -Append -Encoding utf8
$fetchExit = $LASTEXITCODE
Add-Content -LiteralPath $log -Value "$(Get-Date -Format o) UTM fetch finished (exit code $fetchExit)"
if ($fetchExit -ne 0) {
    Add-Content -LiteralPath $log -Value "$(Get-Date -Format o) Fetch failed; skipping the publish step."
    exit $fetchExit
}

# 2. 把改动推到网站（走同一套同步脚本）
$sync = Join-Path $root 'sync_course_notes.py'
& $Python $sync $Source --git $Git 2>&1 |
    ForEach-Object { $_.ToString() } |
    Out-File -LiteralPath $log -Append -Encoding utf8
$syncExit = $LASTEXITCODE
Add-Content -LiteralPath $log -Value "$(Get-Date -Format o) UTM publish finished (exit code $syncExit)"
exit $syncExit
