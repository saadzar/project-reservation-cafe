param(
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$Arguments
)

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$phpExecutable = 'D:\xampp\php\php.exe'
$artisanPath = Join-Path $projectRoot 'artisan'

$env:PATH = "D:\xampp\php;$env:PATH"
$env:PHPRC = $projectRoot

& $phpExecutable -c $projectRoot $artisanPath @Arguments
exit $LASTEXITCODE
