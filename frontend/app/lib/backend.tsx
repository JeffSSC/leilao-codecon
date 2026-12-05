import axios from "axios";

const health = await axios.get(
  "http://localhost:8000/health"
);

interface DadosAPI {
  message: string;
}

interface Oferta {
  produto_id: number;
  nome: string;
  descricao: string;
  preco: number;
  preco_minimo: number;
}

interface Produto {
  "produto_id": number,
  "nome": string,
  "descricao": string,
  "preco": number,
  "preco_minimo": number,

}

const dataProduto: Produto = {
  "produto_id": 1,
  "nome": "Alguma coisa",
  "descricao": "nada",
  "preco": 15,
  "preco_minimo": 10,
}

let executando = true;

export async function iniciarPolling(): Promise<void> {
  if (!executando) return;

  try {
    const { data } = await axios.get<DadosAPI>('http://localhost:8000/health');
    console.log('Dados recebidos:', data);
  } catch (error) {
    console.error('Erro na requisição:', error);
  }
}

export async function pegarOferta(): Promise<void> {
  try {
    const { ofertas } = await axios.get<Oferta>('http://localhost:8000/ofertas');
  } catch (error) {
    console.error('Erro na requisição:', error);
  }
}

export async function registrarProduto(): Promise<void> {
  try {
    const { produto } = await axios.post<Produto>('http://localhost:8000/produtos', dataProduto);
    console.log('Dados recebidos:', produto);
  } catch (error) {
    console.error('Erro na requisição:', error);
  }
}



