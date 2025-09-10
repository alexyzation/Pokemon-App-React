@echo off
echo 🔴 Iniciando Pokédex...
echo.

REM Adiciona Node.js ao PATH temporariamente
set "PATH=%PATH%;C:\Program Files\nodejs"

REM Verifica se o Node.js está disponível
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Erro: Node.js não encontrado!
    echo Por favor, certifique-se de que o Node.js está instalado.
    pause
    exit /b 1
)

echo ✅ Node.js encontrado - Versão:
node --version
echo.

REM Instala dependências se a pasta node_modules não existir
if not exist "node_modules" (
    echo 📦 Instalando dependências...
    npm install
    echo.
)

echo 🚀 Iniciando servidor de desenvolvimento...
echo.
echo 🌐 Acesse: http://localhost:3000
echo.
echo ⚠️  Para parar o servidor, pressione Ctrl+C
echo.

REM Executa o projeto
npm run dev

pause
