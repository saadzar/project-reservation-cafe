param(
    [string]$BindAddress = '127.0.0.1',
    [int]$Port = 8000
)

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$phpExecutable = 'D:\xampp\php\php.exe'
$publicPath = Join-Path $projectRoot 'public'
$routerPath = Join-Path $projectRoot 'vendor\laravel\framework\src\Illuminate\Foundation\resources\server.php'

$env:PATH = "D:\xampp\php;$env:PATH"
$env:PHPRC = $projectRoot

Push-Location $publicPath

try {
    & $phpExecutable -c $projectRoot -S "${BindAddress}:${Port}" -t $publicPath $routerPath
    exit $LASTEXITCODE
}
finally {
    Pop-Location
}
