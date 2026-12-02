# 开机（登录）后补跑一次同步：如果上次成功同步是昨天或更早，就立刻跑一遍，
# 免得 22:00 时电脑没开机、当天就漏了。
# 开机后立刻拉 GitHub 经常抢不到网络，所以失败会按 1/2/4/8/16 分钟退避重试。
param(
    [Parameter(Mandatory=$true)][string]$Source,
    [string]$Python = 'python.exe',
    [string]$Git = 'git.exe'
)
$ErrorActionPreference = 'Stop'
$logDir = Join-Path $env:LOCALAPPDATA 'StudynoteSync'
$log = Join-Path $logDir 'sync.log'
New-Item -ItemType Directory -Path $logDir -Force | Out-Null

function Write-Log([string]$message) {
    try { Add-Content -LiteralPath $log -Value "$(Get-Date -Format o) $message" -Encoding UTF8 } catch { }
}

# 上一次真正跑过同步的时间：优先看任务的上次运行时间，没有就扫日志。
function Get-LastAttempt {
    try {
        $info = Get-ScheduledTaskInfo -TaskName 'Studynote Course Sync'
        if ($info.LastRunTime -and $info.LastRunTime.Year -gt 2000) { return $info.LastRunTime }
    } catch { }
    if (Test-Path -LiteralPath $log) {
        $stamps = @(Select-String -LiteralPath $log -Pattern '^\d{4}-\d{2}-\d{2}T\S+ Sync started' -Encoding UTF8 |
            ForEach-Object { [datetimeoffset]::Parse($_.Line.Split(' ')[0]) })
        if ($stamps.Count) { return ($stamps | Sort-Object | Select-Object -Last 1).LocalDateTime }
    }
    return $null
}

$last = Get-LastAttempt
if ($last -and $last.Date -ge (Get-Date).Date -and -not $env:STUDYNOTE_CATCHUP_TEST) {
    Write-Log 'Catch-up skipped: sync already ran today'
    exit 0
}

try {
    $Source = (Resolve-Path -LiteralPath $Source).Path
    $Python = (Get-Command $Python -CommandType Application).Source
    $Git = (Get-Command $Git -CommandType Application).Source
} catch {
    Write-Log "Catch-up startup failed: $($_.Exception.Message)"
    exit 1
}

$sync = Join-Path $PSScriptRoot 'sync_course_notes.py'
foreach ($wait in @(0, 1, 2, 4, 8, 16)) {
    if ($wait) { Start-Sleep -Seconds ($wait * 60) }
    Write-Log 'Catch-up sync started'
    # git 会把 fetch/push 的进度写到 stderr，Stop 模式会把它当成异常直接中断，
    # 所以跑同步这一段必须放开为 Continue，退出码看 $LASTEXITCODE。
    $ErrorActionPreference = 'Continue'
    $out = Join-Path $env:TEMP ('studynote-catchup-{0}.log' -f $PID)
    & $Python $sync $Source --git $Git 2>&1 |
        ForEach-Object { $_.ToString() } |
        Out-File -LiteralPath $out -Append -Encoding utf8
    $code = $LASTEXITCODE
    if (Test-Path -LiteralPath $out) {
        Get-Content -LiteralPath $out -Encoding UTF8 | Out-String -Width 8192 |
            Out-File -LiteralPath $log -Append -Encoding utf8
        Remove-Item -LiteralPath $out -Force
    }
    Write-Log "Catch-up sync finished (exit code $code)"
    if ($code -eq 0) { exit 0 }
}
exit 1
