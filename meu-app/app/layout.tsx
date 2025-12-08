import "@/app/globals.css"
// importa o css geral
export default function RootLayout({ children }: {
   // define o layout raiz onde todo o conteudo das paginas vai ser rederizado
  children:
  React.ReactNode
}) {
  return (
    <html lang="pt-br">
      <head>
        <title>Passagem de Dados</title>
      </head>
      <body>
        {children}
      </body>
    </html>
  )
   // children representa o coteudo das paginas que vao ser carregadas dentro do layout
}