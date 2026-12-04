Add-Type -AssemblyName System.Drawing

$ErrorActionPreference = 'Stop'

$width = 1200
$height = 630
$root = Split-Path -Parent $PSScriptRoot
$iconPath = Join-Path $root 'public\icons\icon-512.png'
$outPath = Join-Path $root 'public\og-image.png'

$bmp = New-Object System.Drawing.Bitmap($width, $height)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

try {
  # Fondo degradado
  $rect = New-Object System.Drawing.Rectangle(0, 0, $width, $height)
  $bg = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect,
    [System.Drawing.Color]::FromArgb(11, 18, 32),
    [System.Drawing.Color]::FromArgb(29, 78, 216),
    45
  )
  $g.FillRectangle($bg, $rect)
  $bg.Dispose()

  # Círculos decorativos
  $c1 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(58, 37, 99, 235))
  $g.FillEllipse($c1, 860, -170, 470, 470)
  $c1.Dispose()

  $c2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(34, 96, 165, 250))
  $g.FillEllipse($c2, 980, 420, 380, 380)
  $c2.Dispose()

  # Ícono de la app
  $icon = [System.Drawing.Image]::FromFile($iconPath)
  try {
    $g.DrawImage($icon, 80, 165, 300, 300)
  } finally {
    $icon.Dispose()
  }

  $family = 'Segoe UI'
  $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $eyebrowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(147, 197, 253))
  $subtitleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(199, 210, 254))
  $lineBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(191, 219, 254))
  $urlBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(219, 234, 254))

  $eyebrowFont = New-Object System.Drawing.Font($family, 22, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $titleFont = New-Object System.Drawing.Font($family, 104, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $subtitleFont = New-Object System.Drawing.Font($family, 36, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $lineFont = New-Object System.Drawing.Font($family, 27, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $urlFont = New-Object System.Drawing.Font($family, 26, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)

  $g.DrawString('MI GARAJE PERSONAL', $eyebrowFont, $eyebrowBrush, 440, 200)
  $g.DrawString('Garaje', $titleFont, $white, 432, 236)
  $g.DrawString('Mantenimiento de carro y moto', $subtitleFont, $subtitleBrush, 440, 372)
  $g.DrawString('Plan, historial y vencimientos', $lineFont, $lineBrush, 440, 430)
  $g.DrawString('Kilómetros o millas · Funciona sin conexión', $lineFont, $lineBrush, 440, 468)
  $g.DrawString('www.migarajepersonal.com', $urlFont, $urlBrush, 80, 545)

  $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)

  $eyebrowFont.Dispose()
  $titleFont.Dispose()
  $subtitleFont.Dispose()
  $lineFont.Dispose()
  $urlFont.Dispose()
  $white.Dispose()
  $eyebrowBrush.Dispose()
  $subtitleBrush.Dispose()
  $lineBrush.Dispose()
  $urlBrush.Dispose()
} finally {
  $g.Dispose()
  $bmp.Dispose()
}

Write-Output "ok public/og-image.png (${width}x${height})"
