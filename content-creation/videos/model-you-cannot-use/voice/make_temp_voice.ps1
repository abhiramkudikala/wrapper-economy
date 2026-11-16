# TEMPORARY preview voice only. Final voice is Chatterbox (locked).
Add-Type -AssemblyName System.Speech
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$out = Join-Path $root "temp_lines"
New-Item -ItemType Directory -Path $out -Force | Out-Null

$lines = @(
  @{ id = "hook";   text = "Number one in the world. You cannot use it." },
  @{ id = "chart";  text = "Every week a new model tops the chart. Then you try to call it. There is a waitlist. Or a price that makes no sense for the task you actually have." },
  @{ id = "price";  text = "Fable 5.2 scored sixty five on Artificial Analysis. The highest score on the chart. It also cost twenty six dollars and fifty four cents per task at max. The most expensive win on it." },
  @{ id = "access"; text = "Gemini four Carbon was number one too. At launch, access was limited to the Fairwind program. The best model you could actually call was a different model." },
  @{ id = "point";  text = "So the ranking is not the product. Access is the product. Cost per task is the product." },
  @{ id = "closer"; text = "The best model is the one you can call. Everything else is a screenshot." }
)

$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.Rate = 1
foreach ($line in $lines) {
  $p = Join-Path $out "$($line.id).wav"
  $s.SetOutputToWaveFile($p)
  $s.Speak($line.text)
  Write-Output "$($line.id) -> $p"
}
$s.Dispose()
