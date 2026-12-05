# Account Switcher experimental — Endcord Android

**Status:** pacote com formato de plugin Vendetta/Revenge, **nao testado no Discord 356.11 / Endcord ab2302f**.
Nao e um link instalavel pronto: so passa a ser instalavel apos publicacao em hospedagem HTTPS.

## Instalar pelo botao + no Endcord (GitHub Pages pelo celular)

1. Acesse github.com, entre na sua conta e crie um repositorio PUBLICO, por exemplo `endcord-account-switcher`.
2. Abra o repositorio e envie os arquivos `index.js`, `manifest.json` e `LICENSE` deste ZIP para a **raiz** do repositorio (Add file > Upload files > Commit changes). Pode fazer no navegador em modo desktop se nao enxergar a opcao.
3. Em Settings > Pages, escolha **Deploy from a branch**, branch `main`, folder `/ (root)` e salve. Aguarde a publicacao do GitHub Pages.
4. Abra no navegador: `https://SEU_USUARIO.github.io/endcord-account-switcher/manifest.json` e confira se aparece o JSON.
5. Em Endcord > Plugins > botao **+**, cole **a URL da PASTA**, sem `manifest.json`: `https://SEU_USUARIO.github.io/endcord-account-switcher/`
6. Instale, habilite e feche/reabra o menu de conta. Se o Discord ainda tiver a interface interna, ela podera aparecer.

**Nao cole um link do GitHub `blob/...` nem um link terminando em `manifest.json/` no campo de instalacao.**

## Como funciona

O script usa a API `vendetta.metro` e o `vendetta.patcher` do Endcord. Ele procura `getCanUseMultiAccountMobile`, tenta alterar seu resultado para `true` e libera a propriedade `canUseMultiAccountNotifications` de `MultiAccountStore` quando presente.

Ao desativar, desfaz o patch e restaura as propriedades modificadas. O plugin nao implementa um gerenciador separado nem processa login/tokens.

Se `getCanUseMultiAccountMobile` ou o menu de contas tiver sido removido do Discord 356.11, esse plugin nao pode recupera-lo. Em caso de erro, desative-o nas configuracoes. O funcionamento no dispositivo real precisa ser testado.

## Seguranca e licenca

- Nao faz requisicoes de rede, nao copia/salva tokens e nao pede senha.
- Plugins comunitarios sao executados com acesso elevado no cliente; revise o codigo antes de instalar.
- Adaptacao independente inspirada no `account-switcher.ts` de Easy Experiments por cocobo1, projeto Valenced, GPL-3.0.
- Original: https://github.com/Valenced/valenced-community-plugins/blob/main/plugins/easy-experiments/js/experiments/account-switcher.ts
- Endcord mobile: https://github.com/Endcord/endcord-mobile/blob/next/docs/PLUGINS.md
