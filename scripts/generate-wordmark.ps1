param([string]$Repo)
Add-Type -AssemblyName System.Drawing
$font = New-Object System.Drawing.FontFamily('Segoe UI')
$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$format = [System.Drawing.StringFormat]::GenericTypographic
$path.AddString('Havenworth & Co.', $font, [int][System.Drawing.FontStyle]::Bold, 145, (New-Object System.Drawing.PointF(0,0)), $format)
$bounds = $path.GetBounds()
$scaleX = 1160 / $bounds.Width
$scaleY = $scaleX * 1.12
$top = 300 - $bounds.Height * $scaleY / 2
$points = $path.PathPoints
$types = $path.PathTypes
$commands = New-Object System.Text.StringBuilder
for ($i=0; $i -lt $points.Length; $i++) {
  $type = $types[$i] -band 7
  $x = [math]::Round(($points[$i].X - $bounds.X) * $scaleX + 370, 2)
  $y = [math]::Round(($points[$i].Y - $bounds.Y) * $scaleY + $top, 2)
  $x = $x.ToString([Globalization.CultureInfo]::InvariantCulture)
  $y = $y.ToString([Globalization.CultureInfo]::InvariantCulture)
  if ($type -eq 0) { [void]$commands.Append("M$x $y ") }
  elseif ($type -eq 1) { [void]$commands.Append("L$x $y ") }
  elseif ($type -eq 3) {
    $coords = @("$x $y")
    for ($j=0; $j -lt 2; $j++) {
      $i++
      $cx = [math]::Round(($points[$i].X - $bounds.X) * $scaleX + 370, 2).ToString([Globalization.CultureInfo]::InvariantCulture)
      $cy = [math]::Round(($points[$i].Y - $bounds.Y) * $scaleY + $top, 2).ToString([Globalization.CultureInfo]::InvariantCulture)
      $coords += "$cx $cy"
    }
    [void]$commands.Append(('C' + ($coords -join ' ') + ' '))
  }
  if (($types[$i] -band 128) -ne 0) { [void]$commands.Append('Z ') }
}
$mark = '<g transform="translate(65 180) scale(.8)"><path fill="#075cc9" d="M0 0h76v300H0zM224 0h76v300h-76z"/><path fill="#49a8ff" d="M76 114 224 30v99L76 213z"/></g>'
$word = $commands.ToString()
$header = '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="600" viewBox="0 0 1600 600" role="img" aria-label="Havenworth &amp; Co.">' + $mark + '<path fill="#081c36" d="' + $word + '"/></svg>'
$footer = '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="130" viewBox="40 150 1510 300" role="img" aria-label="Havenworth &amp; Co.">' + $mark + '<path fill="#ffffff" d="' + $word + '"/></svg>'
$icon = '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#081c36"/><g transform="translate(11 11) scale(.14)"><path fill="#ffffff" d="M0 0h76v300H0zM224 0h76v300h-76z"/><path fill="#49a8ff" d="M76 114 224 30v99L76 213z"/></g></svg>'
$utf8 = New-Object System.Text.UTF8Encoding($false)
[IO.File]::WriteAllText((Join-Path $Repo 'public/havenworth-header.svg'), $header, $utf8)
[IO.File]::WriteAllText((Join-Path $Repo 'public/havenworth-header-dark.svg'), $header.Replace('#081c36', '#ffffff').Replace('#075cc9', '#3b96fa'), $utf8)
[IO.File]::WriteAllText((Join-Path $Repo 'public/havenworth-footer.svg'), $footer, $utf8)
[IO.File]::WriteAllText((Join-Path $Repo 'public/favicon.svg'), $icon, $utf8)
