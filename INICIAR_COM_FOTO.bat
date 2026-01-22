@echo off
echo Iniciando servidor seguro para permitir Copia de Imagem...
echo O site abrirá automaticamente no seu navegador.
echo Mantenha esta janela aberta enquanto usa o site.
start "" "http://localhost:8000"
python -m http.server 8000
