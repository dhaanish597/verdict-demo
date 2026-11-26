.PHONY: app test sim demo-reset

N ?= 1

app:
	npm run dev

test:
	npm test

sim:
	python3 simulator/simulate.py --flag $(FLAG) --event $(EVENT) --identities $(IDENTITIES)

demo-reset:
	git checkout -B run-$(N) demo-baseline
