@echo off
title Clube de Leitura Alem da Pagina - Servidor Local
echo ==========================================================
echo   Iniciando o Portal do Clube de Leitura Alem da Pagina
echo ==========================================================
powershell -ExecutionPolicy Bypass -File "%~dp0iniciar_site.ps1"
pause
