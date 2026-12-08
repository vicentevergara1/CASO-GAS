$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)

function Ejecutar-Prueba([string]$Nombre, [string]$Comando) {
    Write-Host "`n===== $Nombre =====" -ForegroundColor Cyan
    & cmd.exe /c $Comando
    if ($LASTEXITCODE -ne 0) {
        throw "Falló: $Nombre. Corrige el error antes de entregar."
    }
}

Ejecutar-Prueba 'Instalar dependencias exactas' 'npm ci'
Ejecutar-Prueba 'Verificaciones del código' 'npm run test:verificaciones'
Ejecutar-Prueba 'Pruebas de componentes Jasmine/Karma' 'npm run test:evaluacion'
Ejecutar-Prueba 'Compilación del frontend React con Vite' 'npm run build'

Write-Host "`nLas pruebas automatizadas terminaron sin errores en este computador." -ForegroundColor Green
Write-Host 'Revisa el reporte coverage/html/index.html y el directorio dist/.'
Write-Host 'Falta probar manualmente el frontend y su comunicación real con AWS.'
