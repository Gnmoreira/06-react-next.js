'use client'; // Necessário para usar hooks do React/Next.js.
import { useRouter } from 'next/navigation';
export default function PaginaMestra() {
    const router = useRouter();
//usado para navegar entre as paginas
    const estiloDoBotao = "w-full py-3 my-3 rounded-lg text-white bg-blue-700";
//classe css
    const handleNavigate = () => {
        const dado = {
            id: 123,
            nome: 'Produto X',
            preco: 199.99
        };
        // Serializa o objeto para uma string JSON e codifica para URL, senecessário,
        // ou passa campos simples diretamente como no exemplo abaixo.
        // Observação: as rotas estão em `app/pages/...`, então o caminhoreal é
        // `/pages/detalhe`.
        router.push(`/pages/detalhe?id=${dado.id}&nome=${encodeURIComponent(dado.nome)}&preco=${dado.preco}`);
        // o encodeURIcomponent serve para caso seja encontrado espaço ou characteres especiais que nao sao na tabela acii
    };
    return (
        <div className='p-4'>
            <h1>Página Mestra</h1>
            <button className={estiloDoBotao} onClick={handleNavigate}>
                Ir para a página de Detalhes do Produto
            </button>
        </div>
    );
}