# Trilha N2

Aplicativo de estudos para a vaga de Suporte Técnico N2 de Raul e Yasmim. Tem uma página inicial com o progresso dos dois e, no menu lateral, uma área para cada pessoa com Trilha, Anotações, Imagens, Projetos e Links.

## Baixar e instalar

Vá em **Releases** aqui no GitHub e baixe o arquivo do seu sistema:

| Sistema | Arquivo |
|---|---|
| Windows | `Trilha-N2-x.x.x-win-x64.exe` |
| Mac | `Trilha-N2-x.x.x-mac-universal.dmg` |
| Linux | `Trilha-N2-x.x.x-linux-x86_64.AppImage` ou `.deb` |

No Windows é só abrir o .exe: ele instala sozinho, cria o atalho na área de trabalho e no menu Iniciar e já abre o app. Se já existir uma versão instalada, ela é substituída automaticamente e os dados são mantidos. Como o app não tem assinatura digital paga, o Windows pode mostrar a tela "O Windows protegeu o computador". Clique em **Mais informações** e depois em **Executar assim mesmo**.

No Mac, abra o .dmg e arraste o app para Aplicativos. Na primeira vez, clique com o botão direito no app e escolha **Abrir**.

## Onde ficam os dados

Tudo fica salvo no próprio computador, inclusive as imagens. Atualizar o app não apaga nada. Para levar os dados para outro computador, use **Exportar backup** no menu lateral e depois **Importar backup** no outro.

## Para quem mantém o projeto

Rodar em modo de desenvolvimento (precisa do Node.js instalado):

```
npm install
npm start
```

Publicar uma nova versão com instaladores para Windows, Mac e Linux:

1. Mude o número em `"version"` no `package.json` (ex: 1.0.1)
2. Envie para o GitHub e crie uma tag com o mesmo número:
```
git add .
git commit -m "versão 1.0.1"
git tag v1.0.1
git push && git push --tags
```
3. Em poucos minutos a aba **Actions** gera os instaladores e eles aparecem sozinhos em **Releases**.

## Atualizações automáticas

Quando uma versão nova é publicada aqui no GitHub, o app instalado mostra um aviso "Nova versão disponível". Basta clicar em **Atualizar agora**. O app baixa, reinstala e abre sozinho, sem perder dados. Também dá para conferir manualmente em **Buscar atualização**, no menu lateral.

Para publicar uma atualização, depois de mexer no código:

```
git add .
git commit -m "o que mudou"
npm.cmd run release
```

O último comando aumenta o número da versão, envia tudo e cria a tag. O GitHub gera os instaladores em alguns minutos e os apps instalados passam a avisar.

## Currículo

Cada pessoa tem a aba **Currículo**, no mesmo layout do currículo modelo (Carlito, azul #1F3A5F, A4). Os dados de contato vêm preenchidos, as competências saem dos tópicos concluídos na trilha e os projetos concluídos entram sozinhos. O botão **Gerar PDF** libera quando a trilha chega em 100%.
