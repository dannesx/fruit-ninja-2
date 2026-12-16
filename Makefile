PORT ?= 8000

.PHONY: all run serve dev open check help

all: help

run:
	@echo Iniciando servidor local e abrindo http://localhost:$(PORT)
	cmd /c start http://localhost:$(PORT)
	python -m http.server $(PORT)

serve:
	@echo Iniciando servidor local em http://localhost:$(PORT)
	python -m http.server $(PORT)

dev: serve

open:
	cmd /c start http://localhost:$(PORT)

check:
	node --check game.js

help:
	@echo Comandos disponiveis:
	@echo   make run    - Inicia o servidor e abre o jogo no navegador
	@echo   make serve  - Inicia servidor HTTP local (padrao: porta $(PORT))
	@echo   make open   - Abre http://localhost:$(PORT) no navegador
	@echo   make check  - Valida a sintaxe de game.js com Node
	@echo   make help   - Mostra esta ajuda
