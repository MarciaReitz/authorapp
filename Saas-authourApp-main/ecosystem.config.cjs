module.exports = {
  apps: [
    {
      name: 'authorapp',
      script: 'server.ts',
      // Usamos o tsx para rodar o TypeScript diretamente no servidor
      // Certifique-se de que o 'tsx' está instalado globalmente ou via dependências
      interpreter: 'node',
      interpreter_args: '--import tsx', 
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      }
    }
  ]
}
