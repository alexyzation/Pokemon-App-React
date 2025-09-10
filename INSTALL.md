# 📦 Guia de Instalação - Node.js no Windows

Para executar este projeto Pokédex, você precisa ter o Node.js instalado. Siga os passos abaixo:

## 🔽 Instalação do Node.js

### Opção 1: Download Direto (Recomendado)
1. Acesse [nodejs.org](https://nodejs.org/)
2. Baixe a versão **LTS** (Long Term Support)
3. Execute o instalador baixado
4. Siga as instruções do instalador (aceite os termos e mantenha as configurações padrão)
5. Reinicie o terminal/PowerShell

### Opção 2: Via Chocolatey (se você tem o Chocolatey instalado)
```powershell
choco install nodejs
```

### Opção 3: Via Winget (Windows 10/11)
```powershell
winget install OpenJS.NodeJS
```

## ✅ Verificação da Instalação

Após a instalação, abra um novo terminal/PowerShell e execute:

```powershell
node --version
npm --version
```

Você deve ver algo como:
```
v18.17.0
9.6.7
```

## 🚀 Executando o Projeto

Depois que o Node.js estiver instalado:

1. **Navegue até a pasta do projeto**:
   ```powershell
   cd "b:\Desktop\Dev\Java\PokedexFront"
   ```

2. **Instale as dependências**:
   ```powershell
   npm install
   ```

3. **Execute o projeto**:
   ```powershell
   npm run dev
   ```

4. **Acesse no navegador**:
   ```
   http://localhost:3000
   ```

## 🔧 Comandos Úteis

- **Verificar versões**:
  ```powershell
  node --version
  npm --version
  ```

- **Limpar cache do npm** (em caso de problemas):
  ```powershell
  npm cache clean --force
  ```

- **Instalar dependências novamente**:
  ```powershell
  rm -r node_modules
  npm install
  ```

## ⚠️ Possíveis Problemas

### Erro: "npm não é reconhecido"
- Reinicie o terminal/PowerShell
- Verifique se o Node.js foi instalado corretamente
- Adicione manualmente o Node.js ao PATH do sistema

### Erro de permissão
Execute o PowerShell como administrador:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Erro de proxy corporativo
Se estiver em uma rede corporativa:
```powershell
npm config set registry https://registry.npmjs.org/
npm config set proxy http://proxy.company.com:8080
npm config set https-proxy http://proxy.company.com:8080
```

## 🔄 Atualizando o Node.js

Para atualizar para uma versão mais recente:
1. Baixe a nova versão do site oficial
2. Execute o instalador (ele substituirá a versão anterior)
3. Ou use: `npm install -g npm@latest` para atualizar apenas o npm

---

💡 **Dica**: Mantenha sempre o Node.js atualizado para ter acesso às últimas melhorias e correções de segurança!
