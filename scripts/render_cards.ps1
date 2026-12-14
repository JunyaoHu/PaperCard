param(
  [Parameter(Mandatory = $true)]
  [string]$PostDir,

  [Parameter(Mandatory = $true)]
  [int]$Count,

  [int]$Width = 540,
  [int]$Height = 720,
  [int]$Scale = 2
)

$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) {
  Write-Error "Microsoft Edge not found at $edge"
  exit 1
}

$resolvedPost = (Resolve-Path $PostDir).Path
$htmlFile = Join-Path $resolvedPost "render_cards.html"
if (-not (Test-Path $htmlFile)) {
  Write-Error "Missing render_cards.html in $resolvedPost"
  exit 1
}

$outDir = Join-Path $resolvedPost "output"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$tmpProfile = Join-Path $env:TEMP "wechat_figure_card_edge"
$fileUrl = "file:///" + ($htmlFile -replace '\\', '/')

1..$Count | ForEach-Object {
  $n = $_.ToString("D2")
  $png = Join-Path $outDir "card_$n.png"
  Start-Process -FilePath $edge -ArgumentList `
    "--headless=new", `
    "--disable-gpu", `
    "--hide-scrollbars", `
    "--user-data-dir=$tmpProfile", `
    "--window-size=$Width,$Height", `
    "--force-device-scale-factor=$Scale", `
    "--virtual-time-budget=2500", `
    "--screenshot=$png", `
    "${fileUrl}?card=$_" `
    -Wait -NoNewWindow
  Write-Output "Rendered: $png"
}
